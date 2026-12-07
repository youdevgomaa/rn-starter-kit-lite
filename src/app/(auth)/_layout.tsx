import { Stack } from 'expo-router';

import { statusBarStyleFor, useTheme } from '@/theme/use-theme';

export default function AuthLayout() {
  const { scheme } = useTheme();
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        statusBarStyle: statusBarStyleFor(scheme),
      }}
    />
  );
}
