import { AppText } from '@/components/ui/app-text';
import { toErrorMessage } from '@/utils/errors';

export interface FormErrorProps {
  error: unknown;
}

/** Shows a user-safe message for any thrown error. */
export function FormError({ error }: FormErrorProps) {
  if (!error) return null;
  return (
    <AppText color="danger" accessibilityRole="alert">
      {toErrorMessage(error)}
    </AppText>
  );
}
