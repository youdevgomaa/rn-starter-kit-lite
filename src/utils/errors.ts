/**
 * Maps backend errors to user-safe messages so users never see raw API text.
 */
export const ERROR_MESSAGES = {
  invalidCredentials: 'Email or password is incorrect.',
  emailTaken: 'An account with this email already exists.',
  emailNotConfirmed: 'Confirm your email before signing in.',
  network: 'No connection. Check your internet and try again.',
  rateLimited: 'Too many attempts. Wait a moment and try again.',
  unknown: 'Something went wrong. Please try again.',
} as const;

type ErrorKind = keyof typeof ERROR_MESSAGES;

const CODE_MAP: Record<string, ErrorKind> = {
  invalid_credentials: 'invalidCredentials',
  user_already_exists: 'emailTaken',
  email_exists: 'emailTaken',
  email_not_confirmed: 'emailNotConfirmed',
  over_request_rate_limit: 'rateLimited',
  over_email_send_rate_limit: 'rateLimited',
};

/** Lowercased fragments that fetch implementations use for transport failures. */
const NETWORK_MESSAGES = ['network request failed', 'failed to fetch', 'fetch failed'];

function readString(value: unknown, key: string): string | undefined {
  if (typeof value !== 'object' || value === null) return undefined;
  const field = (value as Record<string, unknown>)[key];
  return typeof field === 'string' ? field : undefined;
}

function toErrorKind(error: unknown): ErrorKind {
  const code = readString(error, 'code');
  if (code && CODE_MAP[code]) return CODE_MAP[code];

  // supabase-js wraps transport failures (offline, DNS, blocked HTTP) in AuthRetryableFetchError.
  if (readString(error, 'name') === 'AuthRetryableFetchError') return 'network';

  const message = readString(error, 'message')?.toLowerCase() ?? '';
  if (NETWORK_MESSAGES.some((fragment) => message.includes(fragment))) return 'network';
  return 'unknown';
}

export function toErrorMessage(error: unknown): string {
  return ERROR_MESSAGES[toErrorKind(error)];
}
