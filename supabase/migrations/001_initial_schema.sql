
begin;

create extension if not exists pgcrypto;
create schema if not exists app_private;
revoke all on schema app_private from public, anon;
grant usage on schema app_private to authenticated;

create table if not exists app_private.user_roles (
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('developer','staff')),
  created_at timestamptz not null default now(),
  created_by uuid references auth.users(id) on delete set null,
  primary key (user_id, role)
);
alter table app_private.user_roles enable row level security;
revoke all on app_private.user_roles from public, anon, authenticated;
grant select, insert, update, delete on app_private.user_roles to service_role;

create or replace function app_private.is_staff()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from app_private.user_roles r
    where r.user_id = (select auth.uid())
      and r.role in ('developer','staff')
  );
$$;
revoke all on function app_private.is_staff() from public, anon;
grant execute on function app_private.is_staff() to authenticated;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique,
  display_name text,
  avatar_url text,
  locale text not null default 'th' check (locale in ('th','en')),
  current_rank text not null default 'Seed · Pre-A1',
  xp_total integer not null default 0 check (xp_total >= 0),
  streak_days integer not null default 0 check (streak_days >= 0),
  last_active_on date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text,
  course_type text not null check (course_type in ('j1_visa','employer_interview','foundation')),
  language_code text not null default 'en',
  support_language_code text not null default 'th',
  estimated_minutes integer check (estimated_minutes is null or estimated_minutes >= 0),
  sort_order integer not null default 0,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.chapters (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  chapter_number integer not null check (chapter_number > 0),
  phase_number smallint check (phase_number between 1 and 4),
  title text not null,
  description text,
  learning_objectives jsonb not null default '[]'::jsonb,
  estimated_minutes integer not null default 90 check (estimated_minutes >= 0),
  unlock_rule jsonb not null default '{}'::jsonb,
  sort_order integer not null default 0,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(course_id, chapter_number)
);

create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  chapter_id uuid not null references public.chapters(id) on delete cascade,
  lesson_number integer not null check (lesson_number > 0),
  title text not null,
  lesson_type text not null default 'learn'
    check (lesson_type in ('learn','vocabulary','grammar','reading','listening','speaking','practice','mini_game','quiz','review')),
  content jsonb not null default '{}'::jsonb,
  estimated_minutes integer not null default 8 check (estimated_minutes >= 0),
  sort_order integer not null default 0,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(chapter_id, lesson_number)
);

create table if not exists public.lesson_units (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  unit_number integer not null check (unit_number > 0),
  title text not null,
  unit_type text not null default 'concept',
  content jsonb not null default '{}'::jsonb,
  estimated_minutes integer not null default 5 check (estimated_minutes >= 0),
  sort_order integer not null default 0,
  is_published boolean not null default false,
  unique(lesson_id, unit_number)
);

create table if not exists public.vocabulary_items (
  id uuid primary key default gen_random_uuid(),
  chapter_id uuid references public.chapters(id) on delete cascade,
  lesson_id uuid references public.lessons(id) on delete cascade,
  term text not null,
  pronunciation text,
  part_of_speech text,
  meaning_th text not null,
  example_en text,
  example_th text,
  audio_url text,
  tags text[] not null default '{}',
  difficulty smallint not null default 1 check (difficulty between 1 and 5),
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.question_bank (
  id uuid primary key default gen_random_uuid(),
  chapter_id uuid references public.chapters(id) on delete cascade,
  course_id uuid references public.courses(id) on delete cascade,
  skill text not null check (skill in ('reading','listening','speaking','grammar','vocabulary','interview','writing')),
  cefr_level text not null default 'A1',
  difficulty smallint not null default 1 check (difficulty between 1 and 5),
  question_type text not null,
  prompt_en text not null,
  prompt_th text,
  explanation_th text,
  media_url text,
  tags text[] not null default '{}',
  source_note text,
  fingerprint text unique,
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.question_options (
  id uuid primary key default gen_random_uuid(),
  question_id uuid not null references public.question_bank(id) on delete cascade,
  option_key text not null,
  text_en text not null,
  text_th text,
  sort_order integer not null default 0,
  unique(question_id, option_key)
);

create table if not exists app_private.question_answer_keys (
  question_id uuid primary key references public.question_bank(id) on delete cascade,
  answer_key jsonb not null,
  rubric jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table app_private.question_answer_keys enable row level security;
revoke all on app_private.question_answer_keys from public, anon, authenticated;
grant select, insert, update, delete on app_private.question_answer_keys to service_role;

create table if not exists public.employer_roles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  category text,
  overview text,
  duties jsonb not null default '[]'::jsonb,
  useful_vocabulary jsonb not null default '[]'::jsonb,
  interview_tips jsonb not null default '[]'::jsonb,
  source_urls text[] not null default '{}',
  is_published boolean not null default false,
  sort_order integer not null default 0
);

create table if not exists public.workplace_scenarios (
  id uuid primary key default gen_random_uuid(),
  role_id uuid references public.employer_roles(id) on delete set null,
  title text not null,
  situation_en text not null,
  situation_th text,
  task_en text,
  response_example_en text,
  response_example_th text,
  skill_tags text[] not null default '{}',
  difficulty smallint not null default 1 check (difficulty between 1 and 5),
  is_published boolean not null default false
);

create table if not exists public.research_sources (
  id uuid primary key default gen_random_uuid(),
  source_code text unique,
  organization text not null,
  title text not null,
  url text not null,
  source_type text,
  reliability text,
  summary text,
  accessed_on date,
  expires_on date,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.lesson_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  unit_id uuid references public.lesson_units(id) on delete set null,
  is_completed boolean not null default false,
  progress_percent numeric(5,2) not null default 0 check (progress_percent between 0 and 100),
  last_position jsonb not null default '{}'::jsonb,
  started_at timestamptz not null default now(),
  completed_at timestamptz,
  updated_at timestamptz not null default now(),
  primary key(user_id, lesson_id)
);

create table if not exists public.practice_rounds (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  chapter_id uuid not null references public.chapters(id) on delete cascade,
  round_number integer not null check (round_number > 0),
  question_ids uuid[] not null default '{}',
  status text not null default 'in_progress' check (status in ('in_progress','submitted','scored')),
  score numeric(5,2) check (score between 0 and 100),
  started_at timestamptz not null default now(),
  submitted_at timestamptz,
  created_at timestamptz not null default now(),
  unique(user_id, chapter_id, round_number)
);

create table if not exists public.practice_answers (
  id uuid primary key default gen_random_uuid(),
  round_id uuid not null references public.practice_rounds(id) on delete cascade,
  question_id uuid not null references public.question_bank(id) on delete cascade,
  answer jsonb not null,
  answered_at timestamptz not null default now(),
  unique(round_id, question_id)
);

create table if not exists public.speaking_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  chapter_id uuid not null references public.chapters(id) on delete cascade,
  mission_number smallint not null check (mission_number between 1 and 10),
  transcript text,
  keyword_coverage numeric(5,2) check (keyword_coverage between 0 and 100),
  passed boolean,
  feedback jsonb not null default '{}'::jsonb,
  attempted_at timestamptz not null default now()
);

create table if not exists public.chapter_test_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  chapter_id uuid not null references public.chapters(id) on delete cascade,
  attempt_number integer not null default 1 check (attempt_number > 0),
  question_ids uuid[] not null default '{}',
  answers jsonb not null default '{}'::jsonb,
  score numeric(5,2) check (score between 0 and 100),
  speaking_score numeric(5,2) check (speaking_score between 0 and 100),
  weighted_score numeric(5,2) check (weighted_score between 0 and 100),
  passed boolean,
  started_at timestamptz not null default now(),
  submitted_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.learning_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  started_at timestamptz not null default now(),
  ended_at timestamptz,
  duration_seconds integer not null default 0 check (duration_seconds >= 0),
  activity_type text not null default 'learning',
  metadata jsonb not null default '{}'::jsonb
);

create table if not exists public.xp_transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  amount integer not null check (amount > 0),
  reason text not null,
  source_type text,
  source_id uuid,
  idempotency_key text unique,
  created_at timestamptz not null default now()
);

create table if not exists public.achievements (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text,
  icon text,
  xp_reward integer not null default 0 check (xp_reward >= 0),
  criteria jsonb not null default '{}'::jsonb,
  is_published boolean not null default true
);

create table if not exists public.user_achievements (
  user_id uuid not null references auth.users(id) on delete cascade,
  achievement_id uuid not null references public.achievements(id) on delete cascade,
  unlocked_at timestamptz not null default now(),
  primary key(user_id, achievement_id)
);

create or replace function app_private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'display_name', new.raw_user_meta_data ->> 'full_name'))
  on conflict (id) do nothing;
  return new;
end;
$$;
revoke all on function app_private.handle_new_user() from public, anon, authenticated;
drop trigger if exists on_auth_user_created_profile on auth.users;
create trigger on_auth_user_created_profile
after insert on auth.users
for each row execute function app_private.handle_new_user();

create or replace function app_private.apply_xp_transaction()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  new_total integer;
begin
  update public.profiles
  set xp_total = xp_total + new.amount,
      current_rank = case
        when xp_total + new.amount >= 12000 then 'Fluent · B2+'
        when xp_total + new.amount >= 7000 then 'Advanced · B2'
        when xp_total + new.amount >= 4000 then 'Upper-Intermediate · B1+'
        when xp_total + new.amount >= 2200 then 'Intermediate · B1'
        when xp_total + new.amount >= 1000 then 'Pre-Intermediate · A2'
        when xp_total + new.amount >= 400 then 'Beginner · A1'
        else 'Seed · Pre-A1'
      end,
      updated_at = now()
  where id = new.user_id
  returning xp_total into new_total;
  return new;
end;
$$;
revoke all on function app_private.apply_xp_transaction() from public, anon, authenticated;
drop trigger if exists on_xp_transaction_insert on public.xp_transactions;
create trigger on_xp_transaction_insert
after insert on public.xp_transactions
for each row execute function app_private.apply_xp_transaction();

create index if not exists idx_chapters_course_sort on public.chapters(course_id, sort_order);
create index if not exists idx_lessons_chapter_sort on public.lessons(chapter_id, sort_order);
create index if not exists idx_units_lesson_sort on public.lesson_units(lesson_id, sort_order);
create index if not exists idx_vocab_chapter on public.vocabulary_items(chapter_id);
create index if not exists idx_questions_chapter_skill on public.question_bank(chapter_id, skill, is_published);
create index if not exists idx_research_source_code on public.research_sources(source_code);
create index if not exists idx_progress_user on public.lesson_progress(user_id, updated_at desc);
create index if not exists idx_practice_user_chapter on public.practice_rounds(user_id, chapter_id, created_at desc);
create index if not exists idx_speaking_user_chapter on public.speaking_attempts(user_id, chapter_id, attempted_at desc);
create index if not exists idx_tests_user_chapter on public.chapter_test_attempts(user_id, chapter_id, created_at desc);
create index if not exists idx_sessions_user_started on public.learning_sessions(user_id, started_at desc);
create index if not exists idx_xp_user_created on public.xp_transactions(user_id, created_at desc);

-- RLS is enabled on every exposed public table.
alter table public.profiles enable row level security;
alter table public.courses enable row level security;
alter table public.chapters enable row level security;
alter table public.lessons enable row level security;
alter table public.lesson_units enable row level security;
alter table public.vocabulary_items enable row level security;
alter table public.question_bank enable row level security;
alter table public.question_options enable row level security;
alter table public.employer_roles enable row level security;
alter table public.workplace_scenarios enable row level security;
alter table public.research_sources enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.practice_rounds enable row level security;
alter table public.practice_answers enable row level security;
alter table public.speaking_attempts enable row level security;
alter table public.chapter_test_attempts enable row level security;
alter table public.learning_sessions enable row level security;
alter table public.xp_transactions enable row level security;
alter table public.achievements enable row level security;
alter table public.user_achievements enable row level security;

-- Public catalog reads only published learning content. Staff can manage catalog data.
create policy "published courses readable" on public.courses for select to anon, authenticated using (is_published or (select app_private.is_staff()));
create policy "staff manage courses" on public.courses for all to authenticated using ((select app_private.is_staff())) with check ((select app_private.is_staff()));
create policy "published chapters readable" on public.chapters for select to anon, authenticated using (is_published or (select app_private.is_staff()));
create policy "staff manage chapters" on public.chapters for all to authenticated using ((select app_private.is_staff())) with check ((select app_private.is_staff()));
create policy "published lessons readable" on public.lessons for select to anon, authenticated using (is_published or (select app_private.is_staff()));
create policy "staff manage lessons" on public.lessons for all to authenticated using ((select app_private.is_staff())) with check ((select app_private.is_staff()));
create policy "published lesson units readable" on public.lesson_units for select to anon, authenticated using (is_published or (select app_private.is_staff()));
create policy "staff manage lesson units" on public.lesson_units for all to authenticated using ((select app_private.is_staff())) with check ((select app_private.is_staff()));
create policy "published vocabulary readable" on public.vocabulary_items for select to anon, authenticated using (is_published or (select app_private.is_staff()));
create policy "staff manage vocabulary" on public.vocabulary_items for all to authenticated using ((select app_private.is_staff())) with check ((select app_private.is_staff()));
create policy "published questions readable" on public.question_bank for select to anon, authenticated using (is_published or (select app_private.is_staff()));
create policy "staff manage questions" on public.question_bank for all to authenticated using ((select app_private.is_staff())) with check ((select app_private.is_staff()));
create policy "question options readable" on public.question_options for select to anon, authenticated using (
  exists (select 1 from public.question_bank q where q.id = question_id and (q.is_published or (select app_private.is_staff())))
);
create policy "staff manage question options" on public.question_options for all to authenticated using ((select app_private.is_staff())) with check ((select app_private.is_staff()));
create policy "published employer roles readable" on public.employer_roles for select to anon, authenticated using (is_published or (select app_private.is_staff()));
create policy "staff manage employer roles" on public.employer_roles for all to authenticated using ((select app_private.is_staff())) with check ((select app_private.is_staff()));
create policy "published scenarios readable" on public.workplace_scenarios for select to anon, authenticated using (is_published or (select app_private.is_staff()));
create policy "staff manage scenarios" on public.workplace_scenarios for all to authenticated using ((select app_private.is_staff())) with check ((select app_private.is_staff()));
create policy "published research readable" on public.research_sources for select to anon, authenticated using (is_published or (select app_private.is_staff()));
create policy "staff manage research" on public.research_sources for all to authenticated using ((select app_private.is_staff())) with check ((select app_private.is_staff()));
create policy "published achievements readable" on public.achievements for select to anon, authenticated using (is_published or (select app_private.is_staff()));
create policy "staff manage achievements" on public.achievements for all to authenticated using ((select app_private.is_staff())) with check ((select app_private.is_staff()));

create policy "profile read own" on public.profiles for select to authenticated using ((select auth.uid()) = id);
create policy "profile update own" on public.profiles for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

create policy "lesson progress own" on public.lesson_progress for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "practice rounds own" on public.practice_rounds for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "practice answers own" on public.practice_answers for all to authenticated
using (exists (select 1 from public.practice_rounds r where r.id = round_id and r.user_id = (select auth.uid())))
with check (exists (select 1 from public.practice_rounds r where r.id = round_id and r.user_id = (select auth.uid())));
create policy "speaking attempts own" on public.speaking_attempts for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "chapter test attempts own" on public.chapter_test_attempts for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "learning sessions own" on public.learning_sessions for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "xp transactions read own" on public.xp_transactions for select to authenticated using ((select auth.uid()) = user_id);
create policy "user achievements read own" on public.user_achievements for select to authenticated using ((select auth.uid()) = user_id);

-- Explicit API grants are required for newly created tables on current Supabase projects.
grant usage on schema public to anon, authenticated;
grant select on public.courses, public.chapters, public.lessons, public.lesson_units,
  public.vocabulary_items, public.question_bank, public.question_options,
  public.employer_roles, public.workplace_scenarios, public.research_sources,
  public.achievements to anon, authenticated;
grant select on public.profiles, public.lesson_progress, public.practice_rounds,
  public.practice_answers, public.speaking_attempts, public.chapter_test_attempts,
  public.learning_sessions, public.xp_transactions, public.user_achievements to authenticated;
grant update (display_name, avatar_url, locale, updated_at) on public.profiles to authenticated;
grant insert (user_id, lesson_id, unit_id, is_completed, progress_percent, last_position, started_at, completed_at, updated_at)
  on public.lesson_progress to authenticated;
grant update (unit_id, is_completed, progress_percent, last_position, completed_at, updated_at)
  on public.lesson_progress to authenticated;
grant insert (user_id, chapter_id, round_number, question_ids, started_at) on public.practice_rounds to authenticated;
grant update (submitted_at) on public.practice_rounds to authenticated;
grant insert (round_id, question_id, answer) on public.practice_answers to authenticated;
grant insert (user_id, chapter_id, mission_number, transcript) on public.speaking_attempts to authenticated;
grant insert (user_id, chapter_id, attempt_number, question_ids, answers, started_at) on public.chapter_test_attempts to authenticated;
grant insert (user_id, started_at, activity_type, metadata) on public.learning_sessions to authenticated;
grant update (ended_at, duration_seconds, metadata) on public.learning_sessions to authenticated;

-- Server-controlled score and reward columns are writable only by service_role.
grant select, insert, update, delete on all tables in schema public to service_role;
grant usage, select on all sequences in schema public to service_role;

insert into public.courses (slug,title,description,course_type,estimated_minutes,sort_order,is_published)
values
 ('j1-visa-journey','J-1 Visa Journey','Build practical English and understand the Summer Work Travel program through a structured 20-chapter path.','j1_visa',1800,1,true),
 ('employer-interview','Employer Interview','Practice job-specific English, employer interviews and realistic workplace situations.','employer_interview',360,2,true)
on conflict (slug) do nothing;

with c as (select id from public.courses where slug='j1-visa-journey'),
chapters(chapter_number,phase_number,title) as (values
 (1,1,'English Sounds & Survival Phrases'),
 (2,1,'Sentence Order & Be/Do'),
 (3,1,'Build a Natural Self-Introduction'),
 (4,1,'Understand WH-Questions'),
 (5,1,'Present, Past & Future'),
 (6,2,'Explain University & Academic Status'),
 (7,2,'Talk About Family Appropriately'),
 (8,2,'Describe Experience & Transferable Skills'),
 (9,2,'Numbers, Dates, Wages & Time'),
 (10,2,'Listening for Instructions & Clarification'),
 (11,3,'Understand the J-1 Summer Work Travel Purpose'),
 (12,3,'Know Your Sponsor, Employer & Placement'),
 (13,3,'Understand Job Offer, Wages & Housing'),
 (14,3,'Explain Dates, Travel Plan & Return Schedule'),
 (15,3,'Cultural Exchange & Participant Responsibilities'),
 (16,4,'Visa Documents & Interview Process'),
 (17,4,'Explain Your Genuine Program Purpose'),
 (18,4,'Connect the Program to Study & Future Plans'),
 (19,4,'Handle Difficult Questions & Follow-Ups'),
 (20,4,'Full J-1 Interview Simulation & Review')
)
insert into public.chapters(course_id,chapter_number,phase_number,title,estimated_minutes,sort_order,is_published)
select c.id, ch.chapter_number, ch.phase_number, ch.title, 90, ch.chapter_number, true
from c cross join chapters ch
on conflict (course_id,chapter_number) do nothing;

insert into public.achievements(slug,title,description,icon,xp_reward,criteria)
values
 ('first-lesson','First Steps','Complete your first lesson.','book-open',25,'{"type":"lessons_completed","count":1}'),
 ('practice-starter','Practice Starter','Submit your first practice round.','target',20,'{"type":"practice_rounds","count":1}'),
 ('speaking-starter','Speak Up','Complete your first speaking mission.','mic',20,'{"type":"speaking_missions","count":1}'),
 ('chapter-finisher','Chapter Finisher','Pass your first chapter.','flag',100,'{"type":"chapters_passed","count":1}'),
 ('week-streak','Seven-Day Streak','Study on seven different days.','flame',150,'{"type":"streak_days","count":7}')
on conflict (slug) do nothing;

commit;
