import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Screen } from '@/components/ui/screen';
import { envResult } from '@/config/env';
import { radius, spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';

/** Shown only when Supabase env vars are missing or invalid. */
export default function SetupScreen() {
  const { colors } = useTheme();
  const errors = envResult.ok ? [] : envResult.errors;

  return (
    <Screen scrollable>
      <AppText variant="title">Finish setup</AppText>
      <AppText color="textMuted">Add your Supabase keys to a .env file, then restart the dev server. See README.md.</AppText>
      <View style={[styles.box, { backgroundColor: colors.surface, borderColor: colors.danger }]}>
        {errors.map((message) => (
          <AppText key={message} variant="caption" color="danger">
            • {message}
          </AppText>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  box: { padding: spacing.md, borderRadius: radius.md, borderWidth: 1, gap: spacing.xs },
});
