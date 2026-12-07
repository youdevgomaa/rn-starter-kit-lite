import { z } from 'zod';

const MIN_PASSWORD_LENGTH = 8;

const email = z
  .string()
  .trim()
  .pipe(z.email({ message: 'Enter a valid email address' }));
const password = z.string().min(MIN_PASSWORD_LENGTH, {
  message: `Password must be at least ${MIN_PASSWORD_LENGTH} characters`,
});

export const signInSchema = z.object({ email, password });

export const signUpSchema = z
  .object({
    fullName: z.string().trim().min(1, { message: 'Enter your name' }),
    email,
    password,
    confirmPassword: z.string(),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export type SignInInput = z.infer<typeof signInSchema>;
export type SignUpInput = z.infer<typeof signUpSchema>;
