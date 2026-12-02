"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { User } from "oidc-client-ts";
import { accountAuth, authConfigured } from "@/lib/account-auth";

type AccountState = {
  configured: boolean;
  user: User | null;
  error: string | null;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
};

const AccountContext = createContext<AccountState | null>(null);

export function AccountProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [error, setError] = useState<string | null>(null);
  const configured = authConfigured();

  useEffect(() => {
    if (!configured) return;
    let active = true;
    try {
      const auth = accountAuth();
      const loaded = (value: User) => { if (active) setUser(value.expired ? null : value); };
      const unloaded = () => { if (active) setUser(null); };
      auth.events.addUserLoaded(loaded);
      auth.events.addUserUnloaded(unloaded);
      auth.events.addAccessTokenExpired(unloaded);
      void auth.getUser().then((value) => {
        if (active) setUser(value && !value.expired ? value : null);
      }).catch((failure: unknown) => {
        if (active) setError(failure instanceof Error ? failure.message : "Could not read the account session.");
      });
      return () => {
        active = false;
        auth.events.removeUserLoaded(loaded);
        auth.events.removeUserUnloaded(unloaded);
        auth.events.removeAccessTokenExpired(unloaded);
      };
    } catch (failure) {
      queueMicrotask(() => {
        if (active) setError(failure instanceof Error ? failure.message : "Could not configure account sign-in.");
      });
      return () => { active = false; };
    }
  }, [configured]);

  const signIn = useCallback(async () => {
    setError(null);
    try {
      await accountAuth().signinRedirect();
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "Could not start account sign-in.");
    }
  }, []);

  const signOut = useCallback(async () => {
    setError(null);
    try {
      await accountAuth().signoutRedirect();
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "Could not sign out.");
    }
  }, []);

  const value = useMemo(() => ({ configured, user, error, signIn, signOut }),
    [configured, user, error, signIn, signOut]);
  return <AccountContext.Provider value={value}>{children}</AccountContext.Provider>;
}

export function useAccount() {
  const context = useContext(AccountContext);
  if (!context) throw new Error("useAccount must be used inside AccountProvider");
  return context;
}
