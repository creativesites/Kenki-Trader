"use client";

import { useState } from "react";
import { Sparkles, Loader2, AlertTriangle, RefreshCw, ChevronRight, Brain } from "lucide-react";
import { cn } from "@/lib/utils";

interface AIInsightsPanelProps {
  title?: string;
  insight: string | null;
  recommendations: string[];
  loading?: boolean;
  error?: string | null;
  onRefresh?: () => void;
  modelLabel?: string;
  className?: string;
}

export function AIInsightsPanel({
  title = "AI Insights",
  insight,
  recommendations,
  loading = false,
  error = null,
  onRefresh,
  modelLabel = "Gemini AI",
  className,
}: AIInsightsPanelProps) {
  const [expanded, setExpanded] = useState(true);

  return (
    <div className={cn(
      "rounded-[2.5rem] border overflow-hidden transition-all",
      error
        ? "border-red-200 bg-red-50"
        : "border-gold-500/20 bg-gradient-to-br from-navy-950 to-navy-900",
      className
    )}>
      {/* Header */}
      <div className="flex items-center justify-between px-8 py-5">
        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          className="flex items-center gap-3 group"
        >
          <div className={cn(
            "w-9 h-9 rounded-xl flex items-center justify-center",
            error ? "bg-red-100 text-red-500" : "bg-gold-500/20 text-gold-500"
          )}>
            {loading
              ? <Loader2 className="w-4 h-4 animate-spin" />
              : error
                ? <AlertTriangle className="w-4 h-4" />
                : <Brain className="w-4 h-4" />
            }
          </div>
          <div className="text-left">
            <p className={cn(
              "text-xs font-black uppercase tracking-[0.2em]",
              error ? "text-red-700" : "text-white"
            )}>
              {title}
            </p>
            <p className={cn(
              "text-[10px] font-medium mt-0.5",
              error ? "text-red-500" : "text-navy-400"
            )}>
              {loading ? "Analyzing…" : modelLabel}
            </p>
          </div>
        </button>

        <div className="flex items-center gap-2">
          {onRefresh && !loading && (
            <button
              type="button"
              onClick={onRefresh}
              className="p-2 rounded-xl text-navy-400 hover:text-white hover:bg-white/10 transition-all"
              title="Refresh insights"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setExpanded((e) => !e)}
            className="p-2 rounded-xl text-navy-400 hover:text-white transition-all"
          >
            <ChevronRight className={cn("w-4 h-4 transition-transform", expanded && "rotate-90")} />
          </button>
        </div>
      </div>

      {/* Content */}
      {expanded && (
        <div className="px-8 pb-8 space-y-6">
          {/* Loading skeleton */}
          {loading && (
            <div className="space-y-3">
              <div className="h-3 bg-white/10 rounded-full animate-pulse w-full" />
              <div className="h-3 bg-white/10 rounded-full animate-pulse w-4/5" />
              <div className="h-3 bg-white/10 rounded-full animate-pulse w-3/5" />
            </div>
          )}

          {/* Error */}
          {error && !loading && (
            <div className="text-sm text-red-700 flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Insight text */}
          {insight && !loading && !error && (
            <div className="flex items-start gap-3">
              <Sparkles className="w-4 h-4 text-gold-500 mt-0.5 flex-shrink-0" />
              <p className="text-sm text-navy-100 leading-relaxed">{insight}</p>
            </div>
          )}

          {/* Recommendations */}
          {recommendations.length > 0 && !loading && !error && (
            <div className="space-y-3">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-navy-400">
                Recommendations
              </p>
              <ul className="space-y-2">
                {recommendations.map((rec, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-5 h-5 rounded-lg bg-gold-500/20 text-gold-500 flex items-center justify-center text-[9px] font-black mt-0.5">
                      {i + 1}
                    </span>
                    <span className="text-sm text-navy-200 leading-relaxed">{rec}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Empty state */}
          {!insight && !loading && !error && (
            <p className="text-sm text-navy-400 italic">
              {onRefresh
                ? "Click refresh to generate AI insights for this data."
                : "No insights available yet."}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

// Thin wrapper for server-rendered static insight (no refresh)
export function StaticAIInsight({
  insight,
  recommendations,
  error,
}: {
  insight: string | null;
  recommendations: string[];
  error?: string;
}) {
  return (
    <AIInsightsPanel
      insight={insight}
      recommendations={recommendations}
      error={error}
    />
  );
}
