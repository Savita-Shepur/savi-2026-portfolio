import { redirect } from "next/navigation";
import type { Metadata } from "next";

import { createSupabaseServer } from "@/lib/supabase/server";
import { AdminShell } from "@/components/admin/admin-shell";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createSupabaseServer();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Defense in depth — middleware also gates, but never trust a single layer.
  // Only the configured admin email may enter; fail closed if it isn't set.
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const isAdmin =
    !!user &&
    !!adminEmail &&
    user.email?.trim().toLowerCase() === adminEmail;
  if (!isAdmin) redirect("/login");

  return <AdminShell email={user!.email ?? "admin"}>{children}</AdminShell>;
}
