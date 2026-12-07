-- 004: extend profile fields for email and Google registration.
alter table public.profiles
  add column if not exists firstname text,
  add column if not exists lastname text,
  add column if not exists phone text;

create unique index if not exists profiles_username_lower_unique
  on public.profiles (lower(username))
  where username is not null;

create or replace function app_private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  metadata jsonb := coalesce(new.raw_user_meta_data, '{}'::jsonb);
  first_name text := nullif(btrim(coalesce(metadata ->> 'firstname', metadata ->> 'given_name')), '');
  last_name text := nullif(btrim(coalesce(metadata ->> 'lastname', metadata ->> 'family_name')), '');
  full_name text := nullif(btrim(coalesce(metadata ->> 'display_name', metadata ->> 'full_name')), '');
  user_name text := nullif(lower(btrim(metadata ->> 'username')), '');
  phone_number text := nullif(btrim(metadata ->> 'phone'), '');
begin
  if full_name is null then
    full_name := nullif(btrim(concat_ws(' ', first_name, last_name)), '');
  end if;

  insert into public.profiles (id, username, firstname, lastname, phone, display_name, avatar_url)
  values (new.id, user_name, first_name, last_name, phone_number, full_name, nullif(metadata ->> 'avatar_url', ''))
  on conflict (id) do update set
    username = coalesce(excluded.username, public.profiles.username),
    firstname = coalesce(excluded.firstname, public.profiles.firstname),
    lastname = coalesce(excluded.lastname, public.profiles.lastname),
    phone = coalesce(excluded.phone, public.profiles.phone),
    display_name = coalesce(excluded.display_name, public.profiles.display_name),
    avatar_url = coalesce(excluded.avatar_url, public.profiles.avatar_url),
    updated_at = now();
  return new;
end;
$$;

revoke all on function app_private.handle_new_user() from public, anon, authenticated;
drop trigger if exists on_auth_user_created_profile on auth.users;
create trigger on_auth_user_created_profile
after insert or update of raw_user_meta_data on auth.users
for each row execute function app_private.handle_new_user();

comment on column public.profiles.firstname is 'User first name; synchronized from Supabase Auth metadata.';
comment on column public.profiles.lastname is 'User last name; synchronized from Supabase Auth metadata.';
comment on column public.profiles.phone is 'Optional contact phone number; synchronized from Supabase Auth metadata.';
comment on column public.profiles.username is 'Unique case-insensitive public username; password is managed only by Supabase Auth.';
