"use client";

interface PlanYokModalProps {
  tarih: string | null;
  onKapat: () => void;
}

function tarihFormat(tarih: string) {
  return new Date(`${tarih}T12:00:00`).toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    weekday: "long",
  });
}

export function PlanYokModal({ tarih, onKapat }: PlanYokModalProps) {
  if (!tarih) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      data-bilgi-modal
      onClick={onKapat}
    >
      <div
        className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#0f172a] p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-lg font-semibold text-white">{tarihFormat(tarih)}</h3>
        <p className="mt-3 text-sm text-slate-400">Bu gün için plan yok.</p>
        <div className="mt-6 flex justify-end">
          <button
            type="button"
            data-bilgi-modal-kapat
            onClick={onKapat}
            className="rounded-xl bg-purple-500 px-5 py-2 text-sm font-medium text-white transition hover:bg-purple-400"
          >
            Tamam
          </button>
        </div>
      </div>
    </div>
  );
}
