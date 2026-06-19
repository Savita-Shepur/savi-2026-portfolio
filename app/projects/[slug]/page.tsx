import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ExternalLink, Lightbulb, Target, Trophy } from "lucide-react";
import { SiGithub } from "react-icons/si";

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { FloatingDock } from "@/components/floating-dock";
import { Reveal } from "@/components/motion/reveal";
import { ProjectCover } from "@/components/project-cover";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getProfile, getProject, getProjects } from "@/lib/data";
import { projects as staticProjects } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export const revalidate = 300;

export function generateStaticParams() {
  return staticProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.title,
    description: project.tagline,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.title} — ${siteConfig.name}`,
      description: project.tagline,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — ${siteConfig.name}`,
      description: project.tagline,
    },
  };
}

const blocks = [
  { key: "problem" as const, icon: Target, label: "The problem" },
  { key: "solution" as const, icon: Lightbulb, label: "The solution" },
  { key: "outcome" as const, icon: Trophy, label: "The outcome" },
];

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [project, profile, allProjects] = await Promise.all([
    getProject(slug),
    getProfile(),
    getProjects(),
  ]);

  if (!project) notFound();

  const others = allProjects.filter((p) => p.slug !== project.slug).slice(0, 2);

  return (
    <>
      <Navbar profile={profile} />
      <main id="main" tabIndex={-1} className="pt-28 outline-none">
        <article className="container max-w-4xl pb-12">
          <Reveal>
            <Button asChild variant="ghost" size="sm" className="mb-8 -ml-2">
              <Link href="/#projects">
                <ArrowLeft className="h-4 w-4" />
                Back to work
              </Link>
            </Button>
          </Reveal>

          <Reveal>
            <Badge variant="default">{project.category}</Badge>
            <h1 className="mt-4 font-display text-3xl font-bold tracking-tight balance break-words sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-3 text-base text-muted-foreground pretty break-words sm:text-lg">
              {project.tagline}
            </p>
          </Reveal>

          <Reveal className="mt-6 flex flex-wrap items-center gap-3">
            {project.demo_url ? (
              <Button asChild variant="brand" size="sm">
                <a href={project.demo_url} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-4 w-4" />
                  Live demo
                </a>
              </Button>
            ) : null}
            {project.github_url ? (
              <Button asChild variant="outline" size="sm">
                <a
                  href={project.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <SiGithub className="h-4 w-4" />
                  View code
                </a>
              </Button>
            ) : null}
          </Reveal>

          <Reveal className="mt-8 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <Badge key={tech} variant="secondary" className="font-mono">
                {tech}
              </Badge>
            ))}
          </Reveal>

          <Reveal className="mt-10 overflow-hidden rounded-2xl border border-border shadow-soft">
            <ProjectCover
              title={project.title}
              category={project.category}
              index={project.order_index}
              techCount={project.technologies.length}
              imageUrl={project.image_url}
              className="aspect-[2.6/1]"
              priority
            />
          </Reveal>

          <div className="mt-8 space-y-5">
            {blocks
              .filter((block) => (project[block.key] ?? "").trim().length > 0)
              .map((block, i) => (
              <Reveal key={block.key} index={i}>
                <Card className="p-6 sm:p-7">
                  <h2 className="flex items-center gap-2 font-display text-lg font-semibold">
                    <block.icon className="h-5 w-5 text-primary" />
                    {block.label}
                  </h2>
                  <p className="mt-3 leading-relaxed text-muted-foreground pretty break-words">
                    {project[block.key]}
                  </p>
                </Card>
              </Reveal>
            ))}

            {project.highlights.length > 0 ? (
              <Reveal>
                <Card className="p-6 sm:p-7">
                  <h2 className="font-display text-lg font-semibold">Highlights</h2>
                  <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    {project.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex min-w-0 gap-2.5 text-sm leading-relaxed text-muted-foreground"
                      >
                        <span
                          aria-hidden
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gradient"
                        />
                        <span className="min-w-0 break-words">{h}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </Reveal>
            ) : null}
          </div>

          {others.length > 0 ? (
            <div className="mt-16">
              <h2 className="mb-5 font-display text-xl font-semibold">
                More projects
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {others.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/projects/${p.slug}`}
                    className="group rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/40"
                  >
                    <Badge variant="muted">{p.category}</Badge>
                    <h3 className="mt-3 font-display font-semibold transition-colors break-words group-hover:text-primary">
                      {p.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground break-words">
                      {p.tagline}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
        </article>
      </main>
      <Footer profile={profile} />
      <FloatingDock />
    </>
  );
}
