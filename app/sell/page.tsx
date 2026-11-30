"use client";

import { useState } from "react";
import { BrowserProvider, Contract, parseEther } from "ethers";
import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/button";
import { useWallet } from "@/components/wallet-provider";
import { BASE_MAINNET, loadChainConfig } from "@/lib/chain-config";

const ERC721 = ["function ownerOf(uint256 tokenId) view returns(address)", "function approve(address to,uint256 tokenId)"];
const MARKET = ["function list(address collection,uint256 tokenId,uint256 price) returns(uint256)"];

export default function SellPage() {
  const { account, provider, switchChain } = useWallet();
  const [collection, setCollection] = useState("");
  const [tokenId, setTokenId] = useState("");
  const [price, setPrice] = useState("");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");

  async function list() {
    if (!account || !provider) { setStatus("Connect a wallet first."); return; }
    if (!/^0x[0-9a-fA-F]{40}$/.test(collection)) { setStatus("Enter a valid collection address."); return; }
    if (!/^\\d+$/.test(tokenId) || BigInt(tokenId) <= BigInt(0)) { setStatus("Enter a valid token ID."); return; }
    try { if (!price.trim() || parseEther(price) <= BigInt(0)) { setStatus("Enter a price greater than zero."); return; } } catch { setStatus("Enter a valid ETH price."); return; }
    setBusy(true); setStatus("");
    try {
      const config = await loadChainConfig();
      if (!config.marketplace || config.chainId !== BASE_MAINNET) throw new Error("Marketplace is not correctly configured for Base.");
      await switchChain(BASE_MAINNET);
      const browser = new BrowserProvider(provider as never);
      const signer = await browser.getSigner();
      const nft = new Contract(collection, ERC721, signer);
      const market = new Contract(config.marketplace, MARKET, signer);
      const owner = await nft.ownerOf(BigInt(tokenId));
      if (owner.toLowerCase() !== account.toLowerCase()) throw new Error("This wallet does not own that token.");
      setStatus("Simulating approval…");
      await nft.approve.staticCall(config.marketplace, BigInt(tokenId));
      setStatus("Approve the marketplace in your wallet…");
      const approval = await nft.approve(config.marketplace, BigInt(tokenId));
      setStatus("Approval submitted: " + approval.hash);
      const approvalReceipt = await approval.wait();
      if (!approvalReceipt || approvalReceipt.status !== 1) throw new Error("Approval transaction was not confirmed successfully.");
      setStatus("Simulating listing…");
      await market.list.staticCall(collection, BigInt(tokenId), parseEther(price));
      setStatus("Confirm listing in your wallet…");
      const tx = await market.list(collection, BigInt(tokenId), parseEther(price));
      setStatus("Listing transaction submitted: " + tx.hash);
      const listingReceipt = await tx.wait();
      if (!listingReceipt || listingReceipt.status !== 1) throw new Error("Listing transaction was not confirmed successfully.");
      setStatus("Listing confirmed. View it in the marketplace.");
    } catch (err) {
      const code = (err as { code?: number }).code;
      setStatus(code === 4001 ? "Transaction cancelled in wallet." : err instanceof Error ? err.message : "Listing failed.");
    } finally { setBusy(false); }
  }

  return <main><PageHero eyebrow="Sell" title="List a piece." body="Keep custody of your NFT. Approve and list it on the VECTOLITH marketplace on Base."/>
    <section className="wrap grid gap-12 py-16 lg:grid-cols-[.8fr_1.2fr]">
      <div><p className="eyebrow">Non-custodial</p><h2 className="mt-4 text-[26px] leading-[1.15]">List from your wallet.</h2><p className="mt-5 max-w-[320px] text-[13px] leading-6 text-mute">Your NFT stays in your wallet until the sale. The protocol fee is 2.5% on the deployed V1 marketplace; EIP-2981 royalties may also apply. Listing is not guaranteed until confirmed onchain.</p><div className="mt-8"><Button href="/marketplace">Go to marketplace</Button></div></div>
      <div className="border border-line bg-surface p-6 sm:p-8">
        <label className="block text-xs text-mute">Collection contract address</label><input value={collection} onChange={e=>setCollection(e.target.value)} placeholder="0x…" className="mt-2 w-full border border-line bg-transparent p-3 font-mono text-sm"/>
        <label className="mt-5 block text-xs text-mute">Token ID</label><input value={tokenId} onChange={e=>setTokenId(e.target.value)} inputMode="numeric" placeholder="1" className="mt-2 w-full border border-line bg-transparent p-3 font-mono text-sm"/>
        <label className="mt-5 block text-xs text-mute">Listing price (ETH)</label><input value={price} onChange={e=>setPrice(e.target.value)} inputMode="decimal" placeholder="0.01" className="mt-2 w-full border border-line bg-transparent p-3 font-mono text-sm"/>
        <button disabled={busy} onClick={()=>void list()} className="btn mt-6 w-full disabled:opacity-50">{busy ? "Processing…" : "Approve and list"}</button>
        {status ? <p role="status" className="mt-4 break-all text-sm text-mute">{status}{status.includes("0x")&&status.includes("submitted")? <a href={"https://basescan.org/tx/"+status.split(": ").pop()} target="_blank" rel="noreferrer" className="link-underline ml-2">Basescan</a>:null}</p>:null}
      </div>
    </section>
  </main>;
}
