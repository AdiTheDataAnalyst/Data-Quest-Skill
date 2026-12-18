"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ChartNoAxesColumnIncreasing, Eye, EyeOff, LockKeyhole } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { getSupabaseConfig } from "@/lib/supabase/config";

export default function Login() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  const configured = Boolean(getSupabaseConfig());

  function getNextPath() {
    const next = new URLSearchParams(window.location.search).get("next");
    return next?.startsWith("/") && !next.startsWith("//") ? next : "/dashboard";
  }

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("message") === "auth-error") {
      setError("The email link could not be verified. Request a new link and try again.");
    }
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");

    if (!configured) {
      setError("Supabase is not configured. Set its URL and publishable key in .env.local, then restart the app.");
      return;
    }
    if (mode === "signup" && password.length < 8) {
      setError("Choose a password with at least 8 characters.");
      return;
    }

    setBusy(true);
    try {
      const supabase = createClient();
      if (mode === "signup") {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
        });
        if (signUpError) {
          setError(signUpError.message);
        } else if (data.session) {
          router.replace("/dashboard");
          router.refresh();
        } else {
          setMessage("Check your email to confirm your account, then sign in.");
        }
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
        if (signInError) {
          setError(signInError.message);
        } else {
          router.replace(getNextPath());
          router.refresh();
        }
      }
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Unable to complete sign-in.");
    } finally {
      setBusy(false);
    }
  }

  async function signInWithGoogle() {
    setError("");
    setMessage("");

    if (!configured) {
      setError("Supabase is not configured. Set its URL and publishable key in .env.local, then restart the app.");
      return;
    }

    setBusy(true);
    try {
      const callbackUrl = new URL("/auth/callback", window.location.origin);
      callbackUrl.searchParams.set("next", getNextPath());
      const { error: signInError } = await createClient().auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: callbackUrl.toString() },
      });

      if (signInError) {
        setError(
          signInError.message.toLowerCase().includes("provider is not enabled")
            ? "Google sign-in is not enabled for this Supabase project. Enable the Google provider in Supabase Authentication settings and add your Google OAuth client credentials."
            : signInError.message,
        );
      }
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Unable to start Google sign-in.");
    } finally {
      setBusy(false);
    }
  }

  function changeMode(nextMode: "signin" | "signup") {
    setMode(nextMode);
    setError("");
    setMessage("");
  }

  return (
    <main className="min-h-screen grid lg:grid-cols-2 bg-white">
      <section className="hidden lg:flex bg-[#1f4934] text-white p-14 flex-col justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-white/15 flex items-center justify-center">
            <ChartNoAxesColumnIncreasing />
          </div>
          <b className="text-lg">DataQuest Academy</b>
        </Link>
        <div>
          <div className="text-xs uppercase tracking-widest text-white/60 mb-4">Your data journey starts here</div>
          <h1 className="text-5xl font-extrabold leading-tight max-w-lg">Turn what you know into what you can do.</h1>
          <p className="text-white/70 mt-5 max-w-md leading-7">Build your data analytics skills through focused practice and MCQ assessments.</p>
        </div>
        <div className="text-xs text-white/50">Learn · Practice · Succeed</div>
      </section>

      <section className="flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <Link href="/" className="text-sm font-bold text-[#276247] flex items-center gap-2 mb-12">
            <ArrowLeft size={16} /> Back to home
          </Link>
          <div className="lg:hidden font-extrabold text-lg mb-10">DataQuest Academy</div>
          <div className="text-xs font-extrabold tracking-widest uppercase text-[#397653] mb-3">
            {mode === "signin" ? "Welcome back" : "Get started"}
          </div>
          <h2 className="text-3xl font-extrabold mb-2">{mode === "signin" ? "Student login" : "Create your account"}</h2>
          <p className="muted text-sm mb-8">
            {mode === "signin" ? "Sign in to continue your practice." : "Create an account to access your practice dashboard."}
          </p>
          {!configured && (
            <p className="text-sm text-amber-800 bg-amber-50 rounded-xl p-4 mb-5">
              Authentication needs Supabase configuration. Add the values from .env.example to .env.local, then restart the app.
            </p>
          )}
          <form onSubmit={submit} className="space-y-5">
            <div>
              <label className="block text-xs font-bold mb-2" htmlFor="email">Email address</label>
              <input id="email" className="field" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
            </div>
            <div>
              <label className="block text-xs font-bold mb-2" htmlFor="password">Password</label>
              <div className="relative">
                <input
                  id="password"
                  className="field pr-12"
                  type={showPassword ? "text" : "password"}
                  autoComplete={mode === "signin" ? "current-password" : "new-password"}
                  minLength={mode === "signup" ? 8 : undefined}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 flex items-center px-4 text-[#6b7770]"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword((visible) => !visible)}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            {mode === "signin" && (
              <div className="text-right">
                <Link href="/forgot-password" className="text-xs font-bold text-[#276247]">Forgot password?</Link>
              </div>
            )}
            {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
            {message && <p role="status" className="text-sm text-[#276247]">{message}</p>}
            <button className="btn btn-primary w-full py-3" type="submit" disabled={busy || !configured}>
              <LockKeyhole size={16} /> {busy ? "Please wait…" : mode === "signin" ? "Sign in" : "Create account"}
            </button>
          </form>
          <div className="flex items-center gap-4 my-5 text-xs muted">
            <span className="h-px flex-1 bg-[#e5ebe6]" />
            <span>or</span>
            <span className="h-px flex-1 bg-[#e5ebe6]" />
          </div>
          <button
            type="button"
            className="btn btn-outline w-full py-3"
            onClick={signInWithGoogle}
            disabled={busy || !configured}
          >
            <span aria-hidden="true" className="font-extrabold text-[#4285f4]">G</span>
            {busy ? "Please wait…" : "Continue with Google"}
          </button>
          <p className="text-sm muted mt-6 text-center">
            {mode === "signin" ? "New to DataQuest? " : "Already have an account? "}
            <button
              type="button"
              onClick={() => changeMode(mode === "signin" ? "signup" : "signin")}
              className="font-bold text-[#276247]"
            >
              {mode === "signin" ? "Create an account" : "Sign in"}
            </button>
          </p>
        </div>
      </section>
    </main>
  );
}
