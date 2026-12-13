-- ============================================================================
-- AutoQuiz Pro (PTUT) — Complete Supabase PostgreSQL Schema & RLS Policies
-- Run this script once in your Supabase Dashboard -> SQL Editor -> New Query
-- ============================================================================

-- Enable UUID generation
create extension if not exists "pgcrypto";

-- ----------------------------------------------------------------------------
-- 1. PROFILES (extends auth.users)
-- ----------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  full_name text not null default '',
  role text not null default 'student' check (role in ('student', 'teacher', 'admin', 'superadmin')),
  department text default 'Computer Science',
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Profiles are viewable by authenticated users"
  on public.profiles for select
  to authenticated
  using (true);

create policy "Users can update their own profile"
  on public.profiles for update
  to authenticated
  using (auth.uid() = id);

create policy "Users can insert their own profile"
  on public.profiles for insert
  to authenticated
  with check (auth.uid() = id);

-- Security-definer helper avoids RLS recursion on public.profiles
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role in ('admin', 'superadmin')
  );
$$;

-- Admin policies for profiles
drop policy if exists "Admins can manage all profiles" on public.profiles;
create policy "Admins can manage all profiles"
  on public.profiles for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- Trigger to auto-create profile on Supabase Auth signup (Email + Google OAuth)
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, role, avatar_url)
  values (
    new.id,
    new.email,
    coalesce(
      nullif(new.raw_user_meta_data->>'full_name', ''),
      nullif(new.raw_user_meta_data->>'name', ''),
      split_part(new.email, '@', 1)
    ),
    case
      when lower(coalesce(new.raw_user_meta_data->>'role', '')) in ('student', 'teacher')
        then lower(new.raw_user_meta_data->>'role')
      else 'student'
    end,
    coalesce(
      nullif(new.raw_user_meta_data->>'avatar_url', ''),
      nullif(new.raw_user_meta_data->>'picture', '')
    )
  )
  on conflict (id) do update set
    full_name = coalesce(nullif(public.profiles.full_name, ''), excluded.full_name),
    avatar_url = coalesce(public.profiles.avatar_url, excluded.avatar_url);
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ----------------------------------------------------------------------------
-- 2. COURSES & ENROLLMENTS
-- ----------------------------------------------------------------------------
create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  name text not null,
  department text not null default 'Computer Science',
  teacher_id uuid references public.profiles(id) on delete set null,
  semester text default 'Fall 2026',
  created_at timestamptz not null default now()
);

alter table public.courses enable row level security;

create policy "Courses are readable by anyone"
  on public.courses for select
  using (true);

create policy "Teachers and admins can manage courses"
  on public.courses for all
  to authenticated
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role in ('teacher', 'admin', 'superadmin')
    )
  );

create table if not exists public.enrollments (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  student_id uuid not null references public.profiles(id) on delete cascade,
  enrolled_at timestamptz not null default now(),
  unique (course_id, student_id)
);

alter table public.enrollments enable row level security;

create policy "Students see own enrollments; teachers/admins see all"
  on public.enrollments for select
  to authenticated
  using (
    student_id = auth.uid() or
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role in ('teacher', 'admin', 'superadmin')
    )
  );

-- ----------------------------------------------------------------------------
-- 3. ASSESSMENTS
-- ----------------------------------------------------------------------------
create table if not exists public.assessments (
  id uuid primary key default gen_random_uuid(),
  external_id text,
  course_code text not null,
  course_name text not null default 'Course Assessment',
  teacher_id uuid references public.profiles(id) on delete set null,
  title text not null,
  type text not null default 'Quiz',
  status text not null default 'Draft' check (status in ('Draft', 'Scheduled', 'Live', 'Published', 'Closed')),
  questions_count integer not null default 0,
  total_marks integer not null default 0,
  duration_minutes integer not null default 30,
  deadline text,
  scheduled_at text,
  questions jsonb not null default '[]'::jsonb,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.assessments enable row level security;

create policy "Live and scheduled assessments are readable; teachers see their drafts"
  on public.assessments for select
  to authenticated
  using (
    status in ('Live', 'Published', 'Scheduled', 'Closed')
    or teacher_id = auth.uid()
    or exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role in ('teacher', 'admin', 'superadmin')
    )
  );

create policy "Teachers and admins can insert assessments"
  on public.assessments for insert
  to authenticated
  with check (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role in ('teacher', 'admin', 'superadmin')
    )
  );

create policy "Teachers and admins can update assessments"
  on public.assessments for update
  to authenticated
  using (
    teacher_id = auth.uid()
    or exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role in ('admin', 'superadmin')
    )
  );

create policy "Teachers and admins can delete assessments"
  on public.assessments for delete
  to authenticated
  using (
    teacher_id = auth.uid()
    or exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role in ('admin', 'superadmin')
    )
  );

-- ----------------------------------------------------------------------------
-- 4. SUBMISSIONS
-- ----------------------------------------------------------------------------
create table if not exists public.submissions (
  id uuid primary key default gen_random_uuid(),
  assessment_id uuid references public.assessments(id) on delete cascade,
  assessment_title text not null default '',
  course_code text not null default '',
  student_id uuid not null references public.profiles(id) on delete cascade,
  answers jsonb not null default '{}'::jsonb,
  score numeric(6,2),
  total_marks numeric(6,2) default 0,
  percentage numeric(5,2),
  status text not null default 'Under Review' check (status in ('Under Review', 'Graded')),
  ai_feedback jsonb not null default '{}'::jsonb,
  submitted_at timestamptz not null default now(),
  graded_at timestamptz
);

alter table public.submissions enable row level security;

create policy "Students see own submissions; teachers/admins see all"
  on public.submissions for select
  to authenticated
  using (
    student_id = auth.uid()
    or exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role in ('teacher', 'admin', 'superadmin')
    )
  );

create policy "Students can create their own submissions"
  on public.submissions for insert
  to authenticated
  with check (student_id = auth.uid());

create policy "Teachers and admins can grade submissions"
  on public.submissions for update
  to authenticated
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role in ('teacher', 'admin', 'superadmin')
    )
  );

-- ----------------------------------------------------------------------------
-- 5. QUESTION BANK
-- ----------------------------------------------------------------------------
create table if not exists public.question_bank (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid references public.profiles(id) on delete cascade,
  course_code text not null default 'CS-401',
  topic text not null default '',
  type text not null default 'mcq',
  bloom_level text not null default 'Understand',
  difficulty text not null default 'Medium',
  question text not null,
  options jsonb not null default '[]'::jsonb,
  correct_answer text not null default '',
  explanation text not null default '',
  points integer not null default 1,
  created_at timestamptz not null default now()
);

alter table public.question_bank enable row level security;

create policy "Teachers and admins can manage question bank"
  on public.question_bank for all
  to authenticated
  using (
    teacher_id = auth.uid()
    or exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role in ('teacher', 'admin', 'superadmin')
    )
  );

-- ----------------------------------------------------------------------------
-- 6. NOTIFICATIONS
-- ----------------------------------------------------------------------------
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  course_code text,
  icon text default '📢',
  title text not null,
  message text not null,
  category text default 'Quizzes',
  priority text default 'Normal',
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.notifications enable row level security;

create policy "Users see their own or broadcast notifications"
  on public.notifications for select
  to authenticated
  using (user_id is null or user_id = auth.uid());

create policy "Teachers and admins can create notifications"
  on public.notifications for insert
  to authenticated
  with check (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role in ('teacher', 'admin', 'superadmin')
    )
  );

create policy "Users can mark notifications read"
  on public.notifications for update
  to authenticated
  using (user_id is null or user_id = auth.uid());

-- ----------------------------------------------------------------------------
-- 7. TEACHER SETTINGS & DAILY COURSE QUOTAS
-- ----------------------------------------------------------------------------
create table if not exists public.teacher_settings (
  teacher_id uuid primary key references public.profiles(id) on delete cascade,
  settings jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.teacher_settings enable row level security;

create policy "Teachers manage own settings"
  on public.teacher_settings for all
  to authenticated
  using (teacher_id = auth.uid())
  with check (teacher_id = auth.uid());

create table if not exists public.course_daily_quotas (
  id uuid primary key default gen_random_uuid(),
  course_key text not null,
  usage_date date not null default current_date,
  used_count integer not null default 0,
  updated_at timestamptz not null default now(),
  unique (course_key, usage_date)
);

alter table public.course_daily_quotas enable row level security;

create policy "Authenticated users can read/write daily quotas"
  on public.course_daily_quotas for all
  to authenticated
  using (true)
  with check (true);

-- ----------------------------------------------------------------------------
-- 8. CONTACT INQUIRIES & FACULTY INVITATIONS
-- ----------------------------------------------------------------------------
create table if not exists public.contact_inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

alter table public.contact_inquiries enable row level security;

create policy "Anyone can submit a contact inquiry"
  on public.contact_inquiries for insert
  to anon, authenticated
  with check (true);

create policy "Admins can view contact inquiries"
  on public.contact_inquiries for select
  to authenticated
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role in ('admin', 'superadmin')
    )
  );

create table if not exists public.faculty_invitations (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  invited_by uuid references public.profiles(id) on delete set null,
  department text default 'Computer Science',
  status text not null default 'sent',
  created_at timestamptz not null default now()
);

alter table public.faculty_invitations enable row level security;

create policy "Admins can manage faculty invitations"
  on public.faculty_invitations for all
  to authenticated
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role in ('admin', 'superadmin')
    )
  );

-- ----------------------------------------------------------------------------
-- 9. SEED DEFAULT PTUT COURSES
-- ----------------------------------------------------------------------------
insert into public.courses (code, name, department, semester)
values
  ('CS-401', 'Machine Learning & Neural Networks', 'Computer Science', 'Fall 2026'),
  ('SE-302', 'Software Engineering & Architecture', 'Software Engineering', 'Fall 2026'),
  ('CS-205', 'Data Structures & Algorithms', 'Computer Science', 'Fall 2026'),
  ('EE-210', 'Digital Logic & Embedded Systems', 'Electrical Engineering', 'Fall 2026')
on conflict (code) do nothing;

-- ----------------------------------------------------------------------------
-- 10. COURSE MATERIALS, EXPORT HISTORY & AUDIT LOGS
-- ----------------------------------------------------------------------------
create table if not exists public.course_materials (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid references public.profiles(id) on delete cascade,
  course_code text not null,
  folder text not null default 'Lectures',
  title text not null,
  file_type text default 'PDF',
  summary text default '',
  topics jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.course_materials enable row level security;

create policy "Authenticated users can view course materials"
  on public.course_materials for select
  to authenticated
  using (true);

create policy "Teachers and admins can manage course materials"
  on public.course_materials for all
  to authenticated
  using (
    teacher_id = auth.uid()
    or exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role in ('teacher', 'admin', 'superadmin')
    )
  );

create table if not exists public.export_history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  report_type text not null,
  format text not null default 'CSV',
  course_code text,
  file_name text not null,
  created_at timestamptz not null default now()
);

alter table public.export_history enable row level security;

create policy "Users manage their own export history"
  on public.export_history for all
  to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  event text not null,
  assessment_label text,
  device_info text,
  status text not null default 'Verified',
  created_at timestamptz not null default now()
);

alter table public.audit_logs enable row level security;

create policy "Users see own audit logs; admins see all"
  on public.audit_logs for select
  to authenticated
  using (
    user_id = auth.uid()
    or exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role in ('admin', 'superadmin')
    )
  );

create policy "Authenticated users can insert audit logs"
  on public.audit_logs for insert
  to authenticated
  with check (user_id = auth.uid());

-- ----------------------------------------------------------------------------
-- 10B. DEPARTMENTS & ACADEMIC PROGRAMS
-- ----------------------------------------------------------------------------
create table if not exists public.departments (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  name text unique not null,
  created_at timestamptz not null default now()
);

alter table public.departments enable row level security;

create policy "Departments are readable by anyone"
  on public.departments for select
  using (true);

create policy "Admins can manage departments"
  on public.departments for all
  to authenticated
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role in ('admin', 'superadmin')
    )
  );

create table if not exists public.programs (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  name text not null,
  department_id uuid references public.departments(id) on delete set null,
  degree_level text default 'BS',
  created_at timestamptz not null default now()
);

alter table public.programs enable row level security;

create policy "Programs are readable by anyone"
  on public.programs for select
  using (true);

create policy "Admins can manage programs"
  on public.programs for all
  to authenticated
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role in ('admin', 'superadmin')
    )
  );

insert into public.departments (code, name)
values
  ('CS', 'Computer Science'),
  ('SE', 'Software Engineering'),
  ('EE', 'Electrical Engineering'),
  ('ME', 'Mechanical Technology'),
  ('CE', 'Civil Technology'),
  ('AI', 'Artificial Intelligence')
on conflict (code) do nothing;

insert into public.programs (code, name, degree_level)
values
  ('BSCS', 'BS Computer Science', 'BS'),
  ('BSSE', 'BS Software Engineering', 'BS'),
  ('BSAI', 'BS Artificial Intelligence', 'BS'),
  ('BSEE', 'BS Electrical Engineering', 'BS'),
  ('BSET-M', 'BS Mechanical Engineering Technology', 'BS'),
  ('BSET-C', 'BS Civil Engineering Technology', 'BS'),
  ('MSCS', 'MS Computer Science', 'MS'),
  ('MSSE', 'MS Software Engineering', 'MS')
on conflict (code) do nothing;

-- ----------------------------------------------------------------------------
-- 11. SCHEMA & TABLE GRANTS (Required for Supabase anon & authenticated roles)
-- ----------------------------------------------------------------------------
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant select on public.courses to anon;
grant select on public.departments to anon;
grant select on public.programs to anon;
grant insert on public.contact_inquiries to anon;
grant usage, select on all sequences in schema public to anon, authenticated;

