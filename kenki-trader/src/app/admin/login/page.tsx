import type { Metadata } from "next";
import { LoginForm } from "@/components/admin/LoginForm";

export const metadata: Metadata = {
  title: "Admin Login — Kenki Trader",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <div className="min-h-screen bg-navy-950 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <span className="text-2xl font-bold">
            <span className="text-amber-500">KENKI</span>
            <span className="text-white"> TRADER</span>
          </span>
          <p className="text-navy-300 text-sm mt-2">Admin Dashboard</p>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-xl">
          <h1 className="text-lg font-bold text-navy-950 mb-6">Sign in to continue</h1>
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
