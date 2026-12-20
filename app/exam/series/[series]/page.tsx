"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Timer } from "lucide-react";
import { difficulties, getTopicSeries } from "@/lib/topic-series";
import { use } from "react";

export default function SeriesExam({
  params,
}: {
  params: Promise<{ series: string }>;
}) {
  const { series: seriesId } = use(params);
  const series = getTopicSeries(seriesId);

  if (!series) {
    return (
      <main className="min-h-screen flex items-center justify-center p-6">
        <section className="panel p-8 text-center">
          <h1 className="text-2xl font-extrabold">Series not found</h1>
          <Link href="/dashboard" className="btn btn-primary mt-5">Back to dashboard</Link>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen py-6 sm:py-10">
      <div className="wrap">
        <Link href="/dashboard" className="text-sm font-bold text-[#276247] inline-flex items-center gap-2 mb-7">
          <ArrowLeft size={16} /> Back to dashboard
        </Link>

        <div className="mb-8">
          <div className="text-xs font-extrabold tracking-widest uppercase text-[#397653] mb-2">
            Dedicated {series.name} series
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold">{series.name} topic quizzes</h1>
          <p className="muted text-sm mt-2">{series.description}</p>
        </div>

        <section className="mb-8">
          <h2 className="text-lg font-extrabold mb-3">Difficulty levels</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {difficulties.map((difficulty) => (
              <div key={difficulty.id} className="panel p-4">
                <div className="font-extrabold text-[#276247]">{difficulty.name}</div>
                <p className="text-xs muted mt-1">{difficulty.description}</p>
                <div className="inline-flex items-center gap-1 text-xs font-bold mt-3">
                  <Timer size={14} /> 20 questions · 10 min
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="space-y-8">
          {difficulties.map((difficulty) => (
            <section key={difficulty.id}>
              <h2 className="text-xl font-extrabold mb-3">{difficulty.name} topics</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {series.topics.map((topic) => (
                  <Link
                    key={topic.name}
                    href={`/exam/${series.id}-series?difficulty=${difficulty.id}&topic=${encodeURIComponent(topic.name)}`}
                    className="panel p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <h3 className="font-extrabold">{topic.name}</h3>
                        <p className="text-xs muted mt-1">20 questions · 10 minutes</p>
                      </div>
                      <ArrowRight size={17} className="text-[#397653] shrink-0" />
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
