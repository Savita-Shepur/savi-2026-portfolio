-- ============================================================================
-- Seed — résumé-true content (mirrors lib/content.ts).
-- Safe to re-run: truncates portfolio content first (keeps contact_messages).
-- ============================================================================

truncate table public.profiles, public.stats, public.skills, public.experience,
  public.projects, public.education, public.certifications restart identity;

-- Profile ----------------------------------------------------------------------
insert into public.profiles
  (full_name, title, tagline, bio, email, phone, location, github_url, linkedin_url, resume_url, available_for_work)
values (
  'Savita Shepur',
  'Full Stack Engineer',
  'I build scalable, real-world web applications — from interface to API to database.',
  'Full Stack Engineer covering frontend, backend, and database development, with a strong foundation in building scalable, real-world web applications. I''m a self-driven learner who treats every challenge as a chance to grow — independently picking up new technologies and frameworks to ship better solutions. Curiosity and a growth mindset drive how I work: I plan, research, problem-solve, and deliver quality work, consistently.',
  'savitashepur@gmail.com',
  '+91 9175632098',
  'Pune, India',
  'https://github.com/Savita-Shepur',
  null,
  '/Savita_Shepur_Resume.pdf',
  true
);

-- Stats ------------------------------------------------------------------------
insert into public.stats (label, value, order_index) values
  ('Years building', '2+', 1),
  ('Roles', '3', 2),
  ('Projects shipped', '14+', 3),
  ('Certifications', '4', 4);

-- Skills -----------------------------------------------------------------------
insert into public.skills (name, category, order_index) values
  ('TypeScript','frontend',1),
  ('JavaScript','frontend',2),
  ('React.js','frontend',3),
  ('Next.js','frontend',4),
  ('Redux','frontend',5),
  ('Tailwind CSS','frontend',6),
  ('Shadcn UI','frontend',7),
  ('Bootstrap','frontend',8),
  ('jQuery','frontend',9),
  ('HTML','frontend',10),
  ('CSS','frontend',11),
  ('Node.js','backend',12),
  ('Express.js','backend',13),
  ('NestJS','backend',14),
  ('Python','backend',15),
  ('Java','backend',16),
  ('PostgreSQL','database',17),
  ('Supabase','database',18),
  ('MongoDB','database',19),
  ('SQL','database',20),
  ('InfluxDB','database',21),
  ('Git & GitHub','tools',22),
  ('Claude AI','tools',23),
  ('ChatGPT','tools',24),
  ('WordPress','tools',25),
  ('Ubersuggest','tools',26),
  ('SEO Optimization','tools',27);

-- Experience -------------------------------------------------------------------
insert into public.experience
  (position, company, company_url, location, start_date, end_date, is_current, description, technologies, order_index)
values
  (
    'Full Stack Engineer','CodeSage India Private Limited', null, 'Pune, India',
    '2025-04-01', null, true,
    array[
      'Contribute across the full stack — UI, backend, and database — on products including Bollide, Massai, and SupplAI, and currently Fungi.',
      'Build advanced frontend features: wizard flows, map components, live polling, and real-time data over WebSockets with TanStack integrations, using TypeScript, Next.js, Tailwind CSS, and Shadcn UI.',
      'Develop and integrate advanced email services and external portal APIs, handling end-to-end service communication and third-party integrations.',
      'Take on Python backend work — API handling, caching, data-schema validation, and data processing — deepening backend fundamentals through hands-on delivery.',
      'Build a full software product on Supabase, using auth, real-time data, storage, database management, cron jobs, mail services, and polling.',
      'Accelerate development and debugging with AI tools (Claude AI), reducing error-resolution time and improving delivery speed.',
      'Take full ownership of assigned work and drive it to completion, consistently delivering quality on time.'
    ],
    array['TypeScript','Next.js','Tailwind CSS','Shadcn UI','Node.js','Python','Supabase','WebSockets','TanStack'],
    1
  ),
  (
    'Web Developer Intern','EVENTDTL Pvt Ltd', null, 'Pune, India',
    '2024-05-01','2024-10-31', false,
    array[
      'Developed the CA Dhiraj website using React.js, improving UI/UX for better user engagement.',
      'Implemented SEO strategies that increased organic traffic by 40% using React Helmet and Ubersuggest.',
      'Scraped and analyzed data using Python and AI-assisted tools.'
    ],
    array['React.js','JavaScript','SEO','React Helmet','Python'],
    2
  ),
  (
    'Web Developer Intern','NEUROSOFTECH', null, 'Pune, India',
    '2024-02-01','2024-04-30', false,
    array[
      'Built dynamic websites using HTML, CSS, and JavaScript.',
      'Developed WordPress websites with a focus on UI/UX improvements.'
    ],
    array['HTML','CSS','JavaScript','WordPress'],
    3
  );

-- Projects ---------------------------------------------------------------------
insert into public.projects
  (slug, title, tagline, problem, solution, outcome, highlights, technologies, category, image_url, demo_url, github_url, featured, order_index)
values
  ('mansi-architecture-portfolio', 'Mansi Architecture Portfolio', 'Client portfolio with a full admin-controlled CMS.', '', 'A production portfolio for an architectural draughtsman, built on Supabase. The client edits every section — projects, experience, content and images — live through a secure admin dashboard, with no redeploys.', '', '{}', array['Next.js','React.js','TypeScript','Supabase','PostgreSQL','Tailwind CSS'], 'Full Stack', '/projects/mansi-architecture-portfolio.jpg', 'https://mansi-architecture.netlify.app/', 'https://github.com/Savita-Shepur', true, 1),
  ('skills-dashboard', 'Skills Dashboard', 'Interactive skill-tracking dashboard.', '', 'React dashboard for tracking and visualising skills progress, with Redux for centralised state management.', '', '{}', array['React.js','Redux','jQuery'], 'Web App', '/projects/skills-dashboard.jpg', 'https://skillsdashboard-react.netlify.app/', 'https://github.com/Savita-Shepur', true, 2),
  ('to-do-mini', 'To-Do App', 'Task manager with centralised Redux state.', '', 'Task-management application with full CRUD and Redux for centralised state and real-time updates.', '', '{}', array['React.js','Redux','jQuery'], 'Web App', '/projects/to-do-mini.jpg', 'https://task-managertodo.netlify.app/', 'https://github.com/Savita-Shepur', false, 3),
  ('savienna-palace', 'Savienna Palace', 'Elegant palace showcase with rich visuals.', '', 'An elegant palace showcase with immersive visuals and smooth, responsive interactions — one of my favourite builds.', '', '{}', array['React.js','Bootstrap'], 'Website', '/projects/savienna-palace.jpg', 'https://savienna.netlify.app/', 'https://github.com/Savita-Shepur', true, 4),
  ('unwind-hotel', 'Unwind Hotel', 'Luxury hotel booking experience.', '', 'A luxurious hotel website with a refined booking experience and modern amenities layout.', '', '{}', array['React.js','Bootstrap'], 'Website', '/projects/unwind-hotel.jpg', 'https://unwind-hotel.netlify.app/', 'https://github.com/Savita-Shepur', false, 5),
  ('fashion', 'Fashion Store', 'Responsive e-commerce fashion store.', '', 'A modern, fully responsive e-commerce fashion storefront.', '', '{}', array['React.js','Bootstrap'], 'Website', '/projects/fashion.jpg', 'https://fashion-latest.netlify.app/', 'https://github.com/Savita-Shepur', false, 6),
  ('technology-services', 'Technology Services', 'Capgemini-style corporate IT site.', '', 'A corporate IT-services website modelled on Capgemini — services, solutions and portfolio sections with a polished, enterprise feel.', '', '{}', array['Bootstrap','JavaScript'], 'Website', '/projects/technology-services.jpg', 'https://technology-services.netlify.app/', 'https://github.com/Savita-Shepur', false, 7),
  ('bakezia', 'Bakezia', 'Bakery site with online ordering.', '', 'A delightful bakery website featuring the menu and an online-ordering flow.', '', '{}', array['Bootstrap','JavaScript'], 'Website', '/projects/bakezia.jpg', 'https://bakezia.netlify.app/', 'https://github.com/Savita-Shepur', false, 8),
  ('garden-haven', 'Garden Haven', 'Garden & landscaping services.', '', 'A fresh, natural garden and landscaping services website.', '', '{}', array['Bootstrap','JavaScript'], 'Website', '/projects/garden-haven.jpg', 'https://garden-haven.netlify.app/', 'https://github.com/Savita-Shepur', false, 9),
  ('woodcraft', 'Woodcraft', 'Woodworking & furniture showcase.', '', 'A warm showcase site for handcrafted woodworking and furniture.', '', '{}', array['Bootstrap','JavaScript'], 'Website', '/projects/woodcraft.jpg', 'https://woodcraftsavi.netlify.app/', 'https://github.com/Savita-Shepur', false, 10),
  ('religion', 'Religion Centre', 'Community & spiritual-centre site.', '', 'A welcoming website for a religious community and spiritual centre.', '', '{}', array['Bootstrap','JavaScript'], 'Website', '/projects/religion.jpg', 'https://religion-centre.netlify.app/', 'https://github.com/Savita-Shepur', false, 11),
  ('construction', 'Construction', 'Construction company showcase.', '', 'A modern construction-company website showcasing projects and services.', '', '{}', array['Bootstrap','JavaScript'], 'Website', 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1200&q=80&auto=format&fit=crop', 'https://savita-shepur.netlify.app/', 'https://github.com/Savita-Shepur', false, 12),
  ('interior', 'Interior', 'Interior-design showcase.', '', 'An interior-design showcase with modern aesthetics and elegant layouts.', '', '{}', array['Bootstrap','JavaScript'], 'Website', 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&q=80&auto=format&fit=crop', 'https://savita-shepur.netlify.app/projects/interior/interior', 'https://github.com/Savita-Shepur', false, 13),
  ('event-management', 'Event Management', 'Elegant event-management website.', '', 'A comprehensive event-management website with an elegant, content-first design.', '', '{}', array['HTML','CSS'], 'Website', 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80&auto=format&fit=crop', 'https://savita-shepur.netlify.app/', 'https://github.com/Savita-Shepur', false, 14),
  ('ngo', 'NGO', 'Non-profit organisation website.', '', 'A non-profit organisation website built with clean, foundational web technologies.', '', '{}', array['HTML','CSS'], 'Website', 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=1200&q=80&auto=format&fit=crop', 'https://savita-shepur.netlify.app/', 'https://github.com/Savita-Shepur', false, 15);

-- Education --------------------------------------------------------------------
insert into public.education (degree, institution, location, end_date, grade, order_index) values
  ('B.Sc. in Computer Science','Rayat Shikshan Sanstha''s S.M Joshi College','Pune, India','2024-06-30','CGPA 7.64',1),
  ('HSC (12th Grade)','S.V Union Junior College', null, '2021-04-30','85.00%',2),
  ('SSC (10th Grade)','B.T Shahani Navin Hind High School', null, '2019-04-30','81.00%',3);

-- Certifications ---------------------------------------------------------------
insert into public.certifications (title, issuer, ongoing, order_index) values
  ('Web Mobile Application Certification','Nirmaan Organization', false, 1),
  ('Linux Fundamentals Certification','Crescendo IT Solutions', false, 2),
  ('Advance Linux Certification','ACE Infoedge', false, 3),
  ('Java Full Stack Development Certification','Envision Computer Training Institute', true, 4);
