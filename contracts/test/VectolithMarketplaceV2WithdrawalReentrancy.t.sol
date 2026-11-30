// SPDX-License-Identifier: MIT
pragma solidity 0.8.26;

import {Test} from "forge-std/Test.sol";
import {VectolithRegistry} from "../src/VectolithRegistry.sol";
import {VectolithMarketplaceV2} from "../src/VectolithMarketplaceV2.sol";
import {VectolithOriginals} from "../src/VectolithOriginals.sol";

contract WithdrawalReenterer {
    VectolithMarketplaceV2 public market;
    bool public attempted;
    bool public reentered;
    constructor(VectolithMarketplaceV2 market_) { market=market_; }
    function withdrawCredit() external { market.withdraw(); }
    receive() external payable {
        attempted=true;
        (reentered,) = address(market).call(abi.encodeWithSelector(market.withdraw.selector));
    }
}

contract MarketplaceV2WithdrawalReentrancyTest is Test {
    address internal artist=makeAddr("artist");
    address internal seller=makeAddr("seller");
    address internal buyer=makeAddr("buyer");
    address internal treasury=makeAddr("treasury");
    VectolithOriginals internal art;
    VectolithRegistry internal registry;
    VectolithMarketplaceV2 internal market;
    uint256 internal constant PRICE=1 ether;

    function setUp() public {
        registry=new VectolithRegistry(address(this));
        art=new VectolithOriginals("Art","ART",5,0,0,artist,artist,treasury,0);
        market=new VectolithMarketplaceV2(address(this),registry,treasury,250);
        vm.prank(artist); art.ownerMint(seller,"ipfs://piece");
        vm.prank(artist); registry.register(address(art),"Art","Art","");
        vm.prank(seller); art.setApprovalForAll(address(market),true);
        vm.deal(buyer,3 ether);
    }

    function test_WithdrawalCallbackCannotReenterAndCreditIsCleared() public {
        WithdrawalReenterer attacker=new WithdrawalReenterer(market);
        vm.prank(artist); art.setDefaultRoyalty(address(attacker),750);
        vm.prank(seller); uint256 id=market.list(address(art),1,PRICE);
        vm.prank(buyer); market.buy{value:PRICE}(id);
        uint256 credit=market.credits(address(attacker));
        assertEq(credit,PRICE*750/10000);
        attacker.withdrawCredit();
        assertTrue(attacker.attempted());
        assertFalse(attacker.reentered());
        assertEq(market.credits(address(attacker)),0);
        assertEq(address(attacker).balance,credit);
    }
}
