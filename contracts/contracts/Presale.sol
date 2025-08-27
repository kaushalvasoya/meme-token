// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract Presale is Ownable, ReentrancyGuard {
    IERC20 public token;
    uint256 public rate; // tokens per ETH
    uint256 public start;
    uint256 public end;
    address payable public wallet;

    event TokensPurchased(address indexed buyer, uint256 ethAmount, uint256 tokenAmount);

    constructor(
        address _token,
        uint256 _rate,
        uint256 _start,
        uint256 _end,
        address payable _wallet
    ) Ownable(msg.sender) {
        require(_end > _start, "Invalid time range");
        token = IERC20(_token);
        rate = _rate;
        start = _start;
        end = _end;
        wallet = _wallet;
    }

    function buy() external payable nonReentrant {
        require(block.timestamp >= start && block.timestamp <= end, "Sale not active");
        require(msg.value > 0, "Send ETH");

        uint256 tokens = msg.value * rate;
        require(token.balanceOf(address(this)) >= tokens, "Not enough tokens");

        wallet.transfer(msg.value);
        token.transfer(msg.sender, tokens);

        emit TokensPurchased(msg.sender, msg.value, tokens);
    }

    function withdrawTokens(uint256 amount) external onlyOwner {
        token.transfer(owner(), amount);
    }
}
