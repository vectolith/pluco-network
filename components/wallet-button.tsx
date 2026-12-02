"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Wallet, ChevronDown, LogOut, ExternalLink, AlertTriangle } from "lucide-react";
import { useWallet, shortAddress } from "./wallet-provider";
import { WalletButtons } from "./wallet-buttons";
import { cn } from "@/lib/cn";

export function WalletButton({ className = "" }: { className?: string }) {
  const {
    account,
    connecting,
    onBase,
    switchToBase,
    disconnect,
    activeName,
    error,
  } = useWallet();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  if (!account) {
    const cls = cn(
      "focus-ring inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-[13px] font-medium text-paper transition hover:border-paper/40 hover:bg-paper/[.06]",
      className,
    );

    if (connecting) {
      return (
        <button type="button" disabled className={cls + " opacity-60"}>
          <Wallet size={14} strokeWidth={1.75} />
          Connecting…
        </button>
      );
    }

    return (
      <div className="relative" ref={ref}>
        <button type="button" onClick={() => setOpen(!open)} className={cls}>
          <Wallet size={14} strokeWidth={1.75} />
          Connect
          <ChevronDown size={13} strokeWidth={1.75} />
        </button>

        {open && (
          <div className="absolute right-0 top-[52px] z-50 w-[300px] border border-line-strong bg-surface p-2 shadow-[0_24px_70px_rgba(0,0,0,.45)]">
            <p className="px-2 pb-2 pt-1 text-[10px] uppercase tracking-[.2em] text-faint">
              Connect a wallet
            </p>
            <WalletButtons />
            <Link
              href="/connect"
              onClick={() => setOpen(false)}
              className="mt-2 flex w-full items-center gap-2 border-t border-line px-3 py-2.5 text-[12px] text-body hover:bg-paper/[.06]"
            >
              <Wallet size={13} /> About wallet connection
            </Link>
            {error && <p className="px-3 pb-2 pt-1 text-[11px] leading-5 text-gold">{error}</p>}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={cn(
          "focus-ring inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-4 text-[13px] font-medium text-paper transition hover:border-paper/40 hover:bg-paper/[.06]",
          className,
        )}
      >
        {!onBase && <AlertTriangle size={13} className="text-gold" strokeWidth={2} />}
        <span className="num">{shortAddress(account)}</span>
        <ChevronDown size={13} strokeWidth={1.75} />
      </button>

      {open && (
        <div className="absolute right-0 top-[52px] z-50 w-[248px] border border-line-strong bg-surface p-2 shadow-[0_24px_70px_rgba(0,0,0,.45)]">
          <p className="px-3 pb-2 pt-1 text-[10px] uppercase tracking-[.2em] text-faint">
            {activeName || "Wallet"} ·{" "}
            {onBase ? "Base" : "Wrong network"}
          </p>
          {error && <p role="alert" className="px-3 pb-2 text-[11px] leading-5 text-gold">{error}</p>}
          {!onBase && (
            <button
              type="button"
              onClick={() => void switchToBase().catch(() => undefined)}
              className="mb-1 flex w-full items-center gap-2 px-3 py-2.5 text-left text-[12px] text-gold hover:bg-paper/[.06]"
            >
              <AlertTriangle size={13} /> Switch to Base
            </button>
          )}
          <Link
            href="/connect"
            onClick={() => setOpen(false)}
            className="flex w-full items-center gap-2 px-3 py-2.5 text-[12px] text-body hover:bg-paper/[.06]"
          >
            <Wallet size={13} /> Account
          </Link>
          <a
            href={"https://basescan.org/address/" + account}
            target="_blank"
            rel="noreferrer"
            className="flex w-full items-center gap-2 px-3 py-2.5 text-[12px] text-body hover:bg-paper/[.06]"
          >
            <ExternalLink size={13} /> View on BaseScan
          </a>
          <button
            type="button"
            onClick={() => {
              disconnect();
              setOpen(false);
            }}
            className="flex w-full items-center gap-2 px-3 py-2.5 text-left text-[12px] text-body hover:bg-paper/[.06]"
          >
            <LogOut size={13} /> Disconnect
          </button>
        </div>
      )}
    </div>
  );
}
