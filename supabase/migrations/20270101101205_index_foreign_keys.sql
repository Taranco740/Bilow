-- Cover all foreign-key columns identified by the Supabase performance advisor.
create index if not exists blueprints_book_id_idx on public.blueprints (book_id);
create index if not exists blueprints_category_id_idx on public.blueprints (category_id);
create index if not exists bookmarks_blueprint_id_idx on public.bookmarks (blueprint_id);
create index if not exists bookmarks_book_id_idx on public.bookmarks (book_id);
create index if not exists bookmarks_chapter_id_idx on public.bookmarks (chapter_id);
create index if not exists bookmarks_lesson_id_idx on public.bookmarks (lesson_id);
create index if not exists books_author_id_idx on public.books (author_id);
create index if not exists highlights_blueprint_id_idx on public.highlights (blueprint_id);
create index if not exists highlights_book_id_idx on public.highlights (book_id);
create index if not exists highlights_chapter_id_idx on public.highlights (chapter_id);
create index if not exists highlights_lesson_id_idx on public.highlights (lesson_id);
create index if not exists reading_progress_blueprint_id_idx on public.reading_progress (blueprint_id);
create index if not exists reading_progress_book_id_idx on public.reading_progress (book_id);
create index if not exists reading_progress_chapter_id_idx on public.reading_progress (chapter_id);
create index if not exists reading_progress_lesson_id_idx on public.reading_progress (lesson_id);
create index if not exists user_library_book_id_idx on public.user_library (book_id);
