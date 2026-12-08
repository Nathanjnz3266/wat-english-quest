begin;

create or replace function app_private.is_developer()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from app_private.user_roles r
    where r.user_id = (select auth.uid()) and r.role = 'developer'
  );
$$;
revoke all on function app_private.is_developer() from public, anon;
grant execute on function app_private.is_developer() to authenticated;

create or replace function public.current_account_role()
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce((
    select r.role from app_private.user_roles r
    where r.user_id = (select auth.uid())
    order by case r.role when 'developer' then 1 when 'staff' then 2 else 3 end
    limit 1
  ), 'learner');
$$;
revoke all on function public.current_account_role() from public, anon;
grant execute on function public.current_account_role() to authenticated;

create or replace function public.admin_list_accounts()
returns table (
  user_id uuid, email text, username text, display_name text, role text, created_at timestamptz
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not app_private.is_developer() then
    raise exception using errcode = '42501', message = 'Developer role required';
  end if;

  return query
  select u.id, u.email::text, p.username,
    coalesce(p.display_name, concat_ws(' ', p.firstname, p.lastname)),
    coalesce(r.role, 'learner'), u.created_at
  from auth.users u
  left join public.profiles p on p.id = u.id
  left join lateral (
    select ur.role from app_private.user_roles ur
    where ur.user_id = u.id
    order by case ur.role when 'developer' then 1 when 'staff' then 2 else 3 end
    limit 1
  ) r on true
  where u.deleted_at is null
  order by u.created_at desc;
end;
$$;
revoke all on function public.admin_list_accounts() from public, anon;
grant execute on function public.admin_list_accounts() to authenticated;

create or replace function public.admin_set_account_role(p_user_id uuid, p_role text)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  current_target_role text;
  developer_count integer;
begin
  perform pg_advisory_xact_lock(hashtext('wat-english-quest:role-management'));

  if not app_private.is_developer() then
    raise exception using errcode = '42501', message = 'Developer role required';
  end if;
  if p_user_id is null or p_role is null or p_role not in ('learner', 'staff', 'developer') then
    raise exception using errcode = '22023', message = 'Invalid user or role';
  end if;
  if not exists (select 1 from auth.users u where u.id = p_user_id and u.deleted_at is null) then
    raise exception using errcode = '22023', message = 'Account not found';
  end if;

  select ur.role into current_target_role
  from app_private.user_roles ur
  where ur.user_id = p_user_id
  order by case ur.role when 'developer' then 1 when 'staff' then 2 else 3 end
  limit 1;

  if current_target_role = p_role then return p_role; end if;

  if current_target_role = 'developer' and p_role <> 'developer' then
    select count(*)::integer into developer_count
    from app_private.user_roles ur where ur.role = 'developer';
    if developer_count <= 1 then
      raise exception using errcode = '23514', message = 'Cannot remove the last Developer account';
    end if;
  end if;

  delete from app_private.user_roles where user_id = p_user_id;
  if p_role in ('developer', 'staff') then
    insert into app_private.user_roles (user_id, role, created_by)
    values (p_user_id, p_role, auth.uid());
  end if;
  return p_role;
end;
$$;
revoke all on function public.admin_set_account_role(uuid, text) from public, anon;
grant execute on function public.admin_set_account_role(uuid, text) to authenticated;

-- Bootstrap the first registered account as the initial Developer when accounts already exist.
insert into app_private.user_roles (user_id, role, created_by)
select u.id, 'developer', u.id
from auth.users u
where u.deleted_at is null
order by u.created_at asc
limit 1
on conflict (user_id, role) do nothing;

commit;
