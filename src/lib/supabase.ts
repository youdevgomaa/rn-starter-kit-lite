import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { AppState, Platform } from 'react-native';

import { envResult } from '@/config/env';

let client: SupabaseClient | null = null;

/**
 * Returns the shared Supabase client. Throws if env vars are missing — the
 * root layout shows a setup screen before any code path reaches this.
 */
export function getSupabase(): SupabaseClient {
  if (client) return client;
  if (!envResult.ok) {
    throw new Error(`Supabase is not configured: ${envResult.errors.join(', ')}`);
  }

  const isServerRender = Platform.OS === 'web' && typeof window === 'undefined';

  client = createClient(envResult.env.EXPO_PUBLIC_SUPABASE_URL, envResult.env.EXPO_PUBLIC_SUPABASE_ANON_KEY, {
    auth: {
      storage: isServerRender ? undefined : AsyncStorage,
      autoRefreshToken: true,
      persistSession: !isServerRender,
      detectSessionInUrl: false,
    },
  });

  // Refresh tokens only while the app is in the foreground.
  if (Platform.OS !== 'web') {
    AppState.addEventListener('change', (state) => {
      if (state === 'active') {
        client?.auth.startAutoRefresh();
      } else {
        client?.auth.stopAutoRefresh();
      }
    });
  }

  return client;
}
