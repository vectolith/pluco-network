# V1 and registry regression-test plan

This is a test specification. The listed tests have not yet been executed or added to Foundry.

## V1 marketplace settlement edge cases
1. **Royalty equals price:** a mock ERC-2981 collection returns royalty = sale price. Expected: V1 buy reverts due to seller-proceeds arithmetic underflow with nonzero fee; record as known behavior. For a replacement implementation, assert sale settlement remains defined and royalty cap cannot consume fee.
2. **Royalty above price:** V1 clamps royalty to price; exercise nonzero protocol fee to document the revert boundary.
3. **Royalty receiver zero:** verify receiver zero causes royalty to be ignored as expected.
4. **Royalty interface malformed:** supportsInterface short/invalid return, revert, and false; ensure safe fallback behavior.
5. **royaltyInfo malformed/reverting:** test calls only when ERC-2981 support is declared and document revert behavior.
6. **Revoked approval:** listing exists, approval revoked, buy fails without credit changes.
7. **Token moved:** seller transfers token after listing; purchase fails and listing remains recoverable/cancellable.
8. **Treasury configuration:** ensure fee credits track exact value and administrative changes are authorization protected.
9. **Settlement invariant:** credits to seller, royalty receiver, and treasury sum exactly to purchase price across fuzzed values for successful cases.
10. **Reentrancy:** hostile payout receiver during withdrawal cannot re-enter; withdrawal credit is cleared before call.

## Registry registration/provenance
1. owner() returns seller: seller registration succeeds; another caller fails.
2. owner() returns zero: assess and test whether registration should reject.
3. owner() reverts: current behavior permits registration; verify and document deliberate policy.
4. owner() returns malformed data: current try/catch permits registration; test.
5. ERC-165 returns malformed data/reverts: registration should fail closed rather than panic if robust validation is intended.
6. supports ERC-721 only: test metadata/interface assumptions and token behavior.
7. malicious fake ERC-721: registry registration is not a provenance guarantee; test UX/disclosures, not identity authenticity.
8. status transitions: artist and registry owner access; stranger blocked.
9. metadata update: artist-only.
10. force delist: registry owner-only and no accidental removal from indexes.

## Test execution evidence checklist
- [ ] Run Foundry tests against main commit and record exact SHA, toolchain versions and output.
- [ ] Add and execute regression tests above.
- [ ] Fuzz settlement invariant and registry access invariants.
- [ ] Independently review test coverage and mocks.
- [ ] Publish report without exposing private keys or sensitive deployment data.

## Deployment scope
Tests against source code do not change the deployed Base contracts. V1 remediation requires a separate deployment, migration, and explicit user-facing disclosure; no such transaction is implied here.
