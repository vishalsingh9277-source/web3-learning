// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;
contract Hello {
    string public message = "Namaste Web3";
    function setMessage(string memory newMessage) public {
    message = newMessage;
    }
    }
