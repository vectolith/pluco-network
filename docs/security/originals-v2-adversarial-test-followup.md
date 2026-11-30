# Originals V2 — Adversarial Test Follow-up

Static review of `VectolithOriginalsV2.sol` and `VectolithOriginalsV2.t.sol`. Recommendations below are test targets, not claims that tests were executed or that the contract was audited.

## Observed protections

- Mint validates sale state, supply, exact payment and wallet mint count.
- Mint increments supply and wallet count before safe mint callback; the public mint entry is guarded against reentrancy.
- Treasury fee is credited, not sent during mint.
- Owner proceeds are accounted separately and withdrawn with checks-effects-interactions and a reentrancy guard.
- Provenance is non-empty and one-time committed.
- Treasury cannot be configured as zero; fee capped at 10%.
- Owner mint rejects zero recipients and supply exhaustion.

## Remaining test targets

1. **Owner mint callback:** test malicious ERC721Receiver recipient and owner-controlled receiver callback; verify supply accounting and behavior of recursive ownerMint. Evaluate whether ownerMint should use ReentrancyGuard, noting the owner-only authorization.
2. **Primary mint callback/reentrancy:** hostile receiver attempts recursive mint, sale toggle, and other callback paths; verify guard and accounting.
3. **Mint accounting fuzz:** varying maxSupply, maxPerWallet, price and fee; ensure totalMinted never exceeds maxSupply and wallet mint count never exceeds configured limit for primary mints.
4. **Reserve versus public mint:** explicitly test and document that ownerMint does not consume mintedBy wallet caps or collect primary-sale price/fee; verify it still shares total supply.
5. **Fee/proceeds conservation:** randomized successful mints; accumulated treasury credits plus proceedsBalance equals gross mint payments, excluding owner reserve mints; prove contract balance solvency across withdrawals.
6. **Fee change and treasury change:** ensure changing treasury/fee affects future mints only and old credit balances remain claimable by their original credited addresses.
7. **Royalty controls:** invalid receivers/percentage boundary and maximum royalty behavior using inherited ERC2981 rules; clarify royalty updates affect existing tokens as default royalty policy.
8. **Proceeds withdrawal:** zero balance, reentrancy, recipient revert and gas edge cases; failure must restore proceeds accounting.
9. **Provenance:** owner-only access, empty/one-time commitment, and verify no mutable path after freeze.
10. **Metadata:** URI empty/malformed policy, token URI after mint, and ownerMint/mint metadata consistency.
11. **Sale toggle and caps:** close/open during callback, sold-out state, zero mint price, maxPerWallet defaulting when zero, and cap boundary behavior.
12. **Ownership controls:** ownership transfer/renunciation implications for sale control, treasury/fee/royalty administration, reserve minting, and proceeds withdrawal.

## Deployment gate

Complete the test suite, property/invariant tests, independent audit, reproducible deployment validation, source verification, and operational documentation before deployment. V2 is a proposal and this document is not an audit.
