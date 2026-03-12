/**
 * ILVault ABI — Conduir Protocol
 *
 * Placeholder: Ganti isi array ini dengan ABI lengkap dari hasil compile kontrak.
 * Pastikan semua event di bawah ini ada dan signature-nya cocok dengan kontrak asli.
 */
export const ILVaultAbi = [
        {
            "type": "constructor",
            "inputs": [
                {
                    "name": "_router",
                    "type": "address",
                    "internalType": "address"
                }
            ],
            "stateMutability": "nonpayable"
        },
        {
            "type": "function",
            "name": "collateralManager",
            "inputs": [],
            "outputs": [
                {
                    "name": "",
                    "type": "address",
                    "internalType": "contract ICollateralManager"
                }
            ],
            "stateMutability": "view"
        },
        {
            "type": "function",
            "name": "constantAMM",
            "inputs": [],
            "outputs": [
                {
                    "name": "",
                    "type": "address",
                    "internalType": "contract IConstantAMM"
                }
            ],
            "stateMutability": "view"
        },
        {
            "type": "function",
            "name": "getPosition",
            "inputs": [
                {
                    "name": "positionId",
                    "type": "bytes32",
                    "internalType": "bytes32"
                }
            ],
            "outputs": [
                {
                    "name": "",
                    "type": "tuple",
                    "internalType": "struct ILVault.Position",
                    "components": [
                        {
                            "name": "lp",
                            "type": "address",
                            "internalType": "address"
                        },
                        {
                            "name": "protocol",
                            "type": "address",
                            "internalType": "address"
                        },
                        {
                            "name": "tokenA",
                            "type": "address",
                            "internalType": "address"
                        },
                        {
                            "name": "amountA",
                            "type": "uint256",
                            "internalType": "uint256"
                        },
                        {
                            "name": "amountB",
                            "type": "uint256",
                            "internalType": "uint256"
                        },
                        {
                            "name": "entryPrice",
                            "type": "uint256",
                            "internalType": "uint256"
                        },
                        {
                            "name": "lockExpiry",
                            "type": "uint256",
                            "internalType": "uint256"
                        },
                        {
                            "name": "depositTime",
                            "type": "uint256",
                            "internalType": "uint256"
                        },
                        {
                            "name": "voucherAmount",
                            "type": "uint256",
                            "internalType": "uint256"
                        },
                        {
                            "name": "status",
                            "type": "uint8",
                            "internalType": "enum ILVault.PositionStatus"
                        }
                    ]
                }
            ],
            "stateMutability": "view"
        },
        {
            "type": "function",
            "name": "ilVoucher",
            "inputs": [],
            "outputs": [
                {
                    "name": "",
                    "type": "address",
                    "internalType": "contract IILVoucher"
                }
            ],
            "stateMutability": "view"
        },
        {
            "type": "function",
            "name": "initialized",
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
            "name": "lpNonce",
            "inputs": [
                {
                    "name": "",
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
            "name": "oracleAdapter",
            "inputs": [],
            "outputs": [
                {
                    "name": "",
                    "type": "address",
                    "internalType": "contract IOracleAdapter"
                }
            ],
            "stateMutability": "view"
        },
        {
            "type": "function",
            "name": "positions",
            "inputs": [
                {
                    "name": "",
                    "type": "bytes32",
                    "internalType": "bytes32"
                }
            ],
            "outputs": [
                {
                    "name": "lp",
                    "type": "address",
                    "internalType": "address"
                },
                {
                    "name": "protocol",
                    "type": "address",
                    "internalType": "address"
                },
                {
                    "name": "tokenA",
                    "type": "address",
                    "internalType": "address"
                },
                {
                    "name": "amountA",
                    "type": "uint256",
                    "internalType": "uint256"
                },
                {
                    "name": "amountB",
                    "type": "uint256",
                    "internalType": "uint256"
                },
                {
                    "name": "entryPrice",
                    "type": "uint256",
                    "internalType": "uint256"
                },
                {
                    "name": "lockExpiry",
                    "type": "uint256",
                    "internalType": "uint256"
                },
                {
                    "name": "depositTime",
                    "type": "uint256",
                    "internalType": "uint256"
                },
                {
                    "name": "voucherAmount",
                    "type": "uint256",
                    "internalType": "uint256"
                },
                {
                    "name": "status",
                    "type": "uint8",
                    "internalType": "enum ILVault.PositionStatus"
                }
            ],
            "stateMutability": "view"
        },
        {
            "type": "function",
            "name": "previewIL",
            "inputs": [
                {
                    "name": "positionId",
                    "type": "bytes32",
                    "internalType": "bytes32"
                }
            ],
            "outputs": [
                {
                    "name": "ilAmount",
                    "type": "uint256",
                    "internalType": "uint256"
                }
            ],
            "stateMutability": "view"
        },
        {
            "type": "function",
            "name": "recordPosition",
            "inputs": [
                {
                    "name": "lp",
                    "type": "address",
                    "internalType": "address"
                },
                {
                    "name": "protocol",
                    "type": "address",
                    "internalType": "address"
                },
                {
                    "name": "tokenA",
                    "type": "address",
                    "internalType": "address"
                },
                {
                    "name": "amountA",
                    "type": "uint256",
                    "internalType": "uint256"
                },
                {
                    "name": "amountB",
                    "type": "uint256",
                    "internalType": "uint256"
                },
                {
                    "name": "lockDuration",
                    "type": "uint256",
                    "internalType": "uint256"
                }
            ],
            "outputs": [
                {
                    "name": "positionId",
                    "type": "bytes32",
                    "internalType": "bytes32"
                }
            ],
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
            "name": "setAddresses",
            "inputs": [
                {
                    "name": "_ilVoucher",
                    "type": "address",
                    "internalType": "address"
                },
                {
                    "name": "_constantAMM",
                    "type": "address",
                    "internalType": "address"
                },
                {
                    "name": "_oracleAdapter",
                    "type": "address",
                    "internalType": "address"
                },
                {
                    "name": "_collateralManager",
                    "type": "address",
                    "internalType": "address"
                }
            ],
            "outputs": [],
            "stateMutability": "nonpayable"
        },
        {
            "type": "function",
            "name": "settleIL",
            "inputs": [
                {
                    "name": "positionId",
                    "type": "bytes32",
                    "internalType": "bytes32"
                }
            ],
            "outputs": [
                {
                    "name": "ilAmount",
                    "type": "uint256",
                    "internalType": "uint256"
                }
            ],
            "stateMutability": "nonpayable"
        },
        {
            "type": "event",
            "name": "AddressesSet",
            "inputs": [
                {
                    "name": "ilVoucher",
                    "type": "address",
                    "indexed": false,
                    "internalType": "address"
                },
                {
                    "name": "constantAMM",
                    "type": "address",
                    "indexed": false,
                    "internalType": "address"
                },
                {
                    "name": "oracleAdapter",
                    "type": "address",
                    "indexed": false,
                    "internalType": "address"
                },
                {
                    "name": "collateralManager",
                    "type": "address",
                    "indexed": false,
                    "internalType": "address"
                }
            ],
            "anonymous": false
        },
        {
            "type": "event",
            "name": "ILSettled",
            "inputs": [
                {
                    "name": "positionId",
                    "type": "bytes32",
                    "indexed": true,
                    "internalType": "bytes32"
                },
                {
                    "name": "lp",
                    "type": "address",
                    "indexed": true,
                    "internalType": "address"
                },
                {
                    "name": "protocol",
                    "type": "address",
                    "indexed": true,
                    "internalType": "address"
                },
                {
                    "name": "ilAmount",
                    "type": "uint256",
                    "indexed": false,
                    "internalType": "uint256"
                },
                {
                    "name": "settled",
                    "type": "bool",
                    "indexed": false,
                    "internalType": "bool"
                }
            ],
            "anonymous": false
        },
        {
            "type": "event",
            "name": "PositionRecorded",
            "inputs": [
                {
                    "name": "positionId",
                    "type": "bytes32",
                    "indexed": true,
                    "internalType": "bytes32"
                },
                {
                    "name": "lp",
                    "type": "address",
                    "indexed": true,
                    "internalType": "address"
                },
                {
                    "name": "protocol",
                    "type": "address",
                    "indexed": true,
                    "internalType": "address"
                },
                {
                    "name": "amountA",
                    "type": "uint256",
                    "indexed": false,
                    "internalType": "uint256"
                },
                {
                    "name": "amountB",
                    "type": "uint256",
                    "indexed": false,
                    "internalType": "uint256"
                },
                {
                    "name": "entryPrice",
                    "type": "uint256",
                    "indexed": false,
                    "internalType": "uint256"
                },
                {
                    "name": "lockExpiry",
                    "type": "uint256",
                    "indexed": false,
                    "internalType": "uint256"
                }
            ],
            "anonymous": false
        },
        {
            "type": "error",
            "name": "InsufficientCollateral",
            "inputs": []
        },
        {
            "type": "error",
            "name": "LockNotExpired",
            "inputs": []
        },
        {
            "type": "error",
            "name": "NotInitialized",
            "inputs": []
        },
        {
            "type": "error",
            "name": "NotRouter",
            "inputs": []
        },
        {
            "type": "error",
            "name": "PositionAlreadySettled",
            "inputs": []
        },
        {
            "type": "error",
            "name": "PositionNotFound",
            "inputs": []
        },
        {
            "type": "error",
            "name": "ProtocolNotRegistered",
            "inputs": []
        },
        {
            "type": "error",
            "name": "ZeroAmount",
            "inputs": []
        },
        {
            "type": "error",
            "name": "ZeroPriceFromOracle",
            "inputs": []
        }
    ] as const;
