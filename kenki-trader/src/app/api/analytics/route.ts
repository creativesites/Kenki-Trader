import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

interface AnalyticsEnvelope {
  event?: unknown;
  timestamp?: unknown;
  path?: unknown;
  query?: unknown;
  payload?: unknown;
  leadId?: string; // Optional: Link to a specific lead
}

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => null)) as AnalyticsEnvelope | null;
  const supabase = await createClient();

  if (!body || typeof body.event !== "string") {
    return NextResponse.json({ ok: false, error: "Invalid analytics event" }, { status: 400 });
  }

  const sanitized = {
    event_name: body.event.slice(0, 120),
    path: typeof body.path === "string" ? body.path.slice(0, 400) : "",
    query: typeof body.query === "string" ? body.query.slice(0, 600) : "",
    payload: typeof body.payload === "object" && body.payload !== null ? body.payload : {},
    user_agent: request.headers.get("user-agent") ?? "unknown",
    ip:
      request.headers.get("x-forwarded-for") ??
      request.headers.get("x-real-ip") ??
      "unknown",
    lead_id: body.leadId || null,
  };

  // Persist to Supabase
  const { error } = await (supabase.from("site_intelligence") as any).insert([sanitized]);

  if (error) {
    console.error("[intelligence_error]", error);
  }

  if (process.env.NODE_ENV !== "production") {
    console.info("[intelligence_log]", sanitized.event_name, sanitized.path);
  }

  return NextResponse.json({ ok: true }, { status: 202 });
}
