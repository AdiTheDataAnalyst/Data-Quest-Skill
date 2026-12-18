"use client";

import { createBrowserClient } from "@supabase/ssr";
import { getSupabaseConfig } from "./config";

export function createClient() {
  const config = getSupabaseConfig();
  if (!config) {
    throw new Error("Supabase is not configured. Set its URL and anon key in .env.local.");
  }

  return createBrowserClient(config.url, config.key);
}
