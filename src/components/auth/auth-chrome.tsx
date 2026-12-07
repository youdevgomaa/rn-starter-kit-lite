import { type Href, Link } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { spacing } from '@/theme/tokens';

export interface AuthHeaderProps {
  title: string;
}

export function AuthHeader({ title }: AuthHeaderProps) {
  return (
    <View style={styles.header}>
      <AppText variant="label" color="primary">
        Starter
      </AppText>
      <AppText variant="title" accessibilityRole="header">
        {title}
      </AppText>
    </View>
  );
}

export interface AuthFooterProps {
  prompt?: string;
  linkLabel: string;
  href: Href;
}

export function AuthFooter({ prompt, linkLabel, href }: AuthFooterProps) {
  return (
    <View style={styles.footer}>
      {prompt ? <AppText color="textMuted">{prompt}</AppText> : null}
      <Link href={href} replace>
        <AppText color="primary" variant="label">
          {linkLabel}
        </AppText>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { gap: spacing.xs, marginTop: spacing.xl, marginBottom: spacing.md },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.md,
  },
});
