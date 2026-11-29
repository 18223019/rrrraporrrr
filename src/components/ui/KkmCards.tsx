/**
 * Kartu KKM (halaman bidang) dan kartu status SP (Dashboard).
 * Aturan ada di src/data/kkm.ts, gaya di src/styles/polish.css (.kkm-*).
 */

import React from "react";
import {
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  ShieldAlert,
} from "lucide-react";
import {
  KKM,
  KKM_LABEL,
  isBelowKkm,
  type KkmBidang,
  type SpStatus,
} from "../../data/kkm";

export const KkmStatus: React.FC<{
  bidang: KkmBidang;
  score: number;
  hasData: boolean;
}> = ({ bidang, score, hasData }) => {
  const kkm = KKM[bidang];
  const below = isBelowKkm(bidang, score);
  const gap = Math.abs(score - kkm);

  return (
    <div className="kkm-card">
      <div className="kkm-value">{kkm}</div>
      <div className="kkm-caption">KKM {KKM_LABEL[bidang]}</div>
      {hasData ? (
        <>
          <div
            className={`kkm-badge ${below ? "kkm-badge--below" : "kkm-badge--pass"}`}
          >
            {below ? <AlertTriangle size={16} /> : <CheckCircle2 size={16} />}
            {below ? "Di bawah KKM" : "Memenuhi KKM"}
          </div>
          <p className="kkm-note">
            Nilaimu <strong>{score.toFixed(1)}</strong>
            {below
              ? `, kurang ${gap.toFixed(1)} poin dari KKM. Semangat, pasti bisa naik!`
              : gap > 0
                ? `, ${gap.toFixed(1)} poin di atas KKM. Pertahankan yaa!`
                : ", tepat di KKM. Pertahankan yaa!"}
          </p>
        </>
      ) : (
        <p className="kkm-note">Belum ada nilai bulan ini.</p>
      )}
    </div>
  );
};

const SP_TEXT: Record<SpStatus["level"], { title: string; note: string }> = {
  aman: { title: "Aman", note: "Tidak ada SP bulan ini. Pertahankan yaa!" },
  sp1: {
    title: "SP 1",
    note: "Ada 2 bidang atau lebih di bawah KKM. Yuk diskusikan dengan coach.",
  },
  sp2: {
    title: "SP 2",
    note: "Ada 2 bidang atau lebih di bawah KKM, termasuk Ketakmiran. Yuk segera temui coach.",
  },
};

export const SpStatusCard: React.FC<{ status: SpStatus; hasData: boolean }> = ({
  status,
  hasData,
}) => {
  if (!hasData) {
    return <p className="kkm-note">Belum ada nilai bulan ini.</p>;
  }
  const text = SP_TEXT[status.level];
  const safe = status.level === "aman";

  return (
    <div className="kkm-card">
      <div className={`sp-badge sp-badge--${status.level}`}>
        {safe ? <ShieldCheck size={26} /> : <ShieldAlert size={26} />}
        {text.title}
      </div>
      <div className="sp-detail">
        <p className="kkm-note">{text.note}</p>
        <div className="sp-list">
          {(Object.keys(KKM) as KkmBidang[]).map((bidang) => {
            const below = status.belowKkm.includes(bidang);
            return (
              <span
                key={bidang}
                className={`sp-chip ${below ? "sp-chip--below" : ""}`}
              >
                {below ? (
                  <AlertTriangle size={13} />
                ) : (
                  <CheckCircle2 size={13} />
                )}
                {KKM_LABEL[bidang]}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
};
