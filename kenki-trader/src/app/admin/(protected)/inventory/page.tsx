import type { Metadata } from "next";
import Link from "next/link";
import { Plus, Package, ExternalLink, Edit3, Star } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { ProductStatusToggle } from "@/components/admin/ProductStatusToggle";
import { DeleteProductButton } from "@/components/admin/DeleteProductButton";
import { formatPrice, formatHours } from "@/lib/utils";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Inventory Asset Manager — Kenki Trader Admin",
  robots: { index: false, follow: false },
};

async function getAllProducts() {
  const supabase = await createClient();
  const { data } = await (supabase.from("products") as any)
    .select("id, name, brand, model, slug, year, operating_hours, price, price_on_request, currency, status, is_featured, categories(name)")
    .order("created_at", { ascending: false });
  return (data ?? []) as any[];
}

export default async function AdminInventoryPage() {
  const products = await getAllProducts();

  return (
    <div className="space-y-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-navy-950 flex items-center gap-4">
             <Package className="h-8 w-8 text-gold-500" />
             Asset Inventory
          </h1>
          <p className="text-gray-500 text-sm mt-1 font-medium">{products.length} heavy machinery assets registered.</p>
        </div>
        <Link
          href="/admin/inventory/new"
          className="flex items-center gap-3 bg-navy-950 hover:bg-gold-500 hover:text-navy-950 text-white font-black text-xs uppercase tracking-widest px-8 py-4 rounded-2xl transition-all shadow-xl shadow-navy-950/10"
        >
          <Plus className="w-4 h-4" />
          Add New Machine
        </Link>
      </div>

      {products.length === 0 ? (
        <div className="bg-white rounded-[2.5rem] border border-slate-100 py-32 text-center shadow-sm">
           <div className="max-w-md mx-auto space-y-6">
              <div className="h-20 w-20 bg-slate-50 flex items-center justify-center rounded-3xl mx-auto text-slate-200">
                 <Package className="h-10 w-10" />
              </div>
              <div>
                 <p className="text-navy-950 font-black text-xl">Inventory Empty</p>
                 <p className="text-slate-400 text-sm font-medium mt-1">Start by adding your first heavy machinery asset.</p>
              </div>
              <Link
                href="/admin/inventory/new"
                className="inline-flex items-center gap-3 bg-gold-500 text-navy-950 font-black text-xs uppercase tracking-widest px-8 py-4 rounded-2xl transition-all"
              >
                Create Asset Record
              </Link>
           </div>
        </div>
      ) : (
        <div className="bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50">
                  <th scope="col" className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 border-b border-slate-100">
                    Machine Identity
                  </th>
                  <th scope="col" className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 border-b border-slate-100 hidden md:table-cell">
                    Specifications
                  </th>
                  <th scope="col" className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 border-b border-slate-100 hidden sm:table-cell">
                    Financials
                  </th>
                  <th scope="col" className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 border-b border-slate-100">
                    Status
                  </th>
                  <th scope="col" className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 border-b border-slate-100 text-right">
                    Management
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-slate-50/30 transition-colors group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                         <div className="relative h-12 w-12 shrink-0 bg-slate-100 rounded-xl overflow-hidden flex items-center justify-center">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">{product.brand.slice(0, 3)}</span>
                         </div>
                         <div className="min-w-0">
                            <p className="font-black text-navy-950 truncate max-w-[250px] text-sm">{product.name}</p>
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mt-1 flex items-center gap-2">
                               {product.brand} · {product.categories?.name ?? "Other"}
                               {product.is_featured && (
                                 <span className="inline-flex items-center gap-1 text-gold-600 bg-gold-500/10 px-2 py-0.5 rounded-full">
                                   <Star className="h-2 w-2 fill-current" /> Featured
                                 </span>
                               )}
                            </p>
                         </div>
                      </div>
                    </td>
                    <td className="px-8 py-6 hidden md:table-cell">
                       <div className="flex flex-col gap-1">
                          <span className="text-xs font-bold text-navy-950">{product.year ?? "N/A"} Model</span>
                          <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{product.operating_hours ? formatHours(product.operating_hours) : "—"} Operating Hours</span>
                       </div>
                    </td>
                    <td className="px-8 py-6 hidden sm:table-cell">
                       <span className={cn(
                          "text-sm font-black tracking-tight",
                          product.price_on_request ? "text-slate-400 italic" : "text-navy-950"
                       )}>
                          {product.price_on_request
                            ? "POR"
                            : product.price
                              ? formatPrice(product.price, product.currency)
                              : "—"}
                       </span>
                    </td>
                    <td className="px-8 py-6">
                      <ProductStatusToggle productId={product.id} currentStatus={product.status} />
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex items-center justify-end gap-1.5 opacity-40 group-hover:opacity-100 transition-opacity">
                        <Link
                          href={`/inventory/${product.slug}`}
                          target="_blank"
                          className="p-2.5 bg-slate-100 text-navy-950 rounded-xl hover:bg-navy-950 hover:text-white transition-all shadow-sm"
                          title="View on site"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </Link>
                        <Link
                          href={`/admin/inventory/${product.id}/edit`}
                           className="p-2.5 bg-slate-100 text-navy-950 rounded-xl hover:bg-gold-500 hover:text-navy-950 transition-all shadow-sm"
                           title="Edit asset"
                        >
                          <Edit3 className="h-4 w-4" />
                        </Link>
                        <DeleteProductButton productId={product.id} productName={product.name} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
