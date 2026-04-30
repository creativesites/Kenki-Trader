import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { ProductForm } from "@/components/admin/ProductForm";
import type { CategoryRow } from "@/types/product";

export const metadata: Metadata = {
  title: "Add Machine — Kenki Trader Admin",
  robots: { index: false, follow: false },
};

async function getCategories(): Promise<CategoryRow[]> {
  const supabase = await createClient();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data } = await (supabase.from("categories") as any)
    .select("*")
    .order("sort_order", { ascending: true });
  return (data ?? []) as CategoryRow[];
}

export default async function NewProductPage() {
  const categories = await getCategories();

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb">
        <ol className="flex items-center gap-1 text-sm text-gray-500" role="list">
          <li><Link href="/admin" className="hover:text-navy-950 transition-colors">Dashboard</Link></li>
          <li aria-hidden="true"><ChevronRight className="w-3.5 h-3.5" /></li>
          <li><Link href="/admin/inventory" className="hover:text-navy-950 transition-colors">Inventory</Link></li>
          <li aria-hidden="true"><ChevronRight className="w-3.5 h-3.5" /></li>
          <li className="text-navy-950 font-medium">Add Machine</li>
        </ol>
      </nav>

      <div>
        <h1 className="text-2xl font-bold text-navy-950">Add New Machine</h1>
        <p className="text-gray-500 text-sm mt-1">Fill in the details below. The slug is auto-generated.</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6 lg:p-8 max-w-3xl">
        <ProductForm categories={categories} />
      </div>
    </div>
  );
}
