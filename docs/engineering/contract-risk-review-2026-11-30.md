# Contract Risk Review — 2026-11-30

This is an engineering review, not an independent audit. No deployment or transaction is authorized by this document.

## Settlement arithmetic concern — deployed V1

In `VectolithMarketplace.sol`, V1 clamps an EIP-2981 royalty to the sale price, then computes `sellerProceeds = price - royalty - fee`. The fee is independently calculated and not reserved before royalty clamping. If a collection reports royalty equal to or greater than the sale price while the fee is non-zero, subtraction can underflow and revert. This is a liveness/availability defect; it can prevent purchases for listings using that collection.

**Mitigation:** V2 reserves the protocol fee first and caps royalty to `price - fee`. V1 is immutable/deployed; V2 code does not upgrade it. V1 listings and collections should be risk reviewed and transparently disclosed.

## Other review observations

- V1 uses `transferFrom`, not `safeTransferFrom`; a contract buyer may receive an NFT without ERC721Receiver handling. V2 uses safe delivery.
- V1 buy should be checked against registry active status at purchase; V2 explicitly rechecks it. Document delisting behavior.
- Listings are non-custodial and require seller ownership and approval at sale time; stale listings can fail until cancelled.
- V1 pull credits and nonReentrant withdrawal require accounting/edge-case tests.
- Registry's optional `owner()` check merits explicit tests; collections without an owner function remain permissionlessly registerable.
- V1 Originals primary mint fee transfer is immediate and can revert mint if treasury rejects ETH. V2 accrues treasury credits instead.
- V1 and V2 are distinct contracts; V2 is not established as deployed and is not an upgrade of V1.

## Verification status

- Buyer and seller frontend CI runs observed passing.
- PR #25 Foundry workflow failed: OpenZeppelin update requires Solidity `^0.8.31`, while configured compiler is `0.8.26`. Do not merge without deliberate compiler compatibility change and full tests.
- Independent audit not completed.
- Mainnet smoke transactions not performed.
