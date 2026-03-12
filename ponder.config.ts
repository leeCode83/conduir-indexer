import { createConfig, factory } from "ponder";

import { RouterAbi } from "./abis/RouterAbi";
import { ILVaultAbi } from "./abis/ILVaultAbi";
import { CollateralManagerAbi } from "./abis/CollateralManagerAbi";
import { ConstantAMMAbi } from "./abis/ConstantAMMAbi";

// ─── Validasi env vars ────────────────────────────────────────────────────────
// Semua nilai wajib diisi di file .env.local sebelum menjalankan indexer.

const chainId = Number(process.env.CHAIN_ID ?? 11155111);
const rpcUrl = process.env[`PONDER_RPC_URL_${chainId}`];

if (!rpcUrl) {
  throw new Error(`Env var PONDER_RPC_URL_${chainId} belum diset di .env.local`);
}

const routerAddress = process.env.ROUTER_ADDRESS as `0x${string}`;
const ilVaultAddress = process.env.IL_VAULT_ADDRESS as `0x${string}`;
const collateralManagerAddress = process.env
  .COLLATERAL_MANAGER_ADDRESS as `0x${string}`;

const startBlock = Number(process.env.START_BLOCK ?? 0);

// ─── Ponder Config ────────────────────────────────────────────────────────────

export default createConfig({
  chains: {
    /**
     * Nama chain ini bisa diganti (misal: "mainnet", "base", dll.)
     * sesuai jaringan tempat kontrak di-deploy.
     * Pastikan CHAIN_ID dan PONDER_RPC_URL_<chainId> di .env sudah sesuai.
     */
    conduirChain: {
      id: chainId,
      rpc: rpcUrl,
    },
  },
  contracts: {
    /**
     * Router — Entry point utama Conduir Protocol.
     * Semua registrasi protocol, pool, dan posisi LP melewati kontrak ini.
     */
    Router: {
      chain: "conduirChain",
      abi: RouterAbi,
      address: routerAddress,
      startBlock,
    },

    /**
     * ILVault — Menyimpan dan menghitung posisi IL.
     */
    ILVault: {
      chain: "conduirChain",
      abi: ILVaultAbi,
      address: ilVaultAddress,
      startBlock,
    },

    /**
     * CollateralManager — Manajer saldo collateral protocol.
     */
    CollateralManager: {
      chain: "conduirChain",
      abi: CollateralManagerAbi,
      address: collateralManagerAddress,
      startBlock,
    },

    /**
     * ConstantAMM — FACTORY CONTRACT (dynamic child contracts).
     *
     * Setiap kali Router memancarkan event `PoolAdded`, Ponder otomatis
     * mulai men-track alamat ConstantAMM baru dari parameter `poolAddress`.
     * Tidak perlu mendaftarkan alamat AMM satu per satu secara manual.
     */
    ConstantAMM: {
      chain: "conduirChain",
      abi: ConstantAMMAbi,
      address: factory({
        address: routerAddress,
        event: RouterAbi.find((e) => "name" in e && e.name === "PoolAdded")!,
        parameter: "poolAddress",
      }),
      startBlock,
    },
  },
});
