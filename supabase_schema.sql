-- =============================================
-- Run this FULL SQL in Supabase SQL Editor
-- =============================================

-- Original blogs table (safe to re-run)
CREATE TABLE IF NOT EXISTS public.blogs (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  content text NOT NULL,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Add new professional blog columns
ALTER TABLE public.blogs ADD COLUMN IF NOT EXISTS excerpt text DEFAULT '';
ALTER TABLE public.blogs ADD COLUMN IF NOT EXISTS cover_image text DEFAULT '';
ALTER TABLE public.blogs ADD COLUMN IF NOT EXISTS category text DEFAULT 'Insights';
ALTER TABLE public.blogs ADD COLUMN IF NOT EXISTS read_time int DEFAULT 5;
ALTER TABLE public.blogs ADD COLUMN IF NOT EXISTS author text DEFAULT 'Brand Magicz';

-- RLS for blogs
ALTER TABLE public.blogs ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public blogs are viewable by everyone." ON public.blogs;
DROP POLICY IF EXISTS "Allow all operations" ON public.blogs;
CREATE POLICY "Public read" ON public.blogs FOR SELECT USING (true);
CREATE POLICY "Allow all write" ON public.blogs FOR ALL USING (true) WITH CHECK (true);

-- =============================================
-- Admins table (regular admins managed by super admin)
-- =============================================
CREATE TABLE IF NOT EXISTS public.admins (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  email text NOT NULL UNIQUE,
  name text DEFAULT 'Admin',
  password_hash text NOT NULL,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.admins ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow all" ON public.admins;
CREATE POLICY "Allow all" ON public.admins FOR ALL USING (true) WITH CHECK (true);
