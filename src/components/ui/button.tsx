import { ActivityIndicator, Pressable, type PressableProps, StyleSheet } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { radius, spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';

export interface ButtonProps extends Omit<PressableProps, 'children'> {
  label: string;
  variant?: ButtonVariant;
  isLoading?: boolean;
}

const PRESSED_OPACITY = 0.8;
const DISABLED_OPACITY = 0.5;

export function Button({ label, variant = 'primary', isLoading = false, disabled, style, ...rest }: ButtonProps) {
  const { colors } = useTheme();
  const isDisabled = disabled || isLoading;

  const background = {
    primary: colors.primary,
    secondary: colors.surface,
    ghost: 'transparent',
    danger: colors.danger,
  }[variant];

  const textColor =
    variant === 'primary' || variant === 'danger' ? 'onPrimary' : variant === 'ghost' ? 'primary' : 'text';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: isLoading }}
      disabled={isDisabled}
      style={(state) => [
        styles.base,
        { backgroundColor: background },
        variant === 'secondary' && { borderColor: colors.border, borderWidth: StyleSheet.hairlineWidth },
        state.pressed && { opacity: PRESSED_OPACITY },
        isDisabled && { opacity: DISABLED_OPACITY },
        typeof style === 'function' ? style(state) : style,
      ]}
      {...rest}
    >
      {isLoading ? (
        <ActivityIndicator color={colors[textColor]} testID="button-spinner" />
      ) : (
        <AppText variant="label" color={textColor}>
          {label}
        </AppText>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 48,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
