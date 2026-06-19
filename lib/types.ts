/**
 * Database row types — mirror the Supabase schema in
 * supabase/migrations/0001_init.sql. Public pages read these via lib/data.ts,
 * which falls back to the static content in lib/content.ts when the DB is
 * empty or unreachable, so the site always renders correct résumé content.
 */

export type SkillCategory = "frontend" | "backend" | "database" | "tools";

export interface Profile {
  full_name: string;
  title: string;
  tagline: string;
  bio: string;
  email: string;
  phone: string | null;
  location: string;
  github_url: string;
  linkedin_url: string | null;
  resume_url: string;
  available_for_work: boolean;
}

export interface Stat {
  label: string;
  value: string;
  order_index: number;
}

export interface Skill {
  id?: string;
  name: string;
  category: SkillCategory;
  order_index: number;
}

export interface Experience {
  id?: string;
  position: string;
  company: string;
  company_url: string | null;
  location: string | null;
  start_date: string; // ISO date
  end_date: string | null;
  is_current: boolean;
  description: string[];
  technologies: string[];
  order_index: number;
}

export interface Project {
  id?: string;
  slug: string;
  title: string;
  tagline: string;
  problem: string;
  solution: string;
  outcome: string;
  highlights: string[];
  technologies: string[];
  category: string;
  image_url: string | null;
  demo_url: string | null;
  github_url: string | null;
  featured: boolean;
  order_index: number;
}

export interface Education {
  id?: string;
  degree: string;
  institution: string;
  location: string | null;
  end_date: string | null;
  grade: string | null;
  order_index: number;
}

export interface Certification {
  id?: string;
  title: string;
  issuer: string;
  ongoing: boolean;
  credential_url: string | null;
  image_url: string | null;
  order_index: number;
}

export interface CommunityItem {
  title: string;
  description: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  read: boolean;
  created_at: string;
}
