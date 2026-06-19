"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Download, Sparkles } from "lucide-react";
import { SiGithub } from "react-icons/si";

import { Button } from "@/components/ui/button";
import type { Profile, Stat } from "@/lib/types";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero({ profile, stats }: { profile: Profile; stats: Stat[] }) {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduce ? 0 : 0.09, delayChildren: 0.05 },
    },
  };
  const item = {
    hidden: { opacity: 0, y: reduce ? 0 : 18 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
  };

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-36"
    >
      {/* Programmer-vibe background: indigo aura + faint code watermark */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[-8%] top-[-12%] h-[460px] w-[620px] rounded-full bg-[radial-gradient(closest-side,hsl(var(--brand-amber)/0.18),transparent)] blur-3xl" />
        <div className="absolute right-[2%] top-[20%] h-[360px] w-[360px] rounded-full bg-[radial-gradient(closest-side,hsl(var(--brand-coral)/0.14),transparent)] blur-3xl" />
        <pre className="absolute right-2 top-24 hidden select-none font-mono text-[0.7rem] leading-relaxed text-foreground/[0.04] lg:block">
{`const engineer = {
  name: "Savita Shepur",
  stack: ["TypeScript", "Next.js",
          "Node", "Supabase"],
  shipsQualityWork: true,
};

while (curious) {
  learn(); build(); ship();
}`}
        </pre>
      </div>

      <div className="container">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          {/* LEFT — intro */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="flex flex-col items-start text-left"
          >
            {profile.available_for_work ? (
              <motion.div variants={item}>
                <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-border bg-card/60 px-3.5 py-1.5 text-xs text-muted-foreground backdrop-blur sm:text-sm">
                  <span className="relative flex h-2 w-2 flex-shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald" />
                  </span>
                  Available for work · {profile.location}
                </span>
              </motion.div>
            ) : null}

            <motion.p
              variants={item}
              className="mt-6 font-mono text-sm text-muted-foreground"
            >
              <span className="text-accent">~/savita</span> $ whoami
            </motion.p>

            <motion.h1
              variants={item}
              className="mt-2 break-words font-display text-4xl font-bold leading-[1.05] tracking-tight balance sm:text-5xl md:text-6xl"
            >
              {profile.full_name.split(" ")[0]}{" "}
              <span className="text-gradient">
                {profile.full_name.split(" ").slice(1).join(" ")}
              </span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-3 inline-flex items-center gap-2 font-mono text-sm font-semibold uppercase tracking-[0.2em] text-accent"
            >
              <Sparkles className="h-4 w-4" />
              {profile.title}
            </motion.p>

            <motion.p
              variants={item}
              className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground pretty"
            >
              {profile.tagline}
            </motion.p>

            <motion.div
              variants={item}
              className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap"
            >
              <Button asChild size="lg" variant="brand" className="w-full sm:w-auto">
                <a href="#projects">
                  View my work
                  <ArrowDownRight className="h-4 w-4" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
                <a href={profile.resume_url} download>
                  <Download className="h-4 w-4" />
                  Download résumé
                </a>
              </Button>
              <Button asChild size="lg" variant="ghost" className="w-full sm:w-auto">
                <a href={profile.github_url} target="_blank" rel="noopener noreferrer">
                  <SiGithub className="h-4 w-4" />
                  GitHub
                </a>
              </Button>
            </motion.div>
          </motion.div>

          {/* RIGHT — coder illustration framed as a code editor */}
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.15 }}
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            <div
              aria-hidden
              className="absolute -inset-6 rounded-[2rem] bg-[radial-gradient(closest-side,hsl(var(--brand-amber)/0.25),transparent)] blur-2xl"
            />
            <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
              {/* editor chrome */}
              <div className="flex items-center gap-2 border-b border-border px-4 py-2.5">
                <span className="h-3 w-3 rounded-full bg-[hsl(0_70%_65%)]" />
                <span className="h-3 w-3 rounded-full bg-[hsl(40_80%_60%)]" />
                <span className="h-3 w-3 rounded-full bg-emerald" />
                <span className="ml-2 font-mono text-xs text-muted-foreground">
                  savita.tsx
                </span>
              </div>
              <div className="relative">
                <Image
                  src="/portfolio-character.jpeg"
                  alt="Illustration of Savita Shepur coding"
                  width={720}
                  height={560}
                  priority
                  sizes="(max-width: 1024px) 90vw, 480px"
                  className="h-auto w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card/40 to-transparent" />
              </div>
            </div>

            {/* floating mono chip */}
            <div className="absolute -bottom-4 left-4 rounded-xl border border-border bg-card/95 px-3.5 py-2 font-mono text-xs shadow-soft backdrop-blur">
              <span className="text-accent">const</span> role ={" "}
              <span className="text-[hsl(var(--brand-emerald))]">
                &quot;Full Stack&quot;
              </span>
            </div>
          </motion.div>
        </div>

        {/* Stat strip */}
        <motion.dl
          variants={container}
          initial="hidden"
          animate="show"
          className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-4"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={item}
              className="flex min-w-0 flex-col-reverse items-center gap-1 bg-card px-3 py-6 text-center sm:px-4"
            >
              <dt className="max-w-full break-words text-xs uppercase tracking-wide text-muted-foreground">
                {stat.label}
              </dt>
              <dd className="font-display text-2xl font-bold text-foreground sm:text-3xl">
                {stat.value}
              </dd>
            </motion.div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
