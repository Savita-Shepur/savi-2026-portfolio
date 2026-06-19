# Savita Shepur — Portfolio

A modern, premium portfolio for **Savita Shepur, Full Stack Engineer** (Pune, India).
Fully responsive, accessible, SEO-ready, and dynamically editable through a protected
admin dashboard — with a graceful static fallback so the site is always correct even
without a database connection.

**Design direction:** _Fresh Coder_ — a cool deep-slate canvas with a living color
ambiance and vivid **cyan / violet / emerald** accents, mono `//` section labels,
Space Grotesk display type, light + dark themes.

---

## Tech stack

| Layer | Choice |
|---|---|
| Framework | **Next.js 16** (App Router, RSC) + **TypeScript** |
| Styling | **Tailwind CSS 3** + **Shadcn UI** (Radix) + design tokens |
| Animation | **Framer Motion** (reduced-motion aware) |
| Backend | **Supabase** — Postgres + Auth + RLS |
| Forms/UX | Server Actions + **Sonner** toasts |
| Tooling | ESLint, Prettier (+ tailwind plugin) |

## Features

- **Single-page experience** — Hero, About (+ community), Skills, Experience timeline,
  filterable Projects, Education & Certifications, Contact.
- **Project case studies** — each project has its own page at `/projects/[slug]`
  (problem → solution → outcome → highlights).
- **Light/dark** theme toggle (next-themes), defaults to dark.
- **Working contact form** → saves to Supabase, readable in the admin inbox.
- **Protected `/admin`** — full CRUD over profile, skills, projects, experience,
  education, certifications + a message inbox. Edit content without redeploying.
- **Content source of truth** — `lib/content.ts` mirrors the résumé and is used both as
  the DB seed (`supabase/migrations/0002_seed.sql`) and as a runtime fallback.
- **SEO** — metadata, canonical URLs, Open Graph + dynamic OG image, Twitter cards,
  JSON-LD Person, `sitemap.xml`, `robots.txt`.
- **A11y** — semantic landmarks, skip link, keyboard-operable controls, ARIA labels,
  WCAG-AA contrast in both themes, `prefers-reduced-motion` support.
- **Security** — service-role key is server-only, RLS keyed to an admin email,
  validated/honeypotted contact form, security headers.

## Project structure

```
app/
  layout.tsx              Root: fonts, theme, metadata, JSON-LD
  page.tsx                Homepage (composes the sections)
  globals.css             Design tokens (Fresh Coder, light + dark)
  sitemap.ts / robots.ts / opengraph-image.tsx
  projects/[slug]/        Project case-study pages
  login/                  Admin sign-in
  admin/                  Protected dashboard (layout gates auth)
components/
  ui/                     Shadcn primitives
  sections/               Hero, About, Skills, Experience, Projects, Education, Contact
  layout/                 Navbar, Footer
  admin/                  AdminShell, CrudManager, ProfileForm, MessagesInbox
  motion/ · section-heading.tsx · theme-provider.tsx · mode-toggle.tsx
lib/
  content.ts              Résumé content (source of truth + fallback)
  data.ts                 Typed server fetchers (DB → static fallback)
  types.ts · site.ts · utils.ts
  supabase/{client,server,read,admin,middleware}.ts
  actions/contact.ts      Contact server action
supabase/migrations/      0001_init.sql (schema+RLS), 0002_seed.sql (content)
```

---

## Local development

```bash
npm install
cp .env.local.example .env.local   # then fill in your values
npm run dev                          # http://localhost:3000
```

`npm run build` · `npm run start` · `npm run lint` · `npm run format`

### Environment variables

```env
NEXT_PUBLIC_SUPABASE_URL=https://<ref>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon/publishable key>
SUPABASE_SERVICE_ROLE_KEY=<service role key>   # server-only, never NEXT_PUBLIC_
ADMIN_EMAIL=savitashepur@gmail.com             # the only email allowed into /admin
NEXT_PUBLIC_SITE_URL=https://your-domain.com   # canonical/sitemap/OG (no trailing slash)
```

> The public site renders correctly **without** Supabase (it falls back to
> `lib/content.ts`). Supabase is only required for the contact form and the admin.

---

## Supabase setup

1. Create a project at [supabase.com](https://supabase.com); copy the URL + anon +
   service-role keys into `.env.local`.
2. **SQL Editor** → run `supabase/migrations/0001_init.sql`, then `0002_seed.sql`.
3. In `0001_init.sql`, the `public.is_admin()` function is keyed to
   `savitashepur@gmail.com` — change it if your admin email differs (keep it in sync
   with `ADMIN_EMAIL`).
4. **Authentication → Providers → Email**: create the admin user with that email, and
   **turn OFF public sign-ups** (so no one can self-register an account).
5. RLS is enabled: content is publicly readable; only the admin email may write or read
   contact messages.

Visit `/login`, sign in, and manage everything from `/admin`.

---

## Deploy to Vercel

1. Push to GitHub and **Import** the repo in Vercel (root = this folder).
2. Add the env vars above in **Project → Settings → Environment Variables**
   (set `NEXT_PUBLIC_SITE_URL` to your production URL).
3. Deploy. Next.js is auto-detected — no extra config.
4. After the first deploy, update `NEXT_PUBLIC_SITE_URL` to the final domain and redeploy
   so canonical/OG URLs are correct.

---

## Updating content

- **Quick / no-DB:** edit `lib/content.ts` and redeploy.
- **Live, no redeploy:** sign in at `/login` → edit in `/admin` (changes appear within
  the 5-minute ISR window).
