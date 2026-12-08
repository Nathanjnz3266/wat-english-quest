# WAT English Quest — Supabase setup

## Current project

- Project: wat-english-quest-db
- Project ref: rlotqskdepuuoesqbfnm
- Region: ap-southeast-1
- API URL: https://rlotqskdepuuoesqbfnm.supabase.co

## Database migrations

1. Apply `supabase/migrations/001_initial_schema.sql` to the development project.
2. Apply `supabase/migrations/002_content_permissions_and_employer_modules.sql`.
3. Apply `supabase/migrations/003_lockdown_rls_event_function.sql`.
4. Verify tables, policies, indexes, triggers and migration history.
5. Regenerate `src/lib/supabase/database.types.ts` after future schema changes.

The three migrations have been applied to the connected Supabase project and verified. The database currently contains the two course records, 20 J-1 chapters, seven employer-interview modules, 60 lesson-page records, 200 learning-unit records and five starter achievements. Lesson content, vocabulary, question banks, workplace scenarios and the 40 research-source records still need to be imported from `src/data` in a separate content migration.

The migrations are version-controlled in this repository. Do not edit the live database manually without recording the change in a migration.

## Environment variables

Copy `.env.example` to `.env.local` and fill in the project URL and publishable key.

- `NEXT_PUBLIC_SUPABASE_URL`: safe to expose to the browser.
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`: safe to expose when RLS is correctly configured.
- `SUPABASE_SECRET_KEY`: server-only elevated key. Never commit it, expose it to client components, or prefix it with `NEXT_PUBLIC_`.
- `OPENAI_API_KEY`: required by the Employer Interview Bootcamp Speaking Test. The server uses OpenAI Whisper (`whisper-1`) to transcribe submitted recordings and `gpt-4o-mini` to evaluate relevance, completeness, grammar and vocabulary. Keep this key server-only; never add a `NEXT_PUBLIC_` prefix. Configure it in `.env.local` for local development and in Vercel Project Settings → Environment Variables for Preview/Production, then redeploy.

## Auth

The database trigger creates a profile row after a Supabase Auth user signs up. Use Supabase Auth email/password sign-up and sign-in. Email confirmation behavior is controlled in Supabase Auth settings.

## Developer access

Developer access is an application role stored in `app_private.user_roles`, not a client-editable profile field.

1. Create the developer account in Supabase Auth.
2. Confirm the account's Auth user UUID.
3. As the project owner, grant the role using the SQL Editor:

```sql
insert into app_private.user_roles (user_id, role)
values ('AUTH_USER_UUID_HERE', 'developer')
on conflict do nothing;
```

Do not expose a public API that lets users assign their own developer/staff role. Developer role assignment should only be performed by the project owner or a trusted server-side administrative process.

## API routes

- `GET /api/health`: reports whether public Supabase configuration exists.
- `GET /api/account`: returns the authenticated user's profile.
- `PATCH /api/account`: updates only display name, avatar URL and locale.

The Supabase auto-generated REST API is also available under `/rest/v1` after the tables are created. All table access is subject to grants and RLS.

## Security notes

- Do not ship a secret/service-role key to the browser.
- Do not trust a user ID supplied by the browser; use the verified Auth user.
- XP, rank, test scores and answer keys are server-controlled.
- RLS is the database security boundary; route-level checks are not a replacement.


## Employer Bootcamp speaking assessment

- The Practice stage contains five spoken interview questions in each of the seven chapters.
- Learners record an answer in the browser, listen back, submit it for transcription and AI feedback, and can review or edit their transcript.
- Transcripts and evaluation feedback are saved in the existing Supabase `speaking_attempts` table with per-user RLS and cached in browser local storage. Attempts sync to the signed-in account across devices. Raw audio is sent to OpenAI for transcription and is not retained by this app.
- The server route requires an authenticated Supabase user and the server-only `OPENAI_API_KEY`.
- Speech transcription uses OpenAI Whisper. Text evaluation uses `gpt-4o-mini` and scores relevance, completeness, grammar and vocabulary.
- The current AI evaluation does not score pronunciation, accent, speaking speed or vocal fluency. It evaluates the recognized transcript only.
- Without `OPENAI_API_KEY`, learners can still type and save transcript-only answers locally, but AI transcription/evaluation is unavailable.
