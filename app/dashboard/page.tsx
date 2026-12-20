"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, BookOpenCheck, ChartNoAxesColumnIncreasing, Coins, Flame, Medal, Sparkles, Trophy } from "lucide-react";
import { subjects } from "@/lib/questions";
import { topicSeries } from "@/lib/topic-series";
import {
  assignDailyChallenge,
  COINS_PER_QUIZ,
  getGameProfile,
  MAX_QUIZ_ATTEMPTS,
  readSavedAttempts,
  type DailyChallenge,
  type SavedAttempt,
  XP_PER_LEVEL,
} from "@/lib/gamification";

const dailyChallengeOptions = [
  ...subjects.map((subject) => ({
    quizId: `subject:${subject.id}`,
    title: subject.name,
    href: `/exam/${subject.id}`,
  })),
  ...Array.from({ length: 10 }, (_, index) => {
    const number = index + 1;
    const suffix = String(number).padStart(2, "0");
    return {
      quizId: `mixed-${suffix}`,
      title: `Mixed Quiz ${number}`,
      href: `/exam/mixed-${suffix}`,
    };
  }),
];

export default function Dashboard() {
  const [attempts, setAttempts] = useState<SavedAttempt[]>([]);
  const [dailyChallenge, setDailyChallenge] = useState<DailyChallenge | null>(null);
  const [ready, setReady] = useState(false);
  const [challengeError, setChallengeError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const savedAttempts = readSavedAttempts();
      setAttempts(savedAttempts);
      setDailyChallenge(assignDailyChallenge(savedAttempts, dailyChallengeOptions));
    } catch {
      setChallengeError("Daily challenge progress is unavailable because browser storage could not be read.");
    }
    setReady(true);
  }, []);
  const profile = getGameProfile(attempts);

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

        <section className="panel p-5 sm:p-6 mb-7">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div>
              <div className="text-xs font-extrabold tracking-widest uppercase text-[#397653]">Your game profile</div>
              <h2 className="text-xl font-extrabold mt-1">Every quiz moves you forward</h2>
            </div>
            <Sparkles className="text-[#397653]" />
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="rounded-xl bg-[#f5f8f5] p-4">
              <div className="inline-flex items-center gap-2 text-xl font-extrabold text-[#276247]"><Coins size={19} /> {ready ? profile.coins : "—"}</div>
              <div className="text-xs muted mt-1">Coins</div>
            </div>
            <div className="rounded-xl bg-[#f5f8f5] p-4">
              <div className="text-xl font-extrabold text-[#276247]">Level {ready ? profile.level : "—"}</div>
              <div className="progress mt-2"><span style={{ width: `${(profile.xpInLevel / XP_PER_LEVEL) * 100}%` }} /></div>
              <div className="text-xs muted mt-1">{ready ? `${profile.xpInLevel}/${XP_PER_LEVEL} XP to next level` : "Loading XP…"}</div>
            </div>
            <div className="rounded-xl bg-[#f5f8f5] p-4">
              <div className="inline-flex items-center gap-2 text-xl font-extrabold text-[#276247]"><Flame size={19} /> {ready ? profile.currentStreak : "—"}</div>
              <div className="text-xs muted mt-1">Day streak · best {ready ? profile.bestStreak : "—"} days</div>
            </div>
            <div className="rounded-xl bg-[#f5f8f5] p-4">
              <div className="inline-flex items-center gap-2 text-xl font-extrabold text-[#276247]"><Trophy size={19} /> {ready ? profile.trophies.filter((trophy) => trophy.unlocked).length : "—"}/{profile.trophies.length}</div>
              <div className="text-xs muted mt-1">Trophies unlocked</div>
            </div>
          </div>
          <p className="text-xs muted mt-3">{ready ? `${profile.xp} total XP · earn ${COINS_PER_QUIZ} coins for every completed quiz and XP based on your score.` : "Loading your progress…"}</p>
        </section>

        <section className="panel p-5 sm:p-6 mb-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-l-4 border-l-[#397653]">
          <div className="flex items-start gap-3">
            <div className="h-10 w-10 rounded-xl bg-[#eaf3ed] text-[#276247] flex items-center justify-center shrink-0"><Medal size={20} /></div>
            <div>
              <div className="text-xs font-extrabold tracking-widest uppercase text-[#397653]">Daily challenge</div>
              {challengeError ? (
                <p role="alert" className="text-sm text-amber-900 mt-1">{challengeError}</p>
              ) : dailyChallenge ? (
                <>
                  <h2 className="font-extrabold text-lg mt-1">{dailyChallenge.completed ? "Challenge complete!" : `Complete today’s ${dailyChallenge.title} quiz`}</h2>
                  <p className="text-sm muted mt-1">{dailyChallenge.completed ? "You’ve completed today’s challenge. Come back tomorrow for a new one." : "Finish today’s featured quiz to complete your daily challenge and keep your streak alive."}</p>
                </>
              ) : (
                <p className="text-sm muted mt-1">No more quiz attempts are available for today’s challenge.</p>
              )}
            </div>
          </div>
          {dailyChallenge && !dailyChallenge.completed && (
            <Link href={dailyChallenge.href} className="btn btn-primary shrink-0">Start challenge <ArrowRight size={17} /></Link>
          )}
        </section>

        <section className="mb-8">
          <div className="flex items-center gap-2 mb-4"><Trophy className="text-[#397653]" size={19} /><h2 className="text-xl font-extrabold">Trophy case</h2></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {profile.trophies.map((trophy) => (
              <article key={trophy.id} className={`panel p-4 ${trophy.unlocked ? "border-[#b8d7c0] bg-[#f5faf6]" : "opacity-80"}`}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-extrabold">{trophy.title}</h3>
                    <p className="text-xs muted mt-1">{trophy.description}</p>
                  </div>
                  <Trophy size={19} className={trophy.unlocked ? "text-[#397653]" : "text-[#9aa49d]"} />
                </div>
                <div className="progress mt-3"><span style={{ width: `${(trophy.progress / trophy.target) * 100}%` }} /></div>
                <div className="text-xs muted mt-1">{trophy.unlocked ? "Unlocked" : `${trophy.progress}/${trophy.target}`}</div>
              </article>
            ))}
          </div>
        </section>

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
          <h2 className="text-xl font-extrabold">Dedicated topic series</h2>
          <p className="muted text-xs mt-1">Beginner, Intermediate, Advance and Expert · 20 questions per topic · 10 minutes each.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {topicSeries.map((series) => (
            <Link
              href={`/exam/series/${series.id}`}
              key={series.id}
              className="panel p-5 hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-start gap-3">
                <div className="h-11 w-11 rounded-xl bg-[#eaf3ed] text-[#276247] flex items-center justify-center font-extrabold">
                  {series.short}
                </div>
                <span className="text-xs muted text-right">{series.topics.length} topics</span>
              </div>
              <h3 className="font-extrabold text-lg mt-4">{series.name} series</h3>
              <p className="text-xs muted mt-1 min-h-9 leading-5">{series.description}</p>
              <div className="mt-5 flex justify-between items-center text-sm font-bold text-[#276247]">
                <span>Choose level & topic</span>
                <ArrowRight size={17} />
              </div>
            </Link>
          ))}
        </div>

        <div className="mb-5">
          <h2 className="text-xl font-extrabold">Subject practice</h2>
          <p className="muted text-xs mt-1">Timed 10-minute quizzes · each subject can be submitted up to 3 times.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {subjects.map((item) => {
            const used = ready ? attempts.filter((attempt) => attempt.quizId === `subject:${item.id}`).length : 0;
            const remaining = Math.max(0, MAX_QUIZ_ATTEMPTS - used);
            const card = (
              <>
                <div className="flex justify-between items-start gap-3">
                  <div className="h-11 w-11 rounded-xl bg-[#eaf3ed] text-[#276247] flex items-center justify-center font-extrabold">{item.short}</div>
                  <span className="text-xs muted text-right">{item.questions.length} questions · 10 min<br />{used}/{MAX_QUIZ_ATTEMPTS} attempts used</span>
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
