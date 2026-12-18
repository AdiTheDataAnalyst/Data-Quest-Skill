"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Flag } from "lucide-react";
import type { Question } from "@/lib/questions";
import { createClient } from "@/lib/supabase/client";

type QuizQuestion = Omit<Question, "answer">;

export function Quiz({
  subject,
  questions,
  quizId,
  attemptsUsed,
}: {
  subject: string;
  questions: QuizQuestion[];
  quizId: string;
  attemptsUsed: number;
}) {
  const attemptQuestions = questions;
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [savedAttempt, setSavedAttempt] = useState<number | null>(null);
  const [savedScore, setSavedScore] = useState<number | null>(null);
  const [savedAnswers, setSavedAnswers] = useState<number[] | null>(null);
  const submissionInProgress = useRef(false);
  const currentQuestion = attemptQuestions[index];
  const answeredCount = Object.keys(answers).length;
  const incorrectCount = savedAnswers?.reduce((count, correctAnswer, questionIndex) => {
    const selectedAnswer = answers[attemptQuestions[questionIndex].id];
    return count + (selectedAnswer !== undefined && selectedAnswer !== correctAnswer ? 1 : 0);
  }, 0) ?? 0;
  const unansweredCount = attemptQuestions.length - answeredCount;

  async function submitAttempt() {
    if (submissionInProgress.current) {
      return;
    }

    submissionInProgress.current = true;
    setSaving(true);
    setSaveError("");

    try {
      const { data, error } = await createClient().rpc("submit_quiz_attempt", {
        p_quiz_id: quizId,
        p_answers: attemptQuestions.map((question) => answers[question.id] ?? null),
      });

      if (error) {
        setSaveError(
          error.message.includes("ATTEMPT_LIMIT_REACHED")
            ? "You have used all 3 attempts for this quiz. Your other results are available in the results section."
            : error.message.includes("QUIZ_ANSWER_KEY_MISSING")
              ? "Quiz answer keys are not set up yet. Run both Supabase quiz migrations and reload this page."
            : `We could not confirm that your result was saved. Check your results before trying again. ${error.message}`,
        );
        return;
      }

      const result = Array.isArray(data) ? data[0] : data;
      const correctAnswers = result?.correct_answers;
      if (
        !result
        || typeof result.attempt_number !== "number"
        || typeof result.score !== "number"
        || !Array.isArray(correctAnswers)
        || correctAnswers.length !== attemptQuestions.length
        || correctAnswers.some((answer) => typeof answer !== "number" || answer < 0 || answer > 3)
      ) {
        throw new Error("The result was saved, but its score, answer review, or attempt number was not returned.");
      }

      setSavedAttempt(result.attempt_number);
      setSavedScore(result.score);
      setSavedAnswers(correctAnswers);
      setSubmitted(true);
    } catch (requestError) {
      setSaveError(requestError instanceof Error ? requestError.message : "Unable to save this quiz result.");
    } finally {
      submissionInProgress.current = false;
      setSaving(false);
    }
  }

  if (submitted) {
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
          <p className="muted text-sm mt-2">Attempt {savedAttempt} of 3 · saved to your results</p>
          <div className="text-5xl font-extrabold text-[#276247] mt-5">
            {savedScore}/{attemptQuestions.length}
          </div>
          <p className="muted mt-2">{Math.round(((savedScore ?? 0) / attemptQuestions.length) * 100)}% · one mark per question</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-7 text-left">
            <div className="rounded-xl bg-[#eff8f1] p-4">
              <div className="text-2xl font-extrabold text-[#276247]">{savedScore}</div>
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
        </div>

        <h2 className="font-extrabold text-xl mt-9 mb-4">Answer review</h2>
        <div className="space-y-4">
          {attemptQuestions.map((question, questionIndex) => {
            const selectedAnswer = answers[question.id];
            const correctAnswer = savedAnswers?.[questionIndex];
            const isCorrect = correctAnswer !== undefined && selectedAnswer === correctAnswer;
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
                {!isCorrect && correctAnswer !== undefined && (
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

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <Link href="/dashboard" className="text-sm font-bold text-[#276247] inline-flex items-center gap-2">
            <ArrowLeft size={16} /> All subjects
          </Link>
          <h1 className="text-2xl sm:text-3xl font-extrabold mt-3">{subject} practice test</h1>
          <p className="muted text-sm mt-1">Choose one answer for each question. Each question is worth one mark.</p>
        </div>
        <div className="text-right">
          <div className="text-xs muted">Answered</div>
          <div className="font-extrabold">{answeredCount}/{attemptQuestions.length}</div>
          <div className="text-xs muted mt-1">{3 - attemptsUsed} attempt{3 - attemptsUsed === 1 ? "" : "s"} left</div>
        </div>
      </div>

      <div className="panel p-4 mb-4">
        <div className="flex justify-between text-xs muted mb-2">
          <span>Progress</span>
          <span>{Math.round((answeredCount / attemptQuestions.length) * 100)}%</span>
        </div>
        <div className="progress">
          <span style={{ width: `${(answeredCount / attemptQuestions.length) * 100}%` }} />
        </div>
      </div>

      {saveError && <p role="alert" className="text-sm text-red-700 bg-red-50 rounded-xl p-4 mb-4">{saveError}</p>}

      <details className="panel p-4 mb-4 lg:hidden">
        <summary className="font-bold text-sm cursor-pointer">Question palette · {answeredCount}/{attemptQuestions.length} answered</summary>
        <div className="grid grid-cols-5 gap-2 mt-4">
          {attemptQuestions.map((question, questionIndex) => (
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
            <span className="text-xs muted">Question {index + 1} of {attemptQuestions.length}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold leading-snug mb-7">{currentQuestion.question}</h2>
          <div className="space-y-3">
            {currentQuestion.options.map((option, optionIndex) => (
              <button
                key={option}
                disabled={saving}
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
            <button className="btn btn-outline px-3" disabled={index === 0 || saving} onClick={() => setIndex((previous) => previous - 1)}>
              <ArrowLeft size={16} /> Previous
            </button>
            {index < attemptQuestions.length - 1 ? (
              <button className="btn btn-primary px-3" disabled={saving} onClick={() => setIndex((previous) => previous + 1)}>
                Next <ArrowRight size={16} />
              </button>
            ) : (
              <button className="btn btn-primary px-3" disabled={saving} onClick={submitAttempt}>
                <Flag size={16} /> {saving ? "Saving…" : "Submit test"}
              </button>
            )}
          </div>
        </section>

        <aside className="hidden lg:block panel p-5 h-fit sticky top-5">
          <div className="font-extrabold mb-1">Question palette</div>
          <p className="text-xs muted mb-4">Select a question.</p>
          <div className="grid grid-cols-5 lg:grid-cols-4 gap-2">
            {attemptQuestions.map((question, questionIndex) => (
              <button
                key={question.id}
                aria-label={`Go to question ${questionIndex + 1}`}
                aria-current={index === questionIndex ? "step" : undefined}
                disabled={saving}
                onClick={() => setIndex(questionIndex)}
                className={`min-h-11 rounded-lg text-sm font-bold border ${index === questionIndex ? "bg-[#276247] text-white border-[#276247]" : answers[question.id] !== undefined ? "bg-[#eaf4ed] text-[#276247] border-[#c9dfcf]" : "bg-white border-[#e5ebe6] text-[#657169]"}`}
              >
                {questionIndex + 1}
              </button>
            ))}
          </div>
          <p className="text-xs muted mt-4">
            Answered: {answeredCount} · Remaining: {attemptQuestions.length - answeredCount}
          </p>
          <button className="btn btn-primary w-full mt-5" disabled={saving} onClick={submitAttempt}>{saving ? "Saving…" : "Submit exam"}</button>
        </aside>
      </div>
    </div>
  );
}
