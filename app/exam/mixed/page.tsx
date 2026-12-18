import Link from "next/link";
import { Quiz } from "@/components/quiz";
import { mixedQuestions } from "@/lib/questions";

export default function MixedExam() {
  return (
    <main className="min-h-screen py-6 sm:py-10">
      <div className="wrap">
        <div className="flex items-center justify-between mb-7">
          <Link href="/dashboard" className="font-extrabold text-sm text-[#276247]">DataQuest Academy</Link>
          <span className="text-xs muted">50 marks · 50 questions · No timer</span>
        </div>
        <Quiz subject="50-mark mixed" questions={mixedQuestions} />
        <p className="text-center text-[11px] muted mt-6">Each question is worth one mark. Questions cover every subject.</p>
      </div>
    </main>
  );
}
