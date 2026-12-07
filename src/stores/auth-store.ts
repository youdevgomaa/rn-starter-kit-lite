import type { Session } from '@supabase/supabase-js';
import { create } from 'zustand';

import { getSupabase } from '@/lib/supabase';
import { logger } from '@/utils/logger';

export type AuthStatus = 'loading' | 'signedIn' | 'signedOut';

interface AuthState {
  session: Session | null;
  status: AuthStatus;
  setSession: (session: Session | null) => void;
}

export const useAuthStore = create<AuthState>()((set) => ({
  session: null,
  status: 'loading',
  setSession: (session) => set({ session, status: session ? 'signedIn' : 'signedOut' }),
}));

/**
 * Loads the stored session and keeps the store in sync with Supabase.
 * Returns an unsubscribe function for cleanup.
 */
export function initAuth(): () => void {
  const supabase = getSupabase();
  const { setSession } = useAuthStore.getState();

  supabase.auth
    .getSession()
    .then(({ data, error }) => {
      if (error) logger.warn('Failed to restore session', error);
      setSession(data.session);
    })
    .catch((error: unknown) => {
      logger.error('Session restore crashed', error);
      setSession(null);
    });

  const { data } = supabase.auth.onAuthStateChange((_event, session) => {
    setSession(session);
  });

  return () => data.subscription.unsubscribe();
}
