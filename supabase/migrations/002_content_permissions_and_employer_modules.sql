-- Content management grants remain guarded by staff-only RLS policies.
grant insert, update, delete on public.courses, public.chapters, public.lessons,
  public.lesson_units, public.vocabulary_items, public.question_bank,
  public.question_options, public.employer_roles, public.workplace_scenarios,
  public.research_sources, public.achievements to authenticated;

-- Seed the three structured lesson pages for each of the 20 J-1 chapters.
with j1 as (
  select id from public.courses where slug = 'j1-visa-journey'
),
page_templates(lesson_number, title, estimated_minutes) as (
  values
    (1, 'Core Concepts & Vocabulary', 30),
    (2, 'Grammar & Guided Practice', 30),
    (3, 'Real-world Communication', 20)
)
insert into public.lessons (
  chapter_id, lesson_number, title, lesson_type, estimated_minutes, sort_order, is_published, content
)
select
  ch.id,
  p.lesson_number,
  p.title,
  'learn',
  p.estimated_minutes,
  p.lesson_number,
  true,
  jsonb_build_object(
    'content_source', 'src/data',
    'chapter_number', ch.chapter_number,
    'page_number', p.lesson_number,
    'content_status', 'awaiting_content_import'
  )
from public.chapters ch
join j1 on j1.id = ch.course_id
cross join page_templates p
on conflict (chapter_id, lesson_number) do nothing;

-- Ten guided learning units per chapter, distributed over the three lesson pages.
with unit_templates(unit_number, lesson_number, title, unit_type, estimated_minutes) as (
  values
    (1,1,'Learning Map & Warm-up','warmup',5),
    (2,1,'Core Concept Lesson','concept',9),
    (3,1,'Vocabulary Workshop','vocabulary',9),
    (4,2,'Grammar Deep Dive','grammar',11),
    (5,2,'Guided Sentence Builder','sentence_builder',9),
    (6,2,'Reading in Context','reading',9),
    (7,3,'Listening Lab','listening',9),
    (8,3,'Practice Studio','practice',7),
    (9,3,'Real-life Speaking Mission','speaking',5),
    (10,3,'Review & Mastery Check','review',7)
)
insert into public.lesson_units (
  lesson_id, unit_number, title, unit_type, estimated_minutes, sort_order, is_published, content
)
select
  l.id,
  u.unit_number,
  u.title,
  u.unit_type,
  u.estimated_minutes,
  u.unit_number,
  true,
  jsonb_build_object(
    'chapter_number', ch.chapter_number,
    'unit_number', u.unit_number,
    'content_status', 'awaiting_content_import'
  )
from public.chapters ch
join public.lessons l on l.chapter_id = ch.id
join unit_templates u on u.lesson_number = l.lesson_number
join public.courses c on c.id = ch.course_id and c.slug = 'j1-visa-journey'
on conflict (lesson_id, unit_number) do nothing;

-- Seven modules for the six-hour employer interview track.
with employer as (
  select id from public.courses where slug = 'employer-interview'
),
modules(module_number, title, estimated_minutes) as (
  values
    (1,'Employer Interview Foundations',45),
    (2,'Self-introduction & Motivation',45),
    (3,'Work Experience & Transferable Skills',45),
    (4,'Job-specific English',60),
    (5,'Role-based Interview Practice',75),
    (6,'Workplace Scenarios & Problem Solving',45),
    (7,'Mock Interview & Final Review',45)
)
insert into public.chapters (
  course_id, chapter_number, title, estimated_minutes, sort_order, is_published
)
select e.id, m.module_number, m.title, m.estimated_minutes, m.module_number, true
from employer e cross join modules m
on conflict (course_id, chapter_number) do nothing;
