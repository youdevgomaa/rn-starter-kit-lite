import { StyleSheet, Text, type TextProps } from 'react-native';

import { type ThemeColors, typography, type TypographyVariant } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';

export interface AppTextProps extends TextProps {
  variant?: TypographyVariant;
  color?: keyof ThemeColors;
  align?: 'auto' | 'left' | 'right' | 'center';
}

export function AppText({ variant = 'body', color = 'text', align = 'auto', style, ...rest }: AppTextProps) {
  const { colors } = useTheme();
  return (
    <Text {...rest} style={[typography[variant], styles.base, { color: colors[color], textAlign: align }, style]} />
  );
}

const styles = StyleSheet.create({
  // Detects bidi direction per string, so mixed Arabic/English renders correctly.
  base: { writingDirection: 'auto' },
});
