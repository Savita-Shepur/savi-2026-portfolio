"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Award,
  Briefcase,
  FolderKanban,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Mail,
  User,
  Wrench,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/components/mode-toggle";
import { cn } from "@/lib/utils";

const items = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/profile", label: "Profile", icon: User },
  { href: "/admin/skills", label: "Skills", icon: Wrench },
  { href: "/admin/projects", label: "Projects", icon: FolderKanban },
  { href: "/admin/experience", label: "Experience", icon: Briefcase },
  { href: "/admin/education", label: "Education", icon: GraduationCap },
  { href: "/admin/certifications", label: "Certifications", icon: Award },
  { href: "/admin/messages", label: "Messages", icon: Mail },
];

export function AdminShell({
  email,
  children,
}: {
  email: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  async function signOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.replace("/login");
    router.refresh();
  }

  return (
    <div className="min-h-dvh md:grid md:grid-cols-[260px_1fr]">
      {/* Sidebar */}
      <aside className="border-b border-border bg-card/40 md:border-b-0 md:border-r">
        <div className="flex items-center justify-between gap-2 p-4 sm:p-5">
          <Link
            href="/"
            className="min-w-0 truncate font-display text-lg font-semibold"
          >
            savita<span className="text-accent">.</span>{" "}
            <span className="text-sm font-normal text-muted-foreground">
              / admin
            </span>
          </Link>
          <ModeToggle />
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-3 md:flex-col md:overflow-visible">
          {items.map((item) => {
            const active = item.exact
              ? pathname === item.href
              : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="hidden border-t border-border p-4 md:block">
          <p className="truncate text-xs text-muted-foreground" title={email}>
            {email}
          </p>
          <Button
            variant="outline"
            size="sm"
            className="mt-2 w-full"
            onClick={signOut}
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </Button>
        </div>
      </aside>

      {/* Content */}
      <div className="flex min-w-0 flex-col">
        <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3 sm:px-5 md:hidden">
          <span className="min-w-0 truncate text-xs text-muted-foreground">
            {email}
          </span>
          <Button
            variant="outline"
            size="sm"
            className="shrink-0"
            onClick={signOut}
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </Button>
        </div>
        <main id="main" tabIndex={-1} className="flex-1 p-5 outline-none sm:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
