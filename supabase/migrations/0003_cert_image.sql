-- Adds an image to certifications (for existing databases already set up with 0001).
-- Run this once in the Supabase SQL editor if you've already run setup.sql.
alter table public.certifications add column if not exists image_url text;
