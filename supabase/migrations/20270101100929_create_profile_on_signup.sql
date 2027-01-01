-- Create a profile automatically for every newly registered Supabase Auth user.
-- The function runs with its owner's privileges so the auth trigger can create
-- the profile without granting clients permission to insert arbitrary profiles.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  requested_language text;
begin
  requested_language := new.raw_user_meta_data ->> 'preferred_language';

  insert into public.profiles (id, display_name, preferred_language)
  values (
    new.id,
    nullif(trim(new.raw_user_meta_data ->> 'display_name'), ''),
    case when requested_language = 'so'
      then 'so'::public.content_language
      else 'en'::public.content_language
    end
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
