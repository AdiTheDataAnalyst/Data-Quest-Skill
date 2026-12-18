# DataQuest Academy
Responsive data analytics MCQ practice portal with authenticated student accounts, subject practice and ten 50-question mixed quizzes.

## Screenshot
![DataQuest Academy homepage](public/dataquest-homepage.png)

## Run locally
1. Install Node.js 20.9+ and VS Code.
2. Open this folder in VS Code.
3. Run `npm install`
4. Create a Supabase project and enable Email/Password authentication.
5. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` from the Supabase project API settings. The legacy `NEXT_PUBLIC_SUPABASE_ANON_KEY` is also supported.
6. In Supabase Authentication URL settings, add the local app origin and `/auth/callback` to the allowed redirect URLs (for example `http://localhost:3000/**`).
7. In the Supabase SQL Editor, run `supabase/migrations/20261219000100_quiz_attempts.sql` and then `supabase/migrations/20261219000101_seed_quiz_answer_keys.sql` to create quiz tracking and seed the private answer keys.
8. Run `npm run dev`
9. Visit the local URL shown in the terminal.

Students can create accounts, sign in, reset forgotten passwords, take subject practices, and choose from ten 50-question mixed quizzes. Each quiz has a three-submission limit per student, and marks are saved to the student's results section in Supabase.

The ten mixed quizzes contain 500 distinct questions covering SQL, Python, statistics, machine learning, data quality, visualization, analytics, experimentation, data engineering, and data ethics.
