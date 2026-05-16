import type { ReactNode } from 'react';
import { AuthProvider } from './AuthContext';
import { LangProvider } from './LangContext';

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <LangProvider>
      <AuthProvider>{children}</AuthProvider>
    </LangProvider>
  );
}
