"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Star } from "lucide-react";
import { SiGithub } from "react-icons/si";

import { SectionHeading } from "@/components/section-heading";
import { ProjectCover } from "@/components/project-cover";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/types";

export function Projects({ projects }: { projects: Project[] }) {
  const reduce = useReducedMotion();
  const categories = React.useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.category)))],
    [projects],
  );
  const [active, setActive] = React.useState("All");

  const visible = React.useMemo(
    () =>
      active === "All"
        ? projects
        : projects.filter((p) => p.category === active),
    [active, projects],
  );

  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects with a problem and an outcome"
          description="A mix of full-stack products and focused frontend builds. Open any card for the full case study."
        />

        {/* Filters */}
        <div
          className="mt-8 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter projects by category"
        >
          {categories.map((cat) => {
            const selected = active === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={selected}
                onClick={() => setActive(cat)}
                className={cn(
                  "inline-flex min-h-[2.75rem] items-center rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
                  selected
                    ? "border-transparent bg-primary text-primary-foreground"
                    : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground",
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>
        <p className="sr-only" role="status" aria-live="polite">
          Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
          {active === "All" ? "" : ` in ${active}`}
        </p>

        {/* Grid */}
        <motion.ul layout className="mt-10 grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <motion.li
                key={project.slug}
                layout={!reduce}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProjectCard project={project} featured={project.featured} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  featured,
}: {
  project: Project;
  featured: boolean;
}) {
  const techShown = project.technologies.slice(0, 5);
  const techRest = project.technologies.length - techShown.length;

  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-glow">
      <ProjectCover
        title={project.title}
        category={project.category}
        index={project.order_index}
        techCount={project.technologies.length}
        imageUrl={project.image_url}
        className="aspect-[16/10]"
      />
      {featured ? (
        <span className="absolute right-3 top-3 z-10 inline-flex items-center gap-1 rounded-full bg-background/85 px-2.5 py-1 text-xs font-semibold text-primary shadow-soft backdrop-blur">
          <Star className="h-3.5 w-3.5 fill-current" />
          Featured
        </span>
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-lg font-semibold tracking-tight break-words sm:text-xl">
          <Link
            href={`/projects/${project.slug}`}
            className="after:absolute after:inset-0 focus-visible:outline-none"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-1.5 text-sm font-medium text-accent break-words">{project.tagline}</p>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground break-words">
          {project.solution}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {techShown.map((tech) => (
            <Badge key={tech} variant="outline" className="font-mono text-[0.7rem]">
              {tech}
            </Badge>
          ))}
          {techRest > 0 ? (
            <Badge variant="muted" className="font-mono text-[0.7rem]">
              +{techRest}
            </Badge>
          ) : null}
        </div>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-4">
          {project.demo_url ? (
            <a
              href={project.demo_url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${project.title} website`}
              className="relative z-10 inline-flex min-w-0 items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-accent"
            >
              View site
              <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground">
              Case study
              <ArrowUpRight className="h-4 w-4" />
            </span>
          )}
          {project.github_url ? (
            <a
              href={project.github_url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} source on GitHub`}
              className="relative z-10 rounded-full p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <SiGithub className="h-4 w-4" />
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}
