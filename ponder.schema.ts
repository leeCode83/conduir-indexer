import { onchainEnum, onchainTable, relations } from "ponder";

// ─── Enums ──────────────────────────────────────────────────────────────────

export const positionStatus = onchainEnum("position_status", [
  "ACTIVE",
  "SETTLED",
  "EXPIRED",
]);

export const activityType = onchainEnum("activity_type", [
  "ADD",
  "REMOVE",
  "SWAP",
]);

// ─── Tables ─────────────────────────────────────────────────────────────────

/**
 * Protocol — data protocol yang terdaftar untuk menanggung IL.
 * Primary key: alamat kontrak protocol (hex string).
 */
export const protocol = onchainTable("protocol", (t) => ({
  id: t.hex().primaryKey(), // Alamat protocol
  tier: t.integer().notNull(),
  collateralBalance: t.bigint().notNull().default(0n),
  matchedTVL: t.bigint().notNull().default(0n),
  healthRatio: t.bigint().notNull().default(0n), // dalam BPS
  totalILPaid: t.bigint().notNull().default(0n),
  totalFeesPaid: t.bigint().notNull().default(0n),
  registeredAt: t.integer().notNull(),
}));

/**
 * Pool — data pool AMM yang terdaftar di Router.
 * Primary key: poolId bytes32 (disimpan sebagai hex string).
 */
export const pool = onchainTable("pool", (t) => ({
  id: t.text().primaryKey(), // bytes32 poolId sebagai hex string
  address: t.hex().notNull(),
  tokenA: t.hex().notNull(),
  tokenB: t.hex().notNull(),
  reserveA: t.bigint().notNull().default(0n),
  reserveB: t.bigint().notNull().default(0n),
  active: t.boolean().notNull().default(true),
  createdAt: t.integer().notNull(),
}));

/**
 * Position — posisi LP yang dilindungi IL.
 * Primary key: positionId bytes32 (disimpan sebagai hex string).
 */
export const position = onchainTable("position", (t) => ({
  id: t.text().primaryKey(), // bytes32 positionId sebagai hex string
  lp: t.hex().notNull(),
  protocolId: t.hex().notNull(), // FK -> protocol.id
  poolId: t.text(), // FK -> pool.id (nullable karena event PositionRecorded tidak punya poolId)
  amountA: t.bigint().notNull(),
  amountB: t.bigint().notNull(),
  entryPrice: t.bigint().notNull().default(0n), // diisi saat ILVault:PositionRecorded
  lockExpiry: t.integer().notNull(),
  status: positionStatus("status").notNull().default("ACTIVE"),
  createdAt: t.integer().notNull(),
}));

/**
 * Settlement — log pembayaran IL atau expiry posisi.
 * Primary key: txHash + "-" + logIndex
 */
export const settlement = onchainTable("settlement", (t) => ({
  id: t.text().primaryKey(), // `${txHash}-${logIndex}`
  positionId: t.text().notNull(), // FK -> position.id
  ilPaid: t.bigint().notNull(),
  settled: t.boolean().notNull(), // true = ada IL dibayar, false = expired
  timestamp: t.integer().notNull(),
}));

/**
 * Activity — log aktivitas AMM (Swap, Add/Remove Liquidity) untuk grafik.
 * Primary key: txHash + "-" + logIndex
 */
export const activity = onchainTable("activity", (t) => ({
  id: t.text().primaryKey(), // `${txHash}-${logIndex}`
  poolId: t.text().notNull(), // FK -> pool.id
  type: activityType("type").notNull(),
  trader: t.hex().notNull(), // address trader / liquidity provider
  amountIn: t.bigint().notNull(),
  amountOut: t.bigint().notNull(),
  timestamp: t.integer().notNull(),
}));

/**
 * PendingDeposit — Tabel pembantu untuk memindahkan poolId dari event Router ke ILVault.
 */
export const pendingDeposit = onchainTable("pending_deposit", (t) => ({
  id: t.text().primaryKey(), // `${txHash}-${lpAddress}`
  poolId: t.text().notNull(),
}));

// ─── Relations ───────────────────────────────────────────────────────────────

export const protocolRelations = relations(protocol, ({ many }) => ({
  positions: many(position),
}));

export const poolRelations = relations(pool, ({ many }) => ({
  positions: many(position),
  activities: many(activity),
}));

export const positionRelations = relations(position, ({ one, many }) => ({
  protocol: one(protocol, {
    fields: [position.protocolId],
    references: [protocol.id],
  }),
  pool: one(pool, {
    fields: [position.poolId],
    references: [pool.id],
  }),
  settlements: many(settlement),
}));

export const settlementRelations = relations(settlement, ({ one }) => ({
  position: one(position, {
    fields: [settlement.positionId],
    references: [position.id],
  }),
}));

export const activityRelations = relations(activity, ({ one }) => ({
  pool: one(pool, {
    fields: [activity.poolId],
    references: [pool.id],
  }),
}));
