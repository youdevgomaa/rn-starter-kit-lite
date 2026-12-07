import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

import { AuthFooter, AuthHeader } from '@/components/auth/auth-chrome';
import { FormError } from '@/components/ui/form-error';
import { Button } from '@/components/ui/button';
import { FormTextField } from '@/components/ui/form-text-field';
import { Screen } from '@/components/ui/screen';
import { useSignIn } from '@/features/auth/hooks';
import { type SignInInput, signInSchema } from '@/features/auth/schemas';

export default function SignInScreen() {
  const signIn = useSignIn();
  const { control, handleSubmit } = useForm<SignInInput>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = () => void handleSubmit((values) => signIn.mutate(values))();

  return (
    <Screen scrollable>
      <AuthHeader title="Welcome back" />
      <FormTextField
        control={control}
        name="email"
        label="Email"
        autoCapitalize="none"
        autoComplete="email"
        keyboardType="email-address"
        textContentType="emailAddress"
      />
      <FormTextField
        control={control}
        name="password"
        label="Password"
        secureTextEntry
        autoComplete="current-password"
        textContentType="password"
        onSubmitEditing={onSubmit}
      />
      <FormError error={signIn.error} />
      <Button label="Sign in" isLoading={signIn.isPending} onPress={onSubmit} />
      <AuthFooter prompt="No account yet?" linkLabel="Create account" href="/sign-up" />
    </Screen>
  );
}
