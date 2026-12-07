# WAT English Quest

A beginner-first English learning web app for Work & Travel employer interviews and J-1 visa interview preparation.

## Run locally
```powershell
cd C:\pj\wat-english-quest
npm install
npm run dev
``
Open http://localhost:3000

## Current features
- 20-chapter J-1 course designed for a 12-week pathway.
- Six-hour employer interview course (7 modules / 360 minutes).
- Unique chapter practice activities, vocabulary mini-games and sequential unlocking.
- 29 newly phrased employer interview prompts based on the topics in the user's prior practice PDF; question 30 remains excluded.
- Reading, listening and speaking assessments with chapter gates.
- XP, CEFR-inspired ranks and learning-time tracking.
- Responsive layouts for desktop, tablet and mobile.
- Browser speech playback and optional speech recognition.
- Local browser progress storage (no account or cross-device sync yet).

## Important limitations
This is a learning prototype. Progress is stored in localStorage, the practice coach is a lightweight demo and is not connected to GPT API, and speaking transcription is not an objective pronunciation score. CEFR-inspired ranks are not official certificates. Readiness scores are not probabilities of visa approval or hiring.

See docs/COURSE_BLUEPRINT.md and docs/ROADMAP.md. Supabase migration is a draft and has not been applied.
