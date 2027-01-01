create or replace function public.set_updated_at()
returns trigger language plpgsql set search_path = pg_catalog
as $$ begin new.updated_at = now(); return new; end; $$;
revoke all on function public.set_updated_at() from public, anon, authenticated;
create trigger profiles_set_updated_at before update on public.profiles for each row execute function public.set_updated_at();
create trigger books_set_updated_at before update on public.books for each row execute function public.set_updated_at();
create trigger book_chapters_set_updated_at before update on public.book_chapters for each row execute function public.set_updated_at();
create trigger blueprints_set_updated_at before update on public.blueprints for each row execute function public.set_updated_at();
create trigger blueprint_lessons_set_updated_at before update on public.blueprint_lessons for each row execute function public.set_updated_at();
create trigger reading_progress_set_updated_at before update on public.reading_progress for each row execute function public.set_updated_at();
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = ''
as $$ begin
 insert into public.profiles (id, display_name)
 values (new.id, nullif(new.raw_user_meta_data ->> 'display_name', ''))
 on conflict (id) do nothing;
 return new;
end; $$;
revoke all on function public.handle_new_user() from public, anon, authenticated;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();
insert into storage.buckets (id, name, public) values
 ('book-covers','book-covers',true),('avatars','avatars',true),('book-files','book-files',false)
on conflict (id) do update set public = excluded.public;
create policy "Public can view book covers" on storage.objects for select to anon, authenticated using (bucket_id = 'book-covers');
create policy "Public can view avatars" on storage.objects for select to anon, authenticated using (bucket_id = 'avatars');
create policy "Users upload own avatar" on storage.objects for insert to authenticated with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "Users update own avatar" on storage.objects for update to authenticated using (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text) with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "Users delete own avatar" on storage.objects for delete to authenticated using (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text);
