import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Lightweight, cookie-free Supabase client for public (RLS "read") queries in
 * Server Components. Cached as a module singleton. Returns null when env vars
 * are missing so callers can fall back to static content.
 */
let cached: SupabaseClient | null | undefined;

export function createSupabaseRead(): SupabaseClient | null {
  if (cached !== undefined) return cached;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    cached = null;
    return cached;
  }
  cached = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return cached;
}
