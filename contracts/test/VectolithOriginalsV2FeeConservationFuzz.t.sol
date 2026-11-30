// SPDX-License-Identifier: MIT
pragma solidity 0.8.26;

import {Test} from "forge-std/Test.sol";
import {VectolithOriginalsV2} from "../src/VectolithOriginalsV2.sol";

contract OriginalsV2FeeConservationFuzzTest is Test {
    address buyer = makeAddr("buyer");
    address treasury = makeAddr("treasury");
    VectolithOriginalsV2 collection;

    function setUp() public {
        collection = new VectolithOriginalsV2(
            "Originals", "VO2", 10, 1 ether, 3,
            address(this), address(this), treasury, 250
        );
        collection.setSaleOpen(true);
    }

    function testFuzz_MintFeeAndProceedsConserveValue(uint96 rawFee) public {
        uint96 feeBps = uint96(bound(uint256(rawFee), 0, 1000));
        collection.setFeeBps(feeBps);
        vm.deal(buyer, 1 ether);
        vm.prank(buyer);
        collection.mint{value: 1 ether}("ipfs://fuzz");

        uint256 expectedFee = 1 ether * feeBps / 10_000;
        assertEq(collection.credits(treasury), expectedFee);
        assertEq(collection.proceedsBalance(), 1 ether - expectedFee);
        assertEq(collection.credits(treasury) + collection.proceedsBalance(), 1 ether);
        assertEq(address(collection).balance, 1 ether);
        assertEq(collection.totalMinted(), 1);
        assertEq(collection.mintedBy(buyer), 1);
        assertEq(collection.ownerOf(1), buyer);
    }

    function testFuzz_OwnerMintDoesNotAlterSaleAccounting(uint96 rawFee) public {
        uint96 feeBps = uint96(bound(uint256(rawFee), 0, 1000));
        collection.setFeeBps(feeBps);
        collection.ownerMint(buyer, "ipfs://reserved");
        assertEq(collection.totalMinted(), 1);
        assertEq(collection.mintedBy(buyer), 0);
        assertEq(collection.credits(treasury), 0);
        assertEq(collection.proceedsBalance(), 0);
        assertEq(collection.ownerOf(1), buyer);
    }
}
