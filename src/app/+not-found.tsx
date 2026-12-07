import { Link } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Screen } from '@/components/ui/screen';
import { spacing } from '@/theme/tokens';

export default function NotFoundScreen() {
  return (
    <Screen>
      <View style={styles.center}>
        <AppText variant="heading">Page not found</AppText>
        <Link href="/" replace>
          <AppText color="primary">Go to home</AppText>
        </Link>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.md },
});
