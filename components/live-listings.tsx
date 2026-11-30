"use client";

/** Live on-chain listings with a preflighted wallet purchase flow. */
import { useEffect, useState } from "react";
import Link from "next/link";
import { ExternalLink, Loader2 } from "lucide-react";
import { ChainListing, readListings, shortAddress } from "@/lib/onchain";
import { useWallet } from "@/components/wallet-provider";
import { loadChainConfig, BASE_MAINNET } from "@/lib/chain-config";

export function LiveListings({ max = 24 }: { max?: number }) {
  const { account, provider, switchChain } = useWallet();
  const [state, setState] = useState<{ loading: boolean; configured: boolean; rows: ChainListing[]; error: string | null }>({
    loading: true, configured: true, rows: [], error: null,
  });
  const [busyId, setBusyId] = useState<number | null>(null);
  const [notice, setNotice] = useState<string>("");

  async function refresh() {
    const result = await readListings(max);
    setState({ loading: false, configured: result.configured, rows: result.data, error: result.error });
  }

  useEffect(() => {
    let live = true;
    readListings(max).then((result) => {
      if (live) setState({ loading: false, configured: result.configured, rows: result.data, error: result.error });
    });
    return () => { live = false; };
  }, [max]);

  async function buy(row: ChainListing) {
    if (!provider || !account) { setNotice("Connect your wallet to buy."); return; }
    setBusyId(row.listingId);
    setNotice("");
    try {
      const config = await loadChainConfig();
      if (!config.marketplace || config.chainId !== BASE_MAINNET) throw new Error("Marketplace configuration is not valid for Base.");
      await switchChain(BASE_MAINNET);
      const data = "0xd96a094a" + BigInt(row.listingId).toString(16).padStart(64, "0");
      const value = "0x" + BigInt(row.priceWei).toString(16);
      const tx = { from: account, to: config.marketplace, data, value };
      // Simulate against the latest state before asking the wallet to broadcast.
      await provider.request({ method: "eth_call", params: [tx, "latest"] });
      const hash = await provider.request({ method: "eth_sendTransaction", params: [tx] }) as string;
      setNotice("Transaction submitted: " + hash);
      await refresh();
    } catch (err) {
      const code = (err as { code?: number }).code;
      setNotice(code === 4001 ? "Purchase cancelled in wallet." : err instanceof Error ? err.message : "Purchase failed.");
    } finally {
      setBusyId(null);
    }
  }

  if (state.loading) return <div className="mt-10 flex items-center gap-3 border border-line bg-surface px-5 py-4 text-[13px] text-faint"><Loader2 size={14} className="animate-spin" /> Reading listings from Base…</div>;
  if (!state.configured) return <div className="mt-14 border border-line bg-surface p-10"><p className="eyebrow">Not deployed</p><h2 className="mt-3 text-[22px]">The marketplace has no address yet.</h2><p className="mt-2 max-w-[440px] text-[13px] leading-6 text-mute">Once deployed and configured, active listings render here directly from chain.</p><div className="mt-6"><Link href="/protocol" className="btn btn-secondary">Protocol status</Link></div></div>;
  if (state.error) return <div className="mt-10 border border-line bg-surface px-5 py-4 text-[13px] text-gold">{state.error}</div>;
  if (!state.rows.length) return <div className="mt-14 border border-line bg-surface p-10"><p className="eyebrow">Live</p><h2 className="mt-3 text-[22px]">No listings right now.</h2><p className="mt-2 max-w-[440px] text-[13px] leading-6 text-mute">Listings appear here when they are active on Base.</p><div className="mt-6 flex flex-wrap gap-3"><Link href="/mint" className="btn">Mint a piece</Link><Link href="/collections" className="btn btn-secondary">Browse collections</Link></div></div>;

  return <>
    {notice ? <div role="status" className="mt-5 border border-line bg-surface px-4 py-3 text-sm break-all">{notice}{notice.startsWith("Transaction submitted: ") ? <a className="link-underline ml-2" href={"https://basescan.org/tx/" + notice.split(": ")[1]} target="_blank" rel="noreferrer">View transaction</a> : null}</div> : null}
    <ul className="mt-10 divide-y divide-line border border-line">
      {state.rows.map((row) => <li key={row.listingId} className="flex flex-wrap items-center gap-4 px-5 py-4">
        <div className="min-w-[180px] flex-1"><p className="text-[13px] font-medium text-paper">{row.collectionName}</p><p className="mt-1 font-mono text-[11px] text-faint">#{row.tokenId} · seller {shortAddress(row.seller)}</p></div>
        <p className="num text-[13px] text-paper">{row.priceEth} ETH</p>
        <div className="flex flex-wrap items-center gap-3">
          <button disabled={busyId !== null} onClick={() => void buy(row)} className="btn text-[12px] disabled:opacity-50">{busyId === row.listingId ? <Loader2 size={13} className="animate-spin" /> : "Buy"}</button>
          <a href={`https://basescan.org/address/${row.collection}`} target="_blank" rel="noreferrer" className="focus-ring flex items-center gap-1.5 text-[12px] text-mute hover:text-paper">Contract <ExternalLink size={12}/></a>
          {row.tokenURI ? <a href={row.tokenURI.replace(/^ipfs:\/\//, "https://ipfs.io/ipfs/")} target="_blank" rel="noreferrer" className="focus-ring flex items-center gap-1.5 text-[12px] text-mute hover:text-paper">Metadata <ExternalLink size={12}/></a> : null}
        </div>
      </li>)}
    </ul>
  </>;
}
