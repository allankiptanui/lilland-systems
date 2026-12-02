import { createClient } from '@/lib/supabase/server';
import { admin } from '@/lib/supabase/admin';

// Verified user id from the signed session token (getClaims checks the signature).
export async function getUserId(): Promise<string | null> {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  return (data?.claims?.sub as string | undefined) ?? null;
}

export async function isAdmin(userId: string): Promise<boolean> {
  const { data } = await admin().from('profiles').select('role').eq('id', userId).maybeSingle();
  return data?.role === 'admin';
}
