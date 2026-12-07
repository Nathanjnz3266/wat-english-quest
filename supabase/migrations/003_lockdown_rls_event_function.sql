-- This function is bound to the ensure_rls event trigger and must remain
-- available to PostgreSQL's event-trigger execution context. It should not
-- be callable as an exposed PostgREST RPC by browser roles.
revoke execute on function public.rls_auto_enable() from public, anon, authenticated;
