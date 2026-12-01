// SPDX-License-Identifier: MIT
pragma solidity 0.8.26;

import {IERC721Receiver} from "@openzeppelin/contracts/token/ERC721/IERC721Receiver.sol";
import {VectolithOriginalsV2} from "../../src/VectolithOriginalsV2.sol";

contract RecursiveOwnerMintReceiver is IERC721Receiver {
    VectolithOriginalsV2 public target;
    uint256 public callbackCount;
    bool public recursionEnabled;

    function configure(VectolithOriginalsV2 target_, bool enabled) external {
        target = target_;
        recursionEnabled = enabled;
    }

    function mintOne() external {
        target.ownerMint(address(this), "ipfs://outer");
    }

    function mintAgain() external {
        target.ownerMint(address(this), "ipfs://overflow");
    }

    function onERC721Received(address, address, uint256, bytes calldata)
        external returns (bytes4)
    {
        callbackCount++;
        if (recursionEnabled && target.totalMinted() < target.maxSupply()) {
            target.ownerMint(address(this), "ipfs://nested");
        }
        return IERC721Receiver.onERC721Received.selector;
    }
}
