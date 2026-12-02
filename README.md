# PLUCO Network — The NFT Ownership Protocol by Vectolith

[![Build check](https://github.com/vectolith/pluco-network/actions/workflows/build.yml/badge.svg?branch=main)](https://github.com/vectolith/pluco-network/actions/workflows/build.yml)
[![Deploy](https://github.com/vectolith/pluco-network/actions/workflows/deploy.yml/badge.svg?branch=main)](https://github.com/vectolith/pluco-network/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

**Live:** Not independently verified. The deployment workflow publishes the static site to this repository's own `gh-pages` branch.

VECTOLITH is an open art market on Base: anyone can register a collection, mint a piece or buy one. This repository is the marketing site and product surface built with Next.js 16 (App Router), React 19, Tailwind CSS 4 and Framer Motion, exported as a fully static site.

PLUCO Network is a Vectolith product and a standalone protocol and marketplace. It owns its website, smart contracts, deployment configuration, treasury and registry controls, and release lifecycle. It does not require VaultETH, Velnor, Blud, Models by Vectolith or any other Vectolith product. Wallet connections and marketplace integrations remain optional and use supported external standards.

## Base contract configuration — chain-state and runtime-bytecode verification passed; source review pending

The site configuration targets Base mainnet (chain ID 8453) and currently contains
these contract addresses:

| Contract | Configured address |
| --- | --- |
| VectolithRegistry | `0x9218b355bb2e69a0f53e072c697e74e1ad63f9ff` |
| VectolithOriginals | `0x1f49c091da217f73493a5b517f490865dbabe15d` |
| VectolithMarketplace | `0x0bbdc74bd7144a32f29196753fd7727995df8e3c` |

The repository includes a deployment manifest at
`contracts/art/deployments/base.json`. It records Base mainnet (chain ID 8453),
the same three addresses shown above, an owner/treasury/royalty receiver, and
transaction hashes for deployment, registration, minting, listing, purchase and
withdrawal. The manifest is repository-supplied evidence. The Foundry CI workflow now independently checks all eight transaction receipts, verifies the three expected contract addresses and non-empty deployed bytecode, and reads current owner/treasury roles, marketplace registry, fee settings, supply, mint price, active registration and EIP-2981 royalty state from the public Base RPC. See [the passing contract verification run](https://github.com/vectolith/pluco-network/actions/runs/44363495200).

The earlier reference to `contracts/deployments/base.json` was a path error;
the actual manifest is under `contracts/art/deployments/base.json`. The current
status is **deployment declared; chain state and normalized executable runtime
matching passed on workflow run 44363495200**. That workflow checked all eight
manifest transaction receipts, expected contract addresses, owner/treasury
state, fees, supply, mint price, active registration, mint/list state and
EIP-2981 royalty configuration. The runtime verifier compares deployed
executable logic with the current Foundry artifacts after excluding compiler
metadata and masking constructor immutables. Explorer verified-source status
and an independent contract security review remain pending.

Before treating the deployment as fully verified, obtain verified-source status from the explorer and complete an independent contract security review. Keep testnet, local-EVM and mainnet evidence distinct.

`public/config.json` currently points the frontend at the configured addresses.
That setting alone does not establish that live contract reads are valid.

## Tests

91 Foundry tests: 65 tests for the deployed V1 registry/originals/marketplace behavior and 26 adversarial tests for the separate V2 successor proposals:

```bash
cd contracts && forge test
```

They cover registration and impersonation rules, the 7.5% royalty and 2.5% fee split,
non-custodial sale re-checks, pull-payment withdrawals, fee caps, and a fuzz test that
the sale split always sums to the price. CI runs the Foundry suite and the public-RPC deployment verification; see
`docs/contracts-ci.md`.

## Deployed V1 and successor proposals

The configured Base contracts are the immutable V1 deployment. Keep the V1 source and deployment manifest aligned with the verified on-chain runtime; do not edit deployed V1 source in place. Security hardening and feature changes belong in separately versioned successor contracts. V2 marketplace and originals proposals are maintained separately and are not deployed or enabled by this repository's current frontend configuration. The V2 suite adds 10 marketplace cases and 16 originals cases for royalty/fee boundaries, malformed royalty interfaces, safe NFT delivery, zero-address controls, pull-payment accounting and provenance immutability.

## Known V1 marketplace limitations (immutable deployment)

The deployed V1 marketplace is immutable and has two known settlement/control limitations that the separate V2 proposal addresses. First, V1 does not re-check registry activation during purchase, so a collection delisted after a listing is created may still be purchasable through that existing V1 listing; frontend gallery filtering is not an on-chain settlement control. Second, V1 caps EIP-2981 royalties at the gross sale price and then subtracts the protocol fee independently. If the royalty consumes more than the price remaining after the fee, settlement arithmetic reverts and the sale cannot complete. This boundary is covered by a regression test. V2 reserves the protocol fee first and caps royalty against the remainder, and checks registry status at purchase time; V2 is not deployed or enabled. Buyers should verify collection status and the actual deployed contract before transacting. These are documented limitations, not claims of an independent security audit.

## Project structure

```
app/                  Next.js routes (App Router): collections, marketplace, mint, launch, dashboard
components/           Shared UI, including the live gallery and listing views
lib/                  Chain config, onchain reads, wallet and account integrations, content data
contracts/            Foundry project: src, test, script, deployments, vendored lib
contracts/tools ->    compile.mjs, deploy*.mjs (solc-js and ethers path for ABI export)
public/               Static assets and config.json (chain id, contract addresses and wallet project ID)
docs/                 Fees, remediation history, contract CI notes
scripts/              deploy.sh, the Pages publish wrapper
```

Foundry is the canonical way to compile, test and deploy; the node scripts in
`contracts/` remain for ABI export and ethers-based deploys.

## Features

- **Light and dark themes** driven by `prefers-color-scheme`, no toggle required and no flash on load
- **Wallet connection** on Base mainnet only (chain 8453): injected wallets via EIP-6963/EIP-1193, plus Reown for WalletConnect QR and hosted email/social wallets.
- **Wallet access** via injected EIP-6963/EIP-1193 wallets or Reown WalletConnect QR and hosted email/social wallets. These wallet sessions are not a separate PLUCO user-account system.
- **Responsive** from 360px to wide desktop, with a single shared content frame across pages
- Editorial pages: collections, creators, marketplace, explore, mint, sell, protocol, verification, dashboard, community, brand, about, contact, legal
- SEO: per-page titles, Open Graph and Twitter metadata, canonical URLs, `sitemap.xml` and `robots.txt`

Wallet connection supports account and network management. The seller and buyer workflows include transaction simulation/preflight, approval and settlement submission, confirmation handling, and transaction-status feedback. These frontend flows do not establish independent security of the deployed contracts; see the deployment and contract review notes above.

Reown provides WalletConnect QR and hosted email/social wallet access; those features remain dependent on the configured Reown project and are wallet access, not an independent PLUCO identity service. There is no separate application account server, PostgreSQL-backed user database, or verified SIWE sign-in in this static site. Disconnecting an injected wallet clears the local session but does not revoke its site permissions.

## Requirements

- Node.js version specified in `.nvmrc` (CI uses the pinned version)
- npm version compatible with the Node.js version specified in `.nvmrc`

## Local development

```sh
git clone https://github.com/vectolith/pluco-network.git
cd pluco-network
npm ci        # exact versions from package-lock.json
npm run dev   # http://localhost:3000
```

To preview with the same base path as production:

```sh
NEXT_PUBLIC_BASE_PATH=/vectolith npm run dev
```

## Build and export

```sh
NEXT_PUBLIC_BASE_PATH=/vectolith npm run build   # prerenders every route into ./out
npx serve out                                # serve the export locally
```

The site uses `output: "export"` in `next.config.ts`, so there is no Node server in production and `npm start` is not part of the deploy path. Any static host works: GitHub Pages, Cloudflare Pages, Netlify, or S3.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Static export into `./out` |
| `npm run lint` | Lint |
| `npm test` | Run frontend input and injected-wallet regression tests |

## Project structure

```
app/          # routes, layout, metadata, sitemap and robots
components/   # navbar, footer, hero, cards, wallet UI, motion helpers
lib/          # data, asset and motion helpers
public/       # static assets
contracts/    # Solidity sources
docs/         # remediation and fee notes
```

## Launching a collection

The site deploys collections itself — no server, no key handling:

1. Open /launch and connect a wallet. It deploys to Base mainnet (chain 8453) only.
2. Set name, symbol, supply, price, per-wallet limit and the mint fee.
3. Sign once. The page shows the address, opens the sale, and prints the config.

The mint page reads addresses from public/config.json at runtime, so a new deployment
only needs that one file updated — no rebuild, no redeploy of the site:

{ "chainId": 8453, "originals": "0x...", "registry": "", "marketplace": "" }

NEXT_PUBLIC_VECTOLITH_ART_CONTRACT and friends still override it at build time. The launch
page encodes the constructor call itself, so the bytecode comes from
public/contracts/VectolithOriginals.json, written by npm run compile in contracts.

### What the contract enforces

- one-of-one tokens, each with its own metadata URI
- price, supply and wallet limit fixed at deploy
- 7.5% EIP-2981 royalty on every resale
- primary mint fee to treasury, hard-capped at 10%
- owner reserve minting without payment

Verified end to end against a local EVM: deploy, sale gate, exact-price check,
per-wallet limit, fee routing to treasury and the royalty maths.

## Deployment

Merging to `main` deploys automatically: `.github/workflows/deploy.yml` builds the static export and publishes `out/` to the `gh-pages` branch, which GitHub Pages serves.

To deploy by hand: `npm run deploy` (builds, then publishes to `gh-pages`). It needs a `gh` login with push access to the repo.

