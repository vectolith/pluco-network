// SPDX-License-Identifier: MIT
pragma solidity 0.8.26;

import {Test} from "forge-std/Test.sol";
import {VectolithRegistry} from "../src/VectolithRegistry.sol";
import {VectolithMarketplaceV2} from "../src/VectolithMarketplaceV2.sol";
import {VectolithOriginals} from "../src/VectolithOriginals.sol";

contract MarketplaceRegistryReplacementTest is Test {
    address internal artist = makeAddr("artist");
    address internal seller = makeAddr("seller");
    address internal buyer = makeAddr("buyer");
    address internal treasury = makeAddr("treasury");
    VectolithOriginals internal art;
    VectolithRegistry internal registry;
    VectolithMarketplaceV2 internal market;
    uint256 internal constant PRICE = 1 ether;

    function setUp() public {
        registry = new VectolithRegistry(address(this));
        art = new VectolithOriginals("Art","ART",5,0,0,artist,artist,treasury,0);
        market = new VectolithMarketplaceV2(address(this),registry,treasury,250);
        vm.prank(artist); art.ownerMint(seller,"ipfs://item");
        vm.prank(artist); registry.register(address(art),"Art","Art","");
        vm.prank(seller); art.setApprovalForAll(address(market),true);
        vm.deal(buyer,5 ether);
    }

    function _list() internal returns(uint256 id) {
        vm.prank(seller); id=market.list(address(art),1,PRICE);
    }

    function test_ReplacementRegistryWithoutCollectionDisablesSale() public {
        uint256 id=_list();
        VectolithRegistry replacement=new VectolithRegistry(address(this));
        market.setRegistry(replacement);
        vm.prank(buyer); vm.expectRevert(VectolithMarketplaceV2.NotRegistered.selector);
        market.buy{value:PRICE}(id);
        assertEq(art.ownerOf(1),seller);
    }

    function test_ReplacementRegistryRegistrationRestoresSale() public {
        uint256 id=_list();
        VectolithRegistry replacement=new VectolithRegistry(address(this));
        vm.prank(artist); replacement.register(address(art),"Art","Art","");
        market.setRegistry(replacement);
        vm.prank(buyer); market.buy{value:PRICE}(id);
        assertEq(art.ownerOf(1),buyer);
        assertEq(market.credits(artist),75000000000000000);
    }

    function test_InactiveCollectionInReplacementRegistryBlocksPurchase() public {
        uint256 id=_list();
        VectolithRegistry replacement=new VectolithRegistry(address(this));
        vm.prank(artist); replacement.register(address(art),"Art","Art","");
        vm.prank(artist); replacement.setActive(address(art),false);
        market.setRegistry(replacement);
        vm.prank(buyer); vm.expectRevert(VectolithMarketplaceV2.NotRegistered.selector);
        market.buy{value:PRICE}(id);
    }

    function test_ChangingRegistryBackRestoresOriginalRegistryEligibility() public {
        uint256 id=_list();
        VectolithRegistry replacement=new VectolithRegistry(address(this));
        market.setRegistry(replacement);
        market.setRegistry(registry);
        vm.prank(buyer); market.buy{value:PRICE}(id);
        assertEq(art.ownerOf(1),buyer);
    }
}
