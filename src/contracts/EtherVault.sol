// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";

/**
 * @title EtherVault
 * @dev A decentralized vault contract for Ethereum and ERC20 tokens
 * @notice Users can deposit, withdraw, and transfer tokens with security features
 */
contract EtherVault is ERC20, Ownable, ReentrancyGuard {
    // Events
    event Deposited(address indexed from, uint256 amount);
    event Withdrawn(address indexed to, uint256 amount);
    event EmergencyWithdraw(address indexed to, uint256 amount);
    
    // State variables
    uint256 public totalDeposits;
    mapping(address => uint256) public userDeposits;
    mapping(address => uint256) public depositTimestamps;
    
    // Constants
    uint256 public constant MIN_DEPOSIT = 0.001 ether;
    uint256 public constant MAX_WITHDRAWAL_PER_DAY = 100 ether;
    uint256 public constant WITHDRAWAL_COOLDOWN = 1 days;
    
    constructor() ERC20("EtherVault", "EVLT") {
        // Mint initial supply to contract creator
        _mint(msg.sender, 1000000 * 10**decimals());
    }
    
    /**
     * @dev Deposit ETH into the vault
     * @notice Users can deposit ETH with minimum amount requirement
     */
    function deposit() external payable nonReentrant {
        require(msg.value >= MIN_DEPOSIT, "EtherVault: Deposit below minimum");
        
        userDeposits[msg.sender] += msg.value;
        totalDeposits += msg.value;
        depositTimestamps[msg.sender] = block.timestamp;
        
        emit Deposited(msg.sender, msg.value);
    }
    
    /**
     * @dev Withdraw ETH from the vault
     * @param amount Amount of ETH to withdraw in wei
     */
    function withdraw(uint256 amount) external nonReentrant {
        require(amount > 0, "EtherVault: Amount must be greater than 0");
        require(userDeposits[msg.sender] >= amount, "EtherVault: Insufficient balance");
        require(amount <= MAX_WITHDRAWAL_PER_DAY, "EtherVault: Exceeds daily limit");
        
        // Check cooldown period
        uint256 timeSinceLastDeposit = block.timestamp - depositTimestamps[msg.sender];
        require(timeSinceLastDeposit >= WITHDRAWAL_COOLDOWN, "EtherVault: Withdrawal cooldown active");
        
        userDeposits[msg.sender] -= amount;
        totalDeposits -= amount;
        
        (bool success, ) = payable(msg.sender).call{value: amount}("");
        require(success, "EtherVault: Transfer failed");
        
        emit Withdrawn(msg.sender, amount);
    }
    
    /**
     * @dev Emergency withdrawal for owner
     * @param to Address to send funds to
     * @param amount Amount to withdraw
     */
    function emergencyWithdraw(address to, uint256 amount) external onlyOwner {
        require(amount <= address(this).balance, "EtherVault: Insufficient contract balance");
        
        (bool success, ) = payable(to).call{value: amount}("");
        require(success, "EtherVault: Transfer failed");
        
        emit EmergencyWithdraw(to, amount);
    }
    
    /**
     * @dev Get user's deposit balance
     * @param user Address of the user
     * @return User's deposit amount
     */
    function getUserBalance(address user) external view returns (uint256) {
        return userDeposits[user];
    }
    
    /**
     * @dev Get contract's total balance
     * @return Total ETH balance in contract
     */
    function getTotalBalance() external view returns (uint256) {
        return address(this).balance;
    }
    
    /**
     * @dev Check if user can withdraw
     * @param user Address of the user
     * @return Whether user can withdraw
     */
    function canWithdraw(address user) external view returns (bool) {
        uint256 timeSinceLastDeposit = block.timestamp - depositTimestamps[user];
        return timeSinceLastDeposit >= WITHDRAWAL_COOLDOWN;
    }
    
    /**
     * @dev Get time until next withdrawal
     * @param user Address of the user
     * @return Seconds until next withdrawal
     */
    function timeUntilNextWithdrawal(address user) external view returns (uint256) {
        uint256 timeSinceLastDeposit = block.timestamp - depositTimestamps[user];
        if (timeSinceLastDeposit >= WITHDRAWAL_COOLDOWN) {
            return 0;
        }
        return WITHDRAWAL_COOLDOWN - timeSinceLastDeposit;
    }
    
    /**
     * @dev Mint additional tokens (only owner)
     * @param to Address to mint to
     * @param amount Amount to mint
     */
    function mint(address to, uint256 amount) external onlyOwner {
        _mint(to, amount);
    }
    
    /**
     * @dev Burn tokens (only owner)
     * @param amount Amount to burn
     */
    function burn(uint256 amount) external onlyOwner {
        _burn(msg.sender, amount);
    }
    
    // Fallback function to receive ETH
    receive() external payable {
        deposit();
    }
    
    // Fallback function for when function doesn't match
    fallback() external payable {
        deposit();
    }
}
