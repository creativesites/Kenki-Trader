"use server";

import { createClient } from "@/lib/supabase/server";
import { getSiteSettings } from "@/actions/admin/settings";
import { generateInsight, GEMINI_FLASH, GEMINI_PRO } from "@/lib/ai/gemini";

async function requireAuth() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");
  return supabase;
}

async function getApiKey(): Promise<string> {
  const settings = await getSiteSettings("global_config");
  const key = settings?.gemini_api_key ?? process.env.GEMINI_API_KEY ?? "";
  if (!key) throw new Error("Gemini API key not configured. Add it in Settings → AI Configuration.");
  return key;
}

// Analytics data AI insight
export async function getAnalyticsInsight(data: {
  totalViews: number;
  topPages: [string, number][];
  topCountries: [string, number][];
  topProducts: [string, number][];
  period: string;
}): Promise<{ insight: string; recommendations: string[] }> {
  await requireAuth();
  const apiKey = await getApiKey();

  const prompt = `You are an analytics expert for Kenki Trader, a Japanese heavy machinery export company.

Analytics data for the ${data.period}:
- Total page views: ${data.totalViews}
- Top pages: ${data.topPages.map(([p, c]) => `${p} (${c} views)`).join(", ")}
- Top visitor countries: ${data.topCountries.map(([c, n]) => `${c} (${n})`).join(", ")}
- Most viewed products: ${data.topProducts.map(([p, c]) => `${p} (${c} views)`).join(", ")}

Provide:
1. A concise 2-3 sentence executive summary of traffic health and key insights.
2. Exactly 3 actionable recommendations to improve traffic, engagement, or conversions for this B2B machinery export business.

Format your response as JSON: { "insight": "...", "recommendations": ["...", "...", "..."] }`;

  const text = await generateInsight(apiKey, GEMINI_FLASH, prompt);
  try {
    const cleaned = text.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
    return JSON.parse(cleaned);
  } catch {
    return { insight: text, recommendations: [] };
  }
}

// Visitor behavior AI insight
export async function getVisitorInsight(data: {
  uniqueVisitors: number;
  avgSessionPages: number;
  topCountries: [string, number][];
  returningRate: number;
  topLandingPages: [string, number][];
}): Promise<{ insight: string; recommendations: string[] }> {
  await requireAuth();
  const apiKey = await getApiKey();

  const prompt = `You are a CRO specialist analyzing visitor behavior for a B2B heavy machinery export platform.

Visitor data:
- Unique visitors: ${data.uniqueVisitors}
- Avg pages per session: ${data.avgSessionPages.toFixed(1)}
- Returning visitor rate: ${(data.returningRate * 100).toFixed(1)}%
- Top countries: ${data.topCountries.map(([c, n]) => `${c} (${n})`).join(", ")}
- Top landing pages: ${data.topLandingPages.map(([p, c]) => `${p} (${c})`).join(", ")}

Provide a JSON response: { "insight": "2-3 sentence behavioral summary", "recommendations": ["3 specific CRO recommendations for B2B export sales"] }`;

  const text = await generateInsight(apiKey, GEMINI_FLASH, prompt);
  try {
    const cleaned = text.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
    return JSON.parse(cleaned);
  } catch {
    return { insight: text, recommendations: [] };
  }
}

// SEO audit AI insight
export async function getSEOInsight(data: {
  productsWithoutMeta: number;
  totalProducts: number;
  avgTitleLength: number;
  avgDescLength: number;
  productsNeedingAttention: string[];
}): Promise<{ insight: string; recommendations: string[] }> {
  await requireAuth();
  const apiKey = await getApiKey();

  const prompt = `You are an SEO expert auditing a B2B heavy machinery export website.

SEO audit data:
- Products without meta title/description: ${data.productsWithoutMeta} of ${data.totalProducts}
- Avg meta title length: ${data.avgTitleLength} chars (ideal: 50-60)
- Avg meta description length: ${data.avgDescLength} chars (ideal: 140-160)
- Products needing SEO attention: ${data.productsNeedingAttention.slice(0, 5).join(", ")}

Provide: { "insight": "2-3 sentence SEO health summary", "recommendations": ["3 specific SEO improvements"] }`;

  const text = await generateInsight(apiKey, GEMINI_PRO, prompt);
  try {
    const cleaned = text.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
    return JSON.parse(cleaned);
  } catch {
    return { insight: text, recommendations: [] };
  }
}

// Site intelligence / behavioral AI
export async function getSiteIntelligenceInsight(data: {
  totalSessions: number;
  productPageViews: number;
  inquiryCount: number;
  conversionRate: number;
  hotProducts: string[];
  coldProducts: string[];
}): Promise<{ insight: string; recommendations: string[] }> {
  await requireAuth();
  const apiKey = await getApiKey();

  const prompt = `You are a sales intelligence analyst for a Japanese heavy machinery exporter.

Platform intelligence:
- Total sessions: ${data.totalSessions}
- Product page views: ${data.productPageViews}
- Inquiries generated: ${data.inquiryCount}
- View-to-inquiry rate: ${(data.conversionRate * 100).toFixed(2)}%
- Hot products (most viewed): ${data.hotProducts.slice(0, 5).join(", ")}
- Cold products (no recent views): ${data.coldProducts.slice(0, 5).join(", ")}

Provide sales intelligence: { "insight": "2-3 sentences on business health and opportunities", "recommendations": ["3 sales/inventory optimization recommendations"] }`;

  const text = await generateInsight(apiKey, GEMINI_PRO, prompt);
  try {
    const cleaned = text.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
    return JSON.parse(cleaned);
  } catch {
    return { insight: text, recommendations: [] };
  }
}

// Generate SEO meta for a product
export async function generateProductSEO(product: {
  name: string;
  brand: string;
  model: string;
  year?: number;
  operating_hours?: number;
  condition?: string;
  description?: string;
}): Promise<{ meta_title: string; meta_description: string }> {
  await requireAuth();
  const apiKey = await getApiKey();

  const prompt = `Generate SEO meta tags for a Japanese heavy machinery listing page.

Product: ${product.name}
Brand: ${product.brand}
Model: ${product.model}
Year: ${product.year ?? "N/A"}
Operating Hours: ${product.operating_hours ?? "N/A"}
Condition: ${product.condition ?? "N/A"}
Description: ${product.description?.slice(0, 200) ?? ""}

Return JSON only: { "meta_title": "50-60 char title ending with — Kenki Trader", "meta_description": "140-160 char description emphasizing export-ready, condition, year, availability" }`;

  const text = await generateInsight(apiKey, GEMINI_FLASH, prompt);
  try {
    const cleaned = text.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
    return JSON.parse(cleaned);
  } catch {
    return { meta_title: "", meta_description: "" };
  }
}
