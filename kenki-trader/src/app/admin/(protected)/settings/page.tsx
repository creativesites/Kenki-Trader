import type { Metadata } from "next";
import { Settings } from "lucide-react";
import { COMPANY } from "@/lib/constants";
import { SettingsForm } from "@/components/admin/SettingsForm";
import { getSiteSettings } from "@/actions/admin/settings";

export const metadata: Metadata = {
  title: "Integrated Site Settings — Kenki Trader Admin",
  robots: { index: false, follow: false },
};

export default async function SettingsPage() {
  // Try to load from DB, fallback to constants
  const dbConfig = await getSiteSettings("global_config");
  
  const initialData = dbConfig || {
    name: COMPANY.name,
    tagline: COMPANY.tagline,
    email: COMPANY.email,
    whatsapp: COMPANY.whatsapp,
    ai_model: "gemini-1.5-flash",
    ai_temp: 0.7,
  };

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-black text-navy-950 flex items-center gap-4">
           <Settings className="h-8 w-8 text-gold-500" />
           Global Site Settings
        </h1>
        <p className="text-gray-500 text-sm mt-1 font-medium">Manage corporate identity, communication channels, and AI performance.</p>
      </div>

      <SettingsForm initialData={initialData} />
    </div>
  );
}
