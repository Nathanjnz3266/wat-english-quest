# Development Roadmap

## Newly implemented
- 40-source research database (18 employer/program/agency/university sources and 22 J-1 government/regulatory sources), with URL, source type, contribution, reliability and access date.
- Research Center view with separate Employer and J-1 source lists.
- Structured interview question bank: 15 Employer + 16 J-1 questions, each with Thai translation, Thai pronunciation guide, beginner answer, Thai answer translation, answer pronunciation, follow-up and tips.
- Expanded 20-chapter deep lesson guide with learning objective, grammar focus, sentence frames, model sentences, chapter-specific Thai explanation, guided practice, common mistakes and after-class mission.
- J-1 progression divided into four locked phases with five chapters each: English Foundations (01–05), Personal & Academic Profile (06–10), J-1 Program Knowledge (11–15), and Visa Interview Ready (16–20).
- Each J-1 chapter requires at least five submitted Practice rounds (10 questions each), all 10 Speaking missions, and a 10-question Chapter Test. Chapter Test must score at least 80%; weighted chapter score is 80% test + 20% Speaking and must also reach 80% to unlock the next chapter.
- A phase unlocks only after every chapter in the previous phase is passed and its average chapter score is above 80%.
- Each chapter has 80 minutes of guided Learn content plus a 10-minute Chapter Test; the 20 chapters total approximately 30 guided study hours across 12 weeks, excluding repeat practice.
- Expanded Employer role practice now covers 22 job families, including Arcade Attendant, Game Attendant / Game Operator, Cashier and other seasonal roles; Module 6 includes workplace scenarios.
- Existing 29-topic employer list retained separately; question 30 remains excluded from that earlier list.

- Replaced the old persistent lesson tabs with a Learn workspace and right-side Learn Companion; the chapter ends at two large Practice / Speaking mode cards.
- Added randomized 10-question Practice rounds with editable answers until submission, recent-question/answer avoidance, unlimited retries and a five-round minimum.
- Added 10 required Speaking missions per chapter, a 20% weighted score and browser transcript keyword rubric; this is not validated pronunciation scoring.
- Locked Chapter Test behind Practice and Speaking completion, randomized mixed-format 10-question sets, second-attempt hints and an 80% pass requirement.
- Added a randomized, one-time vocabulary Mini-Game inside Learn after at least 25% lesson progress.
- Chapter workflow state is stored in Local Storage and resumes the active lesson/mode, practice round, speaking topic and test attempt.

## Remaining
1. Expand each structured bank to a larger reviewed pool (target 50+ per track) and use stable IDs, topic tags and duplicate detection.
2. Add multiple unique mock-interview forms and adaptive follow-up logic; ensure no repeated semantic questions within a test attempt.
3. Build real audio recordings with varied accents and human-reviewed transcripts.
4. Connect GPT API through a secure server-side route for open-ended coaching.
5. Connect Supabase Auth and persistence; test RLS in development before production.
6. Validate mobile accessibility, keyboard navigation, screen readers and browser speech fallback.
7. Calibrate any objective speaking score with validated assessment methods before presenting proficiency claims.
8. Do not show statistical visa/hiring pass probability without a reliable, consented, representative outcome dataset and validation.

- Removed Learn Companion; added selective, chapter-aware bottom-right Tips with rise/fold animations on selected Learning Units only.
- Chapter pass condition updated to combined weighted score: Speaking 20% + Chapter Test 80% >= 80%; Chapter Test no longer has a separate minimum threshold.
