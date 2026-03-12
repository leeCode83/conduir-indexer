import { ponder } from "ponder:registry";
import { activity, pool } from "ponder:schema";
import { eq } from "ponder";

/**
 * ConstantAMM Event Handlers
 *
 * ConstantAMM adalah kontrak pool AMM yang di-deploy secara dinamis.
 * Ponder men-track setiap instance baru secara otomatis via konfigurasi factory
 * di ponder.config.ts (berdasarkan event `PoolAdded` dari Router).
 *
 * `event.log.address` berisi alamat instance ConstantAMM yang spesifik,
 * namun kita butuh poolId untuk relasi ke tabel pool.
 * Karena event AMM tidak emit poolId, kita perlu lookup tabel pool berdasarkan address.
 */

// Helper: cari poolId berdasarkan alamat kontrak AMM
async function findPoolIdByAddress(
  db: any,
  ammAddress: `0x${string}`
): Promise<string | null> {
  const result = await db.sql
    .select({ id: pool.id })
    .from(pool)
    .where(eq(pool.address, ammAddress))
    .limit(1);

  return result[0]?.id ?? null;
}

// ─── Swap ─────────────────────────────────────────────────────────────────────
// Dipancarkan saat ada transaksi swap di pool.
// Mencatat log swap sebagai activity dengan type SWAP.

ponder.on("ConstantAMM:Swap", async ({ event, context }) => {
  const { trader, amountIn, amountOut } = event.args;

  const poolId = await findPoolIdByAddress(
    context.db,
    event.log.address as `0x${string}`
  );

  if (!poolId) {
    console.warn(
      `[ConstantAMM:Swap] Pool tidak ditemukan untuk address ${event.log.address}`
    );
    return;
  }

  const activityId = `${event.transaction.hash}-${event.log.logIndex}`;

  await context.db.insert(activity).values({
    id: activityId,
    poolId,
    type: "SWAP",
    trader,
    amountIn,
    amountOut,
    timestamp: Number(event.block.timestamp),
  });
});

// ─── LiquidityAdded ──────────────────────────────────────────────────────────
// Dipancarkan saat liquidity provider menambah likuiditas ke pool.
// Mencatat log sebagai activity ADD dan mengupdate reserve pool.

ponder.on("ConstantAMM:LiquidityAdded", async ({ event, context }) => {
  const { lp, amountA, amountB } = event.args;

  const poolId = await findPoolIdByAddress(
    context.db,
    event.log.address as `0x${string}`
  );

  if (!poolId) {
    console.warn(
      `[ConstantAMM:LiquidityAdded] Pool tidak ditemukan untuk address ${event.log.address}`
    );
    return;
  }

  const activityId = `${event.transaction.hash}-${event.log.logIndex}`;

  // Insert log activity
  await context.db.insert(activity).values({
    id: activityId,
    poolId,
    type: "ADD",
    trader: lp,
    amountIn: amountA + amountB, // Total likuiditas yang ditambahkan
    amountOut: 0n,
    timestamp: Number(event.block.timestamp),
  });

  // Update reserve pool
  await context.db
    .update(pool, { id: poolId })
    .set((row) => ({
      reserveA: row.reserveA + amountA,
      reserveB: row.reserveB + amountB,
    }));
});

// ─── LiquidityRemoved ────────────────────────────────────────────────────────
// Dipancarkan saat liquidity provider menarik likuiditasnya dari pool.
// Mencatat log sebagai activity REMOVE dan mengupdate reserve pool.

ponder.on("ConstantAMM:LiquidityRemoved", async ({ event, context }) => {
  const { lp, amountA, amountB } = event.args;

  const poolId = await findPoolIdByAddress(
    context.db,
    event.log.address as `0x${string}`
  );

  if (!poolId) {
    console.warn(
      `[ConstantAMM:LiquidityRemoved] Pool tidak ditemukan untuk address ${event.log.address}`
    );
    return;
  }

  const activityId = `${event.transaction.hash}-${event.log.logIndex}`;

  // Insert log activity
  await context.db.insert(activity).values({
    id: activityId,
    poolId,
    type: "REMOVE",
    trader: lp,
    amountIn: 0n,
    amountOut: amountA + amountB, // Total likuiditas yang ditarik
    timestamp: Number(event.block.timestamp),
  });

  // Update reserve pool (kurangi, pastikan tidak negatif)
  await context.db
    .update(pool, { id: poolId })
    .set((row) => ({
      reserveA: row.reserveA >= amountA ? row.reserveA - amountA : 0n,
      reserveB: row.reserveB >= amountB ? row.reserveB - amountB : 0n,
    }));
});
