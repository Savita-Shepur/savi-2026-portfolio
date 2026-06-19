import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { SiGithub } from "react-icons/si";

import { navLinks } from "@/lib/site";
import type { Profile } from "@/lib/types";

export function Footer({ profile }: { profile: Profile }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-card/40">
      <div className="container grid gap-10 py-10 sm:py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-3">
          <Link href="/#top" className="font-display text-lg font-semibold">
            {profile.full_name}
            <span className="text-accent">.</span>
          </Link>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground pretty">
            {profile.title} building scalable, real-world web applications. Open
            to opportunities and collaborations.
          </p>
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 shrink-0 text-primary" />
            <span className="min-w-0 break-words">{profile.location}</span>
          </p>
        </div>

        <nav aria-label="Footer">
          <h3 className="mb-3 text-sm font-semibold text-foreground">Explore</h3>
          <ul className="space-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="mb-3 text-sm font-semibold text-foreground">Connect</h3>
          <ul className="space-y-2">
            <li>
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-2 py-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <Mail className="h-4 w-4 shrink-0 text-primary" />
                <span className="min-w-0 break-all">{profile.email}</span>
              </a>
            </li>
            <li>
              <a
                href={profile.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 py-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <SiGithub className="h-4 w-4 shrink-0 text-primary" />
                <span className="min-w-0 break-all">github.com/Savita-Shepur</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container flex flex-col items-center justify-between gap-2 py-6 text-center text-xs text-muted-foreground sm:flex-row sm:text-left">
          <p className="break-words">
            © {year} {profile.full_name}. All rights reserved.
          </p>
          <Link
            href="/login"
            title="Site owner login"
            className="py-1 text-muted-foreground/70 transition-colors hover:text-foreground"
          >
            Admin login
          </Link>
        </div>
      </div>
    </footer>
  );
}
