// SPDX-License-Identifier: MIT
pragma solidity 0.8.26;

import {Test} from "forge-std/Test.sol";
import {VectolithOriginalsV2} from "../src/VectolithOriginalsV2.sol";

contract RecursiveCreditReceiver {
    VectolithOriginalsV2 public target;
    bool public nestedAttempted;
    bool public nestedSucceeded;

    function setTarget(VectolithOriginalsV2 target_) external {
        target = target_;
    }

    function withdrawAndAttemptReentry() external {
        target.withdraw();
    }

    receive() external payable {
        nestedAttempted = true;
        (nestedSucceeded,) = address(target).call(abi.encodeWithSignature("withdraw()"));
    }
}

contract RecursiveProceedsOwner {
    VectolithOriginalsV2 public target;
    bool public nestedAttempted;
    bool public nestedSucceeded;

    function setTarget(VectolithOriginalsV2 target_) external {
        target = target_;
    }

    function openSale() external {
        target.setSaleOpen(true);
    }

    function withdrawToSelf() external {
        target.withdrawProceeds(payable(address(this)));
    }

    receive() external payable {
        nestedAttempted = true;
        (nestedSucceeded,) = address(target).call(
            abi.encodeWithSignature("withdrawProceeds(address)", payable(address(this)))
        );
    }
}

contract OriginalsV2WithdrawalCallbackTest is Test {
    address artist = makeAddr("artist");
    address buyer = makeAddr("buyer");
    address treasury = makeAddr("treasury");
    uint256 constant PRICE = 1 ether;

    function _collection(address owner_, address treasury_) internal returns (VectolithOriginalsV2 c) {
        c = new VectolithOriginalsV2(
            "Originals", "VO2", 2, PRICE, 2, owner_, artist, treasury_, 250
        );
        if (owner_ == address(this)) c.setSaleOpen(true);
    }

    function test_CreditWithdrawalCallbackCannotWithdrawRecursively() public {
        RecursiveCreditReceiver receiver = new RecursiveCreditReceiver();
        VectolithOriginalsV2 c = _collection(address(this), address(receiver));
        receiver.setTarget(c);
        vm.deal(buyer, PRICE);
        vm.prank(buyer);
        c.mint{value: PRICE}("ipfs://credit");
        assertEq(c.credits(address(receiver)), 0.025 ether);

        receiver.withdrawAndAttemptReentry();

        assertTrue(receiver.nestedAttempted());
        assertFalse(receiver.nestedSucceeded());
        assertEq(c.credits(address(receiver)), 0);
        assertEq(address(receiver).balance, 0.025 ether);
    }

    function test_ProceedsWithdrawalCallbackCannotWithdrawRecursively() public {
        RecursiveProceedsOwner ownerReceiver = new RecursiveProceedsOwner();
        VectolithOriginalsV2 c = _collection(address(ownerReceiver), treasury);
        ownerReceiver.setTarget(c);
        ownerReceiver.openSale();
        vm.deal(buyer, PRICE);
        vm.prank(buyer);
        c.mint{value: PRICE}("ipfs://proceeds");

        ownerReceiver.withdrawToSelf();

        assertTrue(ownerReceiver.nestedAttempted());
        assertFalse(ownerReceiver.nestedSucceeded());
        assertEq(c.proceedsBalance(), 0);
        assertEq(address(ownerReceiver).balance, 0.975 ether);
    }
}
