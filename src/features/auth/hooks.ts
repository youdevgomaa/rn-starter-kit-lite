import { useMutation, useQueryClient } from '@tanstack/react-query';

import { signIn, signOut, signUp } from '@/features/auth/api';
import { logger } from '@/utils/logger';

// Auth failures (wrong password, taken email) are expected and shown in the UI, so log at info: warn would pop a dev toast.
const logFailure = (action: string) => (error: unknown) => logger.info(`${action} failed`, error);

export function useSignIn() {
  return useMutation({ mutationFn: signIn, onError: logFailure('Sign in') });
}

export function useSignUp() {
  return useMutation({ mutationFn: signUp, onError: logFailure('Sign up') });
}

export function useSignOut() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: signOut,
    // Drop cached user data so the next account never sees it.
    onSuccess: () => queryClient.clear(),
    onError: logFailure('Sign out'),
  });
}
