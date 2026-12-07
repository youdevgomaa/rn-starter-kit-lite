import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Screen } from '@/components/ui/screen';
import { useAuthStore } from '@/stores/auth-store';
import { radius, spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';

function readFullName(metadata: unknown): string | undefined {
  if (typeof metadata !== 'object' || metadata === null) return undefined;
  const value = (metadata as Record<string, unknown>).full_name;
  return typeof value === 'string' && value.trim() ? value : undefined;
}

export default function HomeScreen() {
  const { colors } = useTheme();
  const user = useAuthStore((state) => state.session?.user);
  const name = readFullName(user?.user_metadata) ?? user?.email ?? '';

  return (
    <Screen edges={['top']}>
      <AppText variant="title">Hello, {name}</AppText>
      <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <AppText color="textMuted">This is your home screen. Replace it with your app&apos;s features.</AppText>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: { padding: spacing.lg, borderRadius: radius.lg, borderWidth: StyleSheet.hairlineWidth },
});
