import Link from "next/link";

export function QuizTrackingNotice({ detail }: { detail: string }) {
  return (
    <main className="min-h-screen flex items-center justify-center p-4 sm:p-6">
      <section className="panel w-full max-w-xl p-5 sm:p-8" role="alert">
        <h1 className="text-2xl font-extrabold">Quiz tracking needs setup</h1>
        <p className="muted text-sm leading-6 mt-3">
          Apply <code>20261219000100_quiz_attempts.sql</code> followed by <code>20261219000101_seed_quiz_answer_keys.sql</code> from the Supabase SQL Editor, then reload this page.
        </p>
        <p className="text-xs text-red-700 bg-red-50 rounded-lg p-3 mt-4 break-words">{detail}</p>
        <Link href="/dashboard" className="btn btn-primary mt-5">Back to dashboard</Link>
      </section>
    </main>
  );
}
