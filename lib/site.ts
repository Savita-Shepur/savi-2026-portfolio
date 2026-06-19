/** Centralized site metadata used across SEO, layout, and structured data. */
export const siteConfig = {
  name: "Savita Shepur",
  role: "Full Stack Engineer",
  description:
    "Savita Shepur — Full Stack Engineer in Pune, India. I build scalable, real-world web applications across frontend, backend, and database with TypeScript, Next.js, Node, and Supabase.",
  // Override in production via NEXT_PUBLIC_SITE_URL.
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
    "https://savita-shepur.vercel.app",
  ogImage: "/opengraph-image",
  email: "savitashepur@gmail.com",
  github: "https://github.com/Savita-Shepur",
  keywords: [
    "Savita Shepur",
    "Full Stack Engineer",
    "Full Stack Developer",
    "Next.js Developer",
    "React Developer",
    "TypeScript",
    "Node.js",
    "Supabase",
    "Pune",
    "India",
    "Web Developer Portfolio",
  ],
} as const;

/** The section nav used by the navbar, mobile menu, and footer. */
export const navLinks = [
  { href: "/#about", label: "About" },
  { href: "/#skills", label: "Skills" },
  { href: "/#experience", label: "Experience" },
  { href: "/#projects", label: "Work" },
  { href: "/#education", label: "Education" },
  { href: "/#contact", label: "Contact" },
] as const;
