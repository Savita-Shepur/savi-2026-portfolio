-- ============================================================================
-- Savita Shepur — Portfolio schema (clean rebuild)
-- Run this in the Supabase SQL editor (or via the Supabase MCP / CLI).
-- Idempotent: drops and recreates the portfolio tables. Does NOT touch auth.
-- ============================================================================

-- Reset (portfolio tables only) ------------------------------------------------
drop table if exists public.contact_messages cascade;
drop table if exists public.certifications cascade;
drop table if exists public.education cascade;
drop table if exists public.projects cascade;
drop table if exists public.experience cascade;
drop table if exists public.skills cascade;
drop table if exists public.stats cascade;
drop table if exists public.profiles cascade;
-- Legacy tables from the previous version, if present.
drop table if exists public.portfolio_likes cascade;

-- updated_at trigger helper ----------------------------------------------------
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- Admin predicate --------------------------------------------------------------
-- The single owner. Change this email to your admin login email, and keep it in
-- sync with the ADMIN_EMAIL env var used by the app's middleware/layout.
-- IMPORTANT: also disable public email signups in Supabase
-- (Dashboard → Authentication → Providers → Email → "Enable signups" = off),
-- otherwise anyone could self-register; this predicate then keeps them out of writes.
create or replace function public.is_admin()
returns boolean language sql stable as $$
  select coalesce(auth.jwt() ->> 'email', '') = 'savitashepur@gmail.com';
$$;

-- Profile (single row) ---------------------------------------------------------
create table public.profiles (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  title text not null,
  tagline text,
  bio text,
  email text not null,
  phone text,
  location text,
  github_url text,
  linkedin_url text,
  resume_url text,
  available_for_work boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Stats ------------------------------------------------------------------------
create table public.stats (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  value text not null,
  order_index integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Skills -----------------------------------------------------------------------
create table public.skills (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null check (category in ('frontend','backend','database','tools')),
  order_index integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Experience -------------------------------------------------------------------
create table public.experience (
  id uuid primary key default gen_random_uuid(),
  position text not null,
  company text not null,
  company_url text,
  location text,
  start_date date not null,
  end_date date,
  is_current boolean not null default false,
  description text[] not null default '{}',
  technologies text[] not null default '{}',
  order_index integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Projects ---------------------------------------------------------------------
create table public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  tagline text,
  problem text,
  solution text,
  outcome text,
  highlights text[] not null default '{}',
  technologies text[] not null default '{}',
  category text not null default 'Full Stack',
  image_url text,
  demo_url text,
  github_url text,
  featured boolean not null default false,
  order_index integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Education --------------------------------------------------------------------
create table public.education (
  id uuid primary key default gen_random_uuid(),
  degree text not null,
  institution text not null,
  location text,
  end_date date,
  grade text,
  order_index integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Certifications ---------------------------------------------------------------
create table public.certifications (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  issuer text not null,
  ongoing boolean not null default false,
  credential_url text,
  image_url text,
  order_index integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Contact messages -------------------------------------------------------------
create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  read boolean not null default false,
  created_at timestamptz not null default now()
);

-- updated_at triggers ----------------------------------------------------------
create trigger trg_profiles_updated before update on public.profiles
  for each row execute function public.set_updated_at();
create trigger trg_stats_updated before update on public.stats
  for each row execute function public.set_updated_at();
create trigger trg_skills_updated before update on public.skills
  for each row execute function public.set_updated_at();
create trigger trg_experience_updated before update on public.experience
  for each row execute function public.set_updated_at();
create trigger trg_projects_updated before update on public.projects
  for each row execute function public.set_updated_at();
create trigger trg_education_updated before update on public.education
  for each row execute function public.set_updated_at();
create trigger trg_certifications_updated before update on public.certifications
  for each row execute function public.set_updated_at();

-- ============================================================================
-- Row Level Security
--   Public read on content; authenticated full write.
--   Contact messages: anyone may INSERT (WITH CHECK), only auth may read/manage.
-- ============================================================================
alter table public.profiles enable row level security;
alter table public.stats enable row level security;
alter table public.skills enable row level security;
alter table public.experience enable row level security;
alter table public.projects enable row level security;
alter table public.education enable row level security;
alter table public.certifications enable row level security;
alter table public.contact_messages enable row level security;

-- Public read + authenticated write for content tables
do $$
declare t text;
begin
  foreach t in array array['profiles','stats','skills','experience','projects','education','certifications']
  loop
    -- Public can read content; only the admin may write.
    execute format('create policy "public_read" on public.%I for select using (true);', t);
    execute format('create policy "admin_insert" on public.%I for insert to authenticated with check (public.is_admin());', t);
    execute format('create policy "admin_update" on public.%I for update to authenticated using (public.is_admin()) with check (public.is_admin());', t);
    execute format('create policy "admin_delete" on public.%I for delete to authenticated using (public.is_admin());', t);
  end loop;
end $$;

-- Contact messages policies
-- Anyone may submit a message, but the row must pass basic validation at the DB
-- (so spammers can't POST junk straight to the REST endpoint). Only the admin reads/manages.
create policy "anyone_insert_message" on public.contact_messages
  for insert
  with check (
    char_length(name) between 2 and 80
    and char_length(message) between 10 and 2000
    and char_length(email) <= 160
    and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  );
create policy "admin_read_messages" on public.contact_messages
  for select to authenticated using (public.is_admin());
create policy "admin_update_messages" on public.contact_messages
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin_delete_messages" on public.contact_messages
  for delete to authenticated using (public.is_admin());
