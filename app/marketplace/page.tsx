import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/button";
import { LiveListings } from "@/components/live-listings";

export const metadata: Metadata = { title: "Marketplace" };

export default function MarketplacePage() {
  return (
    <main>
      <PageHero
        eyebrow="Marketplace"
        title="One market, every collection."
        body="Listings settle onchain through the VECTOLITH marketplace on Base. The seller keeps the token until it sells. Royalty support depends on the collection and settlement contract; the protocol fee is fixed in the contract."
      />
      <section className="wrap py-16">
        <LiveListings max={100} />
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/mint">Mint a piece</Button>
          <Button href="/protocol" variant="secondary">Protocol status</Button>
        </div>
      </section>
    </main>
  );
}
