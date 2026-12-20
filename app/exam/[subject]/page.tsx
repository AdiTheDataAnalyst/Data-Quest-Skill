import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Quiz } from "@/components/quiz";
import { mixedQuizzes } from "@/lib/mixed-quizzes";
import { subjects } from "@/lib/questions";
import { getTopicSeriesQuestions, type Difficulty } from "@/lib/topic-series";

export const dynamic = "force-dynamic";

const FIFTY_MARK_MINUTES = 60;
const OTHER_QUIZ_MINUTES = 10;

export default async function Exam({
  params,
  searchParams,
}: {
  params: Promise<{ subject: string }>;
  searchParams: Promise<{ difficulty?: string; topic?: string }>;
}) {
  const { subject: routeId } = await params;
  const query = await searchParams;
  const mixedQuiz = mixedQuizzes.find((quiz) => quiz.id === routeId);
  const subjectQuiz = subjects.find((item) => item.id === routeId);
  const seriesMatch = routeId.match(/^(.+)-series$/);
  const seriesId = seriesMatch?.[1];
  const difficulty = query.difficulty as Difficulty | undefined;
  const seriesQuestions =
    seriesId && difficulty && query.topic
      ? getTopicSeriesQuestions(seriesId, query.topic, difficulty)
      : [];
  const quiz = mixedQuiz
    ? { id: mixedQuiz.id, title: mixedQuiz.title, questions: mixedQuiz.questions, backHref: "/exam/mixed" }
    : seriesQuestions.length === 20
      ? {
          id: `${seriesId}:${query.topic}:${difficulty}`,
          title: `${seriesId?.toUpperCase()} · ${query.topic} · ${difficulty?.[0].toUpperCase()}${difficulty?.slice(1)}`,
          questions: seriesQuestions,
          backHref: `/exam/series/${seriesId}`,
        }
    : subjectQuiz
      ? { id: `subject:${subjectQuiz.id}`, title: subjectQuiz.name, questions: subjectQuiz.questions, backHref: "/dashboard" }
      : undefined;

  if (!quiz) {
    return notFound();
  }

  const totalMarks = quiz.questions.length;
  const durationMinutes = totalMarks === 50 ? FIFTY_MARK_MINUTES : OTHER_QUIZ_MINUTES;

  const questions = quiz.questions.map((question) => ({
    id: question.id,
    topic: question.topic,
    question: question.question,
    options: question.options,
    answer: question.answer,
    explanation: question.explanation,
    subject: question.subject,
  }));

  return (
    <main className="min-h-screen">
      <div className="wrap pt-5 sm:pt-8">
        <Link href={quiz.backHref} className="font-extrabold text-sm text-[#276247] inline-flex items-center gap-2">
          <ArrowLeft size={16} /> {mixedQuiz ? "All mixed quizzes" : "Dashboard"}
        </Link>
      </div>
      <Quiz
        subject={quiz.title}
        questions={questions}
        quizId={quiz.id}
        durationMinutes={durationMinutes}
      />
    </main>
  );
}
