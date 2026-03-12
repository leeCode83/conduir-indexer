/**
 * Router ABI — Conduir Protocol
 *
 * Placeholder: Ganti isi array ini dengan ABI lengkap dari hasil compile kontrak.
 * Pastikan semua event di bawah ini ada dan signature-nya cocok dengan kontrak asli.
 */
export const RouterAbi = [
        {
            "type": "constructor",
            "inputs": [
                {
                    "name": "initialOwner",
                    "type": "address",
                    "internalType": "address"
                },
                {
                    "name": "_treasury",
                    "type": "address",
                    "internalType": "address"
                },
                {
                    "name": "_listingFeeToken",
                    "type": "address",
                    "internalType": "address"
                },
                {
                    "name": "_listingFeeAmount",
                    "type": "uint256",
                    "internalType": "uint256"
                },
                {
                    "name": "_monthlyFeeAmount",
                    "type": "uint256",
                    "internalType": "uint256"
                }
            ],
            "stateMutability": "nonpayable"
        },
        {
            "type": "function",
            "name": "FEE_EPOCH_DURATION",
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
            "name": "MAX_LOCK_DURATION",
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
            "name": "MIN_HEALTH_RATIO",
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
            "name": "MIN_LOCK_DURATION",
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
            "name": "VOLATILITY_TIER2_THRESHOLD",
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
            "name": "VOLATILITY_TIER3_THRESHOLD",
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
            "name": "addPool",
            "inputs": [
                {
                    "name": "poolAddress",
                    "type": "address",
                    "internalType": "address"
                },
                {
                    "name": "tokenA",
                    "type": "address",
                    "internalType": "address"
                },
                {
                    "name": "tokenB",
                    "type": "address",
                    "internalType": "address"
                }
            ],
            "outputs": [
                {
                    "name": "poolId",
                    "type": "bytes32",
                    "internalType": "bytes32"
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
            "name": "collectAccruedFee",
            "inputs": [
                {
                    "name": "protocol",
                    "type": "address",
                    "internalType": "address"
                }
            ],
            "outputs": [],
            "stateMutability": "nonpayable"
        },
        {
            "type": "function",
            "name": "computePoolId",
            "inputs": [
                {
                    "name": "tokenA",
                    "type": "address",
                    "internalType": "address"
                },
                {
                    "name": "tokenB",
                    "type": "address",
                    "internalType": "address"
                }
            ],
            "outputs": [
                {
                    "name": "poolId",
                    "type": "bytes32",
                    "internalType": "bytes32"
                }
            ],
            "stateMutability": "pure"
        },
        {
            "type": "function",
            "name": "dependenciesSet",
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
            "name": "deposit",
            "inputs": [
                {
                    "name": "poolId",
                    "type": "bytes32",
                    "internalType": "bytes32"
                },
                {
                    "name": "protocol",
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
            "outputs": [],
            "stateMutability": "nonpayable"
        },
        {
            "type": "function",
            "name": "getLPPositions",
            "inputs": [
                {
                    "name": "lp",
                    "type": "address",
                    "internalType": "address"
                }
            ],
            "outputs": [
                {
                    "name": "",
                    "type": "tuple[]",
                    "internalType": "struct Router.LPPosition[]",
                    "components": [
                        {
                            "name": "positionId",
                            "type": "bytes32",
                            "internalType": "bytes32"
                        },
                        {
                            "name": "poolId",
                            "type": "bytes32",
                            "internalType": "bytes32"
                        },
                        {
                            "name": "protocol",
                            "type": "address",
                            "internalType": "address"
                        },
                        {
                            "name": "lockExpiry",
                            "type": "uint256",
                            "internalType": "uint256"
                        },
                        {
                            "name": "active",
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
            "name": "getPool",
            "inputs": [
                {
                    "name": "poolId",
                    "type": "bytes32",
                    "internalType": "bytes32"
                }
            ],
            "outputs": [
                {
                    "name": "",
                    "type": "tuple",
                    "internalType": "struct Router.PoolInfo",
                    "components": [
                        {
                            "name": "poolAddress",
                            "type": "address",
                            "internalType": "address"
                        },
                        {
                            "name": "tokenA",
                            "type": "address",
                            "internalType": "address"
                        },
                        {
                            "name": "tokenB",
                            "type": "address",
                            "internalType": "address"
                        },
                        {
                            "name": "active",
                            "type": "bool",
                            "internalType": "bool"
                        },
                        {
                            "name": "addedAt",
                            "type": "uint256",
                            "internalType": "uint256"
                        }
                    ]
                }
            ],
            "stateMutability": "view"
        },
        {
            "type": "function",
            "name": "getProtocol",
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
                    "internalType": "struct Router.ProtocolData",
                    "components": [
                        {
                            "name": "protocolAddress",
                            "type": "address",
                            "internalType": "address"
                        },
                        {
                            "name": "defaultPoolId",
                            "type": "bytes32",
                            "internalType": "bytes32"
                        },
                        {
                            "name": "tier",
                            "type": "uint8",
                            "internalType": "enum Router.ProtocolTier"
                        },
                        {
                            "name": "collateralAmount",
                            "type": "uint256",
                            "internalType": "uint256"
                        },
                        {
                            "name": "lastFeeEpoch",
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
                    "internalType": "contract IILVault"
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
            "name": "listingFeeAmount",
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
            "name": "listingFeeToken",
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
            "name": "lpPositions",
            "inputs": [
                {
                    "name": "",
                    "type": "address",
                    "internalType": "address"
                },
                {
                    "name": "",
                    "type": "uint256",
                    "internalType": "uint256"
                }
            ],
            "outputs": [
                {
                    "name": "positionId",
                    "type": "bytes32",
                    "internalType": "bytes32"
                },
                {
                    "name": "poolId",
                    "type": "bytes32",
                    "internalType": "bytes32"
                },
                {
                    "name": "protocol",
                    "type": "address",
                    "internalType": "address"
                },
                {
                    "name": "lockExpiry",
                    "type": "uint256",
                    "internalType": "uint256"
                },
                {
                    "name": "active",
                    "type": "bool",
                    "internalType": "bool"
                }
            ],
            "stateMutability": "view"
        },
        {
            "type": "function",
            "name": "monthlyFeeAmount",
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
            "name": "owner",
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
            "name": "pause",
            "inputs": [],
            "outputs": [],
            "stateMutability": "nonpayable"
        },
        {
            "type": "function",
            "name": "paused",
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
            "name": "pools",
            "inputs": [
                {
                    "name": "",
                    "type": "bytes32",
                    "internalType": "bytes32"
                }
            ],
            "outputs": [
                {
                    "name": "poolAddress",
                    "type": "address",
                    "internalType": "address"
                },
                {
                    "name": "tokenA",
                    "type": "address",
                    "internalType": "address"
                },
                {
                    "name": "tokenB",
                    "type": "address",
                    "internalType": "address"
                },
                {
                    "name": "active",
                    "type": "bool",
                    "internalType": "bool"
                },
                {
                    "name": "addedAt",
                    "type": "uint256",
                    "internalType": "uint256"
                }
            ],
            "stateMutability": "view"
        },
        {
            "type": "function",
            "name": "protocols",
            "inputs": [
                {
                    "name": "",
                    "type": "address",
                    "internalType": "address"
                }
            ],
            "outputs": [
                {
                    "name": "protocolAddress",
                    "type": "address",
                    "internalType": "address"
                },
                {
                    "name": "defaultPoolId",
                    "type": "bytes32",
                    "internalType": "bytes32"
                },
                {
                    "name": "tier",
                    "type": "uint8",
                    "internalType": "enum Router.ProtocolTier"
                },
                {
                    "name": "collateralAmount",
                    "type": "uint256",
                    "internalType": "uint256"
                },
                {
                    "name": "lastFeeEpoch",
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
            "name": "reactivatePool",
            "inputs": [
                {
                    "name": "poolId",
                    "type": "bytes32",
                    "internalType": "bytes32"
                }
            ],
            "outputs": [],
            "stateMutability": "nonpayable"
        },
        {
            "type": "function",
            "name": "registerProtocol",
            "inputs": [
                {
                    "name": "poolId",
                    "type": "bytes32",
                    "internalType": "bytes32"
                },
                {
                    "name": "initialCollateral",
                    "type": "uint256",
                    "internalType": "uint256"
                }
            ],
            "outputs": [],
            "stateMutability": "nonpayable"
        },
        {
            "type": "function",
            "name": "removePool",
            "inputs": [
                {
                    "name": "poolId",
                    "type": "bytes32",
                    "internalType": "bytes32"
                }
            ],
            "outputs": [],
            "stateMutability": "nonpayable"
        },
        {
            "type": "function",
            "name": "renounceOwnership",
            "inputs": [],
            "outputs": [],
            "stateMutability": "nonpayable"
        },
        {
            "type": "function",
            "name": "replacePool",
            "inputs": [
                {
                    "name": "poolId",
                    "type": "bytes32",
                    "internalType": "bytes32"
                },
                {
                    "name": "newPoolAddress",
                    "type": "address",
                    "internalType": "address"
                }
            ],
            "outputs": [],
            "stateMutability": "nonpayable"
        },
        {
            "type": "function",
            "name": "setCoreDependencies",
            "inputs": [
                {
                    "name": "_ilVault",
                    "type": "address",
                    "internalType": "address"
                },
                {
                    "name": "_collateralManager",
                    "type": "address",
                    "internalType": "address"
                },
                {
                    "name": "_oracleAdapter",
                    "type": "address",
                    "internalType": "address"
                }
            ],
            "outputs": [],
            "stateMutability": "nonpayable"
        },
        {
            "type": "function",
            "name": "setListingFeeAmount",
            "inputs": [
                {
                    "name": "_amount",
                    "type": "uint256",
                    "internalType": "uint256"
                }
            ],
            "outputs": [],
            "stateMutability": "nonpayable"
        },
        {
            "type": "function",
            "name": "setMonthlyFeeAmount",
            "inputs": [
                {
                    "name": "_amount",
                    "type": "uint256",
                    "internalType": "uint256"
                }
            ],
            "outputs": [],
            "stateMutability": "nonpayable"
        },
        {
            "type": "function",
            "name": "setTreasury",
            "inputs": [
                {
                    "name": "_treasury",
                    "type": "address",
                    "internalType": "address"
                }
            ],
            "outputs": [],
            "stateMutability": "nonpayable"
        },
        {
            "type": "function",
            "name": "transferOwnership",
            "inputs": [
                {
                    "name": "newOwner",
                    "type": "address",
                    "internalType": "address"
                }
            ],
            "outputs": [],
            "stateMutability": "nonpayable"
        },
        {
            "type": "function",
            "name": "treasury",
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
            "name": "unpause",
            "inputs": [],
            "outputs": [],
            "stateMutability": "nonpayable"
        },
        {
            "type": "function",
            "name": "withdraw",
            "inputs": [
                {
                    "name": "positionIndex",
                    "type": "uint256",
                    "internalType": "uint256"
                },
                {
                    "name": "lpAmount",
                    "type": "uint256",
                    "internalType": "uint256"
                }
            ],
            "outputs": [],
            "stateMutability": "nonpayable"
        },
        {
            "type": "event",
            "name": "CoreDependenciesSet",
            "inputs": [
                {
                    "name": "ilVault",
                    "type": "address",
                    "indexed": false,
                    "internalType": "address"
                },
                {
                    "name": "collateralManager",
                    "type": "address",
                    "indexed": false,
                    "internalType": "address"
                },
                {
                    "name": "oracleAdapter",
                    "type": "address",
                    "indexed": false,
                    "internalType": "address"
                }
            ],
            "anonymous": false
        },
        {
            "type": "event",
            "name": "FeeCollected",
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
                    "name": "epoch",
                    "type": "uint256",
                    "indexed": false,
                    "internalType": "uint256"
                }
            ],
            "anonymous": false
        },
        {
            "type": "event",
            "name": "LPDeposited",
            "inputs": [
                {
                    "name": "lp",
                    "type": "address",
                    "indexed": true,
                    "internalType": "address"
                },
                {
                    "name": "poolId",
                    "type": "bytes32",
                    "indexed": true,
                    "internalType": "bytes32"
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
                    "name": "lockExpiry",
                    "type": "uint256",
                    "indexed": false,
                    "internalType": "uint256"
                }
            ],
            "anonymous": false
        },
        {
            "type": "event",
            "name": "LPWithdrawn",
            "inputs": [
                {
                    "name": "lp",
                    "type": "address",
                    "indexed": true,
                    "internalType": "address"
                },
                {
                    "name": "poolId",
                    "type": "bytes32",
                    "indexed": true,
                    "internalType": "bytes32"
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
                    "name": "ilPaid",
                    "type": "uint256",
                    "indexed": false,
                    "internalType": "uint256"
                }
            ],
            "anonymous": false
        },
        {
            "type": "event",
            "name": "OwnershipTransferred",
            "inputs": [
                {
                    "name": "previousOwner",
                    "type": "address",
                    "indexed": true,
                    "internalType": "address"
                },
                {
                    "name": "newOwner",
                    "type": "address",
                    "indexed": true,
                    "internalType": "address"
                }
            ],
            "anonymous": false
        },
        {
            "type": "event",
            "name": "Paused",
            "inputs": [
                {
                    "name": "account",
                    "type": "address",
                    "indexed": false,
                    "internalType": "address"
                }
            ],
            "anonymous": false
        },
        {
            "type": "event",
            "name": "PoolAdded",
            "inputs": [
                {
                    "name": "poolId",
                    "type": "bytes32",
                    "indexed": true,
                    "internalType": "bytes32"
                },
                {
                    "name": "poolAddress",
                    "type": "address",
                    "indexed": true,
                    "internalType": "address"
                },
                {
                    "name": "tokenA",
                    "type": "address",
                    "indexed": false,
                    "internalType": "address"
                },
                {
                    "name": "tokenB",
                    "type": "address",
                    "indexed": false,
                    "internalType": "address"
                }
            ],
            "anonymous": false
        },
        {
            "type": "event",
            "name": "PoolReactivated",
            "inputs": [
                {
                    "name": "poolId",
                    "type": "bytes32",
                    "indexed": true,
                    "internalType": "bytes32"
                },
                {
                    "name": "poolAddress",
                    "type": "address",
                    "indexed": true,
                    "internalType": "address"
                }
            ],
            "anonymous": false
        },
        {
            "type": "event",
            "name": "PoolRemoved",
            "inputs": [
                {
                    "name": "poolId",
                    "type": "bytes32",
                    "indexed": true,
                    "internalType": "bytes32"
                },
                {
                    "name": "poolAddress",
                    "type": "address",
                    "indexed": true,
                    "internalType": "address"
                }
            ],
            "anonymous": false
        },
        {
            "type": "event",
            "name": "PoolReplaced",
            "inputs": [
                {
                    "name": "poolId",
                    "type": "bytes32",
                    "indexed": true,
                    "internalType": "bytes32"
                },
                {
                    "name": "oldPoolAddress",
                    "type": "address",
                    "indexed": true,
                    "internalType": "address"
                },
                {
                    "name": "newPoolAddress",
                    "type": "address",
                    "indexed": true,
                    "internalType": "address"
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
                    "name": "tier",
                    "type": "uint8",
                    "indexed": false,
                    "internalType": "enum Router.ProtocolTier"
                },
                {
                    "name": "collateralAmount",
                    "type": "uint256",
                    "indexed": false,
                    "internalType": "uint256"
                }
            ],
            "anonymous": false
        },
        {
            "type": "event",
            "name": "Unpaused",
            "inputs": [
                {
                    "name": "account",
                    "type": "address",
                    "indexed": false,
                    "internalType": "address"
                }
            ],
            "anonymous": false
        },
        {
            "type": "error",
            "name": "ContractPaused",
            "inputs": []
        },
        {
            "type": "error",
            "name": "DependenciesNotSet",
            "inputs": []
        },
        {
            "type": "error",
            "name": "EnforcedPause",
            "inputs": []
        },
        {
            "type": "error",
            "name": "EpochNotOver",
            "inputs": []
        },
        {
            "type": "error",
            "name": "ExpectedPause",
            "inputs": []
        },
        {
            "type": "error",
            "name": "InsufficientCollateralHealth",
            "inputs": []
        },
        {
            "type": "error",
            "name": "InvalidLockDuration",
            "inputs": []
        },
        {
            "type": "error",
            "name": "ListingFeeNotMet",
            "inputs": []
        },
        {
            "type": "error",
            "name": "LockPeriodNotOver",
            "inputs": []
        },
        {
            "type": "error",
            "name": "OwnableInvalidOwner",
            "inputs": [
                {
                    "name": "owner",
                    "type": "address",
                    "internalType": "address"
                }
            ]
        },
        {
            "type": "error",
            "name": "OwnableUnauthorizedAccount",
            "inputs": [
                {
                    "name": "account",
                    "type": "address",
                    "internalType": "address"
                }
            ]
        },
        {
            "type": "error",
            "name": "PoolAlreadyRegistered",
            "inputs": []
        },
        {
            "type": "error",
            "name": "PoolNotActive",
            "inputs": []
        },
        {
            "type": "error",
            "name": "PoolNotFound",
            "inputs": []
        },
        {
            "type": "error",
            "name": "PositionNotFound",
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
            "name": "ReentrancyGuardReentrantCall",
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
            "name": "ZeroAddress",
            "inputs": []
        }
    ] as const;
