create extension if not exists pgcrypto;

create type public.content_status as enum ('draft','review','published','archived');
create type public.content_language as enum ('en','so');

create table public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 display_name text, avatar_url text,
 preferred_language public.content_language not null default 'en',
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.authors (
 id uuid primary key default gen_random_uuid(), name text not null, biography text,
 created_at timestamptz not null default now()
);
create table public.categories (
 id uuid primary key default gen_random_uuid(), name text not null, slug text not null unique,
 description text, language public.content_language not null default 'en',
 created_at timestamptz not null default now()
);
create table public.books (
 id uuid primary key default gen_random_uuid(),
 author_id uuid references public.authors(id) on delete set null,
 category_id uuid references public.categories(id) on delete set null,
 title text not null, subtitle text, slug text not null unique, description text,
 language public.content_language not null default 'en', cover_image_path text, isbn text,
 publication_year integer, page_count integer check (page_count is null or page_count > 0),
 estimated_read_minutes integer check (estimated_read_minutes is null or estimated_read_minutes > 0),
 status public.content_status not null default 'draft', published_at timestamptz,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.book_chapters (
 id uuid primary key default gen_random_uuid(), book_id uuid not null references public.books(id) on delete cascade,
 title text not null, slug text not null, chapter_number integer not null check (chapter_number > 0),
 content jsonb not null default '{}'::jsonb,
 estimated_read_minutes integer check (estimated_read_minutes is null or estimated_read_minutes > 0),
 created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
 unique(book_id, chapter_number), unique(book_id, slug)
);
create table public.blueprints (
 id uuid primary key default gen_random_uuid(), book_id uuid references public.books(id) on delete set null,
 category_id uuid references public.categories(id) on delete set null,
 title text not null, subtitle text, slug text not null unique, summary text,
 language public.content_language not null default 'en', cover_image_path text,
 difficulty text not null default 'beginner' check (difficulty in ('beginner','intermediate','advanced')),
 estimated_read_minutes integer check (estimated_read_minutes is null or estimated_read_minutes > 0),
 status public.content_status not null default 'draft', published_at timestamptz,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.blueprint_lessons (
 id uuid primary key default gen_random_uuid(), blueprint_id uuid not null references public.blueprints(id) on delete cascade,
 title text not null, lesson_number integer not null check (lesson_number > 0),
 body jsonb not null default '{}'::jsonb, key_takeaways jsonb not null default '[]'::jsonb, exercise jsonb,
 estimated_read_minutes integer check (estimated_read_minutes is null or estimated_read_minutes > 0),
 created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
 unique(blueprint_id, lesson_number)
);
create table public.reading_progress (
 id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
 book_id uuid references public.books(id) on delete cascade,
 chapter_id uuid references public.book_chapters(id) on delete cascade,
 blueprint_id uuid references public.blueprints(id) on delete cascade,
 lesson_id uuid references public.blueprint_lessons(id) on delete cascade,
 progress_percent numeric(5,2) not null default 0 check (progress_percent between 0 and 100),
 last_position jsonb not null default '{}'::jsonb, completed_at timestamptz,
 last_read_at timestamptz not null default now(), created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 check (num_nonnulls(book_id, blueprint_id) = 1),
 check ((book_id is not null and lesson_id is null) or (blueprint_id is not null and chapter_id is null))
);
create table public.bookmarks (
 id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
 book_id uuid references public.books(id) on delete cascade, chapter_id uuid references public.book_chapters(id) on delete cascade,
 blueprint_id uuid references public.blueprints(id) on delete cascade, lesson_id uuid references public.blueprint_lessons(id) on delete cascade,
 label text, position jsonb not null default '{}'::jsonb, note text, created_at timestamptz not null default now(),
 check (num_nonnulls(book_id, blueprint_id) = 1)
);
create table public.highlights (
 id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
 book_id uuid references public.books(id) on delete cascade, chapter_id uuid references public.book_chapters(id) on delete cascade,
 blueprint_id uuid references public.blueprints(id) on delete cascade, lesson_id uuid references public.blueprint_lessons(id) on delete cascade,
 selected_text text not null, note text, color text not null default 'gold' check (color in ('gold','green','blue','pink')),
 position jsonb not null default '{}'::jsonb, created_at timestamptz not null default now(),
 check (num_nonnulls(book_id, blueprint_id) = 1)
);
create table public.user_library (
 user_id uuid not null references auth.users(id) on delete cascade,
 book_id uuid not null references public.books(id) on delete cascade, added_at timestamptz not null default now(),
 primary key(user_id, book_id)
);
create table public.book_tags (
 book_id uuid not null references public.books(id) on delete cascade, tag text not null, primary key(book_id, tag)
);

create index books_status_language_idx on public.books(status, language, published_at desc);
create index books_category_id_idx on public.books(category_id);
create index chapters_book_order_idx on public.book_chapters(book_id, chapter_number);
create index blueprints_status_language_idx on public.blueprints(status, language, published_at desc);
create index lessons_blueprint_order_idx on public.blueprint_lessons(blueprint_id, lesson_number);
create index reading_progress_user_last_read_idx on public.reading_progress(user_id, last_read_at desc);
create index bookmarks_user_created_idx on public.bookmarks(user_id, created_at desc);
create index highlights_user_created_idx on public.highlights(user_id, created_at desc);
create index book_tags_tag_idx on public.book_tags(tag);

alter table public.profiles enable row level security;
alter table public.authors enable row level security;
alter table public.categories enable row level security;
alter table public.books enable row level security;
alter table public.book_chapters enable row level security;
alter table public.blueprints enable row level security;
alter table public.blueprint_lessons enable row level security;
alter table public.reading_progress enable row level security;
alter table public.bookmarks enable row level security;
alter table public.highlights enable row level security;
alter table public.user_library enable row level security;
alter table public.book_tags enable row level security;

create policy "Users read own profile" on public.profiles for select to authenticated using ((select auth.uid()) = id);
create policy "Users update own profile" on public.profiles for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);
create policy "Published authors are readable" on public.authors for select to anon, authenticated using (exists (select 1 from public.books b where b.author_id = authors.id and b.status = 'published'));
create policy "Published categories are readable" on public.categories for select to anon, authenticated using (exists (select 1 from public.books b where b.category_id = categories.id and b.status = 'published') or exists (select 1 from public.blueprints p where p.category_id = categories.id and p.status = 'published'));
create policy "Published books are readable" on public.books for select to anon, authenticated using (status = 'published');
create policy "Chapters of published books are readable" on public.book_chapters for select to anon, authenticated using (exists (select 1 from public.books b where b.id = book_id and b.status = 'published'));
create policy "Published blueprints are readable" on public.blueprints for select to anon, authenticated using (status = 'published');
create policy "Lessons of published blueprints are readable" on public.blueprint_lessons for select to anon, authenticated using (exists (select 1 from public.blueprints p where p.id = blueprint_id and p.status = 'published'));
create policy "Users manage own reading progress" on public.reading_progress for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Users manage own bookmarks" on public.bookmarks for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Users manage own highlights" on public.highlights for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Users manage own library" on public.user_library for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Published book tags are readable" on public.book_tags for select to anon, authenticated using (exists (select 1 from public.books b where b.id = book_id and b.status = 'published'));

grant select on public.authors, public.categories, public.books, public.book_chapters, public.blueprints, public.blueprint_lessons, public.book_tags to anon, authenticated;
grant select, update on public.profiles to authenticated;
grant select, insert, update, delete on public.reading_progress, public.bookmarks, public.highlights, public.user_library to authenticated;
grant all on public.profiles, public.authors, public.categories, public.books, public.book_chapters, public.blueprints, public.blueprint_lessons, public.reading_progress, public.bookmarks, public.highlights, public.user_library, public.book_tags to service_role;
