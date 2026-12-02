"use client";

import { ArrowRight, Loader2, Wallet } from "lucide-react";
import { useWallet } from "./wallet-provider";

export function WalletButtons({ className = "" }: { className?: string }) {
  const { options, connect, connecting } = useWallet();

  return <div className={"grid gap-2 " + className}>
    {options.map((wallet) => <button
      key={wallet.id}
      type="button"
      onClick={() => void connect(wallet.id)}
      disabled={connecting}
      className="focus-ring flex h-12 items-center gap-3 border border-line-strong px-4 text-left text-[13px] font-medium text-paper transition hover:border-paper/40 hover:bg-paper/[.06] disabled:opacity-60"
    >
      {connecting ? <Loader2 size={15} className="animate-spin" /> : <Wallet size={15} />}
      <span className="flex-1">{wallet.name}</span>
      <ArrowRight size={14} className="text-faint" />
    </button>)}
    <button
      type="button"
      onClick={() => void connect("hosted")}
      disabled={connecting}
      className="focus-ring flex h-12 items-center gap-3 border border-line-strong px-4 text-left text-[13px] font-medium text-paper transition hover:border-paper/40 hover:bg-paper/[.06] disabled:opacity-60"
    >
      <Wallet size={15} />
      <span className="flex-1">WalletConnect, email or social</span>
      <ArrowRight size={14} className="text-faint" />
    </button>
  </div>;
}
