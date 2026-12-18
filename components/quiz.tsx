"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Flag, RotateCcw } from "lucide-react";
import type { Question } from "@/lib/questions";

export function Quiz({ subject, questions }: { subject: string; questions: Question[] }) {
  const [attemptQuestions, setAttemptQuestions] = useState(questions);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [reviewMode, setReviewMode] = useState(false);
  const currentQuestion = attemptQuestions[index];
  const score = useMemo(
    () => attemptQuestions.reduce((total, question) => total + (answers[question.id] === question.answer ? 1 : 0), 0),
    [answers, attemptQuestions],
  );
  const answeredCount = Object.keys(answers).length;
  const incorrectQuestions = attemptQuestions.filter(
    (question) => answers[question.id] !== undefined && answers[question.id] !== question.answer,
  );
  const unansweredCount = attemptQuestions.length - answeredCount;

  function startRetry(questionsToRetry: Question[]) {
    setAttemptQuestions(questionsToRetry);
    setAnswers({});
    setIndex(0);
    setSubmitted(false);
    setReviewMode(true);
  }

  if (submitted) {
    return (
      <div className="panel p-6 sm:p-9 max-w-3xl mx-auto">
        <div className="text-center">
          <div className="mx-auto h-16 w-16 rounded-full bg-[#eaf4ed] flex items-center justify-center text-[#276247]">
            <CheckCircle2 size={32} />
          </div>
          <div className="text-xs font-bold tracking-widest uppercase text-[#548064] mt-5">
            {reviewMode ? "Revision complete" : "Exam completed"}
          </div>
          <h1 className="text-3xl font-extrabold mt-2">Your result</h1>
          <div className="text-5xl font-extrabold text-[#276247] mt-5">
            {score}/{attemptQuestions.length}
          </div>
          <p className="muted mt-2">{Math.round((score / attemptQuestions.length) * 100)}% · one mark per question</p>
          <div className="grid grid-cols-3 gap-3 mt-7 text-left">
            <div className="rounded-xl bg-[#eff8f1] p-4">
              <div className="text-2xl font-extrabold text-[#276247]">{score}</div>
              <div className="text-xs muted">Correct</div>
            </div>
            <div className="rounded-xl bg-[#fff3f1] p-4">
              <div className="text-2xl font-extrabold text-[#b65d50]">{incorrectQuestions.length}</div>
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
            const isCorrect = selectedAnswer === question.answer;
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
                    Correct answer: {question.options[question.answer]}
                  </div>
                )}
                <div className="text-xs muted mt-1">{question.explanation}</div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-3 mt-7">
          {!reviewMode && incorrectQuestions.length > 0 && (
            <button className="btn btn-primary" onClick={() => startRetry(incorrectQuestions)}>
              <RotateCcw size={16} /> Retry incorrect ({incorrectQuestions.length})
            </button>
          )}
          <button
            className="btn btn-outline"
            onClick={() => startRetry(questions)}
          >
            <RotateCcw size={16} /> Try again
          </button>
          <Link href="/dashboard" className="btn btn-outline">Back to subjects</Link>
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
                onClick={() => setAnswers((previous) => ({ ...previous, [currentQuestion.id]: optionIndex }))}
                className={`option ${answers[currentQuestion.id] === optionIndex ? "selected" : ""}`}
              >
                <span className={`h-7 w-7 shrink-0 rounded-full border flex items-center justify-center text-xs font-bold ${answers[currentQuestion.id] === optionIndex ? "bg-[#276247] text-white border-[#276247]" : "text-[#68756d]"}`}>
                  {String.fromCharCode(65 + optionIndex)}
                </span>
                <span className="text-sm font-medium pt-1">{option}</span>
              </button>
            ))}
          </div>
          <div className="flex justify-between gap-3 mt-8">
            <button className="btn btn-outline" disabled={index === 0} onClick={() => setIndex((previous) => previous - 1)}>
              <ArrowLeft size={16} /> Previous
            </button>
            {index < attemptQuestions.length - 1 ? (
              <button className="btn btn-primary" onClick={() => setIndex((previous) => previous + 1)}>
                Next <ArrowRight size={16} />
              </button>
            ) : (
              <button className="btn btn-primary" onClick={() => setSubmitted(true)}>
                <Flag size={16} /> Submit test
              </button>
            )}
          </div>
        </section>

        <aside className="panel p-5 h-fit">
          <div className="font-extrabold mb-1">Question palette</div>
          <p className="text-xs muted mb-4">Select a question.</p>
          <div className="grid grid-cols-5 lg:grid-cols-4 gap-2">
            {attemptQuestions.map((question, questionIndex) => (
              <button
                key={question.id}
                aria-label={`Go to question ${questionIndex + 1}`}
                onClick={() => setIndex(questionIndex)}
                className={`h-10 rounded-lg text-sm font-bold border ${index === questionIndex ? "bg-[#276247] text-white border-[#276247]" : answers[question.id] !== undefined ? "bg-[#eaf4ed] text-[#276247] border-[#c9dfcf]" : "bg-white border-[#e5ebe6] text-[#657169]"}`}
              >
                {questionIndex + 1}
              </button>
            ))}
          </div>
          <p className="text-xs muted mt-4">
            Answered: {answeredCount} · Remaining: {attemptQuestions.length - answeredCount}
          </p>
          <button className="btn btn-primary w-full mt-5" onClick={() => setSubmitted(true)}>Submit exam</button>
        </aside>
      </div>
    </div>
  );
}
