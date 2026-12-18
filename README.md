# DataQuest Academy
Responsive data analytics MCQ practice portal with authenticated student accounts, subject practice and a 50-mark mixed test.

## Run locally
1. Install Node.js 20.9+ and VS Code.
2. Open this folder in VS Code.
3. Run `npm install`
4. Create a Supabase project and enable Email/Password authentication. To allow Google sign-in, also enable the Google provider under Supabase Authentication providers and add your Google OAuth client credentials.
5. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` from the Supabase project API settings. The legacy `NEXT_PUBLIC_SUPABASE_ANON_KEY` is also supported.
6. In Supabase Authentication URL settings, add the local app origin and `/auth/callback` to the allowed redirect URLs (for example `http://localhost:3000/**`). For Google sign-in, also add the Supabase OAuth callback URL shown in the Google provider settings to your Google OAuth client's authorized redirect URIs.
7. Run `npm run dev`
8. Visit the local URL shown in the terminal.

Students can create accounts, sign in, reset forgotten passwords, take subject quizzes, review incorrect and unanswered questions, and retry incorrect answers. The mixed test contains 50 questions worth one mark each, covering every subject.

Questions and quiz results are currently stored in source code and are not persisted to a database.
