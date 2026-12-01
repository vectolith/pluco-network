// SPDX-License-Identifier: MIT
pragma solidity 0.8.26;

import {Test} from "forge-std/Test.sol";
import {VectolithOriginalsV2} from "../src/VectolithOriginalsV2.sol";
import {RecursiveOwnerMintReceiver} from "./helpers/RecursiveOwnerMintReceiver.sol";

contract OriginalsV2OwnerMintRecursionTest is Test {
    address treasury = makeAddr("treasury");

    function test_OwnerMintReceiverCanRecursivelyMintWithinSupplyBoundary() public {
        RecursiveOwnerMintReceiver receiver = new RecursiveOwnerMintReceiver();
        VectolithOriginalsV2 collection = new VectolithOriginalsV2(
            "Originals", "VO2", 3, 0.01 ether, 1,
            address(receiver), address(this), treasury, 100
        );
        receiver.configure(collection, true);
        receiver.mintOne();

        assertEq(collection.totalMinted(), 3);
        assertEq(receiver.callbackCount(), 3);
        assertEq(collection.ownerOf(1), address(receiver));
        assertEq(collection.ownerOf(2), address(receiver));
        assertEq(collection.ownerOf(3), address(receiver));
    }

    function test_OwnerMintReceiverRecursionStopsAtSupplyAndFurtherMintReverts() public {
        RecursiveOwnerMintReceiver receiver = new RecursiveOwnerMintReceiver();
        VectolithOriginalsV2 collection = new VectolithOriginalsV2(
            "Originals", "VO2", 3, 0.01 ether, 1,
            address(receiver), address(this), treasury, 100
        );
        receiver.configure(collection, true);
        receiver.mintOne();

        vm.expectRevert(VectolithOriginalsV2.SoldOut.selector);
        collection.ownerMint(address(receiver), "ipfs://overflow");
    }
}
