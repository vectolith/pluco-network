// SPDX-License-Identifier: MIT
pragma solidity 0.8.26;

import {Test} from "forge-std/Test.sol";
import {VectolithRegistry} from "../src/VectolithRegistry.sol";
import {VectolithMarketplaceV2} from "../src/VectolithMarketplaceV2.sol";
import {VectolithOriginals} from "../src/VectolithOriginals.sol";

contract RejectingCreditRecipient {
    VectolithMarketplaceV2 public market;
    constructor(VectolithMarketplaceV2 market_) { market = market_; }
    function withdraw() external { market.withdraw(); }
    receive() external payable { revert("reject payout"); }
}

contract MarketplaceV2WithdrawFailureAccountingTest is Test {
    address artist = makeAddr("artist");
    address seller = makeAddr("seller");
    address buyer = makeAddr("buyer");
    address treasury = makeAddr("treasury");
    VectolithOriginals art;
    VectolithRegistry registry;
    VectolithMarketplaceV2 market;

    function setUp() public {
        registry = new VectolithRegistry(address(this));
        art = new VectolithOriginals("Art", "ART", 5, 0, 0, artist, artist, treasury, 0);
        market = new VectolithMarketplaceV2(address(this), registry, treasury, 250);
        vm.prank(artist);
        art.ownerMint(seller, "ipfs://piece");
        vm.prank(artist);
        registry.register(address(art), "Art", "Art", "");
        vm.prank(seller);
        art.setApprovalForAll(address(market), true);
    }

    function test_FailedWithdrawalRollsBackCreditAndValue() public {
        RejectingCreditRecipient recipient = new RejectingCreditRecipient(market);
        vm.prank(artist);
        art.setDefaultRoyalty(address(recipient), 750);
        vm.prank(seller);
        uint256 id = market.list(address(art), 1, 1 ether);
        vm.deal(buyer, 1 ether);
        vm.prank(buyer);
        market.buy{value: 1 ether}(id);

        uint256 credit = market.credits(address(recipient));
        uint256 contractBalanceBefore = address(market).balance;
        assertEq(credit, 0.075 ether);

        vm.expectRevert(VectolithMarketplaceV2.TransferFailed.selector);
        recipient.withdraw();

        assertEq(market.credits(address(recipient)), credit);
        assertEq(address(market).balance, contractBalanceBefore);
        assertEq(address(recipient).balance, 0);
    }
}
