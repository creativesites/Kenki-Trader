# Database Schema & Setup

## Supabase Project
- **Project ID**: uhohpnnogcycwhzwwfxi
- **URL**: https://uhohpnnogcycwhzwwfxi.supabase.co
- **Region**: (check Supabase dashboard)

## Setup Steps

1. Go to [supabase.com/dashboard](https://supabase.com/dashboard) → select the project
2. Open the **SQL Editor**
3. Paste and run the full schema below
4. Verify tables were created in **Table Editor**
5. Regenerate TypeScript types:
```bash
npx supabase gen types typescript --project-id uhohpnnogcycwhzwwfxi > src/types/database.ts
```

---

## Full SQL Schema

```sql
-- ============================================================
-- EXTENSIONS
-- ============================================================
create extension if not exists "uuid-ossp";
create extension if not exists "pg_trgm";  -- enables ILIKE trigram indexes

-- ============================================================
-- ENUM TYPES
-- ============================================================
create type product_condition as enum ('excellent', 'good', 'fair', 'as_is');
create type product_status    as enum ('available', 'reserved', 'sold', 'hidden');
create type inquiry_status    as enum ('new', 'contacted', 'closed');

-- ============================================================
-- CATEGORIES
-- ============================================================
create table categories (
  id          uuid        primary key default uuid_generate_v4(),
  name        text        not null unique,
  slug        text        not null unique,
  description text,
  icon_name   text,          -- matches Lucide icon name in constants.ts
  image_url   text,
  sort_order  integer     not null default 0,
  created_at  timestamptz not null default now()
);

-- Seed all 16 categories
insert into categories (name, slug, icon_name, sort_order) values
  ('Excavators',               'excavators',              'Shovel',       1),
  ('Wheel Loaders',            'wheel-loaders',           'Truck',        2),
  ('Bulldozers & Graders',     'bulldozers-graders',      'Construction', 3),
  ('Trucks',                   'trucks',                  'Truck',        4),
  ('Attachments & Parts',      'attachments-parts',       'Wrench',       5),
  ('Generators',               'generators',              'Zap',          6),
  ('Forklifts',                'forklifts',               'Package',      7),
  ('Road Machinery',           'road-machinery',          'Route',        8),
  ('Cranes',                   'cranes',                  'ArrowUp',      9),
  ('Concrete Equipment',       'concrete-equipment',      'Layers',       10),
  ('Crawler Dumps',            'crawler-dumps',           'Navigation',   11),
  ('Special Purpose Vehicles', 'special-purpose-vehicles','Car',          12),
  ('Drill Rigs',               'drill-rigs',              'Hammer',       13),
  ('Crushers',                 'crushers',                'Hammer',       14),
  ('Asphalt Plants',           'asphalt-plants',          'Factory',      15),
  ('Compressors',              'compressors',             'Wind',         16);

-- ============================================================
-- PRODUCTS
-- ============================================================
create table products (
  id                uuid             primary key default uuid_generate_v4(),
  stock_number      text             unique,               -- e.g. "332"
  slug              text             not null unique,      -- URL slug: "komatsu-pc75uu-2-332"
  name              text             not null,
  brand             text             not null,
  model             text             not null,
  category_id       uuid             not null references categories(id) on delete restrict,
  year              integer,
  operating_hours   integer,
  price             numeric(12, 2),                        -- null means price_on_request
  price_on_request  boolean          not null default false,
  currency          char(3)          not null default 'USD',
  condition         product_condition not null default 'good',
  status            product_status   not null default 'available',

  -- Flexible specs per machine type (stored as JSON key-value)
  specs             jsonb            not null default '{}',
  -- Examples:
  --   Excavator: {"bucket_capacity":"0.28m3","max_dig_depth":"4395mm","operating_weight":"7840kg"}
  --   Generator: {"kva":"60","fuel_type":"diesel","phase":"3"}

  description       text,
  short_description text,
  features          text[],                                -- bullet point features

  -- Images (stored in Supabase Storage, product-images bucket)
  primary_image_url text,
  image_urls        text[]           not null default '{}',

  -- SEO overrides (leave null to use auto-generated defaults)
  meta_title        text,
  meta_description  text,

  -- Export info
  port_of_loading   text             default 'Nagoya, Japan',

  -- Admin controls
  is_featured       boolean          not null default false,
  sort_order        integer          not null default 0,
  created_at        timestamptz      not null default now(),
  updated_at        timestamptz      not null default now()
);

-- Indexes for query performance
create index products_category_idx  on products(category_id);
create index products_status_idx    on products(status);
create index products_featured_idx  on products(is_featured) where is_featured = true;
create index products_year_idx      on products(year);
create index products_brand_idx     on products using gin(brand gin_trgm_ops);

-- Full-text search index (searches name, brand, model together)
create index products_fts_idx on products
  using gin(to_tsvector('english', name || ' ' || brand || ' ' || model));

-- Auto-update updated_at on every row change
create or replace function update_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger products_updated_at
  before update on products
  for each row execute function update_updated_at();

-- ============================================================
-- INQUIRIES (product-specific)
-- ============================================================
create table inquiries (
  id               uuid           primary key default uuid_generate_v4(),
  product_id       uuid           references products(id) on delete set null,
  product_name     text,          -- snapshot at submission time (survives product deletion)
  status           inquiry_status not null default 'new',

  full_name        text           not null,
  email            text           not null,
  phone            text,
  country          text,
  company          text,

  message          text           not null,
  preferred_contact text          check (preferred_contact in ('email', 'whatsapp', 'phone')),

  created_at       timestamptz    not null default now(),
  responded_at     timestamptz
);

create index inquiries_status_idx     on inquiries(status);
create index inquiries_created_at_idx on inquiries(created_at desc);
create index inquiries_product_idx    on inquiries(product_id);

-- ============================================================
-- CONTACT MESSAGES (general — not product-specific)
-- ============================================================
create table contact_messages (
  id         uuid        primary key default uuid_generate_v4(),
  full_name  text        not null,
  email      text        not null,
  phone      text,
  subject    text,
  message    text        not null,
  read       boolean     not null default false,
  created_at timestamptz not null default now()
);

-- ============================================================
-- TESTIMONIALS
-- ============================================================
create table testimonials (
  id           uuid        primary key default uuid_generate_v4(),
  author_name  text        not null,
  author_title text,
  company      text,
  country      text,
  content      text        not null,
  rating       integer     check (rating between 1 and 5),
  avatar_url   text,
  is_featured  boolean     not null default false,
  is_published boolean     not null default true,
  sort_order   integer     not null default 0,
  created_at   timestamptz not null default now()
);

-- ============================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================
alter table products          enable row level security;
alter table categories        enable row level security;
alter table inquiries         enable row level security;
alter table contact_messages  enable row level security;
alter table testimonials      enable row level security;

-- Public: read available products
create policy "Public read available products"
  on products for select
  using (status = 'available');

-- Public: read all categories
create policy "Public read categories"
  on categories for select
  using (true);

-- Public: read published testimonials
create policy "Public read testimonials"
  on testimonials for select
  using (is_published = true);

-- Anyone can submit an inquiry (no auth required)
create policy "Anyone can create inquiry"
  on inquiries for insert
  with check (true);

-- Anyone can submit a contact message
create policy "Anyone can create contact message"
  on contact_messages for insert
  with check (true);

-- Authenticated users (admin) have full access
create policy "Admin full access products"
  on products for all
  using (auth.role() = 'authenticated');

create policy "Admin read inquiries"
  on inquiries for select
  using (auth.role() = 'authenticated');

create policy "Admin update inquiries"
  on inquiries for update
  using (auth.role() = 'authenticated');

create policy "Admin read contact messages"
  on contact_messages for select
  using (auth.role() = 'authenticated');
```

---

## Seed Data (21+ products)

After creating the tables, run this to seed the scraped inventory:

```sql
-- Get category IDs first
-- Then insert products referencing those IDs

with cats as (
  select id, slug from categories
)
insert into products (
  stock_number, slug, name, brand, model, category_id,
  year, operating_hours, price, price_on_request, condition, status, is_featured
)
select
  p.stock_number, p.slug, p.name, p.brand, p.model,
  cats.id,
  p.year, p.hours, p.price, p.price_on_request, 'good'::product_condition, 'available'::product_status,
  p.featured
from (values
  ('332','komatsu-pc75uu-2-332','KOMATSU PC75UU-2','Komatsu','PC75UU-2','excavators',2012,2645,null,true,true),
  ('331','hitachi-ex120-3-331','HITACHI EX120-3','Hitachi','EX120-3','excavators',1999,7330,null,true,false),
  ('329','linde-c4531-329','Linde C4531','Linde','C4531','forklifts',2009,6,null,true,false),
  ('325','hitachi-ex22-325','HITACHI EX22','Hitachi','EX22','excavators',1998,2042,null,true,false),
  ('324','komatsu-fg35at-324','KOMATSU FG35AT','Komatsu','FG35AT','forklifts',2005,0,null,true,false),
  ('323','komatsu-pc120-5-323','KOMATSU PC120-5','Komatsu','PC120-5','excavators',1998,8615,null,true,false),
  ('322','komatsu-d35p-21-322','KOMATSU D35P-21','Komatsu','D35P-21','bulldozers-graders',2006,0,null,true,false),
  ('321','caterpillar-312-321','CATERPILLAR 312','Caterpillar','312','excavators',2004,3129,33458,false,true),
  ('95','denyo-dca-60us-95','DENYO DCA-60US','Denyo','DCA-60US','generators',2022,20,38000,false,true),
  ('93','denyo-13ls-93','DENYO 13LS','Denyo','13LS','generators',2021,22,14200,false,false),
  ('86','metso-lt200hps-86','METSO LT200HPS','Metso','LT200HPS','crushers',2013,null,null,true,false),
  ('85','metso-lt106-85','METSO LT106','Metso','LT106','crushers',2013,null,null,true,false)
) as p(stock_number,slug,name,brand,model,cat_slug,year,hours,price,price_on_request,featured)
join cats on cats.slug = p.cat_slug;
```

---

## Storage Buckets

Create these in Supabase Dashboard → Storage:

| Bucket | Public | Purpose |
|--------|--------|---------|
| `product-images` | Yes | Product photos uploaded via admin |
| `brand-logos` | Yes | Brand SVG logos |

**Policies** (set in Supabase Dashboard):
- Public read on both buckets
- Authenticated write on both buckets

---

## Admin User Setup

1. Go to Supabase Dashboard → Authentication → Users
2. Click "Add user" → create email/password for admin
3. This user can now log in at `/admin/login`

---

## Type Regeneration

Every time the DB schema changes, regenerate TypeScript types:

```bash
npx supabase gen types typescript --project-id uhohpnnogcycwhzwwfxi > src/types/database.ts
```

This replaces the hand-written `src/types/database.ts` with auto-generated types that exactly match the current schema — single source of truth.
