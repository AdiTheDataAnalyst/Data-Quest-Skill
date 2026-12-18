import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Quiz } from "@/components/quiz";
import { QuizTrackingNotice } from "@/components/quiz-tracking-notice";
import { mixedQuizzes } from "@/lib/mixed-quizzes";
import { subjects } from "@/lib/questions";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function Exam({ params }: { params: Promise<{ subject: string }> }) {
  const { subject: routeId } = await params;
  const mixedQuiz = mixedQuizzes.find((quiz) => quiz.id === routeId);
  const subjectQuiz = subjects.find((item) => item.id === routeId);
  const quiz = mixedQuiz
    ? { id: mixedQuiz.id, title: mixedQuiz.title, questions: mixedQuiz.questions, backHref: "/exam/mixed" }
    : subjectQuiz
      ? { id: `subject:${subjectQuiz.id}`, title: subjectQuiz.name, questions: subjectQuiz.questions, backHref: "/dashboard" }
      : undefined;

  if (!quiz) {
    return notFound();
  }

  const supabase = await createClient();
  const { data: attempts, error } = await supabase
    .from("quiz_attempts")
    .select("attempt_number")
    .eq("quiz_id", quiz.id);

  if (error) {
    return <QuizTrackingNotice detail={error.message} />;
  }

  const attemptsUsed = attempts.length;
  if (attemptsUsed >= 3) {
    return (
      <main className="min-h-screen flex items-center justify-center p-4 sm:p-6">
        <section className="panel w-full max-w-lg p-6 sm:p-8 text-center">
          <div className="text-xs font-extrabold tracking-widest uppercase text-[#397653]">Attempt limit reached</div>
          <h1 className="text-2xl sm:text-3xl font-extrabold mt-2">{quiz.title}</h1>
          <p className="muted text-sm leading-6 mt-3">You have used all 3 attempts for this quiz. You can review your saved marks in the results section.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-3 mt-6">
            <Link href="/results" className="btn btn-primary">View results</Link>
            <Link href="/dashboard" className="btn btn-outline">Back to dashboard</Link>
          </div>
        </section>
      </main>
    );
  }

  const questions = quiz.questions.map((question) => ({
    id: question.id,
    topic: question.topic,
    question: question.question,
    options: question.options,
    explanation: question.explanation,
    subject: question.subject,
  }));

  return (
    <main className="min-h-screen py-5 sm:py-10">
      <div className="wrap">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <Link href={quiz.backHref} className="font-extrabold text-sm text-[#276247] inline-flex items-center gap-2">
            <ArrowLeft size={16} /> {mixedQuiz ? "All mixed quizzes" : "Dashboard"}
          </Link>
          <span className="text-xs muted">No timer · {3 - attemptsUsed} attempts remaining</span>
        </div>
        <Quiz
          subject={quiz.title}
          questions={questions}
          quizId={quiz.id}
          attemptsUsed={attemptsUsed}
        />
      </div>
    </main>
  );
}
