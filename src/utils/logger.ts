/**
 * Minimal logger. Swap the sink for Sentry, Bugsnag, etc. in one place.
 * Debug output is dropped in production builds.
 */
type LogLevel = 'debug' | 'info' | 'warn' | 'error';

function write(level: LogLevel, message: string, context?: unknown): void {
  if (!__DEV__ && level === 'debug') return;
  const sink = level === 'error' ? console.error : level === 'warn' ? console.warn : console.info;
  if (context === undefined) {
    sink(`[${level}] ${message}`);
  } else {
    sink(`[${level}] ${message}`, context);
  }
}

export const logger = {
  debug: (message: string, context?: unknown) => write('debug', message, context),
  info: (message: string, context?: unknown) => write('info', message, context),
  warn: (message: string, context?: unknown) => write('warn', message, context),
  error: (message: string, context?: unknown) => write('error', message, context),
};
