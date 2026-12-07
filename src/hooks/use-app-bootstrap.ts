import { useEffect, useState } from 'react';

import { envResult } from '@/config/env';
import { initAuth, useAuthStore } from '@/stores/auth-store';
import { useSettingsStore } from '@/stores/settings-store';

function useSettingsHydrated(): boolean {
  const [isHydrated, setIsHydrated] = useState(() => useSettingsStore.persist.hasHydrated());

  useEffect(() => {
    if (isHydrated) return undefined;
    return useSettingsStore.persist.onFinishHydration(() => setIsHydrated(true));
  }, [isHydrated]);

  return isHydrated;
}

/**
 * Runs everything the app needs before the first screen renders:
 * persisted settings and the auth session.
 * Returns true once the splash screen can be hidden.
 */
export function useAppBootstrap(): boolean {
  const isSettingsHydrated = useSettingsHydrated();
  const authStatus = useAuthStore((state) => state.status);

  useEffect(() => {
    if (!envResult.ok) return undefined;
    return initAuth();
  }, []);

  const isAuthReady = !envResult.ok || authStatus !== 'loading';
  return isSettingsHydrated && isAuthReady;
}
