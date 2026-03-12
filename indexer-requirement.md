# Indexer Requirements - Conduir Protocol

Dokumen ini merinci kebutuhan teknis untuk membangun indexer menggunakan [Ponder](https://ponder.sh/) untuk Conduir Protocol. Indexer ini bertujuan untuk menyediakan data yang efisien bagi frontend dan analytics.

## 1. Arsitektur Indexer

Indexer akan memantau event dari 4 kontrak utama:
1.  **Router**: Entry point utama.
2.  **ILVault**: Manajemen posisi dan kalkulasi IL.
3.  **CollateralManager**: Saldo collateral dan health ratio protocol.
4.  **ConstantAMM**: Aktivitas trading dan likuiditas (Dynamic child contracts).

## 2. Skema Entitas (Schema.ts)

### 2.1. Protocol
Menyimpan data protocol yang terdaftar untuk menanggung IL.
- `id`: `Address` (Alamat Protocol)
- `tier`: `Int` (1, 2, atau 3)
- `collateralBalance`: `BigInt` (Saldo saat ini)
- `matchedTVL`: `BigInt` (Total exposure yang dicover)
- `healthRatio`: `BigInt` (BPS)
- `totalILPaid`: `BigInt` (Akumulasi IL yang dibayar)
- `totalFeesPaid`: `BigInt` (Akumulasi fee ke Conduir)
- `registeredAt`: `Int` (Timestamp)

### 2.2. Pool
Menyimpan data pool AMM yang terdaftar.
- `id`: `String` (PoolId dari Router)
- `address`: `Address`
- `tokenA`: `Address`
- `tokenB`: `Address`
- `reserveA`: `BigInt`
- `reserveB`: `BigInt`
- `active`: `Boolean`
- `createdAt`: `Int`

### 2.3. Position
Menyimpan data posisi LP yang dilindungi IL.
- `id`: `String` (PositionId dari ILVault)
- `lp`: `Address`
- `protocol`: `Protocol` (Relationship)
- `pool`: `Pool` (Relationship)
- `amountA`: `BigInt`
- `amountB`: `BigInt`
- `entryPrice`: `BigInt`
- `lockExpiry`: `Int`
- `status`: `Enum` (`ACTIVE`, `SETTLED`, `EXPIRED`)
- `createdAt`: `Int`

### 2.4. Settlement
Log pembayaran IL atau expiry posisi.
- `id`: `String` (TransactionHash + Index)
- `position`: `Position` (Relationship)
- `ilPaid`: `BigInt`
- `wasSettled`: `Boolean` (True jika ada IL, False jika expired)
- `timestamp`: `Int`

### 2.5. Swap & Liquidity
Log aktivitas AMM untuk grafik harga/volume.
- `id`: `String`
- `pool`: `Pool` (Relationship)
- `type`: `Enum` (`ADD`, `REMOVE`, `SWAP`)
- `trader`: `Address`
- `amountIn`: `BigInt`
- `amountOut`: `BigInt`
- `timestamp`: `Int`

## 3. Event Handlers

| Contract | Event | Action |
| :--- | :--- | :--- |
| **Router** | `ProtocolRegistered` | Create `Protocol` entity. |
| **Router** | `PoolAdded` | Create `Pool` entity & start tracking new `ConstantAMM` address. |
| **Router** | `LPDeposited` | Create `Position` entity (Status: ACTIVE). |
| **Router** | `LPWithdrawn` | Update `Position` status via `ILSettled`. |
| **ILVault** | `PositionRecorded` | Link `positionId` dengan detail tambahan dari event ini. |
| **ILVault** | `ILSettled` | Create `Settlement` entity & Update `Position` status. |
| **CollateralManager** | `CollateralDeposited` | Update `Protocol.collateralBalance`. |
| **CollateralManager** | `CollateralDeducted` | Update `collateralBalance` & `totalILPaid`/`totalFeesPaid`. |
| **CollateralManager** | `MatchedTVLUpdated` | Update `Protocol.matchedTVL`. |
| **ConstantAMM** | `Swap` | Create `Trade` / `Swap` entity. |
| **ConstantAMM** | `LiquidityAdded/Removed` | Update `Pool.reserveA/B` & Create Activity entity. |

## 4. Hal-Hal Teknis Ponder

1.  **Dynamic Contract Addresses**:
    Ponder harus menggunakan fitur `factory` atau mendaftarkan alamat `ConstantAMM` secara dinamis saat event `PoolAdded` dari `Router` terpancar.
    ```typescript
    // ponder.config.ts snippet
    contracts: {
      ConstantAMM: {
        network: "mainnet",
        abi: ConstantAMMAbi,
        factory: {
          address: RouterAddress,
          event: RouterAbi.find(e => e.name === 'PoolAdded'),
          parameter: 'poolAddress',
        },
      },
    }
    ```

2.  **Indexing Block Range**:
    Sesuaikan `startBlock` dengan block deploy `Router` pertama kali untuk menghindari scanning block kosong.

3.  **BigInt Handling**:
    Gunakan `BigInt` untuk semua amount dan price (18 desimal) untuk menjaga akurasi perhitungan di frontend.

4.  **Relationships**:
    Gunakan Many-to-One relationship antara `Position` -> `Protocol` agar kita bisa menarik semua posisi milik protocol tertentu dengan mudah.

## 5. Keselarasan dengan Kontrak Saat Ini

-   **PoolId & PositionId**: Indexer WAJIB menggunakan `bytes32` (converted to hex string) sebagai ID utama untuk mempermudah cross-reference antara API indexer dan contract call (e.g., `getPosition(positionId)`).
-   **Status Enums**: Pastikan status di indexer (`ACTIVE`, `SETTLED`, `EXPIRED`) sama persis dengan `PositionStatus` di `ILVault.sol`.
-   **Matched TVL**: Indexer harus mendengarkan `MatchedTVLUpdated` dari `CollateralManager` sebagai sumber data terpercaya untuk exposure protocol.
