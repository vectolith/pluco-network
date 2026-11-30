// SPDX-License-Identifier: MIT
pragma solidity 0.8.26;

import {Test} from "forge-std/Test.sol";
import {IERC721Receiver} from "@openzeppelin/contracts/token/ERC721/IERC721Receiver.sol";
import {VectolithOriginalsV2} from "../src/VectolithOriginalsV2.sol";

contract OriginalsV2ReentrantMintReceiver is IERC721Receiver {
    VectolithOriginalsV2 public collection;
    uint256 public price;
    bool public recursiveMintBlocked;

    constructor(VectolithOriginalsV2 collection_, uint256 price_) {
        collection = collection_;
        price = price_;
    }

    function initiateMint() external payable {
        collection.mint{value: price}("ipfs://callback-test");
    }

    function onERC721Received(address, address, uint256, bytes calldata) external returns (bytes4) {
        try collection.mint{value: price}("ipfs://recursive") {
            recursiveMintBlocked = false;
        } catch {
            recursiveMintBlocked = true;
        }
        return IERC721Receiver.onERC721Received.selector;
    }
}

contract OriginalsV2CallbackSecurityTest is Test {
    VectolithOriginalsV2 internal collection;
    address internal royaltyReceiver = makeAddr("artist");
    address internal treasury = makeAddr("treasury");
    uint256 internal constant PRICE = 1 ether;

    function setUp() public {
        collection = new VectolithOriginalsV2(
            "VECTOLITH Originals V2", "V2", 5, PRICE, 5,
            address(this), royaltyReceiver, treasury, 250
        );
        collection.setSaleOpen(true);
    }

    function test_PublicMintCallbackCannotRecursivelyMint() public {
        OriginalsV2ReentrantMintReceiver receiver =
            new OriginalsV2ReentrantMintReceiver(collection, PRICE);
        vm.deal(address(receiver), 2 * PRICE);

        receiver.initiateMint{value: PRICE}();

        assertEq(collection.totalMinted(), 1);
        assertEq(collection.mintedBy(address(receiver)), 1);
        assertEq(collection.ownerOf(1), address(receiver));
        assertTrue(receiver.recursiveMintBlocked());
        assertEq(collection.proceedsBalance(), 0.975 ether);
        assertEq(collection.credits(treasury), 0.025 ether);
    }
}
