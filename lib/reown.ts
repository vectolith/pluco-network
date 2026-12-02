"use client";

import { createAppKit, type AppKit } from "@reown/appkit";
import { EthersAdapter } from "@reown/appkit-adapter-ethers";
import { base } from "@reown/appkit/networks";
import type { InjectedProvider } from "./injected-wallet";
import { currentHostedSession, requestHostedSession, type HostedWallet } from "./hosted-session";

let appKit: AppKit | null = null;

export function getHostedWallet(projectId: string): AppKit {
  if (!projectId) throw new Error("WalletConnect and hosted login are not configured.");
  if (!appKit) {
    const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
    appKit = createAppKit({
      adapters: [new EthersAdapter()],
      networks: [base],
      defaultNetwork: base,
      metadata: {
        name: "VECTOLITH",
        description: "Register, mint and trade digital assets on Base.",
        url: window.location.origin + basePath,
        icons: [window.location.origin + basePath + "/brand/vectolith-mark.png"],
      },
      projectId,
      allWallets: "SHOW",
      themeMode: "dark",
      features: {
        analytics: false,
        email: true,
        emailShowWallets: true,
        socials: ["google", "x", "github", "discord", "apple", "facebook", "farcaster"],
        swaps: false,
        onramp: false,
      },
    });
  }
  return appKit;
}

function hostedAdapter(app: AppKit): HostedWallet {
  return {
    getAccount: () => app.getAccount("eip155") ?? {},
    getProvider: () => app.getWalletProvider() as InjectedProvider | undefined,
    subscribeAccount: (listener) => app.subscribeAccount(listener, "eip155"),
    subscribeOpen: (listener) => app.subscribeState((state) => listener(Boolean(state.open))),
    open: async () => {
      await app.open({ view: "Connect" });
    },
  };
}

export function hostedSession(app: AppKit) {
  return currentHostedSession(hostedAdapter(app));
}

export function connectHostedWallet(projectId: string) {
  return requestHostedSession(hostedAdapter(getHostedWallet(projectId)));
}
