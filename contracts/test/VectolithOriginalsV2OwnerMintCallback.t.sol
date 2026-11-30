// SPDX-License-Identifier: MIT
pragma solidity 0.8.26;

import {Test} from "forge-std/Test.sol";
import {VectolithOriginalsV2} from "../src/VectolithOriginalsV2.sol";
import {OriginalsV2OwnerMintCallbackProbe} from "./OriginalsV2OwnerMintCallbackProbe.sol";

contract OriginalsV2OwnerMintCallbackTest is Test {
    function test_OwnerMintCallbackCanInvokeNestedOwnerMint() public {
        OriginalsV2OwnerMintCallbackProbe probe = new OriginalsV2OwnerMintCallbackProbe();

        probe.mintWithCallback();

        VectolithOriginalsV2 collection = probe.collection();
        assertTrue(probe.recursiveCallMade());
        assertEq(collection.totalMinted(), 2);
        assertEq(collection.ownerOf(1), address(probe));
        assertEq(collection.ownerOf(2), address(probe));
    }
}
