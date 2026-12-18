"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export function SignOutButton() {
  const router = useRouter();
  const [error, setError] = useState("");

  async function signOut() {
    setError("");
    try {
      const { error: signOutError } = await createClient().auth.signOut();
      if (signOutError) {
        setError(signOutError.message);
        return;
      }
      router.replace("/login");
      router.refresh();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Unable to sign out.");
    }
  }

  return (
    <div className="flex items-center gap-3">
      {error && <span role="alert" className="text-xs text-red-600">{error}</span>}
      <button onClick={signOut} className="btn btn-outline text-xs">
        <LogOut size={15} /> Sign out
      </button>
    </div>
  );
}
