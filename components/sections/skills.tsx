import { Database, Layers, Server, Wrench } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { skillGroups, strengths } from "@/lib/content";
import type { Skill, SkillCategory } from "@/lib/types";

const groupMeta: Record<
  SkillCategory,
  { icon: typeof Layers; blurb: string }
> = {
  frontend: { icon: Layers, blurb: "Interfaces that feel fast and considered" },
  backend: { icon: Server, blurb: "APIs, services, and business logic" },
  database: { icon: Database, blurb: "Modeling and querying real data" },
  tools: { icon: Wrench, blurb: "How I build, ship, and accelerate" },
};

export function Skills({ skills }: { skills: Skill[] }) {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Skills"
          title="A toolkit across the whole stack"
          description="Grouped by where it lives in the stack — frontend to tooling."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {skillGroups.map((group, i) => {
            const items = skills.filter((s) => s.category === group.key);
            if (items.length === 0) return null;
            const Meta = groupMeta[group.key];
            return (
              <Reveal key={group.key} index={i} className="h-full">
                <Card className="group h-full transition-colors hover:border-primary/40">
                  <CardHeader className="p-5 sm:p-6">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <Meta.icon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <CardTitle className="text-lg">{group.label}</CardTitle>
                        <p className="text-xs text-muted-foreground">
                          {Meta.blurb}
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-5 pt-0 sm:p-6 sm:pt-0">
                    <ul className="flex flex-wrap gap-2">
                      {items.map((skill) => (
                        <li key={skill.name}>
                          <Badge
                            variant="secondary"
                            className="gap-1.5 px-3 py-1.5 text-[0.8rem] font-medium transition-colors hover:bg-primary/10 hover:text-primary"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-brand-gradient" />
                            {skill.name}
                          </Badge>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-2xl border border-border bg-card/50 px-4 py-3.5 sm:px-5 sm:py-4">
          <span className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
            Core strengths
          </span>
          {strengths.map((s) => (
            <Badge key={s} variant="outline" className="font-medium">
              {s}
            </Badge>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
