import * as Linking from 'expo-linking';

import type { SignInInput, SignUpInput } from '@/features/auth/schemas';
import { getSupabase } from '@/lib/supabase';

export interface SignUpResult {
  /** False when the project requires email confirmation before sign-in. */
  hasSession: boolean;
}

export async function signIn({ email, password }: SignInInput): Promise<void> {
  const { error } = await getSupabase().auth.signInWithPassword({ email, password });
  if (error) throw error;
}

export async function signUp({ fullName, email, password }: SignUpInput): Promise<SignUpResult> {
  const { data, error } = await getSupabase().auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName },
      emailRedirectTo: Linking.createURL('/'),
    },
  });
  if (error) throw error;
  return { hasSession: data.session !== null };
}

export async function signOut(): Promise<void> {
  const { error } = await getSupabase().auth.signOut();
  if (error) throw error;
}
