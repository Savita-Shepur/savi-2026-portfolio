import Link from "next/link";
import {
  Award,
  Briefcase,
  ExternalLink,
  FolderKanban,
  GraduationCap,
  Mail,
  User,
  Wrench,
} from "lucide-react";

import { createSupabaseServer } from "@/lib/supabase/server";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChangePassword } from "@/components/admin/change-password";

async function countOf(
  supabase: Awaited<ReturnType<typeof createSupabaseServer>>,
  table: string,
  filter?: { column: string; value: unknown },
) {
  let query = supabase.from(table).select("*", { count: "exact", head: true });
  if (filter) query = query.eq(filter.column, filter.value);
  const { count } = await query;
  return count ?? 0;
}

const cards = [
  { href: "/admin/profile", label: "Profile", icon: User, table: null },
  { href: "/admin/skills", label: "Skills", icon: Wrench, table: "skills" },
  { href: "/admin/projects", label: "Projects", icon: FolderKanban, table: "projects" },
  { href: "/admin/experience", label: "Experience", icon: Briefcase, table: "experience" },
  { href: "/admin/education", label: "Education", icon: GraduationCap, table: "education" },
  { href: "/admin/certifications", label: "Certifications", icon: Award, table: "certifications" },
] as const;

export default async function AdminDashboard() {
  const supabase = await createSupabaseServer();

  const counts: Record<string, number> = {};
  await Promise.all(
    cards
      .filter((c) => c.table)
      .map(async (c) => {
        counts[c.table as string] = await countOf(supabase, c.table as string);
      }),
  );
  const unread = await countOf(supabase, "contact_messages", {
    column: "read",
    value: false,
  });

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage every section of your portfolio.
          </p>
        </div>
        <Button asChild variant="outline">
          <Link href="/" target="_blank">
            <ExternalLink className="h-4 w-4" />
            View live site
          </Link>
        </Button>
      </div>

      <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <Link key={c.href} href={c.href}>
            <Card className="flex h-full items-center gap-4 p-5 transition-all hover:-translate-y-0.5 hover:border-primary/40">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <c.icon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display font-semibold">{c.label}</p>
                {c.table ? (
                  <p className="text-sm text-muted-foreground">
                    {counts[c.table] ?? 0} item
                    {counts[c.table] === 1 ? "" : "s"}
                  </p>
                ) : (
                  <p className="text-sm text-muted-foreground">Headline details</p>
                )}
              </div>
            </Card>
          </Link>
        ))}

        <Link href="/admin/messages">
          <Card className="flex h-full items-center gap-4 p-5 transition-all hover:-translate-y-0.5 hover:border-primary/40">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Mail className="h-5 w-5" />
            </span>
            <div>
              <p className="flex items-center gap-2 font-display font-semibold">
                Messages
                {unread > 0 ? <Badge variant="coral">{unread}</Badge> : null}
              </p>
              <p className="text-sm text-muted-foreground">
                {unread > 0 ? `${unread} unread` : "All caught up"}
              </p>
            </div>
          </Card>
        </Link>
      </div>

      <ChangePassword />
    </div>
  );
}
