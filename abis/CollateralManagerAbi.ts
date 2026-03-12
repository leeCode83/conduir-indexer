/**
 * CollateralManager ABI — Conduir Protocol
 *
 * Placeholder: Ganti isi array ini dengan ABI lengkap dari hasil compile kontrak.
 * Pastikan semua event di bawah ini ada dan signature-nya cocok dengan kontrak asli.
 */
export const CollateralManagerAbi = [
        {
            "type": "constructor",
            "inputs": [],
            "stateMutability": "nonpayable"
        },
        {
            "type": "function",
            "name": "BPS_DENOMINATOR",
            "inputs": [],
            "outputs": [
                {
                    "name": "",
                    "type": "uint256",
                    "internalType": "uint256"
                }
            ],
            "stateMutability": "view"
        },
        {
            "type": "function",
            "name": "MAX_IL_ESTIMATE_BPS",
            "inputs": [],
            "outputs": [
                {
                    "name": "",
                    "type": "uint256",
                    "internalType": "uint256"
                }
            ],
            "stateMutability": "view"
        },
        {
            "type": "function",
            "name": "configured",
            "inputs": [],
            "outputs": [
                {
                    "name": "",
                    "type": "bool",
                    "internalType": "bool"
                }
            ],
            "stateMutability": "view"
        },
        {
            "type": "function",
            "name": "deductCollateral",
            "inputs": [
                {
                    "name": "protocol",
                    "type": "address",
                    "internalType": "address"
                },
                {
                    "name": "amount",
                    "type": "uint256",
                    "internalType": "uint256"
                },
                {
                    "name": "reason",
                    "type": "uint8",
                    "internalType": "enum CollateralManager.DeductReason"
                },
                {
                    "name": "recipient",
                    "type": "address",
                    "internalType": "address"
                }
            ],
            "outputs": [],
            "stateMutability": "nonpayable"
        },
        {
            "type": "function",
            "name": "depositCollateral",
            "inputs": [
                {
                    "name": "protocol",
                    "type": "address",
                    "internalType": "address"
                },
                {
                    "name": "amount",
                    "type": "uint256",
                    "internalType": "uint256"
                }
            ],
            "outputs": [],
            "stateMutability": "nonpayable"
        },
        {
            "type": "function",
            "name": "getCollateralBalance",
            "inputs": [
                {
                    "name": "protocol",
                    "type": "address",
                    "internalType": "address"
                }
            ],
            "outputs": [
                {
                    "name": "",
                    "type": "uint256",
                    "internalType": "uint256"
                }
            ],
            "stateMutability": "view"
        },
        {
            "type": "function",
            "name": "getCollateralHealth",
            "inputs": [
                {
                    "name": "protocol",
                    "type": "address",
                    "internalType": "address"
                }
            ],
            "outputs": [
                {
                    "name": "healthRatio",
                    "type": "uint256",
                    "internalType": "uint256"
                }
            ],
            "stateMutability": "view"
        },
        {
            "type": "function",
            "name": "getProtocolInfo",
            "inputs": [
                {
                    "name": "protocol",
                    "type": "address",
                    "internalType": "address"
                }
            ],
            "outputs": [
                {
                    "name": "",
                    "type": "tuple",
                    "internalType": "struct CollateralManager.ProtocolCollateral",
                    "components": [
                        {
                            "name": "collateralToken",
                            "type": "address",
                            "internalType": "address"
                        },
                        {
                            "name": "collateralBalance",
                            "type": "uint256",
                            "internalType": "uint256"
                        },
                        {
                            "name": "tier",
                            "type": "uint8",
                            "internalType": "uint8"
                        },
                        {
                            "name": "matchedTVL",
                            "type": "uint256",
                            "internalType": "uint256"
                        },
                        {
                            "name": "totalDeducted",
                            "type": "uint256",
                            "internalType": "uint256"
                        },
                        {
                            "name": "registered",
                            "type": "bool",
                            "internalType": "bool"
                        }
                    ]
                }
            ],
            "stateMutability": "view"
        },
        {
            "type": "function",
            "name": "ilVault",
            "inputs": [],
            "outputs": [
                {
                    "name": "",
                    "type": "address",
                    "internalType": "address"
                }
            ],
            "stateMutability": "view"
        },
        {
            "type": "function",
            "name": "isProtocolRegistered",
            "inputs": [
                {
                    "name": "protocol",
                    "type": "address",
                    "internalType": "address"
                }
            ],
            "outputs": [
                {
                    "name": "",
                    "type": "bool",
                    "internalType": "bool"
                }
            ],
            "stateMutability": "view"
        },
        {
            "type": "function",
            "name": "protocolData",
            "inputs": [
                {
                    "name": "",
                    "type": "address",
                    "internalType": "address"
                }
            ],
            "outputs": [
                {
                    "name": "collateralToken",
                    "type": "address",
                    "internalType": "address"
                },
                {
                    "name": "collateralBalance",
                    "type": "uint256",
                    "internalType": "uint256"
                },
                {
                    "name": "tier",
                    "type": "uint8",
                    "internalType": "uint8"
                },
                {
                    "name": "matchedTVL",
                    "type": "uint256",
                    "internalType": "uint256"
                },
                {
                    "name": "totalDeducted",
                    "type": "uint256",
                    "internalType": "uint256"
                },
                {
                    "name": "registered",
                    "type": "bool",
                    "internalType": "bool"
                }
            ],
            "stateMutability": "view"
        },
        {
            "type": "function",
            "name": "registerProtocol",
            "inputs": [
                {
                    "name": "protocol",
                    "type": "address",
                    "internalType": "address"
                },
                {
                    "name": "collateralToken",
                    "type": "address",
                    "internalType": "address"
                },
                {
                    "name": "initialCollateral",
                    "type": "uint256",
                    "internalType": "uint256"
                },
                {
                    "name": "tier",
                    "type": "uint8",
                    "internalType": "uint8"
                }
            ],
            "outputs": [],
            "stateMutability": "nonpayable"
        },
        {
            "type": "function",
            "name": "router",
            "inputs": [],
            "outputs": [
                {
                    "name": "",
                    "type": "address",
                    "internalType": "address"
                }
            ],
            "stateMutability": "view"
        },
        {
            "type": "function",
            "name": "setAuthorizedCallers",
            "inputs": [
                {
                    "name": "_router",
                    "type": "address",
                    "internalType": "address"
                },
                {
                    "name": "_ilVault",
                    "type": "address",
                    "internalType": "address"
                }
            ],
            "outputs": [],
            "stateMutability": "nonpayable"
        },
        {
            "type": "function",
            "name": "updateMatchedTVL",
            "inputs": [
                {
                    "name": "protocol",
                    "type": "address",
                    "internalType": "address"
                },
                {
                    "name": "tvlDelta",
                    "type": "uint256",
                    "internalType": "uint256"
                },
                {
                    "name": "isIncrease",
                    "type": "bool",
                    "internalType": "bool"
                }
            ],
            "outputs": [],
            "stateMutability": "nonpayable"
        },
        {
            "type": "event",
            "name": "AuthorizedCallersSet",
            "inputs": [
                {
                    "name": "router",
                    "type": "address",
                    "indexed": false,
                    "internalType": "address"
                },
                {
                    "name": "ilVault",
                    "type": "address",
                    "indexed": false,
                    "internalType": "address"
                }
            ],
            "anonymous": false
        },
        {
            "type": "event",
            "name": "CollateralDeducted",
            "inputs": [
                {
                    "name": "protocol",
                    "type": "address",
                    "indexed": true,
                    "internalType": "address"
                },
                {
                    "name": "reason",
                    "type": "uint8",
                    "indexed": false,
                    "internalType": "enum CollateralManager.DeductReason"
                },
                {
                    "name": "amount",
                    "type": "uint256",
                    "indexed": false,
                    "internalType": "uint256"
                },
                {
                    "name": "newBalance",
                    "type": "uint256",
                    "indexed": false,
                    "internalType": "uint256"
                }
            ],
            "anonymous": false
        },
        {
            "type": "event",
            "name": "CollateralDeposited",
            "inputs": [
                {
                    "name": "protocol",
                    "type": "address",
                    "indexed": true,
                    "internalType": "address"
                },
                {
                    "name": "amount",
                    "type": "uint256",
                    "indexed": false,
                    "internalType": "uint256"
                },
                {
                    "name": "newBalance",
                    "type": "uint256",
                    "indexed": false,
                    "internalType": "uint256"
                }
            ],
            "anonymous": false
        },
        {
            "type": "event",
            "name": "MatchedTVLUpdated",
            "inputs": [
                {
                    "name": "protocol",
                    "type": "address",
                    "indexed": true,
                    "internalType": "address"
                },
                {
                    "name": "newMatchedTVL",
                    "type": "uint256",
                    "indexed": false,
                    "internalType": "uint256"
                }
            ],
            "anonymous": false
        },
        {
            "type": "event",
            "name": "ProtocolRegistered",
            "inputs": [
                {
                    "name": "protocol",
                    "type": "address",
                    "indexed": true,
                    "internalType": "address"
                },
                {
                    "name": "collateralToken",
                    "type": "address",
                    "indexed": true,
                    "internalType": "address"
                },
                {
                    "name": "amount",
                    "type": "uint256",
                    "indexed": false,
                    "internalType": "uint256"
                },
                {
                    "name": "tier",
                    "type": "uint8",
                    "indexed": false,
                    "internalType": "uint8"
                }
            ],
            "anonymous": false
        },
        {
            "type": "error",
            "name": "AlreadyConfigured",
            "inputs": []
        },
        {
            "type": "error",
            "name": "InsufficientCollateral",
            "inputs": []
        },
        {
            "type": "error",
            "name": "InvalidToken",
            "inputs": []
        },
        {
            "type": "error",
            "name": "NotAuthorized",
            "inputs": []
        },
        {
            "type": "error",
            "name": "ProtocolAlreadyRegistered",
            "inputs": []
        },
        {
            "type": "error",
            "name": "ProtocolNotRegistered",
            "inputs": []
        },
        {
            "type": "error",
            "name": "SafeERC20FailedOperation",
            "inputs": [
                {
                    "name": "token",
                    "type": "address",
                    "internalType": "address"
                }
            ]
        },
        {
            "type": "error",
            "name": "ZeroAmount",
            "inputs": []
        }
    ] as const;
