import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

/**
 * Admin layout — server-side auth double-check.
 *
 * WHY check auth here AND in middleware:
 * Middleware runs at the edge and handles 99% of cases.
 * This layout check is the security guarantee — direct fetch calls and
 * edge-case middleware misses cannot bypass a server component auth check.
 * Defense-in-depth: both layers must be compromised to access admin data.
 */
export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <AdminSidebar userEmail={user.email ?? ""} />

      <main
        id="admin-content"
        className="flex-1 min-w-0 ml-0 lg:ml-64"
      >
        <div className="p-6 lg:p-8 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
