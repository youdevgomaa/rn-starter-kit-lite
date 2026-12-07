import { QueryClient } from '@tanstack/react-query';

const STALE_TIME_MS = 60_000;
const MAX_RETRIES = 2;

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: STALE_TIME_MS,
      retry: MAX_RETRIES,
    },
    mutations: {
      retry: false,
    },
  },
});
