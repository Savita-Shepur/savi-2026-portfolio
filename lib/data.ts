/**
 * Typed server-side data access for public pages.
 *
 * Each fetcher reads from Supabase and falls back to the static résumé content
 * in lib/content.ts when the table is empty or the request fails. This keeps
 * the site fast and always-correct, while still letting the /admin dashboard
 * edit content live in the database.
 */

import { createSupabaseRead } from "@/lib/supabase/read";
import * as content from "@/lib/content";
import type {
  Certification,
  Education,
  Experience,
  Profile,
  Project,
  Skill,
  Stat,
} from "@/lib/types";

async function safe<T>(
  fn: (db: NonNullable<ReturnType<typeof createSupabaseRead>>) => Promise<T[]>,
  fallback: T[],
): Promise<T[]> {
  const db = createSupabaseRead();
  if (!db) return fallback;
  try {
    const rows = await fn(db);
    return rows && rows.length > 0 ? rows : fallback;
  } catch {
    return fallback;
  }
}

export async function getProfile(): Promise<Profile> {
  const db = createSupabaseRead();
  if (!db) return content.profile;
  try {
    const { data } = await db
      .from("profiles")
      .select("*")
      .limit(1)
      .maybeSingle();
    return (data as Profile | null) ?? content.profile;
  } catch {
    return content.profile;
  }
}

export async function getStats(): Promise<Stat[]> {
  return safe<Stat>(
    async (db) =>
      (
        await db.from("stats").select("*").order("order_index")
      ).data as Stat[],
    content.stats,
  );
}

export async function getSkills(): Promise<Skill[]> {
  return safe<Skill>(
    async (db) =>
      (
        await db.from("skills").select("*").order("order_index")
      ).data as Skill[],
    content.skills,
  );
}

export async function getExperiences(): Promise<Experience[]> {
  return safe<Experience>(
    async (db) =>
      (
        await db.from("experience").select("*").order("order_index")
      ).data as Experience[],
    content.experiences,
  );
}

export async function getProjects(): Promise<Project[]> {
  return safe<Project>(
    async (db) =>
      (
        await db.from("projects").select("*").order("order_index")
      ).data as Project[],
    content.projects,
  );
}

export async function getProject(slug: string): Promise<Project | null> {
  const projects = await getProjects();
  return projects.find((p) => p.slug === slug) ?? null;
}

export async function getEducation(): Promise<Education[]> {
  return safe<Education>(
    async (db) =>
      (
        await db.from("education").select("*").order("order_index")
      ).data as Education[],
    content.education,
  );
}

export async function getCertifications(): Promise<Certification[]> {
  return safe<Certification>(
    async (db) =>
      (
        await db.from("certifications").select("*").order("order_index")
      ).data as Certification[],
    content.certifications,
  );
}
