import { createContext, useContext, useMemo, useState, type PropsWithChildren } from 'react';

import { authClient, AuthError, type AuthSession, type AuthUser } from '@/services/auth-client';
import { useStorageState } from '@/utils/storage';

type SessionContextValue = {
  user: AuthUser | null;
  isLoading: boolean;
  isSubmitting: boolean;
  error: string | null;
  clearError: () => void;
  logIn: (args: { email: string; password: string }) => Promise<void>;
  signUp: (args: { name: string; email: string; password: string }) => Promise<void>;
  logOut: () => void;
};

const SessionContext = createContext<SessionContextValue | null>(null);

export function useSession() {
  const value = useContext(SessionContext);
  if (!value) {
    throw new Error('useSession must be used within a SessionProvider');
  }
  return value;
}

export function SessionProvider({ children }: PropsWithChildren) {
  const [[isLoading, rawSession], setRawSession] = useStorageState('pawarcadia.session');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const session: AuthSession | null = useMemo(() => {
    if (!rawSession) return null;
    try {
      return JSON.parse(rawSession) as AuthSession;
    } catch {
      return null;
    }
  }, [rawSession]);

  const runAuthAction = async (action: () => Promise<AuthSession>) => {
    setError(null);
    setIsSubmitting(true);
    try {
      const nextSession = await action();
      setRawSession(JSON.stringify(nextSession));
    } catch (e) {
      setError(e instanceof AuthError ? e.message : 'Something went wrong. Please try again.');
      throw e;
    } finally {
      setIsSubmitting(false);
    }
  };

  const value: SessionContextValue = {
    user: session?.user ?? null,
    isLoading,
    isSubmitting,
    error,
    clearError: () => setError(null),
    logIn: (args) => runAuthAction(() => authClient.logIn(args)),
    signUp: (args) => runAuthAction(() => authClient.signUp(args)),
    logOut: () => setRawSession(null),
  };

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}
