"use client";

/** On-chain listing explorer with purchase and seller management controls. */
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { BrowserProvider, Contract, Interface, parseEther } from "ethers";
import { ExternalLink, Loader2 } from "lucide-react";
import { ChainListing, readListings, shortAddress } from "@/lib/onchain";
import { useWallet } from "@/components/wallet-provider";
import { loadChainConfig, BASE_MAINNET } from "@/lib/chain-config";

const marketInterface = new Interface([
  "function buy(uint256 listingId)",
  "function cancel(uint256 listingId)",
  "function updatePrice(uint256 listingId,uint256 price)",
]);

const filters = ["All", "Digital art", "Photography", "Music", "Generative"];

export function LiveListings({ max = 24, filter = "All" }: { max?: number; filter?: string }) {
  const { account, provider, switchChain } = useWallet();
  const [state, setState] = useState<{ loading: boolean; configured: boolean; rows: ChainListing[]; error: string | null }>({ loading: true, configured: true, rows: [], error: null });
  const [busyId, setBusyId] = useState<number | null>(null);
  const [notice, setNotice] = useState("");
  const [priceInputs, setPriceInputs] = useState<Record<number, string>>({});
  const [localFilter, setLocalFilter] = useState(filter);

  async function refresh() {
    const result = await readListings(max);
    setState({ loading: false, configured: result.configured, rows: result.data, error: result.error });
  }
  useEffect(() => { let live = true; readListings(max).then((r) => { if (live) setState({ loading: false, configured: r.configured, rows: r.data, error: r.error }); }); return () => { live = false; }; }, [max]);

  const visibleRows = useMemo(() => localFilter === "All" ? state.rows : state.rows.filter((r) => r.category.toLowerCase() === localFilter.toLowerCase()), [localFilter, state.rows]);

  async function send(method: "buy" | "cancel" | "updatePrice", row: ChainListing, price?: string) {
    if (!provider || !account) { setNotice("Connect your wallet to continue."); return; }
    setBusyId(row.listingId); setNotice("");
    try {
      const config = await loadChainConfig();
      if (!config.marketplace || config.chainId !== BASE_MAINNET) throw new Error("Marketplace configuration is not valid for Base.");
      await switchChain(BASE_MAINNET);
      const wallet = new BrowserProvider(provider as never);
      const signer = await wallet.getSigner();
      if (method === "buy") {\n        if (!config.registry) throw new Error("Registry configuration unavailable. Purchase aborted.");\n        const registry = new Contract(config.registry, ["function isActive(address collection) view returns (bool)"], wallet);\n        const active = await registry.isActive(row.collection);\n        if (!active) throw new Error("Collection is delisted in the registry. Purchase aborted. V1 does not enforce this on-chain.");\n      }\n      const iface = marketInterface;
      const args = method === "updatePrice" ? [row.listingId, parseEther(price ?? "0")] : [row.listingId];
      const data = iface.encodeFunctionData(method, args as never[]);
      const value = method === "buy" ? "0x" + BigInt(row.priceWei).toString(16) : "0x0";
      const tx = { from: account, to: config.marketplace, data, value };
      await provider.request({ method: "eth_call", params: [tx, "latest"] });
      const sent = await signer.sendTransaction(tx);
      setNotice("Transaction submitted: " + sent.hash);
      await sent.wait();
      setNotice(method === "buy" ? "Purchase confirmed." : method === "cancel" ? "Listing cancellation confirmed." : "Price update confirmed.");
      await refresh();
    } catch (err) {
      const code = (err as { code?: number }).code;
      setNotice(code === 4001 ? "Transaction cancelled in wallet." : err instanceof Error ? err.message : "Transaction failed.");
    } finally { setBusyId(null); }
  }

  if (state.loading) return <div className="mt-10 flex items-center gap-3 border border-line bg-surface px-5 py-4 text-[13px] text-faint"><Loader2 size={14} className="animate-spin" /> Reading listings from Base…</div>;
  if (!state.configured) return <div className="mt-14 border border-line bg-surface p-10"><p className="eyebrow">Not deployed</p><h2 className="mt-3 text-[22px]">The marketplace has no address yet.</h2><p className="mt-2 max-w-[440px] text-[13px] leading-6 text-mute">Once deployed and configured, active listings render here directly from chain.</p><div className="mt-6"><Link href="/protocol" className="btn btn-secondary">Protocol status</Link></div></div>;
  if (state.error) return <div className="mt-10 border border-line bg-surface px-5 py-4 text-[13px] text-gold">{state.error}</div>;
  if (!state.rows.length) return <div className="mt-14 border border-line bg-surface p-10"><p className="eyebrow">Live</p><h2 className="mt-3 text-[22px]">No listings right now.</h2><p className="mt-2 max-w-[440px] text-[13px] leading-6 text-mute">Listings appear here when they are active on Base.</p><div className="mt-6 flex flex-wrap gap-3"><Link href="/mint" className="btn">Mint a piece</Link><Link href="/collections" className="btn btn-secondary">Browse collections</Link></div></div>;

  return <>
    <div className="mt-4 flex flex-wrap items-center gap-2" role="group" aria-label="Filter listings by collection category">
      {filters.map((f) => <button key={f} onClick={() => setLocalFilter(f)} className={"rounded-full border px-3.5 py-1.5 text-[12px] " + (localFilter === f ? "border-line-strong bg-paper/[.06] text-paper" : "border-line text-mute")} aria-pressed={localFilter === f}>{f}</button>)}
      <p className="ml-auto num text-[12px] text-faint">{visibleRows.length} shown · {state.rows.length} active</p>
    </div>
    {notice ? <div role="status" className="mt-5 border border-line bg-surface px-4 py-3 text-sm break-all">{notice}{notice.startsWith("Transaction submitted: ") ? <a className="link-underline ml-2" href={"https://basescan.org/tx/" + notice.split(": ")[1]} target="_blank" rel="noreferrer">View transaction</a> : null}</div> : null}
    {visibleRows.length === 0 ? <p className="mt-8 border border-line px-5 py-6 text-sm text-mute">No listings in this category.</p> : <ul className="mt-8 divide-y divide-line border border-line">
      {visibleRows.map((row) => <li key={row.listingId} className="flex flex-wrap items-center gap-4 px-5 py-4">
        <div className="min-w-[180px] flex-1"><p className="text-[13px] font-medium text-paper">{row.collectionName}</p><p className="mt-1 font-mono text-[11px] text-faint">#{row.tokenId} · seller {shortAddress(row.seller)} · {row.category || "Uncategorized"}</p></div>
        <p className="num text-[13px] text-paper">{row.priceEth} ETH</p>
        <div className="flex flex-wrap items-center gap-3">
          <button disabled={busyId !== null} onClick={() => void send("buy", row)} className="btn text-[12px] disabled:opacity-50">{busyId === row.listingId ? <Loader2 size={13} className="animate-spin" /> : "Buy"}</button>
          {account?.toLowerCase() === row.seller.toLowerCase() ? <div className="flex flex-wrap gap-2">
            <input aria-label="New listing price in ETH" placeholder="New price (ETH)" value={priceInputs[row.listingId] ?? ""} onChange={(e) => setPriceInputs((v) => ({ ...v, [row.listingId]: e.target.value }))} className="w-36 border border-line bg-surface px-2 py-1 text-xs" />
            <button disabled={busyId !== null || !priceInputs[row.listingId]} onClick={() => void send("updatePrice", row, priceInputs[row.listingId])} className="btn-secondary text-xs">Reprice</button>
            <button disabled={busyId !== null} onClick={() => void send("cancel", row)} className="btn-secondary text-xs">Cancel listing</button>
          </div> : null}
          <a href={`https://basescan.org/address/${row.collection}`} target="_blank" rel="noreferrer" className="focus-ring flex items-center gap-1.5 text-[12px] text-mute hover:text-paper">Contract <ExternalLink size={12}/></a>
          {row.tokenURI ? <a href={row.tokenURI.replace(/^ipfs:\/\//, "https://ipfs.io/ipfs/")} target="_blank" rel="noreferrer" className="focus-ring flex items-center gap-1.5 text-[12px] text-mute hover:text-paper">Metadata <ExternalLink size={12}/></a> : null}
        </div>
      </li>)}
    </ul>}
  </>;
}
