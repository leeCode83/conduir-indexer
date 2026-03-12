import { ponder } from "ponder:registry";
import { position, settlement, pendingDeposit } from "ponder:schema";
import { eq } from "ponder";

/**
 * ILVault Event Handlers
 *
 * ILVault menyimpan dan menghitung posisi IL milik LP.
 * Kontrak ini bertanggung jawab untuk mencatat detail teknis posisi
 * (entry price) dan menyelesaikan pembayaran IL ketika posisi ditutup.
 */

// ─── PositionRecorded ─────────────────────────────────────────────────────────
// Dipancarkan setelah Router:LPDeposited.
// Di sini kita membuat record Position karena kita baru mendapatkan positionId.
// Kita mengambil poolId dari tabel pending_deposit yang diisi oleh Router.

ponder.on("ILVault:PositionRecorded", async ({ event, context }) => {
  const { positionId, lp, protocol: protocolAddress, amountA, amountB, entryPrice, lockExpiry } = event.args;

  // Ambil poolId dari pending_deposit menggunakan PK lookup
  const pendingId = `${event.transaction.hash}-${lp}`;
  const pending = await context.db.find(pendingDeposit, { id: pendingId });

  const poolId = pending?.poolId;

  // Buat posisi
  await context.db.insert(position).values({
    id: positionId,
    lp,
    protocolId: protocolAddress,
    poolId, // Bisa undefined jika tidak ditemukan, schema membolehkan null
    amountA,
    amountB,
    entryPrice,
    lockExpiry: Number(lockExpiry),
    status: "ACTIVE",
    createdAt: Number(event.block.timestamp),
  });

  // Cleanup pending deposit
  if (poolId) {
    await context.db.delete(pendingDeposit, { id: pendingId });
  }
});

// ─── ILSettled ────────────────────────────────────────────────────────────────
// Dipancarkan saat posisi LP diselesaikan.
// - settled = true → ada IL yang dibayar → status SETTLED
// - settled = false → posisi expired tanpa IL → status EXPIRED

ponder.on("ILVault:ILSettled", async ({ event, context }) => {
  const { positionId, ilAmount, settled } = event.args;

  // Buat log settlement
  const settlementId = `${event.transaction.hash}-${event.log.logIndex}`;

  await context.db.insert(settlement).values({
    id: settlementId,
    positionId: positionId,
    ilPaid: ilAmount,
    settled,
    timestamp: Number(event.block.timestamp),
  });

  // Update status posisi berdasarkan hasil settlement
  await context.db
    .update(position, { id: positionId })
    .set({
      status: settled ? "SETTLED" : "EXPIRED",
    });
});
