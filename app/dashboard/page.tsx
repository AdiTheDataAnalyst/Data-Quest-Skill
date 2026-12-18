import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, BookOpenCheck, ChartNoAxesColumnIncreasing } from "lucide-react";
import { SignOutButton } from "@/components/signout-button";
import { subjects, mixedQuestions } from "@/lib/questions";
import { createClient } from "@/lib/supabase/server";
import { getSupabaseConfig } from "@/lib/supabase/config";

export default async function Dashboard() {
  if (!getSupabaseConfig()) {
    redirect("/login?setup=supabase");
  }

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    redirect("/login");
  }

  return (
    <main className="min-h-screen">
      <header className="bg-white border-b border-[#e5ebe6]">
        <div className="wrap h-[72px] flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-[#276247] text-white flex items-center justify-center">
              <ChartNoAxesColumnIncreasing size={19} />
            </div>
            <b>DataQuest Academy</b>
          </Link>
          <SignOutButton />
        </div>
      </header>
      <div className="wrap py-9 sm:py-12">
        <div className="mb-8">
          <div className="text-xs font-extrabold tracking-widest uppercase text-[#397653] mb-2">Student dashboard</div>
          <h1 className="text-3xl sm:text-4xl font-extrabold">Ready to practise?</h1>
          <p className="muted mt-2 text-sm">Signed in as {user.email}. Choose a subject or try the full mixed test.</p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          <div className="panel p-4">
            <BookOpenCheck className="text-[#397653] mb-3" />
            <div className="text-2xl font-extrabold">{subjects.length}</div>
            <div className="text-xs muted">Subjects</div>
          </div>
          <div className="panel p-4">
            <div className="text-[#397653] font-extrabold text-xl mb-3">MCQ</div>
            <div className="text-2xl font-extrabold">{subjects.reduce((total, item) => total + item.questions.length, 0)}</div>
            <div className="text-xs muted">Practice questions</div>
          </div>
          <div className="panel p-4">
            <div className="text-[#397653] font-extrabold text-xl mb-3">50</div>
            <div className="text-2xl font-extrabold">Marks</div>
            <div className="text-xs muted">Mixed test</div>
          </div>
          <div className="panel p-4">
            <div className="text-[#397653] font-extrabold text-xl mb-3">✓</div>
            <div className="text-2xl font-extrabold">Instant</div>
            <div className="text-xs muted">Answer review</div>
          </div>
        </div>

        <Link href="/exam/mixed" className="panel p-5 mb-8 flex flex-wrap items-center justify-between gap-4 hover:shadow-md transition-shadow">
          <div>
            <div className="text-xs font-extrabold tracking-widest uppercase text-[#397653] mb-2">Full-length assessment</div>
            <h2 className="text-xl font-extrabold">50-mark mixed test</h2>
            <p className="muted text-sm mt-1">{mixedQuestions.length} questions across all subjects · one mark each · retry missed answers</p>
          </div>
          <span className="btn btn-primary">Start mixed test <ArrowRight size={17} /></span>
        </Link>

        <div className="mb-5">
          <h2 className="text-xl font-extrabold">Choose a subject</h2>
          <p className="muted text-xs mt-1">Each subject test includes instant explanations and a retry option for incorrect answers.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {subjects.map((item) => (
            <Link href={`/exam/${item.id}`} key={item.id} className="panel p-5 hover:shadow-md transition-shadow group">
              <div className="flex justify-between items-start">
                <div className="h-11 w-11 rounded-xl bg-[#eaf3ed] text-[#276247] flex items-center justify-center font-extrabold">{item.short}</div>
                <span className="text-xs muted">{item.questions.length} questions</span>
              </div>
              <h3 className="font-extrabold text-lg mt-4">{item.name}</h3>
              <p className="text-xs muted mt-1 min-h-9 leading-5">{item.description}</p>
              <div className="mt-5 flex justify-between items-center text-sm font-bold text-[#276247]">
                Start practice <ArrowRight size={17} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
