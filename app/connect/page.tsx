import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/button";
import { AuthPanel } from "@/components/auth-panel";

export const metadata: Metadata = { title: "Connect a wallet" };

export default function ConnectPage() {
  return (
    <main>
      <PageHero
        eyebrow="Wallet access"
        title="Connect a wallet to PLUCO."
        body="Use an injected wallet, WalletConnect QR, or a Reown-hosted email or social wallet. This connects a wallet; it does not create a separate PLUCO user account."
      />
      <section className="wrap grid gap-16 py-16 lg:grid-cols-[0.9fr_1.1fr]">
        <AuthPanel />
        <div className="border-t border-line">
          {[
            ["Choose a wallet", "Connect an installed EVM wallet, pair with WalletConnect, or use a Reown-hosted email or social wallet."],
            ["Runs on Base", "The app asks for chain 8453. If Base is missing from the wallet, it offers to add it."],
            ["Wallet session", "Connecting shares your address but does not sign a message. Reown-hosted wallets depend on Reown; disconnecting an injected wallet here does not revoke its site permissions."],
          ].map(([t, c], i) => (
            <div key={t} className="grid grid-cols-[48px_1fr] gap-4 border-b border-line py-6">
              <span className="num text-[11px] tracking-[.18em] text-faint">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-[16px]">{t}</h3>
                <p className="mt-1.5 text-[13px] leading-6 text-mute">{c}</p>
              </div>
            </div>
          ))}
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/mint" variant="secondary">
              Mint a piece
            </Button>
            <Button href="/protocol" variant="ghost">
              Read the protocol
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
