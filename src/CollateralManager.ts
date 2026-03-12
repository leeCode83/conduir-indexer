import { ponder } from "ponder:registry";
import { protocol } from "ponder:schema";

/**
 * CollateralManager Event Handlers
 *
 * CollateralManager mengelola saldo collateral yang disetor oleh protocol
 * sebagai jaminan untuk menanggung IL. Semua perubahan saldo dan TVL
 * yang terekspos direkam di sini.
 */

// ─── CollateralDeposited ──────────────────────────────────────────────────────
// Dipancarkan saat protocol menyetor collateral tambahan.
// Menambahkan jumlah deposit ke collateralBalance saat ini.

ponder.on(
  "CollateralManager:CollateralDeposited",
  async ({ event, context }) => {
    const { protocol: protocolAddress, amount } = event.args;

    await context.db
      .update(protocol, { id: protocolAddress })
      .set((row) => ({
        collateralBalance: row.collateralBalance + amount,
      }));
  }
);

// ─── CollateralDeducted ───────────────────────────────────────────────────────
// Dipancarkan saat collateral protocol dikurangi.
// - reason: 0 (IL_PAYMENT) atau 1 (PLATFORM_FEE)
// Mengupdate collateralBalance dan log pembayaran IL/Fee.

ponder.on(
  "CollateralManager:CollateralDeducted",
  async ({ event, context }) => {
    const { protocol: protocolAddress, reason, amount } = event.args;

    // Asumsi: 0 = IL, 1 = FEE (Cek enum CollateralManager.DeductReason)
    const ilPaid = reason === 0 ? amount : 0n;
    const feePaid = reason === 1 ? amount : 0n;

    await context.db
      .update(protocol, { id: protocolAddress })
      .set((row) => ({
        collateralBalance: row.collateralBalance - amount,
        totalILPaid: row.totalILPaid + ilPaid,
        totalFeesPaid: row.totalFeesPaid + feePaid,
      }));
  }
);

// ─── MatchedTVLUpdated ────────────────────────────────────────────────────────
// Dipancarkan saat total exposure (TVL yang dilindungi) protocol berubah.
// Ini adalah sumber data terpercaya untuk matchedTVL — selalu gunakan
// nilai dari event ini, bukan kalkulasi manual di indexer.

ponder.on(
  "CollateralManager:MatchedTVLUpdated",
  async ({ event, context }) => {
    const { protocol: protocolAddress, newMatchedTVL } = event.args;

    await context.db
      .update(protocol, { id: protocolAddress })
      .set({ matchedTVL: newMatchedTVL });
  }
);
