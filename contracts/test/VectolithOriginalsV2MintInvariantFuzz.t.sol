// SPDX-License-Identifier: MIT
pragma solidity 0.8.26;

import {Test} from "forge-std/Test.sol";
import {VectolithOriginalsV2} from "../src/VectolithOriginalsV2.sol";

contract OriginalsV2MintInvariantFuzzTest is Test {
    address treasury = makeAddr("treasury");
    VectolithOriginalsV2 collection;

    function setUp() public {
        collection = new VectolithOriginalsV2(
            "Originals", "VO2", 8, 0.01 ether, 3,
            address(this), address(this), treasury, 100
        );
        collection.setSaleOpen(true);
    }

    function testFuzz_MintCountAndWalletCap(uint8 rawCount) public {
        uint256 count = bound(uint256(rawCount), 1, 3);
        address buyer = makeAddr("fuzzBuyer");
        // Fund three successful mints plus the final cap-check attempt.
        vm.deal(buyer, 4 * 0.01 ether);
        for (uint256 i; i < count; ++i) {
            vm.prank(buyer);
            collection.mint{value: 0.01 ether}("ipfs://invariant");
            assertEq(collection.mintedBy(buyer), i + 1);
            assertEq(collection.totalMinted(), i + 1);
            assertEq(collection.ownerOf(i + 1), buyer);
        }
        for (uint256 i = count; i < 3; ++i) {
            vm.prank(buyer);
            collection.mint{value: 0.01 ether}("ipfs://complete-cap");
            assertEq(collection.mintedBy(buyer), i + 1);
        }
        assertEq(collection.mintedBy(buyer), 3);
        vm.prank(buyer);
        vm.expectRevert(abi.encodeWithSelector(VectolithOriginalsV2.WalletLimit.selector, 3));
        collection.mint{value: 0.01 ether}("ipfs://cap");
    }

    function testFuzz_MintStopsAtSupply(uint8 rawCount) public {
        uint256 count = bound(uint256(rawCount), 1, 8);
        for (uint256 i; i < count; ++i) {
            address buyer = address(uint160(100 + i));
            vm.deal(buyer, 0.01 ether);
            vm.prank(buyer);
            collection.mint{value: 0.01 ether}("ipfs://supply");
        }
        assertEq(collection.totalMinted(), count);
        if (count == 8) {
            address extra = makeAddr("extra");
            vm.deal(extra, 0.01 ether);
            vm.prank(extra);
            vm.expectRevert(VectolithOriginalsV2.SoldOut.selector);
            collection.mint{value: 0.01 ether}("ipfs://extra");
        }
    }
}
