import { useColorScheme } from 'react-native';

import { type ThemeMode, useSettingsStore } from '@/stores/settings-store';
import { type ColorScheme, colors, type ThemeColors } from '@/theme/tokens';

export interface Theme {
  scheme: ColorScheme;
  colors: ThemeColors;
}

export function resolveScheme(mode: ThemeMode, system: string | null | undefined): ColorScheme {
  if (mode === 'light' || mode === 'dark') return mode;
  return system === 'dark' ? 'dark' : 'light';
}

/**
 * Status bar content style for the app's own theme (light content on dark, dark on light).
 * Pass it to every native Stack as `statusBarStyle`: on iOS each screen owns the status bar,
 * and the default `auto` follows the system theme, not the in-app theme choice.
 */
export function statusBarStyleFor(scheme: ColorScheme): 'light' | 'dark' {
  return scheme === 'dark' ? 'light' : 'dark';
}

export function useTheme(): Theme {
  const system = useColorScheme();
  const mode = useSettingsStore((state) => state.themeMode);
  const scheme = resolveScheme(mode, system);
  return { scheme, colors: colors[scheme] };
}
