"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import {
  accountList,
  announcedWallet,
  BASE_CHAIN_ID,
  connectInjected,
  readChainId,
  subscribeInjected,
  switchToBase as switchProviderToBase,
  type InjectedProvider,
  type WalletOption,
} from "@/lib/injected-wallet";
import { loadChainConfig } from "@/lib/chain-config";
import { connectHostedWallet, getHostedWallet, hostedSession } from "@/lib/reown";

type WalletState = {
  account: string | null;
  provider: InjectedProvider | null;
  chainId: number | null;
  connecting: boolean;
  error: string | null;
  onBase: boolean;
  options: WalletOption[];
  activeName: string | null;
  connect: (id?: string) => Promise<void>;
  disconnect: () => void;
  switchToBase: () => Promise<void>;
  switchChain: (chainId: number) => Promise<void>;
};

const WalletContext = createContext<WalletState | null>(null);
const STORAGE_KEY = "pluco.injected-wallet";

function storedWallet(): string | null {
  try { return window.localStorage.getItem(STORAGE_KEY); } catch { return null; }
}

function storeWallet(rdns: string | null) {
  try {
    if (rdns) window.localStorage.setItem(STORAGE_KEY, rdns);
    else window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // A wallet can still be connected when browser storage is unavailable.
  }
}

function legacyHostedSession(): boolean {
  try { return window.localStorage.getItem("vectolith.wallet.name") === "WalletConnect / more wallets"; } catch { return false; }
}

function clearLegacySession() {
  try {
    window.localStorage.removeItem("vectolith.wallet");
    window.localStorage.removeItem("vectolith.wallet.name");
  } catch {
    // The local session can still be cleared in memory.
  }
}

export function WalletProvider({ children }: { children: React.ReactNode }) {
  const [options, setOptions] = useState<WalletOption[]>([]);
  const [selected, setSelected] = useState<WalletOption | null>(null);
  const [account, setAccount] = useState<string | null>(null);
  const [chainId, setChainId] = useState<number | null>(null);
  const [connecting, setConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const generation = useRef(0);
  const restoreAttempts = useRef(new Set<InjectedProvider>());

  useEffect(() => {
    const saved = storedWallet();
    if (saved !== "hosted" && (saved || !legacyHostedSession())) return;
    const currentGeneration = generation.current;
    let live = true;
    let unsubscribe: (() => void) | undefined;
    void loadChainConfig().then(({ reownProjectId }) => {
      if (!live || generation.current !== currentGeneration) return;
      const app = getHostedWallet(reownProjectId);
      const restore = () => {
        const session = hostedSession(app);
        if (!session || !live || generation.current !== currentGeneration) return;
        void readChainId(session.provider).then((chain) => {
          if (!live || generation.current !== currentGeneration) return;
          setSelected({ id: "hosted", name: "WalletConnect / hosted wallet", rdns: "hosted", provider: session.provider });
          setAccount(session.address);
          setChainId(chain);
          storeWallet("hosted");
          clearLegacySession();
        }).catch((error: unknown) => {
          if (live && generation.current === currentGeneration) setError(error instanceof Error ? error.message : "Could not restore the hosted wallet.");
        });
      };
      unsubscribe = app.subscribeAccount(restore, "eip155");
      restore();
    }).catch((error: unknown) => {
      if (live) setError(error instanceof Error ? error.message : "Could not restore the hosted wallet.");
    });
    return () => {
      live = false;
      unsubscribe?.();
    };
  }, []);

  useEffect(() => {
    const activeGeneration = generation;
    function announce(event: Event) {
      const wallet = announcedWallet((event as CustomEvent<unknown>).detail);
      if (!wallet) return;
      setOptions((current) => {
        if (current.some((item) => item.id === wallet.id || (item.id !== "legacy" && item.provider === wallet.provider))) return current;
        return [...current.filter((item) => item.id !== "legacy" || item.provider !== wallet.provider), wallet];
      });
    }
    window.addEventListener("eip6963:announceProvider", announce);
    window.dispatchEvent(new Event("eip6963:requestProvider"));
    const timer = window.setTimeout(() => {
      const legacy = (window as Window & { ethereum?: InjectedProvider }).ethereum;
      if (!legacy || typeof legacy.request !== "function") return;
      setOptions((current) => current.some((item) => item.provider === legacy)
        ? current
        : [...current, { id: "legacy", name: "Browser wallet", rdns: "legacy", provider: legacy }]);
    }, 150);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("eip6963:announceProvider", announce);
      activeGeneration.current++;
    };
  }, []);

  useEffect(() => {
    if (selected) return;
    const saved = storedWallet();
    let matches = options.filter((item) => item.rdns === saved);
    if (saved === "legacy" && !matches.length) {
      const legacy = (window as Window & { ethereum?: InjectedProvider }).ethereum;
      matches = options.filter((item) => item.provider === legacy);
    }
    if (!saved || matches.length !== 1 || restoreAttempts.current.has(matches[0].provider)) return;
    const wallet = matches[0];
    restoreAttempts.current.add(wallet.provider);
    const currentGeneration = generation.current;
    void (async () => {
      try {
        const session = await connectInjected(wallet.provider, true);
        if (!session) return;
        if (generation.current !== currentGeneration) return;
        setSelected(wallet);
        setAccount(session.account);
        setChainId(session.chainId);
        storeWallet(wallet.rdns);
      } catch (error) {
        if (generation.current === currentGeneration) {
          setError(error instanceof Error ? error.message : "Could not restore the wallet connection.");
        }
      }
    })();
  }, [options, selected]);

  const disconnect = useCallback(() => {
    generation.current++;
    storeWallet(null);
    clearLegacySession();
    if (selected?.rdns === "hosted") {
      void loadChainConfig().then(({ reownProjectId }) => getHostedWallet(reownProjectId).disconnect("eip155"))
        .catch((error: unknown) => setError(error instanceof Error ? error.message : "Could not disconnect the hosted wallet."));
    }
    setSelected(null);
    setAccount(null);
    setChainId(null);
    setConnecting(false);
    setError(null);
  }, [selected]);

  useEffect(() => {
    if (!selected) return;
    const wallet = selected.provider;
    function accountsChanged(value: unknown) {
      try {
        const accounts = accountList(value);
        if (!accounts.length) disconnect();
        else setAccount(accounts[0]);
      } catch {
        disconnect();
        setError("The wallet returned an invalid account list. Reconnect to continue.");
      }
    }
    function chainChanged(value: unknown) {
      if (typeof value !== "string" || !/^0x[0-9a-f]+$/i.test(value)) {
        setChainId(null);
        setError("The wallet returned an invalid network.");
        return;
      }
      setChainId(Number(BigInt(value)));
    }
    function providerDisconnected() {
      disconnect();
      setError("The wallet disconnected. Reconnect to continue.");
    }
    return subscribeInjected(wallet, { accounts: accountsChanged, chain: chainChanged, disconnect: providerDisconnected });
  }, [selected, disconnect]);

  const connect = useCallback(async (id?: string) => {
    if (id === "hosted" || (!id && options.length === 0)) {
      const currentGeneration = ++generation.current;
      setConnecting(true);
      setError(null);
      try {
        const { reownProjectId } = await loadChainConfig();
        const session = await connectHostedWallet(reownProjectId);
        const chain = await readChainId(session.provider);
        if (generation.current !== currentGeneration) return;
        setSelected({ id: "hosted", name: "WalletConnect / hosted wallet", rdns: "hosted", provider: session.provider });
        setAccount(session.address);
        setChainId(chain);
        storeWallet("hosted");
        clearLegacySession();
      } catch (error) {
        if (generation.current === currentGeneration) {
          const code = (error as { code?: number } | null)?.code;
          setError(code === 4001 ? "Wallet connection cancelled." : error instanceof Error ? error.message : "Could not connect the hosted wallet.");
        }
      } finally {
        if (generation.current === currentGeneration) setConnecting(false);
      }
      return;
    }
    const wallet = id ? options.find((item) => item.id === id) : options.length === 1 ? options[0] : undefined;
    if (!wallet) {
      setError(options.length ? "Choose a wallet from the connect menu." : "No browser wallet found. Install one or open this site in your wallet's browser.");
      return;
    }
    const currentGeneration = ++generation.current;
    setConnecting(true);
    setError(null);
    try {
      const session = await connectInjected(wallet.provider);
      if (!session) throw new Error("The wallet did not provide an account.");
      if (generation.current !== currentGeneration) return;
      setSelected(wallet);
      setAccount(session.account);
      setChainId(session.chainId);
      storeWallet(wallet.rdns);
      clearLegacySession();
    } catch (error) {
      if (generation.current === currentGeneration) {
        const code = (error as { code?: number } | null)?.code;
        setError(code === 4001 ? "Wallet connection cancelled." : error instanceof Error ? error.message : "Could not connect the wallet.");
      }
    } finally {
      if (generation.current === currentGeneration) setConnecting(false);
    }
  }, [options]);

  const switchChain = useCallback(async (target: number) => {
    if (target !== BASE_CHAIN_ID) throw new Error("Only Base mainnet is supported.");
    if (!selected) throw new Error("Connect a wallet first.");
    const currentGeneration = generation.current;
    try {
      await switchProviderToBase(selected.provider);
      const currentChain = await readChainId(selected.provider);
      if (generation.current !== currentGeneration) throw new Error("Wallet connection changed. Reconnect before transacting.");
      if (currentChain !== BASE_CHAIN_ID) throw new Error("The wallet is not on Base. No transaction was sent.");
      setChainId(currentChain);
      setError(null);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Could not switch to Base.");
      throw error;
    }
  }, [selected]);

  const switchToBase = useCallback(() => switchChain(BASE_CHAIN_ID), [switchChain]);
  const value = useMemo<WalletState>(() => ({
    account, provider: selected?.provider ?? null, chainId, connecting, error,
    onBase: chainId === BASE_CHAIN_ID, options, activeName: selected?.name ?? null,
    connect, disconnect, switchToBase, switchChain,
  }), [account, selected, chainId, connecting, error, options, connect, disconnect, switchToBase, switchChain]);

  return <WalletContext.Provider value={value}>{children}</WalletContext.Provider>;
}

export function useWallet() {
  const ctx = useContext(WalletContext);
  if (!ctx) throw new Error("useWallet must be used inside WalletProvider");
  return ctx;
}

export function shortAddress(address: string | null) {
  return address ? address.slice(0, 6) + "…" + address.slice(-4) : "";
}
