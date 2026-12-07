/**
 * Design tokens. Rebrand the whole app by editing this file.
 */
export const palette = {
  brand: '#4F46E5',
  brandDark: '#818CF8',
  danger: '#DC2626',
  dangerDark: '#F87171',
  success: '#16A34A',
  white: '#FFFFFF',
  black: '#0B0B0F',
} as const;

export const colors = {
  light: {
    background: '#FFFFFF',
    surface: '#F4F4F6',
    border: '#E2E2E8',
    text: '#0B0B0F',
    textMuted: '#62636C',
    primary: palette.brand,
    onPrimary: palette.white,
    danger: palette.danger,
    success: palette.success,
  },
  dark: {
    background: '#0B0B0F',
    surface: '#1A1A21',
    border: '#2B2B35',
    text: '#F4F4F6',
    textMuted: '#A1A1AA',
    primary: palette.brandDark,
    onPrimary: palette.black,
    danger: palette.dangerDark,
    success: palette.success,
  },
} as const;

export type ColorScheme = keyof typeof colors;
export type ThemeColors = { [K in keyof typeof colors.light]: string };

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const radius = {
  sm: 6,
  md: 12,
  lg: 20,
  full: 999,
} as const;

export const typography = {
  title: { fontSize: 28, fontWeight: '700' },
  heading: { fontSize: 20, fontWeight: '600' },
  body: { fontSize: 16, fontWeight: '400' },
  label: { fontSize: 14, fontWeight: '500' },
  caption: { fontSize: 12, fontWeight: '400' },
} as const;

export type TypographyVariant = keyof typeof typography;
