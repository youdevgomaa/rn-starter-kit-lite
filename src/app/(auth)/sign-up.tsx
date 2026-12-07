import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

import { AuthFooter, AuthHeader } from '@/components/auth/auth-chrome';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { FormError } from '@/components/ui/form-error';
import { FormTextField } from '@/components/ui/form-text-field';
import { Screen } from '@/components/ui/screen';
import { useSignUp } from '@/features/auth/hooks';
import { type SignUpInput, signUpSchema } from '@/features/auth/schemas';

export default function SignUpScreen() {
  const signUp = useSignUp();
  const { control, handleSubmit } = useForm<SignUpInput>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { fullName: '', email: '', password: '', confirmPassword: '' },
  });

  const onSubmit = () => void handleSubmit((values) => signUp.mutate(values))();
  const needsConfirmation = signUp.isSuccess && !signUp.data.hasSession;

  return (
    <Screen scrollable>
      <AuthHeader title="Create your account" />
      <FormTextField
        control={control}
        name="fullName"
        label="Full name"
        autoComplete="name"
        textContentType="name"
      />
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
        autoComplete="new-password"
        textContentType="newPassword"
      />
      <FormTextField
        control={control}
        name="confirmPassword"
        label="Confirm password"
        secureTextEntry
        autoComplete="new-password"
        textContentType="newPassword"
        onSubmitEditing={onSubmit}
      />
      <FormError error={signUp.error} />
      {needsConfirmation && <AppText color="success">Check your email to confirm your account.</AppText>}
      <Button label="Create account" isLoading={signUp.isPending} onPress={onSubmit} />
      <AuthFooter prompt="Already have an account?" linkLabel="Sign in" href="/sign-in" />
    </Screen>
  );
}
