"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowLeft, Mail } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { getSupabaseConfig } from "@/lib/supabase/config";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const configured = Boolean(getSupabaseConfig());

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");

    if (!configured) {
      setError("Supabase is not configured. Set its URL and publishable key in .env.local, then restart the app.");
      return;
    }

    setBusy(true);
    try {
      const supabase = createClient();
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/callback?next=/reset-password`,
      });

      if (resetError) {
        setError(resetError.message);
      } else {
        setMessage("If an account exists for that email, a password reset link has been sent.");
      }
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Unable to send the reset email.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-6 bg-white">
      <section className="w-full max-w-md">
        <Link href="/login" className="text-sm font-bold text-[#276247] flex items-center gap-2 mb-10">
          <ArrowLeft size={16} /> Back to login
        </Link>
        <div className="text-xs font-extrabold tracking-widest uppercase text-[#397653] mb-3">Account recovery</div>
        <h1 className="text-3xl font-extrabold mb-2">Forgot password?</h1>
        <p className="muted text-sm mb-8">Enter your account email and we’ll send you a password reset link.</p>
        {!configured && (
          <p className="text-sm text-amber-800 bg-amber-50 rounded-xl p-4 mb-5">
            Authentication needs Supabase configuration. Add the required values to .env.local and restart the app.
          </p>
        )}
        <form onSubmit={submit} className="space-y-5">
          <div>
            <label className="block text-xs font-bold mb-2" htmlFor="email">Email address</label>
            <input id="email" className="field" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
          </div>
          {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
          {message && <p role="status" className="text-sm text-[#276247]">{message}</p>}
          <button className="btn btn-primary w-full py-3" type="submit" disabled={busy || !configured}>
            <Mail size={16} /> {busy ? "Sending…" : "Send reset link"}
          </button>
        </form>
      </section>
    </main>
  );
}
