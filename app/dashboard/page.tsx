"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, BookOpenCheck, ChartNoAxesColumnIncreasing, Medal } from "lucide-react";
import { subjects } from "@/lib/questions";

type SavedAttempt = { quizId: string; score: number; totalQuestions: number; createdAt: string };

export default function Dashboard() {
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
    <main className="min-h-screen">
      <header className="bg-white border-b border-[#e5ebe6]">
        <div className="wrap min-h-[72px] py-3 flex-wrap items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-[#276247] text-white flex items-center justify-center">
              <ChartNoAxesColumnIncreasing size={19} />
            </div>
            <b>DataQuest Academy</b>
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/results" className="text-sm font-bold text-[#276247]">Results</Link>
          </div>
        </div>
      </header>

      <div className="wrap py-7 sm:py-12">
        <div className="mb-7 sm:mb-8">
          <div className="text-xs font-extrabold tracking-widest uppercase text-[#397653] mb-2">Student dashboard</div>
          <h1 className="text-3xl sm:text-4xl font-extrabold">Ready to practise?</h1>
          <p className="muted mt-2 text-sm">Pick a timed quiz with full-screen mode and focus-loss monitoring for a more realistic exam experience.</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-7 sm:mb-8">
          <div className="panel p-4">
            <BookOpenCheck className="text-[#397653] mb-3" />
            <div className="text-2xl font-extrabold">{subjects.length}</div>
            <div className="text-xs muted">Subject practices</div>
          </div>
          <div className="panel p-4">
            <div className="text-[#397653] font-extrabold text-xl mb-3">10</div>
            <div className="text-2xl font-extrabold">Mixed</div>
            <div className="text-xs muted">50-mark quizzes · 60 min</div>
          </div>
          <div className="panel p-4">
            <Medal className="text-[#397653] mb-3" />
            <div className="text-2xl font-extrabold">{attempts.length}</div>
            <div className="text-xs muted">Saved results</div>
          </div>
          <div className="panel p-4">
            <div className="text-[#397653] font-extrabold text-xl mb-3">3×</div>
            <div className="text-2xl font-extrabold">Per quiz</div>
            <div className="text-xs muted">Maximum attempts</div>
          </div>
        </div>

        <Link
          href="/exam/mixed"
          className="panel p-5 sm:p-6 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:shadow-md transition-shadow"
        >
          <div>
            <div className="text-xs font-extrabold tracking-widest uppercase text-[#397653] mb-2">10 unique assessments</div>
            <h2 className="text-xl sm:text-2xl font-extrabold">50-mark mixed quizzes · 60 minutes</h2>
            <p className="muted text-sm mt-1">500 unique questions in Data Science and Data Analytics · up to 3 attempts each</p>
          </div>
          <span className="btn btn-primary shrink-0">Choose a quiz <ArrowRight size={17} /></span>
        </Link>

        <div className="mb-5">
          <h2 className="text-xl font-extrabold">Subject practice</h2>
          <p className="muted text-xs mt-1">Timed 10-minute quizzes · each subject can be submitted up to 3 times.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {subjects.map((item) => {
            const used = ready ? attempts.filter((attempt) => attempt.quizId === `subject:${item.id}`).length : 0;
            const remaining = Math.max(0, 3 - used);
            const card = (
              <>
                <div className="flex justify-between items-start gap-3">
                  <div className="h-11 w-11 rounded-xl bg-[#eaf3ed] text-[#276247] flex items-center justify-center font-extrabold">{item.short}</div>
                  <span className="text-xs muted text-right">{item.questions.length} questions · 10 min<br />{used}/3 attempts used</span>
                </div>
                <h3 className="font-extrabold text-lg mt-4">{item.name}</h3>
                <p className="text-xs muted mt-1 min-h-9 leading-5">{item.description}</p>
                <div className="mt-5 flex justify-between items-center text-sm font-bold text-[#276247]">
                  <span>{remaining ? "Start practice" : "No attempts left"}</span>
                  {remaining > 0 && <ArrowRight size={17} />}
                </div>
              </>
            );

            return remaining > 0 ? (
              <Link
                href={`/exam/${item.id}`}
                key={item.id}
                className="panel p-5 hover:shadow-md transition-shadow focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#276247]"
              >
                {card}
              </Link>
            ) : (
              <article key={item.id} className="panel p-5 opacity-75">{card}</article>
            );
          })}
        </div>
      </div>
    </main>
  );
}
