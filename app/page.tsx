import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { FloatingDock } from "@/components/floating-dock";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Skills } from "@/components/sections/skills";
import { Experience } from "@/components/sections/experience";
import { Projects } from "@/components/sections/projects";
import { Education } from "@/components/sections/education";
import { Contact } from "@/components/sections/contact";
import { community } from "@/lib/content";
import {
  getCertifications,
  getEducation,
  getExperiences,
  getProfile,
  getProjects,
  getSkills,
  getStats,
} from "@/lib/data";

// Revalidate periodically so admin edits appear without a redeploy,
// while keeping pages static and fast for visitors.
export const revalidate = 300;

export default async function HomePage() {
  const [profile, stats, skills, experiences, projects, education, certifications] =
    await Promise.all([
      getProfile(),
      getStats(),
      getSkills(),
      getExperiences(),
      getProjects(),
      getEducation(),
      getCertifications(),
    ]);

  return (
    <>
      <Navbar profile={profile} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero profile={profile} stats={stats} />
        <About profile={profile} community={community} />
        <Skills skills={skills} />
        <Experience experiences={experiences} />
        <Projects projects={projects} />
        <Education education={education} certifications={certifications} />
        <Contact profile={profile} />
      </main>
      <Footer profile={profile} />
      <FloatingDock />
    </>
  );
}
