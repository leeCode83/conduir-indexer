import { ponder } from "ponder:registry";
import { protocol, pool, position, pendingDeposit } from "ponder:schema";
import { eq, and } from "ponder";

/**
 * Router Event Handlers
 *
 * Router adalah entry point utama Conduir Protocol.
 * Semua registrasi protocol, pool, dan aktivitas LP dimulai dari sini.
 */

// ─── ProtocolRegistered ───────────────────────────────────────────────────────
// Dipancarkan saat protocol mendaftar ke Conduir untuk mendapatkan perlindungan IL.
// Membuat entity Protocol baru dengan saldo awal nol.

ponder.on("Router:ProtocolRegistered", async ({ event, context }) => {
  const { protocol: protocolAddress, tier } = event.args;

  await context.db.insert(protocol).values({
    id: protocolAddress,
    tier: Number(tier),
    collateralBalance: 0n,
    matchedTVL: 0n,
    healthRatio: 0n,
    totalILPaid: 0n,
    totalFeesPaid: 0n,
    registeredAt: Number(event.block.timestamp),
  });
});

// ─── PoolAdded ────────────────────────────────────────────────────────────────
// Dipancarkan saat pool ConstantAMM baru didaftarkan ke Router.
// Membuat entity Pool dan secara otomatis men-trigger Ponder untuk mulai
// men-track kontrak ConstantAMM di alamat `poolAddress` (via factory config).

ponder.on("Router:PoolAdded", async ({ event, context }) => {
  const { poolId, poolAddress, tokenA, tokenB } = event.args;

  await context.db.insert(pool).values({
    id: poolId, // bytes32 as hex string
    address: poolAddress,
    tokenA,
    tokenB,
    reserveA: 0n,
    reserveB: 0n,
    active: true,
    createdAt: Number(event.block.timestamp),
  });
});

// ─── LPDeposited ─────────────────────────────────────────────────────────────
// Dipancarkan saat LP mendepositkan likuiditas.
// Karena event ini di Router tidak lagi membawa positionId, kita menyimpan
// poolId ke tabel pending_deposit untuk diambil oleh ILVault:PositionRecorded.

ponder.on("Router:LPDeposited", async ({ event, context }) => {
  const { lp, poolId } = event.args;

  const id = `${event.transaction.hash}-${lp}`;

  await context.db.insert(pendingDeposit).values({
    id,
    poolId,
  });
});

// ─── LPWithdrawn ─────────────────────────────────────────────────────────────
// Dipancarkan saat LP menarik likuiditasnya.
// Karena positionId tidak ada di event, kita mencari posisi ACTIVE yang cocok.

ponder.on("Router:LPWithdrawn", async ({ event, context }) => {
  const { lp, poolId, protocol: protocolAddress } = event.args;

  // Cari posisi ACTIVE milik LP ini di pool & protocol ini
  const activePositions = await context.db.sql
    .select()
    .from(position)
    .where(
      and(
        eq(position.lp, lp),
        eq(position.poolId, poolId),
        eq(position.protocolId, protocolAddress),
        eq(position.status, "ACTIVE")
      )
    );

  for (const pos of activePositions) {
    await context.db
      .update(position, { id: pos.id })
      .set({
        status: "EXPIRED", // Akan di-override jd SETTLED jika ada ILSettled
      });
  }
});
