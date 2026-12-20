"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ChartNoAxesColumnIncreasing } from "lucide-react";
import { mixedQuizzes } from "@/lib/mixed-quizzes";

type SavedAttempt = { quizId: string; score: number; totalQuestions: number; createdAt: string };

export default function MixedExam() {
  const [attempts, setAttempts] = useState<SavedAttempt[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      setAttempts(JSON.parse(window.localStorage.getItem("dq-quiz-attempts") ?? "[]") as SavedAttempt[]);
    } catch {
      setAttempts([]);
    }
    setReady(true);
  }, []);

  return (
    <main className="min-h-screen py-6 sm:py-10">
      <div className="wrap">
        <header className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <Link href="/dashboard" className="font-extrabold text-sm text-[#276247] inline-flex items-center gap-2">
            <ChartNoAxesColumnIncreasing size={18} /> DataQuest Academy
          </Link>
          <Link href="/results" className="text-sm font-bold text-[#276247]">View results</Link>
        </header>

        <div className="mb-7">
          <div className="text-xs font-extrabold tracking-widest uppercase text-[#397653] mb-2">Mixed assessments</div>
          <h1 className="text-3xl sm:text-4xl font-extrabold">Choose a 50-mark quiz</h1>
          <p className="muted text-sm mt-2">Each quiz is 50 marks with 60 minutes. You can submit each one up to 3 times.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {mixedQuizzes.map((quiz) => {
            const used = ready ? attempts.filter((attempt) => attempt.quizId === quiz.id).length : 0;
            const remaining = Math.max(0, 3 - used);
            const card = (
              <>
                <div className="flex items-start justify-between gap-3">
                  <div className="h-11 w-11 rounded-xl bg-[#eaf3ed] text-[#276247] flex items-center justify-center font-extrabold">
                    {quiz.id.slice(-2)}
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs font-bold ${remaining ? "bg-[#eff8f1] text-[#276247]" : "bg-[#f4f7f4] text-[#657169]"}`}>
                    {remaining ? `${remaining} attempt${remaining === 1 ? "" : "s"} left` : "No attempts left"}
                  </span>
                </div>
                <h2 className="font-extrabold text-lg mt-4">{quiz.title}</h2>
                <p className="text-sm muted mt-1">50 unique mixed questions · 50 marks · 60 minutes</p>
                <div className="flex items-center justify-between text-sm font-bold text-[#276247] mt-5">
                  <span>{used}/3 attempts used</span>
                  {remaining > 0 && <ArrowRight size={17} />}
                </div>
              </>
            );

            return remaining > 0 ? (
              <Link
                href={`/exam/${quiz.id}`}
                key={quiz.id}
                className="panel p-5 hover:shadow-md transition-shadow focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#276247]"
              >
                {card}
              </Link>
            ) : (
              <article key={quiz.id} className="panel p-5 opacity-75">
                {card}
              </article>
            );
          })}
        </div>
      </div>
    </main>
  );
}
