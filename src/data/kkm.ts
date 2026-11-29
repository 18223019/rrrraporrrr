/**
 * KKM (Kriteria Ketuntasan Minimal) per bidang dan aturan Surat Peringatan (SP).
 *
 * - Nilai di bawah KKM = belum tuntas (nilai sama dengan KKM dianggap tuntas).
 * - SP 2: ≥ 2 bidang di bawah KKM dan salah satunya Ketakmiran.
 * - SP 1: ≥ 2 bidang selain Ketakmiran di bawah KKM.
 * - Selain itu: aman (tidak SP).
 * Osram tidak punya KKM dan tidak ikut dihitung.
 */

import type { BidangType } from './bidangConfig';

export type KkmBidang = Extract<BidangType, 'ketakmiran' | 'pembinaan' | 'aktualisasi' | 'internal'>;

export const KKM: Record<KkmBidang, number> = {
  ketakmiran: 70,
  pembinaan: 75,
  aktualisasi: 70,
  internal: 70,
};

export const KKM_LABEL: Record<KkmBidang, string> = {
  ketakmiran: 'Ketakmiran',
  pembinaan: 'Pembinaan',
  aktualisasi: 'Aktualisasi Diri',
  internal: 'Internal',
};

export const hasKkm = (bidang: string): bidang is KkmBidang => bidang in KKM;

// Dibulatkan 1 desimal (sesuai yang tampil di web) supaya halaman bidang & Dashboard selalu sepakat
export const isBelowKkm = (bidang: KkmBidang, score: number) => Math.round(score * 10) / 10 < KKM[bidang];

export type SpLevel = 'aman' | 'sp1' | 'sp2';

export interface SpStatus {
  level: SpLevel;
  belowKkm: KkmBidang[];
}

export function computeSpStatus(scores: Partial<Record<KkmBidang, number | null | undefined>>): SpStatus {
  const belowKkm = (Object.keys(KKM) as KkmBidang[]).filter((bidang) => {
    const score = scores[bidang];
    return typeof score === 'number' && Number.isFinite(score) && isBelowKkm(bidang, score);
  });

  const ketakmiranBelow = belowKkm.includes('ketakmiran');
  const othersBelow = belowKkm.filter((bidang) => bidang !== 'ketakmiran').length;

  let level: SpLevel = 'aman';
  if (ketakmiranBelow && belowKkm.length >= 2) {
    level = 'sp2';
  } else if (othersBelow >= 2) {
    level = 'sp1';
  }

  return { level, belowKkm };
}
