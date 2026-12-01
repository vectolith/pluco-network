// SPDX-License-Identifier: MIT
pragma solidity 0.8.26;

import {Test} from "forge-std/Test.sol";
import {VectolithRegistry} from "../src/VectolithRegistry.sol";
import {VectolithMarketplaceV2} from "../src/VectolithMarketplaceV2.sol";
import {VectolithOriginals} from "../src/VectolithOriginals.sol";

contract MarketplaceV2FeeRoyaltyConservationFuzzTest is Test {
    address artist = makeAddr("artist");
    address seller = makeAddr("seller");
    address buyer = makeAddr("buyer");
    address treasury = makeAddr("treasury");
    VectolithOriginals art;
    VectolithRegistry registry;
    VectolithMarketplaceV2 market;

    function setUp() public {
        registry = new VectolithRegistry(address(this));
        art = new VectolithOriginals("Art", "ART", 100, 0, 0, artist, artist, treasury, 0);
        market = new VectolithMarketplaceV2(address(this), registry, treasury, 250);
        vm.prank(artist);
        art.ownerMint(seller, "ipfs://item");
        vm.prank(artist);
        registry.register(address(art), "Art", "Art", "");
        vm.prank(seller);
        art.setApprovalForAll(address(market), true);
    }

    function testFuzz_FeeAndRoyaltyCreditsConservePrice(
        uint96 rawPrice,
        uint16 rawFeeBps,
        uint96 rawRoyaltyBps
    ) public {
        uint256 price = bound(uint256(rawPrice), 1, 10 ether);
        uint96 feeBps = uint96(bound(uint256(rawFeeBps), 0, 500));
        uint96 royaltyBps = uint96(bound(uint256(rawRoyaltyBps), 0, 10_000));

        market.setFee(feeBps);
        vm.prank(artist);
        art.setDefaultRoyalty(artist, royaltyBps);
        vm.prank(seller);
        uint256 listingId = market.list(address(art), 1, price);

        vm.deal(buyer, price);
        vm.prank(buyer);
        market.buy{value: price}(listingId);

        uint256 fee = price * feeBps / 10_000;
        uint256 royalty = price * royaltyBps / 10_000;
        if (royalty > price - fee) royalty = price - fee;
        uint256 sellerAmount = price - fee - royalty;

        assertEq(market.credits(treasury), fee);
        assertEq(market.credits(artist), royalty);
        assertEq(market.credits(seller), sellerAmount);
        assertEq(market.credits(treasury) + market.credits(artist) + market.credits(seller), price);
    }
}
