"use client";

import { useState } from "react";
import { Sparkles, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { generateProductSEO } from "@/actions/admin/ai";
import { updateProductSEO } from "@/actions/admin/products";
import { cn } from "@/lib/utils";

interface GenerateSEOButtonProps {
  product: {
    id: string;
    name: string;
    brand: string;
    model: string;
    year?: number;
    operating_hours?: number;
    condition?: string;
    description?: string;
    meta_title?: string;
    meta_description?: string;
  };
  compact?: boolean;
}

export function GenerateSEOButton({ product, compact = false }: GenerateSEOButtonProps) {
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [error, setError] = useState("");

  async function handleGenerate() {
    setState("loading");
    setError("");
    try {
      const result = await generateProductSEO({
        name: product.name,
        brand: product.brand,
        model: product.model,
        year: product.year,
        operating_hours: product.operating_hours,
        condition: product.condition,
        description: product.description,
      });

      if (result.meta_title || result.meta_description) {
        await updateProductSEO(product.id, {
          meta_title: result.meta_title,
          meta_description: result.meta_description,
        });
        setState("done");
        setTimeout(() => setState("idle"), 3000);
      } else {
        throw new Error("AI returned empty result");
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed");
      setState("error");
      setTimeout(() => setState("idle"), 4000);
    }
  }

  if (compact) {
    return (
      <button
        type="button"
        onClick={handleGenerate}
        disabled={state === "loading"}
        title="Generate SEO with AI"
        className={cn(
          "p-2 rounded-xl transition-all",
          state === "done" ? "bg-green-100 text-green-600" :
          state === "error" ? "bg-red-100 text-red-500" :
          "bg-amber-100 text-amber-700 hover:bg-amber-500 hover:text-white"
        )}
      >
        {state === "loading" ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> :
         state === "done" ? <CheckCircle2 className="w-3.5 h-3.5" /> :
         state === "error" ? <AlertCircle className="w-3.5 h-3.5" /> :
         <Sparkles className="w-3.5 h-3.5" />}
      </button>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={handleGenerate}
        disabled={state === "loading"}
        className={cn(
          "flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all",
          state === "done" ? "bg-green-500 text-white" :
          state === "error" ? "bg-red-100 text-red-700" :
          "bg-navy-950 text-white hover:bg-amber-500 hover:text-navy-950"
        )}
      >
        {state === "loading" ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> :
         state === "done" ? <CheckCircle2 className="w-3.5 h-3.5" /> :
         state === "error" ? <AlertCircle className="w-3.5 h-3.5" /> :
         <Sparkles className="w-3.5 h-3.5" />}
        {state === "loading" ? "Generating…" :
         state === "done" ? "Done!" :
         state === "error" ? "Failed" :
         "AI Generate SEO"}
      </button>
      {state === "error" && error && (
        <p className="text-xs text-red-600 max-w-[160px] truncate" title={error}>{error}</p>
      )}
    </div>
  );
}
