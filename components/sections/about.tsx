import Image from "next/image";
import { Code2, Database, Layers, Sparkles } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Card } from "@/components/ui/card";
import type { CommunityItem, Profile } from "@/lib/types";

const focus = [
  { icon: Layers, label: "Frontend", note: "TypeScript · Next.js · Shadcn UI" },
  { icon: Code2, label: "Backend", note: "Node · NestJS · Python" },
  { icon: Database, label: "Database", note: "PostgreSQL · Supabase · Mongo" },
];

export function About({
  profile,
  community,
}: {
  profile: Profile;
  community: CommunityItem[];
}) {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="About"
          title="Curious builder, full-stack mindset"
          description="I care about shipping quality work that holds up in the real world — from the pixels to the database."
        />

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-6">
            <Reveal from="right">
              <div className="relative mx-auto w-fit">
                <div
                  aria-hidden
                  className="absolute -inset-4 rounded-full bg-brand-gradient opacity-25 blur-2xl"
                />
                <div className="relative rounded-full border-2 border-border bg-card p-1.5 shadow-soft">
                  <Image
                    src="/savita-avatar.jpg"
                    alt="Savita Shepur"
                    width={675}
                    height={900}
                    sizes="288px"
                    className="h-60 w-60 rounded-full object-cover object-[50%_20%] sm:h-72 sm:w-72"
                    priority={false}
                  />
                </div>
              </div>
            </Reveal>

            <Reveal from="right">
              <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
                <div className="flex items-center gap-2 border-b border-border px-4 py-2.5">
                <span className="h-3 w-3 rounded-full bg-[hsl(0_70%_65%)]" />
                <span className="h-3 w-3 rounded-full bg-[hsl(40_80%_60%)]" />
                <span className="h-3 w-3 rounded-full bg-emerald" />
                <span className="ml-2 font-mono text-xs text-muted-foreground">
                  about.ts
                </span>
              </div>
              <div className="space-y-2.5 break-words p-5 font-mono text-sm leading-relaxed">
                <p>
                  <span className="text-accent">role</span>: {profile.title}
                </p>
                <p>
                  <span className="text-accent">location</span>:{" "}
                  {profile.location}
                </p>
                <p>
                  <span className="text-accent">currently</span>: building on
                  Supabase @ CodeSage
                </p>
                <p>
                  <span className="text-accent">focus</span>: frontend · backend ·
                  database
                </p>
                <p>
                  <span className="text-accent">status</span>:{" "}
                  <span className="text-[hsl(var(--brand-emerald))]">
                    available_for_work
                  </span>
                </p>
              </div>
            </div>
            </Reveal>
          </div>

          <div className="min-w-0 space-y-8">
            <Reveal className="space-y-5 break-words text-base leading-relaxed text-muted-foreground pretty sm:text-lg">
              <p>{profile.bio}</p>
            </Reveal>

            <div className="grid gap-3 sm:grid-cols-3">
              {focus.map((f, i) => (
                <Reveal key={f.label} index={i}>
                  <Card className="h-full p-4">
                    <f.icon className="h-5 w-5 text-primary" />
                    <p className="mt-3 font-display font-semibold text-foreground">
                      {f.label}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">{f.note}</p>
                  </Card>
                </Reveal>
              ))}
            </div>

            <Reveal>
              <div className="rounded-2xl border border-border bg-card/50 p-5 sm:p-6">
                <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <Sparkles className="h-4 w-4 text-primary" />
                  Beyond code
                </p>
                <ul className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                  {community.map((c) => (
                    <li key={c.title} className="text-sm break-words">
                      <span className="font-medium text-foreground">
                        {c.title}
                      </span>
                      <span className="block text-muted-foreground">
                        {c.description}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
