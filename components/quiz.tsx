"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Coins, Flag, Sparkles, Timer, TriangleAlert, Trophy } from "lucide-react";
import type { Question } from "@/lib/questions";
import {
  getGameProfile,
  getPostQuizMotivation,
  getQuizAttemptCounts,
  MAX_QUIZ_ATTEMPTS,
  readSavedAttempts,
  recordQuizAttempt,
  type TrophyProgress,
} from "@/lib/gamification";

type QuizQuestion = Question;

const ATTEMPT_LIMIT = MAX_QUIZ_ATTEMPTS;
const MAX_TAB_SWITCHES = 2;

function loadAttempts(): Record<string, number> {
  return getQuizAttemptCounts(readSavedAttempts());
}

function formatTime(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

type QuizCompletion = {
  coinsEarned: number;
  xpEarned: number;
  level: number;
  dailyChallengeCompleted: boolean;
  leveledUp: boolean;
  newlyUnlockedTrophies: TrophyProgress[];
  motivation: string;
};

export function Quiz({
  subject,
  questions,
  quizId,
  durationMinutes,
}: {
  subject: string;
  questions: QuizQuestion[];
  quizId: string;
  durationMinutes: number;
}) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [started, setStarted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [completion, setCompletion] = useState<QuizCompletion | null>(null);
  const [completionError, setCompletionError] = useState<string | null>(null);
  const [remaining, setRemaining] = useState(durationMinutes * 60);
  const [attemptsUsed, setAttemptsUsed] = useState<number | null>(null);
  const [tabSwitches, setTabSwitches] = useState(0);
  const [showTabWarning, setShowTabWarning] = useState(false);
  const [leftFullscreen, setLeftFullscreen] = useState(false);
  const [fullscreenUnavailable, setFullscreenUnavailable] = useState(false);

  const finishedRef = useRef(false);
  const attemptsUsedRef = useRef(0);
  const deadlineRef = useRef<number | null>(null);
  const currentQuestion = questions[index];
  const answeredCount = Object.keys(answers).length;
  const timeLow = remaining <= 300;
  const timeCritical = remaining <= 60;

  useEffect(() => {
    const used = loadAttempts()[quizId] ?? 0;
    attemptsUsedRef.current = used;
    setAttemptsUsed(used);
  }, [quizId]);

  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    const score = questions.reduce(
      (count, question) => count + (answers[question.id] === question.answer ? 1 : 0),
      0,
    );
    const used = attemptsUsedRef.current;
    try {
      const now = new Date();
      const recorded = recordQuizAttempt(quizId, score, questions.length, now);
      const previousProfile = getGameProfile(recorded.previousAttempts, now);
      const profile = getGameProfile(recorded.attempts, now);
      const previouslyUnlocked = new Set(
        previousProfile.trophies.filter((trophy) => trophy.unlocked).map((trophy) => trophy.id),
      );
      setCompletion({
        coinsEarned: recorded.attempt.coinsEarned ?? 0,
        xpEarned: recorded.attempt.xpEarned ?? 0,
        level: profile.level,
        dailyChallengeCompleted: recorded.attempt.dailyChallengeCompleted ?? false,
        leveledUp: profile.level > previousProfile.level,
        newlyUnlockedTrophies: profile.trophies.filter(
          (trophy) => trophy.unlocked && !previouslyUnlocked.has(trophy.id),
        ),
        motivation: getPostQuizMotivation(profile),
      });
    } catch {
      setCompletionError("Your score is ready, but quiz progress could not be saved in this browser.");
    }
    attemptsUsedRef.current = used + 1;
    setAttemptsUsed(used + 1);
    setSubmitted(true);
  }, [answers, questions, quizId]);

  // Use an absolute deadline so time spent in a background tab is not lost.
  useEffect(() => {
    if (!started || submitted) return;
    const interval = window.setInterval(() => {
      const secondsLeft = Math.max(0, Math.ceil(((deadlineRef.current ?? Date.now()) - Date.now()) / 1000));
      setRemaining(secondsLeft);
      if (secondsLeft === 0) {
        window.clearInterval(interval);
        finish();
      }
    }, 1000);
    return () => window.clearInterval(interval);
  }, [started, submitted, finish]);

  // Block leaving the page mid-exam.
  useEffect(() => {
    if (!started || submitted) return;
    const beforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
    };
    window.addEventListener("beforeunload", beforeUnload);
    return () => window.removeEventListener("beforeunload", beforeUnload);
  }, [started, submitted]);

  useEffect(() => {
    if (submitted && document.fullscreenElement) {
      void document.exitFullscreen().catch(() => setFullscreenUnavailable(true));
    }
  }, [submitted]);

  // Detect tab switches: warn, then auto-submit after too many.
  useEffect(() => {
    if (!started || submitted) return;
    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        const next = tabSwitches + 1;
        setTabSwitches(next);
        if (next > MAX_TAB_SWITCHES) finish();
        else setShowTabWarning(true);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [started, submitted, finish, tabSwitches]);

  // Detect exiting fullscreen: force back in.
  useEffect(() => {
    if (!started || submitted) return;
    const onFullscreenChange = () => {
      if (!document.fullscreenElement) setLeftFullscreen(true);
      else setLeftFullscreen(false);
    };
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, [started, submitted]);

  // Disable the context menu during the exam.
  useEffect(() => {
    if (!started || submitted) return;
    const block = (event: Event) => event.preventDefault();
    document.addEventListener("contextmenu", block);
    return () => {
      document.removeEventListener("contextmenu", block);
    };
  }, [started, submitted]);

  async function startExam() {
    try {
      await document.documentElement.requestFullscreen();
    } catch {
      setFullscreenUnavailable(true);
    }
    deadlineRef.current = Date.now() + durationMinutes * 60 * 1000;
    setRemaining(durationMinutes * 60);
    setStarted(true);
  }

  const incorrectCount = submitted
    ? questions.reduce(
        (count, question) => count + (answers[question.id] !== undefined && answers[question.id] !== question.answer ? 1 : 0),
        0,
      )
    : 0;
  const unansweredCount = questions.length - answeredCount;

  if (attemptsUsed !== null && attemptsUsed >= ATTEMPT_LIMIT && !started && !submitted) {
    return (
      <main className="min-h-screen flex items-center justify-center p-4 sm:p-6">
        <section className="panel w-full max-w-lg p-6 sm:p-8 text-center">
          <div className="text-xs font-extrabold tracking-widest uppercase text-[#397653]">Attempt limit reached</div>
          <h1 className="text-2xl sm:text-3xl font-extrabold mt-2">{subject}</h1>
          <p className="muted text-sm leading-6 mt-3">You have used all 3 attempts for this quiz. You can review your saved marks in the results section.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-3 mt-6">
            <Link href="/results" className="btn btn-primary">View results</Link>
            <Link href="/dashboard" className="btn btn-outline">Back to dashboard</Link>
          </div>
        </section>
      </main>
    );
  }

  if (submitted) {
    const score = questions.reduce(
      (count, question) => count + (answers[question.id] === question.answer ? 1 : 0),
      0,
    );
    return (
      <div className="panel p-6 sm:p-9 max-w-3xl mx-auto">
        <div className="text-center">
          <div className="mx-auto h-16 w-16 rounded-full bg-[#eaf4ed] flex items-center justify-center text-[#276247]">
            <CheckCircle2 size={32} />
          </div>
          <div className="text-xs font-bold tracking-widest uppercase text-[#548064] mt-5">
            Exam completed
          </div>
          <h1 className="text-3xl font-extrabold mt-2">Your result</h1>
          <p className="muted text-sm mt-2">{completionError ? "Score calculated · progress could not be saved" : `Attempt ${attemptsUsed} of ${ATTEMPT_LIMIT} · saved to your results`}</p>
          <div className="text-5xl font-extrabold text-[#276247] mt-5">
            {score}/{questions.length}
          </div>
          <p className="muted mt-2">{Math.round((score / questions.length) * 100)}% · one mark per question</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-7 text-left">
            <div className="rounded-xl bg-[#eff8f1] p-4">
              <div className="text-2xl font-extrabold text-[#276247]">{score}</div>
              <div className="text-xs muted">Correct</div>
            </div>
            <div className="rounded-xl bg-[#fff3f1] p-4">
              <div className="text-2xl font-extrabold text-[#b65d50]">{incorrectCount}</div>
              <div className="text-xs muted">Incorrect</div>
            </div>
            <div className="rounded-xl bg-[#f4f7f4] p-4">
              <div className="text-2xl font-extrabold">{unansweredCount}</div>
              <div className="text-xs muted">Unanswered</div>
            </div>
          </div>
          {completion && (
            <section className="rounded-2xl bg-[#eff8f1] p-5 mt-6 text-left">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-white p-3">
                  <div className="inline-flex items-center gap-2 text-xl font-extrabold text-[#276247]">
                    <Coins size={19} /> +{completion.coinsEarned}
                  </div>
                  <div className="text-xs muted">Coins earned</div>
                </div>
                <div className="rounded-xl bg-white p-3">
                  <div className="inline-flex items-center gap-2 text-xl font-extrabold text-[#276247]">
                    <Sparkles size={19} /> +{completion.xpEarned} XP
                  </div>
                  <div className="text-xs muted">Experience earned</div>
                </div>
              </div>
              {completion.leveledUp && (
                <p className="font-extrabold text-[#276247] mt-4">Level up! You reached Level {completion.level}.</p>
              )}
              {completion.dailyChallengeCompleted && (
                <p className="font-bold text-[#276247] mt-4">Daily challenge complete — great work!</p>
              )}
              {completion.newlyUnlockedTrophies.length > 0 && (
                <div className="mt-4">
                  {completion.newlyUnlockedTrophies.map((trophy) => (
                    <p key={trophy.id} className="inline-flex items-center gap-2 font-bold text-[#276247] mr-3">
                      <Trophy size={17} /> Trophy unlocked: {trophy.title}
                    </p>
                  ))}
                </div>
              )}
              <p className="font-extrabold mt-4">{completion.motivation}</p>
            </section>
          )}
          {completionError && (
            <p role="alert" className="text-sm text-amber-900 bg-amber-50 rounded-xl p-4 mt-6">
              {completionError}
            </p>
          )}
        </div>

        <h2 className="font-extrabold text-xl mt-9 mb-4">Answer review</h2>
        <div className="space-y-4">
          {questions.map((question, questionIndex) => {
            const selectedAnswer = answers[question.id];
            const correctAnswer = question.answer;
            const isCorrect = selectedAnswer === correctAnswer;
            const wasAnswered = selectedAnswer !== undefined;

            return (
              <div key={question.id} className="border-b border-[#e5ebe6] pb-4">
                <div className="flex flex-wrap items-center gap-2 text-xs muted mb-1">
                  <span>
                    Question {questionIndex + 1}
                    {question.subject ? ` · ${question.subject}` : ""} · {question.topic}
                  </span>
                  <span className={`rounded-full px-2 py-1 font-bold ${isCorrect ? "bg-[#eff8f1] text-[#276247]" : wasAnswered ? "bg-[#fff3f1] text-[#b65d50]" : "bg-[#f4f7f4] text-[#657169]"}`}>
                    {isCorrect ? "Correct" : wasAnswered ? "Incorrect" : "Unanswered"}
                  </span>
                </div>
                <div className="font-bold mb-2">{question.question}</div>
                {wasAnswered && (
                  <div className={`text-sm ${isCorrect ? "text-[#276247]" : "text-[#b65d50]"}`}>
                    Your answer: {question.options[selectedAnswer]}
                  </div>
                )}
                {!isCorrect && (
                  <div className="text-sm text-[#276247]">
                    Correct answer: {question.options[correctAnswer]}
                  </div>
                )}
                <div className="text-xs muted mt-1">{question.explanation}</div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 mt-7">
          <Link href="/dashboard" className="btn btn-outline">Back to dashboard</Link>
          <Link href="/results" className="btn btn-primary">View all results</Link>
        </div>
      </div>
    );
  }

  // Pre-exam instructions screen — the "real exam" gate.
  if (!started) {
    return (
      <main className="min-h-screen flex items-center justify-center p-4 sm:p-6">
        <section className="panel w-full max-w-2xl p-6 sm:p-9">
          <div className="text-xs font-extrabold tracking-widest uppercase text-[#397653]">Examination hall</div>
          <h1 className="text-3xl sm:text-4xl font-extrabold mt-2">{subject}</h1>
          <div className="grid sm:grid-cols-3 gap-3 mt-6 text-left">
            <div className="rounded-xl bg-[#eff8f1] p-4">
              <div className="text-2xl font-extrabold text-[#276247]">{questions.length}</div>
              <div className="text-xs muted">Questions · {questions.length} marks</div>
            </div>
            <div className="rounded-xl bg-[#eff8f1] p-4">
              <div className="text-2xl font-extrabold text-[#276247]">{durationMinutes} min</div>
              <div className="text-xs muted">Total time</div>
            </div>
            <div className="rounded-xl bg-[#eff8f1] p-4">
              <div className="text-2xl font-extrabold text-[#276247]">{ATTEMPT_LIMIT - (attemptsUsed ?? 0)}</div>
              <div className="text-xs muted">Attempts remaining</div>
            </div>
          </div>

          <h2 className="font-extrabold text-lg mt-7 mb-3">Exam rules</h2>
          <ul className="space-y-2 text-sm muted leading-6">
            <li>• Full screen is requested when the exam starts. Browser security does not allow websites to block system-level tab or app switching.</li>
            <li>• Leaving the exam tab is recorded. After <b className="text-[#1f2937]">{MAX_TAB_SWITCHES + 1}</b> violations the exam is submitted automatically.</li>
            <li>• The timer starts as soon as you press <b className="text-[#1f2937]">Start exam</b> and cannot be paused.</li>
            <li>• When the timer reaches <b className="text-[#1f2937]">00:00</b> your exam is submitted automatically with your saved answers.</li>
            <li>• Each question is worth one mark. There is no negative marking.</li>
          </ul>

          <button className="btn btn-primary w-full sm:w-auto px-8 py-3 mt-8" onClick={startExam} disabled={attemptsUsed === null}>
            {attemptsUsed === null ? "Loading…" : "Start exam"}
          </button>
          <p className="text-xs muted mt-3">By starting, you agree to complete this exam in one sitting.</p>
        </section>
      </main>
    );
  }

  const tabWarningMessage =
    tabSwitches >= MAX_TAB_SWITCHES + 1
      ? "Exam submitted automatically: you left the exam window too many times."
      : `Warning ${tabSwitches} of ${MAX_TAB_SWITCHES}: leaving the exam window is not allowed. One more violation will submit your exam automatically.`;

  return (
    <>
      {/* Exam status bar */}
      <div className={`sticky top-0 z-40 border-b ${timeCritical ? "bg-[#7f1d1d] text-white border-[#7f1d1d]" : timeLow ? "bg-[#fdeceb] text-[#b65d50] border-[#f3c6c0]" : "bg-[#1f4934] text-white border-[#1f4934]"}`}>
        <div className="wrap py-2.5 flex items-center justify-between gap-3">
          <span className="font-extrabold text-sm truncate">{subject}</span>
          <div className="flex items-center gap-4">
            <span className="text-xs font-bold hidden sm:inline">Answered {answeredCount}/{questions.length}</span>
            <span className="inline-flex items-center gap-2 font-extrabold tabular-nums text-lg" aria-live="polite">
              <Timer size={18} /> {formatTime(remaining)}
            </span>
          </div>
        </div>
      </div>

      {leftFullscreen && (
        <div className="fixed inset-0 z-50 bg-[#1f2937]/95 flex items-center justify-center p-6">
          <div className="panel max-w-md w-full p-7 text-center">
            <TriangleAlert className="mx-auto text-[#b65d50]" size={36} />
            <h2 className="text-2xl font-extrabold mt-4">Return to full screen</h2>
            <p className="muted text-sm mt-2">The exam left full screen. Try returning to full screen or continue in windowed mode; leaving the exam tab is still monitored.</p>
            <button
              className="btn btn-primary w-full mt-6"
              onClick={async () => {
                try {
                  await document.documentElement.requestFullscreen();
                  if (document.fullscreenElement) {
                    setFullscreenUnavailable(false);
                    setLeftFullscreen(false);
                  } else {
                    setFullscreenUnavailable(true);
                  }
                } catch {
                  setFullscreenUnavailable(true);
                }
              }}
            >
              Resume exam in full screen
            </button>
            {fullscreenUnavailable && (
              <button className="btn btn-outline w-full mt-3" onClick={() => setLeftFullscreen(false)}>
                Continue in windowed mode
              </button>
            )}
          </div>
        </div>
      )}

      {fullscreenUnavailable && !leftFullscreen && (
        <p role="status" className="wrap max-w-4xl text-sm text-amber-900 bg-amber-50 rounded-xl p-4 mt-4">
          Full-screen mode is unavailable in this browser. The timer and tab-visibility monitoring remain active.
        </p>
      )}

      {showTabWarning && (
        <div className="fixed inset-0 z-50 bg-[#1f2937]/95 flex items-center justify-center p-6">
          <div className="panel max-w-md w-full p-7 text-center">
            <TriangleAlert className="mx-auto text-[#b65d50]" size={36} />
            <h2 className="text-2xl font-extrabold mt-4">Tab switch detected</h2>
            <p className="muted text-sm mt-2">{tabWarningMessage}</p>
            <button className="btn btn-primary w-full mt-6" onClick={() => setShowTabWarning(false)}>
              Continue exam
            </button>
          </div>
        </div>
      )}

      <div className="wrap max-w-4xl py-5 sm:py-8">
        {tabSwitches > 0 && !showTabWarning && (
          <p role="alert" className="text-sm text-red-700 bg-red-50 rounded-xl p-4 mb-4">
            {tabWarningMessage}
          </p>
        )}

        <div className="panel p-4 mb-4">
          <div className="flex justify-between text-xs muted mb-2">
            <span>Progress</span>
            <span>{Math.round((answeredCount / questions.length) * 100)}%</span>
          </div>
          <div className="progress">
            <span style={{ width: `${(answeredCount / questions.length) * 100}%` }} />
          </div>
        </div>

        <details className="panel p-4 mb-4 lg:hidden">
          <summary className="font-bold text-sm cursor-pointer">Question palette · {answeredCount}/{questions.length} answered</summary>
          <div className="grid grid-cols-5 gap-2 mt-4">
            {questions.map((question, questionIndex) => (
              <button
                key={question.id}
                aria-label={`Go to question ${questionIndex + 1}`}
                aria-current={index === questionIndex ? "step" : undefined}
                onClick={() => setIndex(questionIndex)}
                className={`min-h-11 rounded-lg text-sm font-bold border ${index === questionIndex ? "bg-[#276247] text-white border-[#276247]" : answers[question.id] !== undefined ? "bg-[#eaf4ed] text-[#276247] border-[#c9dfcf]" : "bg-white border-[#e5ebe6] text-[#657169]"}`}
              >
                {questionIndex + 1}
              </button>
            ))}
          </div>
        </details>

        <div className="grid lg:grid-cols-[1fr_220px] gap-4">
          <section className="panel p-5 sm:p-7">
            <div className="flex justify-between items-center mb-6">
              <span className="text-xs font-bold text-[#276247] bg-[#eff6f1] rounded-full px-3 py-1.5">
                {currentQuestion.topic}
              </span>
              <span className="text-xs muted">Question {index + 1} of {questions.length}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold leading-snug mb-7">{currentQuestion.question}</h2>
            <div className="space-y-3">
              {currentQuestion.options.map((option, optionIndex) => (
                <button
                  key={option}
                  onClick={() => setAnswers((previous) => ({ ...previous, [currentQuestion.id]: optionIndex }))}
                  className={`option min-h-12 ${answers[currentQuestion.id] === optionIndex ? "selected" : ""}`}
                >
                  <span className={`h-7 w-7 shrink-0 rounded-full border flex items-center justify-center text-xs font-bold ${answers[currentQuestion.id] === optionIndex ? "bg-[#276247] text-white border-[#276247]" : "text-[#68756d]"}`}>
                    {String.fromCharCode(65 + optionIndex)}
                  </span>
                  <span className="text-sm font-medium pt-1">{option}</span>
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3 mt-8">
              <button className="btn btn-outline px-3" disabled={index === 0} onClick={() => setIndex((previous) => previous - 1)}>
                <ArrowLeft size={16} /> Previous
              </button>
              {index < questions.length - 1 ? (
                <button className="btn btn-primary px-3" onClick={() => setIndex((previous) => previous + 1)}>
                  Next <ArrowRight size={16} />
                </button>
              ) : (
                <button className="btn btn-primary px-3" onClick={finish}>
                  <Flag size={16} /> Submit exam
                </button>
              )}
            </div>
          </section>

          <aside className="hidden lg:block panel p-5 h-fit sticky top-20">
            <div className="font-extrabold mb-1">Question palette</div>
            <p className="text-xs muted mb-4">Select a question.</p>
            <div className="grid grid-cols-5 lg:grid-cols-4 gap-2">
              {questions.map((question, questionIndex) => (
                <button
                  key={question.id}
                  aria-label={`Go to question ${questionIndex + 1}`}
                  aria-current={index === questionIndex ? "step" : undefined}
                  onClick={() => setIndex(questionIndex)}
                  className={`min-h-11 rounded-lg text-sm font-bold border ${index === questionIndex ? "bg-[#276247] text-white border-[#276247]" : answers[question.id] !== undefined ? "bg-[#eaf4ed] text-[#276247] border-[#c9dfcf]" : "bg-white border-[#e5ebe6] text-[#657169]"}`}
                >
                  {questionIndex + 1}
                </button>
              ))}
            </div>
            <p className="text-xs muted mt-4">
              Answered: {answeredCount} · Remaining: {questions.length - answeredCount}
            </p>
            <button className="btn btn-primary w-full mt-5" onClick={finish}>Submit exam</button>
            <p className="text-xs muted mt-3 text-center">Time left: {formatTime(remaining)}</p>
          </aside>
        </div>
      </div>
    </>
  );
}
