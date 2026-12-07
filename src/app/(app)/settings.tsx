import Constants from 'expo-constants';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { FormError } from '@/components/ui/form-error';
import { Screen } from '@/components/ui/screen';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { useSignOut } from '@/features/auth/hooks';
import { type ThemeMode, useSettingsStore } from '@/stores/settings-store';
import { spacing } from '@/theme/tokens';

export default function SettingsScreen() {
  const themeMode = useSettingsStore((state) => state.themeMode);
  const setThemeMode = useSettingsStore((state) => state.setThemeMode);
  const signOut = useSignOut();

  return (
    <Screen edges={['top']} scrollable>
      <AppText variant="title">Settings</AppText>

      <View style={styles.section}>
        <AppText variant="label" color="textMuted">
          Appearance
        </AppText>
        <SegmentedControl<ThemeMode>
          accessibilityLabel="Appearance"
          value={themeMode}
          onChange={setThemeMode}
          options={[
            { value: 'system', label: 'System' },
            { value: 'light', label: 'Light' },
            { value: 'dark', label: 'Dark' },
          ]}
        />
      </View>

      <View style={styles.spacer} />
      <FormError error={signOut.error} />
      <Button variant="danger" label="Sign out" isLoading={signOut.isPending} onPress={() => signOut.mutate()} />
      <AppText variant="caption" color="textMuted" align="center">
        Version {Constants.expoConfig?.version ?? '1.0.0'}
      </AppText>
    </Screen>
  );
}

const styles = StyleSheet.create({
  section: { gap: spacing.sm },
  spacer: { flex: 1, minHeight: spacing.xl },
});
