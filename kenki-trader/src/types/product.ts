import type { Database } from "./database";

// Base row types from the generated schema
export type ProductRow = Database["public"]["Tables"]["products"]["Row"];
export type CategoryRow = Database["public"]["Tables"]["categories"]["Row"];

// Product with its category joined (most common shape used in components)
export type ProductWithCategory = ProductRow & {
  categories: CategoryRow;
};

// The shape returned by our query functions (consistent with Supabase API pattern)
export type QueryResult<T> =
  | { data: T; error: null }
  | { data: null; error: Error };

// Filter state — mirrors the URL search params structure
export interface FilterState {
  category?: string;
  brand?: string;
  minYear?: number;
  maxYear?: number;
  condition?: string;
  minPrice?: number;
  maxPrice?: number;
  q?: string; // full-text search query
  sort?: SortOption;
  page?: number;
  limit?: number; // override PRODUCTS_PER_PAGE for specific queries
}

export type SortOption =
  | "newest"
  | "oldest"
  | "price-asc"
  | "price-desc"
  | "year-desc"
  | "year-asc";

export interface PaginationState {
  page: number;
  totalPages: number;
  totalCount: number;
  perPage: number;
}

// Props for ProductCard component
export interface ProductCardProps {
  product: ProductWithCategory;
  priority?: boolean; // pass true for above-the-fold cards (LCP optimization)
}

// Specs stored as JSONB — typed loosely since they vary per machine type
export type ProductSpecs = Record<string, string | number | boolean>;
