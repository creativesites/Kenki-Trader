"use client";

import { useState } from "react";
import { Globe, Phone, Mail, Bot, Shield, Save, MessageSquare, Loader2, CheckCircle, Eye, EyeOff, Key } from "lucide-react";
import { saveSiteSettings } from "@/actions/admin/settings";
import { cn } from "@/lib/utils";

type SettingsTab = "identity" | "ai" | "leads" | "security";

interface SettingsFormProps {
  initialData: any;
}

export function SettingsForm({ initialData }: SettingsFormProps) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [dbError, setDbError] = useState<"SCHEMA_MISSING" | "RLS_BLOCKED" | null>(null);
  const [formData, setFormData] = useState(initialData ?? {});
  const [activeTab, setActiveTab] = useState<SettingsTab>("identity");
  const [showApiKey, setShowApiKey] = useState(false);

  async function handleSave() {
    setLoading(true);
    setSuccess(false);
    setDbError(null);

    const result = await saveSiteSettings("global_config", formData);

    if (result.success) {
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } else if (result.error === "SCHEMA_MISSING") {
      setDbError("SCHEMA_MISSING");
    } else if (result.error === "RLS_BLOCKED") {
      setDbError("RLS_BLOCKED");
    }
    setLoading(false);
  }

  function set(key: string, value: unknown) {
    setFormData((prev: any) => ({ ...prev, [key]: value }));
  }

  const tabs: { id: SettingsTab; label: string; icon: React.ElementType }[] = [
    { id: "identity", label: "General Identity", icon: Globe },
    { id: "ai", label: "AI Configuration", icon: Bot },
    { id: "leads", label: "Lead Flow", icon: MessageSquare },
    { id: "security", label: "Security", icon: Shield },
  ];

  return (
    <div className="space-y-10">
      {/* Database error banners */}
      {dbError === "SCHEMA_MISSING" && (
        <div className="bg-red-50 border border-red-200 rounded-[2rem] p-8">
          <div className="flex items-start gap-6">
            <div className="h-12 w-12 rounded-2xl bg-red-600 text-white flex items-center justify-center shrink-0 shadow-lg">
              <Shield className="h-6 w-6" />
            </div>
            <div className="space-y-3">
              <h3 className="text-lg font-black text-red-950">Database Table Missing</h3>
              <p className="text-sm text-red-800 font-medium">Run this SQL in your Supabase SQL Editor, then refresh:</p>
              <pre className="text-[11px] font-mono bg-navy-950 text-gold-500 p-5 rounded-2xl overflow-x-auto">{`CREATE TABLE IF NOT EXISTS site_settings (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "auth_full" ON site_settings FOR ALL TO authenticated USING (true) WITH CHECK (true);`}</pre>
            </div>
          </div>
        </div>
      )}

      {dbError === "RLS_BLOCKED" && (
        <div className="bg-amber-50 border border-amber-200 rounded-[2rem] p-8">
          <div className="flex items-start gap-6">
            <div className="h-12 w-12 rounded-2xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-lg">
              <Shield className="h-6 w-6" />
            </div>
            <div className="space-y-3">
              <h3 className="text-lg font-black text-amber-950">RLS Policy Blocking Save</h3>
              <p className="text-sm text-amber-800 font-medium">The site_settings table exists but Row Level Security is blocking writes. Run this in Supabase SQL Editor:</p>
              <pre className="text-[11px] font-mono bg-navy-950 text-gold-500 p-5 rounded-2xl overflow-x-auto">{`-- Allow authenticated admins to read/write settings
CREATE POLICY "auth_full" ON site_settings
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Allow public read of SEO config (optional)
-- CREATE POLICY "anon_read" ON site_settings
--   FOR SELECT TO anon USING (true);`}</pre>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
      {/* Sidebar tabs */}
      <div className="xl:col-span-3 space-y-2">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setActiveTab(id)}
            className={cn(
              "w-full flex items-center gap-3 px-6 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all",
              activeTab === id
                ? "bg-navy-950 text-white shadow-lg"
                : "bg-white text-navy-400 hover:bg-slate-50"
            )}
          >
            <Icon className="h-4 w-4" /> {label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="xl:col-span-9 space-y-8">

        {/* ─── IDENTITY ─────────────────────────────── */}
        {activeTab === "identity" && (
          <>
            <div className="bg-white rounded-[2.5rem] border border-slate-100 p-10 shadow-sm space-y-8">
              <div className="flex items-center justify-between border-b border-slate-100 pb-8">
                <h2 className="text-xl font-black text-navy-950">Corporate Identity</h2>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Public profile</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-navy-400">Company Name</label>
                  <input
                    type="text"
                    value={formData?.name || ""}
                    onChange={(e) => set("name", e.target.value)}
                    className="w-full rounded-2xl border border-slate-100 bg-slate-50 px-6 py-4 text-sm font-bold text-navy-950 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-navy-400">Tagline</label>
                  <input
                    type="text"
                    value={formData?.tagline || ""}
                    onChange={(e) => set("tagline", e.target.value)}
                    className="w-full rounded-2xl border border-slate-100 bg-slate-50 px-6 py-4 text-sm font-bold text-navy-950 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-[2.5rem] border border-slate-100 p-10 shadow-sm space-y-8">
              <h2 className="text-xl font-black text-navy-950 border-b border-slate-100 pb-8">Contact Channels</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-green-600">
                    <Phone className="inline w-3 h-3 mr-1" /> WhatsApp
                  </label>
                  <input
                    type="text"
                    value={formData?.whatsapp || ""}
                    onChange={(e) => set("whatsapp", e.target.value)}
                    className="w-full rounded-2xl border border-slate-100 bg-slate-50 px-6 py-4 text-sm font-bold text-navy-950 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all font-mono"
                    placeholder="+81 80 3658 0510"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-navy-400">
                    <Mail className="inline w-3 h-3 mr-1" /> Sales Email
                  </label>
                  <input
                    type="email"
                    value={formData?.email || ""}
                    onChange={(e) => set("email", e.target.value)}
                    className="w-full rounded-2xl border border-slate-100 bg-slate-50 px-6 py-4 text-sm font-bold text-navy-950 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all font-mono"
                    placeholder="csd@kenkitrader.com"
                  />
                </div>
              </div>
            </div>
          </>
        )}

        {/* ─── AI CONFIGURATION ─────────────────────── */}
        {activeTab === "ai" && (
          <div className="rounded-[2.5rem] bg-navy-950 border border-white/10 p-10 space-y-10 relative overflow-hidden">
            <Bot className="absolute -bottom-10 -right-10 h-48 w-48 text-gold-500/5 rotate-12 pointer-events-none" />

            <div className="border-b border-white/10 pb-8">
              <h2 className="text-xl font-black text-white flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Bot className="h-6 w-6 text-gold-500" /> AI Intelligence Hub
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => set("ai_engine", "gemini")}
                    className={cn(
                      "px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all",
                      (formData?.ai_engine || "gemini") === "gemini" ? "bg-gold-500 text-navy-950" : "bg-white/5 text-navy-400 hover:bg-white/10"
                    )}
                  >
                    Gemini
                  </button>
                  <button
                    type="button"
                    onClick={() => set("ai_engine", "claude")}
                    className={cn(
                      "px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all",
                      formData?.ai_engine === "claude" ? "bg-orange-600 text-white" : "bg-white/5 text-navy-400 hover:bg-white/10"
                    )}
                  >
                    Claude
                  </button>
                </div>
              </h2>
              <p className="text-navy-400 text-sm mt-2">Active Engine: <span className="text-white font-bold uppercase">{(formData?.ai_engine || "gemini")}</span> — Powers analytics, SEO, and lead-gen chat.</p>
            </div>

            {/* Platform Specific Configs */}
            {(formData?.ai_engine || "gemini") === "gemini" ? (
              <div className="space-y-8 animate-in fade-in slide-in-from-left-4 duration-500">
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-widest text-navy-400 flex items-center gap-2">
                    <Key className="w-3 h-3" /> Gemini API Key
                  </label>
                  <div className="relative">
                    <input
                      type={showApiKey ? "text" : "password"}
                      value={formData?.gemini_api_key || ""}
                      onChange={(e) => set("gemini_api_key", e.target.value)}
                      placeholder="AIza..."
                      className="w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 pr-14 text-sm font-mono text-white placeholder:text-navy-500 focus:outline-none focus:ring-2 focus:ring-gold-500 transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowApiKey((v) => !v)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-navy-400 hover:text-white transition-colors"
                    >
                      {showApiKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  <p className="text-navy-500 text-xs">Get your key at <span className="text-gold-500 font-mono">aistudio.google.com</span></p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-widest text-navy-400">Fast Model (Analytics)</label>
                    <select
                      value={formData?.ai_model_fast || "gemini-3.1-flash-lite-preview"}
                      onChange={(e) => set("ai_model_fast", e.target.value)}
                      className="w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-sm font-bold text-white focus:outline-none focus:ring-2 focus:ring-gold-500 transition-all"
                    >
                      <option value="gemini-3.1-flash-lite-preview">gemini-3.1-flash-lite-preview</option>
                      <option value="gemini-2.5-flash-lite">gemini-2.5-flash-lite</option>
                    </select>
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-widest text-navy-400">Pro Model (Chat &amp; Deep Analysis)</label>
                    <select
                      value={formData?.ai_model_pro || "gemini-3.1-pro-preview"}
                      onChange={(e) => set("ai_model_pro", e.target.value)}
                      className="w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-sm font-bold text-white focus:outline-none focus:ring-2 focus:ring-gold-500 transition-all"
                    >
                      <option value="gemini-3.1-pro-preview">gemini-3.1-pro-preview</option>
                      <option value="gemini-3.1-flash-lite-preview">gemini-3.1-flash-lite-preview</option>
                    </select>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-widest text-orange-400 flex items-center gap-2">
                    <Key className="w-3 h-3" /> Anthropic Claude API Key
                  </label>
                  <div className="relative">
                    <input
                      type={showApiKey ? "text" : "password"}
                      value={formData?.claude_api_key || ""}
                      onChange={(e) => set("claude_api_key", e.target.value)}
                      placeholder="sk-ant-..."
                      className="w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 pr-14 text-sm font-mono text-white placeholder:text-navy-500 focus:outline-none focus:ring-2 focus:ring-orange-600 transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowApiKey((v) => !v)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-navy-400 hover:text-white transition-colors"
                    >
                      {showApiKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  <p className="text-navy-500 text-xs">Get your key at <span className="text-orange-500 font-mono">console.anthropic.com</span></p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-widest text-navy-400">High Speed Model</label>
                    <select
                      value={formData?.claude_model_fast || "claude-haiku-4-5"}
                      onChange={(e) => set("claude_model_fast", e.target.value)}
                      className="w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-sm font-bold text-white focus:outline-none focus:ring-2 focus:ring-orange-600 transition-all"
                    >
                      <option value="claude-haiku-4-5">claude-haiku-4-5</option>
                      <option value="claude-3-5-haiku-20241022">claude-3-5-haiku</option>
                    </select>
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-widest text-navy-400">Intelligence Model</label>
                    <select
                      value={formData?.claude_model_pro || "claude-sonnet-4-6"}
                      onChange={(e) => set("claude_model_pro", e.target.value)}
                      className="w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-sm font-bold text-white focus:outline-none focus:ring-2 focus:ring-orange-600 transition-all"
                    >
                      <option value="claude-sonnet-4-6">claude-sonnet-4-6</option>
                      <option value="claude-3-5-sonnet-20240620">claude-3-5-sonnet</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-3 pt-6 border-t border-white/5">
              <label className="text-[10px] font-black uppercase tracking-widest text-navy-400">Model Temperature (Creativity)</label>
              <input
                type="number"
                step="0.1"
                min="0"
                max="1"
                value={formData?.ai_temp || 0.7}
                onChange={(e) => set("ai_temp", parseFloat(e.target.value))}
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-sm font-mono text-white focus:outline-none focus:ring-2 focus:ring-gold-500 transition-all"
              />
              <p className="text-[9px] text-navy-500 uppercase font-black">Lower for factual extraction, higher for conversational brilliance.</p>
            </div>
          </div>
        )}

        {/* ─── LEAD FLOW ─────────────────────────────── */}
        {activeTab === "leads" && (
          <div className="bg-white rounded-[2.5rem] border border-slate-100 p-10 shadow-sm space-y-8">
            <h2 className="text-xl font-black text-navy-950 border-b border-slate-100 pb-8">Lead Notification Settings</h2>
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-navy-400">Notification Email</label>
                <input
                  type="email"
                  value={formData?.notify_email || ""}
                  onChange={(e) => set("notify_email", e.target.value)}
                  placeholder="admin@kenkitrader.com"
                  className="w-full rounded-2xl border border-slate-100 bg-slate-50 px-6 py-4 text-sm font-bold text-navy-950 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                />
                <p className="text-xs text-slate-400">Receives alerts when new inquiries are submitted.</p>
              </div>
              <div className="flex items-center gap-4 p-6 rounded-2xl bg-slate-50 border border-slate-100">
                <input
                  id="whatsapp_notify"
                  type="checkbox"
                  checked={formData?.whatsapp_notify ?? false}
                  onChange={(e) => set("whatsapp_notify", e.target.checked)}
                  className="w-4 h-4 accent-amber-500"
                />
                <label htmlFor="whatsapp_notify" className="text-sm font-bold text-navy-950">
                  Enable WhatsApp notifications for new leads
                </label>
              </div>
            </div>
          </div>
        )}

        {/* ─── SECURITY ─────────────────────────────── */}
        {activeTab === "security" && (
          <div className="bg-white rounded-[2.5rem] border border-slate-100 p-10 shadow-sm space-y-8">
            <h2 className="text-xl font-black text-navy-950 border-b border-slate-100 pb-8">Security Configuration</h2>
            <div className="p-6 rounded-2xl bg-amber-50 border border-amber-200">
              <p className="text-sm font-bold text-amber-900">Admin access is protected via Supabase Auth. Change your password through the Supabase dashboard.</p>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-navy-400">Allowed Admin Emails (one per line)</label>
              <textarea
                rows={4}
                value={formData?.allowed_emails || ""}
                onChange={(e) => set("allowed_emails", e.target.value)}
                placeholder={"admin@kenkitrader.com\ncsd@kenkitrader.com"}
                className="w-full rounded-2xl border border-slate-100 bg-slate-50 px-6 py-4 text-sm font-mono text-navy-950 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all resize-none"
              />
            </div>
          </div>
        )}

        {/* Save bar */}
        <div className="flex items-center justify-end gap-4 pt-4">
          <button
            type="button"
            onClick={() => setFormData(initialData)}
            disabled={loading}
            className="px-8 py-4 rounded-2xl bg-slate-100 text-navy-400 font-black text-xs uppercase tracking-widest hover:bg-slate-200 transition-all"
          >
            Discard
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={loading}
            className={cn(
              "px-10 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl transition-all flex items-center gap-3",
              success
                ? "bg-green-500 text-white"
                : "bg-navy-950 text-white hover:bg-gold-500 hover:text-navy-950"
            )}
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : success ? <CheckCircle className="h-4 w-4" /> : <Save className="h-4 w-4" />}
            {loading ? "Saving…" : success ? "Saved" : "Save Settings"}
          </button>
        </div>
      </div>
      </div>
    </div>
  );
}
