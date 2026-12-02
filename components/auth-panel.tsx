"use client";

import Link from "next/link";
import { AlertTriangle, ArrowRight, ExternalLink, LogOut } from "lucide-react";
import { useWallet, shortAddress } from "./wallet-provider";
import { WalletButtons } from "./wallet-buttons";
export function AuthPanel() {
  const { account, chainId, error, onBase, activeName, disconnect, switchToBase } = useWallet();

  if (account) {
    return <div className="border border-line bg-surface p-8 sm:p-10">
      <p className="eyebrow">Wallet connected</p>
      <h2 className="mt-6 text-[22px]">Your wallet is ready.</h2>
      <dl className="mt-7 grid gap-0 border-t border-line text-sm">
        <div className="flex justify-between gap-4 border-b border-line py-4">
          <dt className="text-mute">Address</dt><dd className="num">{shortAddress(account)}</dd>
        </div>
        <div className="flex justify-between gap-4 border-b border-line py-4">
          <dt className="text-mute">Network</dt><dd>{chainId === 8453 ? "Base" : chainId === null ? "Unknown" : `Chain ${chainId}`}</dd>
        </div>
        <div className="flex justify-between gap-4 border-b border-line py-4">
          <dt className="text-mute">Wallet</dt><dd>{activeName}</dd>
        </div>
      </dl>
      {error && <p role="alert" className="mt-4 text-[12px] leading-6 text-gold">{error}</p>}
      <div className="mt-8 flex flex-wrap gap-3">
        {!onBase && <button type="button" onClick={() => void switchToBase().catch(() => undefined)} className="focus-ring inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-[13px] text-gold">
          <AlertTriangle size={14} /> Switch to Base
        </button>}
        <Link href="/mint" className="focus-ring inline-flex h-11 items-center gap-2 rounded-full bg-paper px-5 text-[13px] text-ink">
          Start minting <ArrowRight size={14} />
        </Link>
        <a href={"https://basescan.org/address/" + account} target="_blank" rel="noreferrer" className="focus-ring inline-flex h-11 items-center gap-2 rounded-full px-5 text-[13px] text-mute underline-offset-4 hover:underline">
          View on BaseScan <ExternalLink size={13} />
        </a>
        <a href={"https://opensea.io/" + account} target="_blank" rel="noreferrer" className="focus-ring inline-flex h-11 items-center gap-2 rounded-full px-5 text-[13px] text-mute underline-offset-4 hover:underline">
          View OpenSea profile <ExternalLink size={13} />
        </a>
        <button type="button" onClick={disconnect} className="focus-ring inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-[13px] text-paper">
          <LogOut size={14} /> Disconnect
        </button>
      </div>
      <p className="mt-6 text-[12px] leading-6 text-faint">Disconnecting clears this site&apos;s session. Revoke wallet permissions in your wallet if needed.</p>
      <p className="mt-2 text-[12px] leading-6 text-faint">OpenSea profile access is separate; this link does not authenticate with OpenSea or link its account to PLUCO.</p>
    </div>;
  }

  return <div className="border border-line bg-surface p-8 sm:p-10">
    <h2 className="text-[26px] leading-[1.15]">Connect your wallet.</h2>
    <p className="mt-3 text-[13px] leading-6 text-mute">Connect a browser wallet, scan a WalletConnect QR code, or access a Reown email or social wallet.</p>
    <WalletButtons className="mt-7" />
    {error && <p role="alert" className="mt-4 text-[12px] leading-6 text-gold">{error}</p>}
    <p className="mt-6 border-t border-line pt-5 text-[12px] leading-6 text-faint">
      These are wallet connections, not a separate PLUCO user account. Reown powers WalletConnect and hosted email/social wallets; using them keeps those wallet sessions dependent on Reown.
    </p>
  </div>;
}
