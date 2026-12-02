export type InjectedProvider = {
  request: (args: { method: string; params?: unknown[] | object }) => Promise<unknown>;
  on?: (event: string, listener: (...args: unknown[]) => void) => void;
  removeListener?: (event: string, listener: (...args: unknown[]) => void) => void;
};

export type WalletOption = {
  id: string;
  name: string;
  rdns: string;
  provider: InjectedProvider;
};

export const BASE_CHAIN_ID = 8453;
export const BASE_CHAIN_HEX = "0x2105";

export function announcedWallet(detail: unknown): WalletOption | null {
  if (!detail || typeof detail !== "object") return null;
  const { info, provider } = detail as { info?: unknown; provider?: unknown };
  if (!info || typeof info !== "object" || !provider || typeof provider !== "object") return null;
  const candidate = info as { uuid?: unknown; name?: unknown; rdns?: unknown };
  if (typeof candidate.uuid !== "string" || !candidate.uuid ||
      typeof candidate.name !== "string" || !candidate.name ||
      typeof candidate.rdns !== "string" || !candidate.rdns ||
      typeof (provider as { request?: unknown }).request !== "function") return null;
  return {
    id: candidate.uuid,
    name: candidate.name,
    rdns: candidate.rdns,
    provider: provider as InjectedProvider,
  };
}

export function accountList(value: unknown): string[] {
  if (!Array.isArray(value) || !value.every((account) => typeof account === "string" && /^0x[0-9a-fA-F]{40}$/.test(account))) {
    throw new Error("The wallet returned an invalid account list.");
  }
  return value;
}

export async function connectInjected(provider: InjectedProvider, restore = false): Promise<{ account: string; chainId: number } | null> {
  const accounts = accountList(await provider.request({ method: restore ? "eth_accounts" : "eth_requestAccounts" }));
  if (!accounts.length) {
    if (restore) return null;
    throw new Error("The wallet did not provide an account.");
  }
  return { account: accounts[0], chainId: await readChainId(provider) };
}

export function subscribeInjected(
  provider: InjectedProvider,
  handlers: { accounts: (value: unknown) => void; chain: (value: unknown) => void; disconnect: () => void },
): () => void {
  provider.on?.("accountsChanged", handlers.accounts);
  provider.on?.("chainChanged", handlers.chain);
  provider.on?.("disconnect", handlers.disconnect);
  return () => {
    provider.removeListener?.("accountsChanged", handlers.accounts);
    provider.removeListener?.("chainChanged", handlers.chain);
    provider.removeListener?.("disconnect", handlers.disconnect);
  };
}

export async function readChainId(provider: InjectedProvider): Promise<number> {
  const value = await provider.request({ method: "eth_chainId" });
  if (typeof value !== "string" || !/^0x[0-9a-f]+$/i.test(value)) {
    throw new Error("The wallet returned an invalid network.");
  }
  return Number(BigInt(value));
}

export async function switchToBase(provider: InjectedProvider): Promise<void> {
  if (await readChainId(provider) === BASE_CHAIN_ID) return;
  try {
    await provider.request({ method: "wallet_switchEthereumChain", params: [{ chainId: BASE_CHAIN_HEX }] });
  } catch (error) {
    if ((error as { code?: number } | null)?.code !== 4902) throw error;
    await provider.request({
      method: "wallet_addEthereumChain",
      params: [{
        chainId: BASE_CHAIN_HEX,
        chainName: "Base",
        nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
        rpcUrls: ["https://mainnet.base.org"],
        blockExplorerUrls: ["https://basescan.org"],
      }],
    });
    await provider.request({ method: "wallet_switchEthereumChain", params: [{ chainId: BASE_CHAIN_HEX }] });
  }
  if (await readChainId(provider) !== BASE_CHAIN_ID) {
    throw new Error("The wallet did not switch to Base. No transaction was sent.");
  }
}
