-- =========================================================================
-- STUDENT SKILL AND JOB MATCHING SYSTEM
-- Supabase PostgreSQL Production Schema & Row Level Security (RLS)
-- Designed for Diploma/Degree CSE Final Year Placement Automation Project
-- =========================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- -------------------------------------------------------------------------
-- 1. PROFILES TABLE (Linked with Supabase auth.users)
-- -------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  role TEXT NOT NULL CHECK (role IN ('student', 'employer', 'admin')) DEFAULT 'student',
  full_name TEXT NOT NULL,
  avatar_url TEXT,
  phone TEXT,
  status TEXT NOT NULL CHECK (status IN ('active', 'suspended', 'pending')) DEFAULT 'active',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- -------------------------------------------------------------------------
-- 2. STUDENTS TABLE (Detailed Academic & Placement Profile)
-- -------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.students (
  id UUID REFERENCES public.profiles(id) ON DELETE CASCADE PRIMARY KEY,
  college_name TEXT DEFAULT 'Government Polytechnic & Institute of Technology',
  department TEXT DEFAULT 'Computer Science & Engineering',
  qualification TEXT DEFAULT 'Diploma in Computer Engineering',
  graduation_year TEXT DEFAULT '2026',
  semester TEXT DEFAULT '6th Semester',
  cgpa NUMERIC(4,2) DEFAULT 8.50,
  bio TEXT,
  linkedin TEXT,
  github TEXT,
  portfolio TEXT,
  preferred_job_type TEXT DEFAULT 'Both' CHECK (preferred_job_type IN ('Internship', 'Full-time', 'Both')),
  preferred_locations TEXT[] DEFAULT '{"Bengaluru", "Pune", "Remote"}',
  workplace_preference TEXT DEFAULT 'Hybrid' CHECK (workplace_preference IN ('Remote', 'On-site', 'Hybrid')),
  expected_salary TEXT,
  resume_url TEXT,
  resume_filename TEXT,
  resume_uploaded_at TIMESTAMP WITH TIME ZONE,
  earned_badges TEXT[] DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- -------------------------------------------------------------------------
-- 3. EMPLOYERS TABLE (Company Info & Verification)
-- -------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.employers (
  id UUID REFERENCES public.profiles(id) ON DELETE CASCADE PRIMARY KEY,
  company_name TEXT NOT NULL,
  tagline TEXT,
  website TEXT,
  industry TEXT DEFAULT 'Information Technology & Services',
  company_size TEXT DEFAULT '50-200 Employees',
  headquarters TEXT DEFAULT 'Bengaluru, Karnataka, India',
  about TEXT,
  logo_url TEXT,
  verified BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- -------------------------------------------------------------------------
-- 4. SKILL CATALOGUE TABLE
-- -------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.skills (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  category TEXT NOT NULL,
  aliases TEXT[] DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- -------------------------------------------------------------------------
-- 5. STUDENT SKILLS (Many-to-Many with Proficiency & Badges)
-- -------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.student_skills (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  student_id UUID REFERENCES public.students(id) ON DELETE CASCADE NOT NULL,
  skill_name TEXT NOT NULL,
  category TEXT,
  level TEXT CHECK (level IN ('Beginner', 'Intermediate', 'Advanced')) DEFAULT 'Intermediate',
  verified BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  UNIQUE (student_id, skill_name)
);

-- -------------------------------------------------------------------------
-- 6. STUDENT PROJECTS (Portfolio of Hands-on Technical Work)
-- -------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.student_projects (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  student_id UUID REFERENCES public.students(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  technologies TEXT[] DEFAULT '{}',
  github_url TEXT,
  live_url TEXT,
  start_date TEXT,
  end_date TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- -------------------------------------------------------------------------
-- 7. STUDENT CERTIFICATIONS
-- -------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.student_certifications (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  student_id UUID REFERENCES public.students(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  issuer TEXT,
  issue_date TEXT,
  credential_url TEXT,
  credential_id TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- -------------------------------------------------------------------------
-- 8. JOB LISTINGS TABLE
-- -------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.jobs (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  employer_id UUID REFERENCES public.employers(id) ON DELETE CASCADE NOT NULL,
  company_name TEXT NOT NULL,
  company_logo TEXT,
  title TEXT NOT NULL,
  department TEXT,
  job_type TEXT NOT NULL CHECK (job_type IN ('Internship', 'Full-time')),
  workplace_type TEXT NOT NULL CHECK (workplace_type IN ('Remote', 'On-site', 'Hybrid')),
  location TEXT NOT NULL,
  experience_level TEXT DEFAULT 'Fresher / Diploma Entry Level',
  min_cgpa NUMERIC(4,2) DEFAULT 7.00,
  stipend_salary TEXT NOT NULL,
  duration TEXT,
  openings INTEGER DEFAULT 1,
  deadline DATE,
  status TEXT CHECK (status IN ('Active', 'Under Review', 'Closed', 'Flagged')) DEFAULT 'Active',
  required_skills TEXT[] DEFAULT '{}',
  preferred_skills TEXT[] DEFAULT '{}',
  description TEXT NOT NULL,
  responsibilities TEXT[] DEFAULT '{}',
  qualifications TEXT[] DEFAULT '{}',
  applicant_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- -------------------------------------------------------------------------
-- 9. JOB APPLICATIONS TABLE (With Status Tracking & Feedback)
-- -------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.applications (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  job_id UUID REFERENCES public.jobs(id) ON DELETE CASCADE NOT NULL,
  student_id UUID REFERENCES public.students(id) ON DELETE CASCADE NOT NULL,
  student_name TEXT NOT NULL,
  student_email TEXT NOT NULL,
  job_title TEXT NOT NULL,
  company_name TEXT NOT NULL,
  status TEXT CHECK (status IN ('Applied', 'Under Review', 'Shortlisted', 'Interview Scheduled', 'Accepted', 'Rejected')) DEFAULT 'Applied',
  match_percentage INTEGER DEFAULT 0,
  resume_url TEXT,
  resume_filename TEXT,
  cover_note TEXT,
  employer_feedback TEXT,
  applied_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  UNIQUE(job_id, student_id)
);

-- -------------------------------------------------------------------------
-- 10. SAVED JOBS (Wishlist / Bookmarks)
-- -------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.saved_jobs (
  student_id UUID REFERENCES public.students(id) ON DELETE CASCADE NOT NULL,
  job_id UUID REFERENCES public.jobs(id) ON DELETE CASCADE NOT NULL,
  saved_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  PRIMARY KEY (student_id, job_id)
);

-- -------------------------------------------------------------------------
-- 11. SKILL ASSESSMENTS & ATTEMPTS
-- -------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.assessments (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  badge_awarded TEXT NOT NULL,
  duration_minutes INTEGER DEFAULT 10,
  passing_score_percentage INTEGER DEFAULT 70,
  questions JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE IF NOT EXISTS public.assessment_attempts (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  student_id UUID REFERENCES public.students(id) ON DELETE CASCADE NOT NULL,
  assessment_id TEXT REFERENCES public.assessments(id) ON DELETE CASCADE NOT NULL,
  score_percentage INTEGER NOT NULL,
  passed BOOLEAN NOT NULL,
  badge_earned TEXT,
  completed_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- -------------------------------------------------------------------------
-- 12. AUDIT LOGS (Compliance & Administrative Activity Tracking)
-- -------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.audit_logs (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  action TEXT NOT NULL,
  details TEXT NOT NULL,
  performed_by TEXT NOT NULL,
  timestamp TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- =========================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- =========================================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.employers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_certifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.saved_jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assessment_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- Helper function: Is user Admin?
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin'
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Profiles Policies
CREATE POLICY "Public profiles viewable by authenticated users"
  ON public.profiles FOR SELECT TO authenticated USING (true);

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE TO authenticated USING (id = auth.uid() OR is_admin());

-- Students Policies
CREATE POLICY "Student profile viewable by authenticated users"
  ON public.students FOR SELECT TO authenticated USING (true);

CREATE POLICY "Students can update their own details"
  ON public.students FOR ALL TO authenticated USING (id = auth.uid() OR is_admin());

-- Employers Policies
CREATE POLICY "Employers viewable by authenticated users"
  ON public.employers FOR SELECT TO authenticated USING (true);

CREATE POLICY "Employers can update their own organization"
  ON public.employers FOR ALL TO authenticated USING (id = auth.uid() OR is_admin());

-- Jobs Policies
CREATE POLICY "Active jobs viewable by everyone"
  ON public.jobs FOR SELECT TO authenticated USING (status = 'Active' OR employer_id = auth.uid() OR is_admin());

CREATE POLICY "Employers can insert their own jobs"
  ON public.jobs FOR INSERT TO authenticated WITH CHECK (employer_id = auth.uid() OR is_admin());

CREATE POLICY "Employers can update their own jobs"
  ON public.jobs FOR UPDATE TO authenticated USING (employer_id = auth.uid() OR is_admin());

CREATE POLICY "Employers and Admins can delete jobs"
  ON public.jobs FOR DELETE TO authenticated USING (employer_id = auth.uid() OR is_admin());

-- Applications Policies
CREATE POLICY "Students can view their submitted applications"
  ON public.applications FOR SELECT TO authenticated
  USING (
    student_id = auth.uid() OR 
    EXISTS (SELECT 1 FROM public.jobs WHERE jobs.id = applications.job_id AND jobs.employer_id = auth.uid()) OR
    is_admin()
  );

CREATE POLICY "Students can submit application"
  ON public.applications FOR INSERT TO authenticated WITH CHECK (student_id = auth.uid());

CREATE POLICY "Employers can update application status"
  ON public.applications FOR UPDATE TO authenticated
  USING (
    EXISTS (SELECT 1 FROM public.jobs WHERE jobs.id = applications.job_id AND jobs.employer_id = auth.uid()) OR
    is_admin()
  );

-- Skills & Assessments
CREATE POLICY "Skills viewable by authenticated users"
  ON public.skills FOR SELECT TO authenticated USING (true);

CREATE POLICY "Admins can manage skill catalogue"
  ON public.skills FOR ALL TO authenticated USING (is_admin());

CREATE POLICY "Assessments viewable by all"
  ON public.assessments FOR SELECT TO authenticated USING (true);

-- =========================================================================
-- AUTOMATED USER CREATION TRIGGER
-- =========================================================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
    COALESCE(NEW.raw_user_meta_data->>'role', 'student')
  );

  IF (COALESCE(NEW.raw_user_meta_data->>'role', 'student') = 'student') THEN
    INSERT INTO public.students (id) VALUES (NEW.id);
  ELSIF (COALESCE(NEW.raw_user_meta_data->>'role', 'student') = 'employer') THEN
    INSERT INTO public.employers (id, company_name)
    VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'company_name', 'Tech Innovations'));
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
