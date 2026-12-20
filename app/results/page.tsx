"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, Medal } from "lucide-react";
import { mixedQuizzes } from "@/lib/mixed-quizzes";
import { subjects } from "@/lib/questions";
import { topicSeries } from "@/lib/topic-series";
import { readSavedAttempts, type SavedAttempt } from "@/lib/gamification";

const quizTitles = new Map<string, string>([
  ...mixedQuizzes.map((quiz) => [quiz.id, quiz.title] as const),
  ...subjects.map((subject) => [`subject:${subject.id}`, `${subject.name} practice`] as const),
  ...topicSeries.flatMap((series) =>
    series.topics.flatMap((topic) =>
      ["beginner", "intermediate", "advance", "expert"].map(
        (difficulty) =>
          [`${series.id}:${topic.name}:${difficulty}`, `${series.name} · ${topic.name} · ${difficulty[0].toUpperCase()}${difficulty.slice(1)}`] as const,
      ),
    ),
  ),
]);

export default function Results() {
  const [attempts, setAttempts] = useState<SavedAttempt[] | null>(null);

  useEffect(() => {
    setAttempts(readSavedAttempts());
  }, []);

  return (
    <main className="min-h-screen py-6 sm:py-10">
      <div className="wrap max-w-4xl">
        <Link href="/dashboard" className="text-sm font-bold text-[#276247] inline-flex items-center gap-2 mb-7">
          <ArrowLeft size={16} /> Back to dashboard
        </Link>
        <div className="flex items-start gap-3 mb-7">
          <div className="h-11 w-11 rounded-xl bg-[#eaf3ed] text-[#276247] flex items-center justify-center shrink-0">
            <Medal size={21} />
          </div>
          <div>
            <div className="text-xs font-extrabold tracking-widest uppercase text-[#397653] mb-1">Your progress</div>
            <h1 className="text-3xl sm:text-4xl font-extrabold">Quiz results</h1>
            <p className="muted text-sm mt-2">Scores from your submitted attempts, saved on this device.</p>
          </div>
        </div>

        {attempts === null ? null : attempts.length === 0 ? (
          <section className="panel p-6 sm:p-8 text-center">
            <h2 className="font-extrabold text-lg">No results yet</h2>
            <p className="muted text-sm mt-2">Complete a quiz and your score will appear here.</p>
            <Link href="/exam/mixed" className="btn btn-primary mt-5">Choose a quiz</Link>
          </section>
        ) : (
          <div className="space-y-3">
            {[...attempts].reverse().map((attempt, attemptIndex) => {
              const percentage = Math.round((attempt.score / attempt.totalQuestions) * 100);
              return (
                <article key={attemptIndex} className="panel p-4 sm:p-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="min-w-0">
                      <h2 className="font-extrabold text-base sm:text-lg break-words">
                        {quizTitles.get(attempt.quizId) ?? "Quiz"}
                      </h2>
                      <p className="text-xs muted mt-1">
                        <time dateTime={attempt.createdAt}>
                          {new Date(attempt.createdAt).toLocaleString()}
                        </time>
                      </p>
                    </div>
                    <div className="flex items-baseline gap-2 sm:text-right shrink-0">
                      <span className="text-2xl font-extrabold text-[#276247]">
                        {attempt.score}/{attempt.totalQuestions}
                      </span>
                      <span className="text-sm font-bold muted">{percentage}%</span>
                    </div>
                  </div>
                  <div className="progress mt-4">
                    <span style={{ width: `${percentage}%` }} />
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
