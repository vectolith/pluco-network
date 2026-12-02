import type { InjectedProvider } from "./injected-wallet";

export type HostedSession = { address: string; provider: InjectedProvider };

export type HostedWallet = {
  getAccount: () => { address?: string; isConnected?: boolean };
  getProvider: () => InjectedProvider | undefined;
  subscribeAccount: (listener: () => void) => () => void;
  subscribeOpen: (listener: (open: boolean) => void) => () => void;
  open: () => Promise<void>;
};

export function currentHostedSession(app: HostedWallet): HostedSession | null {
  const account = app.getAccount();
  const provider = app.getProvider();
  if (!account.isConnected || !account.address || !/^0x[0-9a-fA-F]{40}$/.test(account.address) ||
      !provider || typeof provider.request !== "function") return null;
  return { address: account.address, provider };
}

export function requestHostedSession(app: HostedWallet): Promise<HostedSession> {
  const existing = currentHostedSession(app);
  if (existing) return Promise.resolve(existing);

  return new Promise((resolve, reject) => {
    let opened = false;
    let settled = false;
    let unsubscribeAccount: (() => void) | undefined;
    let unsubscribeState: (() => void) | undefined;
    const finish = (error?: Error) => {
      if (settled) return;
      const session = currentHostedSession(app);
      if (!session && !error) return;
      settled = true;
      queueMicrotask(() => {
        unsubscribeAccount?.();
        unsubscribeState?.();
        if (session) resolve(session);
        else reject(error);
      });
    };
    unsubscribeAccount = app.subscribeAccount(() => finish());
    unsubscribeState = app.subscribeOpen((open) => {
      if (open) opened = true;
      else if (opened) finish(Object.assign(new Error("Wallet connection cancelled."), { code: 4001 }));
    });
    if (!settled) {
      try {
        void app.open().catch((error: unknown) =>
          finish(error instanceof Error ? error : new Error("Could not open wallet connection.")));
      } catch (error) {
        finish(error instanceof Error ? error : new Error("Could not open wallet connection."));
      }
    }
  });
}
