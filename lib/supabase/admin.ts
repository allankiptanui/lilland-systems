import { createClient } from '@supabase/supabase-js';

// SERVER-ONLY. Uses the secret service key, which bypasses Row Level Security.
// Never import this from a file that has 'use client'.
let client: ReturnType<typeof createClient> | null = null;

export function admin() {
  if (!client) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !key) throw new Error('supabase_not_configured');
    client = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  }
  return client;
}
