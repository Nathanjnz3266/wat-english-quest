# Supabase MCP Learning & Operations Plan
The user is learning Supabase from beginner level. Explain tables, rows, keys, relationships, migrations and RLS while building.

MCP capabilities to add/configure:
- Check connection and project status without exposing credentials
- Inspect tables, columns, indexes, constraints and policies
- Draft versioned SQL migrations
- Apply migrations only to development after explicit approval
- Insert, update and select test rows using parameterized operations
- Test RLS as authenticated users
- Inspect migration history and export/backup data
- Separate local, development, staging and production environments

Safety: never expose service-role keys in client bundles; keep secrets in ignored env files; use RLS for user-owned rows; prefer reviewed migrations; require approval for destructive/bulk/production operations; use synthetic test data.
