// ── PRODUCT CATEGORIES ────────────────────────────────────────────────────────
export const CATEGORIES = [
  { slug: "excavators", name: "Excavators", icon: "Shovel", sortOrder: 1 },
  { slug: "wheel-loaders", name: "Wheel Loaders", icon: "Truck", sortOrder: 2 },
  {
    slug: "bulldozers-graders",
    name: "Bulldozers & Graders",
    icon: "Construction",
    sortOrder: 3,
  },
  { slug: "trucks", name: "Trucks", icon: "Truck", sortOrder: 4 },
  {
    slug: "attachments-parts",
    name: "Attachments & Parts",
    icon: "Wrench",
    sortOrder: 5,
  },
  { slug: "generators", name: "Generators", icon: "Zap", sortOrder: 6 },
  { slug: "forklifts", name: "Forklifts", icon: "Package", sortOrder: 7 },
  {
    slug: "road-machinery",
    name: "Road Machinery",
    icon: "Route",
    sortOrder: 8,
  },
  { slug: "cranes", name: "Cranes", icon: "ArrowUp", sortOrder: 9 },
  {
    slug: "concrete-equipment",
    name: "Concrete Equipment",
    icon: "Layers",
    sortOrder: 10,
  },
  {
    slug: "crawler-dumps",
    name: "Crawler Dumps",
    icon: "Navigation",
    sortOrder: 11,
  },
  {
    slug: "special-purpose-vehicles",
    name: "Special Purpose Vehicles",
    icon: "Car",
    sortOrder: 12,
  },
  { slug: "drill-rigs", name: "Drill Rigs", icon: "Drill", sortOrder: 13 },
  { slug: "crushers", name: "Crushers", icon: "Hammer", sortOrder: 14 },
  {
    slug: "asphalt-plants",
    name: "Asphalt Plants",
    icon: "Factory",
    sortOrder: 15,
  },
  { slug: "compressors", name: "Compressors", icon: "Wind", sortOrder: 16 },
] as const;

// ── SUPPORTED BRANDS ──────────────────────────────────────────────────────────
export const BRANDS = [
  "Caterpillar",
  "Hitachi",
  "Komatsu",
  "Kobelco",
  "Yanmar",
  "Kubota",
  "Tadano",
  "TCM",
  "Furukawa",
  "Isuzu",
  "Linde",
  "Denyo",
  "Metso",
  "Volvo",
  "Liebherr",
  "Doosan",
] as const;

// ── PRODUCT CONDITIONS ─────────────────────────────────────────────────────────
export const CONDITIONS = [
  { value: "excellent", label: "Excellent" },
  { value: "good", label: "Good" },
  { value: "fair", label: "Fair" },
  { value: "as_is", label: "As Is" },
] as const;

// ── COMPANY INFO ──────────────────────────────────────────────────────────────
export const COMPANY = {
  name: "Kenki Trader",
  tagline: "Japan's Premier Heavy Machinery Exporter",
  description:
    "Over 10 years of experience sourcing and exporting new and used construction machinery worldwide from Aichi, Japan.",
  address: "Nakamuraku Meieki 5-31-10, Links Meieki Building 201, Nagoya, Japan",
  phone: "+81-72-392-4971",
  whatsapp: "+81 80 3658 0510",
  whatsappRaw: "818036580510",
  email: "csd@kenkitrader.com",
  founded: 2013,
  yearsExperience: 10,
  exportCountries: 50,
  totalMachinesSold: 500,
  social: {
    facebook: "https://www.facebook.com/kenkitrader",
    instagram: "https://www.instagram.com/kenkitrader",
  },
} as const;

// ── NAVIGATION ────────────────────────────────────────────────────────────────
export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/inventory", label: "All Stock" },
  { href: "/how-to-buy", label: "How to Buy" },
  { href: "/why-choose-us", label: "Why Choose Us" },
  { href: "/faq", label: "FAQ" },
  { href: "/export-info", label: "Export Info" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
] as const;

// ── PAGINATION ────────────────────────────────────────────────────────────────
export const PRODUCTS_PER_PAGE = 12;

// ── YEAR RANGE FOR FILTERS ────────────────────────────────────────────────────
export const MIN_YEAR = 1990;
export const MAX_YEAR = new Date().getFullYear();
