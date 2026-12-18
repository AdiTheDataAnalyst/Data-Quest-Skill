"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { LockKeyhole } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function ResetPassword() {
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");

    if (password.length < 8) {
      setError("Your password must be at least 8 characters.");
      return;
    }
    if (password !== confirmation) {
      setError("The passwords do not match.");
      return;
    }

    setBusy(true);
    try {
      const supabase = createClient();
      const { error: updateError } = await supabase.auth.updateUser({ password });
      if (updateError) {
        setError(updateError.message);
      } else {
        setMessage("Your password has been updated.");
      }
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Unable to update your password.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-6 bg-white">
      <section className="w-full max-w-md">
        <div className="text-xs font-extrabold tracking-widest uppercase text-[#397653] mb-3">Account recovery</div>
        <h1 className="text-3xl font-extrabold mb-2">Set a new password</h1>
        <p className="muted text-sm mb-8">Choose a new password for your DataQuest account.</p>
        <form onSubmit={submit} className="space-y-5">
          <div>
            <label className="block text-xs font-bold mb-2" htmlFor="password">New password</label>
            <input id="password" className="field" type="password" autoComplete="new-password" minLength={8} value={password} onChange={(event) => setPassword(event.target.value)} required />
          </div>
          <div>
            <label className="block text-xs font-bold mb-2" htmlFor="confirmation">Confirm new password</label>
            <input id="confirmation" className="field" type="password" autoComplete="new-password" minLength={8} value={confirmation} onChange={(event) => setConfirmation(event.target.value)} required />
          </div>
          {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
          {message && (
            <p role="status" className="text-sm text-[#276247]">
              {message} <Link href="/login" className="font-bold underline">Sign in</Link>
            </p>
          )}
          <button className="btn btn-primary w-full py-3" type="submit" disabled={busy}>
            <LockKeyhole size={16} /> {busy ? "Updating…" : "Update password"}
          </button>
        </form>
      </section>
    </main>
  );
}
