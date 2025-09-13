import { useReactQueryDevTools } from '@dev-plugins/react-query';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import * as React from 'react';

export const queryClient = new QueryClient();

export function APIProvider({ children }: { children: React.ReactNode }) {
  // Attempt to initialize React Query DevTools, but prevent initialization errors
  // from crashing the app (e.g., insecure WebSocket on pages served over HTTPS).
  try {
    useReactQueryDevTools(queryClient);
  } catch (err) {
    // eslint-disable-next-line no-console
    console.warn(
      'React Query DevTools failed to initialize:',
      err instanceof Error ? err.message : err
    );
  }

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}
