import { z } from 'zod';

const envSchema = z.object({
  EXPO_PUBLIC_SUPABASE_URL: z.url({ message: 'EXPO_PUBLIC_SUPABASE_URL must be a valid URL' }),
  EXPO_PUBLIC_SUPABASE_ANON_KEY: z
    .string({ message: 'EXPO_PUBLIC_SUPABASE_ANON_KEY is required' })
    .min(20, 'EXPO_PUBLIC_SUPABASE_ANON_KEY looks too short'),
});

export type Env = z.infer<typeof envSchema>;

export type EnvResult = { ok: true; env: Env } | { ok: false; errors: string[] };

/**
 * Validates public env vars. Expo inlines `process.env.EXPO_PUBLIC_*` at build
 * time, so each var must be referenced explicitly (no dynamic access).
 */
export function parseEnv(
  raw: Record<string, string | undefined> = {
    EXPO_PUBLIC_SUPABASE_URL: process.env.EXPO_PUBLIC_SUPABASE_URL,
    EXPO_PUBLIC_SUPABASE_ANON_KEY: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY,
  },
): EnvResult {
  const result = envSchema.safeParse(raw);
  if (result.success) {
    return { ok: true, env: result.data };
  }
  return { ok: false, errors: result.error.issues.map((issue) => issue.message) };
}

export const envResult = parseEnv();
