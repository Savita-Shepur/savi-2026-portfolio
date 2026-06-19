import { Briefcase, MapPin } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { formatDateRange } from "@/lib/utils";
import type { Experience as ExperienceRow } from "@/lib/types";

export function Experience({
  experiences,
}: {
  experiences: ExperienceRow[];
}) {
  return (
    <section id="experience" className="section bg-card/30">
      <div className="container">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've been building"
          description="From web-development internships to full-stack engineering on production products."
        />

        <ol className="mt-12 space-y-8 border-l border-border pl-5 sm:pl-8">
          {experiences.map((exp, i) => (
            <li key={`${exp.company}-${exp.position}`} className="relative">
              <span
                aria-hidden
                className="absolute -left-[31px] top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-background bg-brand-gradient sm:-left-[39px]"
              />
              <Reveal index={i}>
                <div className="rounded-2xl border border-border bg-card p-4 shadow-soft transition-colors hover:border-primary/40 sm:p-6">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                      <h3 className="flex items-center gap-2 font-display text-base font-semibold text-foreground sm:text-lg">
                        <Briefcase className="h-4 w-4 shrink-0 text-primary" />
                        <span className="min-w-0 break-words">{exp.position}</span>
                      </h3>
                      <p className="mt-0.5 break-words text-sm font-medium text-primary">
                        {exp.company}
                      </p>
                    </div>
                    <div className="flex shrink-0 flex-col items-start gap-1 sm:items-end">
                      <span className="inline-flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground">
                        {formatDateRange(
                          exp.start_date,
                          exp.end_date,
                          exp.is_current,
                        )}
                        {exp.is_current ? (
                          <Badge variant="emerald" className="px-2 py-0">
                            Current
                          </Badge>
                        ) : null}
                      </span>
                      {exp.location ? (
                        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                          <MapPin className="h-3 w-3 shrink-0" />
                          <span className="break-words">{exp.location}</span>
                        </span>
                      ) : null}
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2">
                    {exp.description.map((line, j) => (
                      <li
                        key={j}
                        className="flex gap-2.5 break-words text-sm leading-relaxed text-muted-foreground"
                      >
                        <span
                          aria-hidden
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60"
                        />
                        {line}
                      </li>
                    ))}
                  </ul>

                  {exp.technologies.length > 0 ? (
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {exp.technologies.map((tech) => (
                        <Badge key={tech} variant="outline" className="font-mono">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  ) : null}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
