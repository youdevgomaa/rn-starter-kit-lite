import { QueryClientProvider } from '@tanstack/react-query';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useMemo } from 'react';

import { envResult } from '@/config/env';
import { useAppBootstrap } from '@/hooks/use-app-bootstrap';
import { queryClient } from '@/lib/query-client';
import { useAuthStore } from '@/stores/auth-store';
import { statusBarStyleFor, useTheme } from '@/theme/use-theme';

void SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const isReady = useAppBootstrap();

  useEffect(() => {
    if (isReady) void SplashScreen.hideAsync();
  }, [isReady]);

  if (!isReady) return null;

  return (
    <QueryClientProvider client={queryClient}>
      <ThemedNavigator />
    </QueryClientProvider>
  );
}

function ThemedNavigator() {
  const { scheme, colors } = useTheme();
  const isSignedIn = useAuthStore((state) => state.status === 'signedIn');
  const isConfigured = envResult.ok;

  const navigationTheme = useMemo(() => {
    const base = scheme === 'dark' ? DarkTheme : DefaultTheme;
    return {
      ...base,
      colors: {
        ...base.colors,
        primary: colors.primary,
        background: colors.background,
        card: colors.background,
        text: colors.text,
        border: colors.border,
      },
    };
  }, [scheme, colors]);

  return (
    <ThemeProvider value={navigationTheme}>
      {/* StatusBar covers web; native screens use statusBarStyle (see statusBarStyleFor). */}
      <StatusBar style={statusBarStyleFor(scheme)} />
      <Stack
        screenOptions={{
          headerShown: false,
          statusBarStyle: statusBarStyleFor(scheme),
        }}
      >
        <Stack.Protected guard={!isConfigured}>
          <Stack.Screen name="setup" />
        </Stack.Protected>
        <Stack.Protected guard={isConfigured && !isSignedIn}>
          <Stack.Screen name="(auth)" />
        </Stack.Protected>
        <Stack.Protected guard={isConfigured && isSignedIn}>
          <Stack.Screen name="(app)" />
        </Stack.Protected>
      </Stack>
    </ThemeProvider>
  );
}
