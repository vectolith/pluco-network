# VECTOLITH security and operational readiness — 30 November 2026

This is an engineering readiness note, not an independent audit or a guarantee of safety.

## Recent frontend changes
- PR #26: runtime chain configuration precedence and validation.
- PR #27: preflighted buyer transaction flow.
- PR #28: seller listing workflow with ownership, approval, simulation and confirmation handling.
- PR #30: marketplace category filtering and seller price/cancel controls. Node 24 and Node 26 build checks both passed before merge.

## Contract risk items requiring follow-up
- **V1 settlement arithmetic:** V1 caps the EIP-2981 royalty at the full sale price, then subtracts the protocol fee separately. A royalty equal to the price can cause subtraction underflow and revert. This is a sale-liveness failure; it does not establish an exploit that steals funds. V1 is deployed and immutable, so remediation requires a new deployment/migration rather than editing source.
- **V2 settlement:** source review indicates fee is reserved before royalty cap. This is not evidence V2 is deployed or independently audited.
- **Registry ownership semantics:** registration attempts an owner() check, but treats call failure as absence of owner. Contracts without a callable owner() can be registered by any caller; registration does not prove artistic ownership or provenance.
- **Non-custodial listing stale state:** sale checks token ownership, but approval may have been revoked since listing. Transaction will fail if transferFrom cannot execute; frontend should clearly surface this.
- **Operational controls:** confirm monitoring, emergency response ownership, treasury/accounting reconciliation, and incident communication before launch-scale activity.

## Evidence still required
- Independent audit by a qualified reviewer with a published scope, findings, and remediation evidence.
- Foundry tests run against the exact main commit and build artifacts; this note does not claim a test run.
- Basescan verification of deployed contracts and matching compiler settings/source.
- Live, controlled mainnet smoke-test evidence for mint/list/buy/withdraw paths. No smoke transactions are performed by this document.
- Bug bounty scope, contact, disclosure process, severity triage, and response SLA.
- Public fee, royalty, and transaction risk disclosures verified against the deployed contracts.

## Dependency update
Dependabot PR #25 (OpenZeppelin submodule) was closed without merge because the update conflicts with the current Solidity 0.8.26 compiler/source constraints and had not been validated as a coherent toolchain change. Revisit as a deliberate toolchain upgrade with compatibility tests.

## Gate
Do not represent PLUCO Network as independently audited or fully mainnet-smoke-tested until the evidence above is collected and reviewed.
