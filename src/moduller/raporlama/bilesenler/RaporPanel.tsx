"use client";

import { useMemo, useState } from "react";
import type { RaporVerisi } from "../tipler";

type Sekme = "genel" | "satis" | "gider" | "performans";

function para(t: number) {
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 0,
  }).format(t);
}

const PROJE_DURUM_ETIKET: Record<string, string> = {
  planlama: "Planlama",
  devam: "Devam Ediyor",
  beklemede: "Beklemede",
  tamamlandi: "Tamamlandı",
  iptal: "İptal",
};

interface RaporPanelProps {
  veri: RaporVerisi;
}

export function RaporPanel({ veri }: RaporPanelProps) {
  const [sekme, setSekme] = useState<Sekme>("genel");
  const { ozet } = veri;

  const maxGider = useMemo(
    () => Math.max(...ozet.aylikGiderler.map((a) => a.tutar), 1),
    [ozet.aylikGiderler],
  );

  const maxSektor = useMemo(
    () => Math.max(...ozet.sektorDagilimi.map((s) => s.adet), 1),
    [ozet.sektorDagilimi],
  );

  const sekmeler: { id: Sekme; etiket: string }[] = [
    { id: "genel", etiket: "Genel Bakış" },
    { id: "satis", etiket: "Satış" },
    { id: "gider", etiket: "Gider" },
    { id: "performans", etiket: "Performans" },
  ];

  return (
    <div className="space-y-6">
      <p className="text-xs text-slate-500">
        Veriler Fiş Takip, CRM ve Proje modüllerinden otomatik derlenir · Son güncelleme:{" "}
        {veri.guncellemeTarihi}
      </p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {[
          { etiket: "Toplam Gider", deger: para(ozet.toplamGider), renk: "text-rose-400" },
          { etiket: "Kazanılan Satış", deger: para(ozet.toplamSatis), renk: "text-emerald-400" },
          { etiket: "Pipeline", deger: para(ozet.pipelineDeger), renk: "text-violet-400" },
          { etiket: "Aktif Müşteri", deger: String(ozet.aktifMusteri), renk: "text-sky-400" },
          { etiket: "Açık Proje", deger: String(ozet.acikProje), renk: "text-amber-400" },
          { etiket: "Açık Destek", deger: String(ozet.acikDestek), renk: "text-pink-400" },
        ].map((k) => (
          <div key={k.etiket} className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
            <p className="text-[11px] text-slate-400">{k.etiket}</p>
            <p className={`mt-1 text-lg font-semibold ${k.renk}`}>{k.deger}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2 border-b border-white/8 pb-1">
        {sekmeler.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setSekme(s.id)}
            className={sekme === s.id ? "sekme-aktif" : "sekme-pasif"}
          >
            {s.etiket}
          </button>
        ))}
      </div>

      {sekme === "genel" && (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-6">
            <h3 className="mb-4 font-medium text-white">Aylık Gider Trendi</h3>
            <div className="flex items-end gap-3 h-40">
              {ozet.aylikGiderler.map((a) => (
                <div key={a.ay} className="flex flex-1 flex-col items-center gap-2">
                  <div
                    className="w-full rounded-t-lg bg-gradient-to-t from-sky-600 to-sky-400 transition-all"
                    style={{ height: `${(a.tutar / maxGider) * 100}%`, minHeight: "4px" }}
                    title={para(a.tutar)}
                  />
                  <span className="text-[10px] text-slate-400">{a.ay}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-6">
            <h3 className="mb-4 font-medium text-white">Proje Durumları</h3>
            <div className="space-y-3">
              {ozet.projeDurumlari.map((p) => (
                <div key={p.durum}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span className="text-slate-300">
                      {PROJE_DURUM_ETIKET[p.durum] ?? p.durum}
                    </span>
                    <span className="text-white">{p.adet}</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/5">
                    <div
                      className="h-2 rounded-full bg-indigo-500"
                      style={{
                        width: `${(p.adet / Math.max(ozet.projeDurumlari.reduce((t, x) => t + x.adet, 0), 1)) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {sekme === "satis" && (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-6">
            <h3 className="mb-2 font-medium text-white">Satış Özeti</h3>
            <div className="space-y-4">
              <div className="flex justify-between border-b border-white/5 pb-3">
                <span className="text-slate-400">Kazanılan fırsatlar</span>
                <span className="font-semibold text-emerald-400">{para(ozet.toplamSatis)}</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-3">
                <span className="text-slate-400">Aktif pipeline</span>
                <span className="font-semibold text-violet-400">{para(ozet.pipelineDeger)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Aktif müşteri sayısı</span>
                <span className="font-semibold text-white">{ozet.aktifMusteri}</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-6">
            <h3 className="mb-4 font-medium text-white">Müşteri Sektör Dağılımı</h3>
            <div className="space-y-3">
              {ozet.sektorDagilimi.map((s) => (
                <div key={s.sektor}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span className="text-slate-300">{s.sektor}</span>
                    <span className="text-white">{s.adet}</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/5">
                    <div
                      className="h-2 rounded-full bg-emerald-500"
                      style={{ width: `${(s.adet / maxSektor) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {sekme === "gider" && (
        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-6">
            <h3 className="mb-4 font-medium text-white">Aylık Gider Grafiği</h3>
            <div className="space-y-4">
              {ozet.aylikGiderler.map((a) => (
                <div key={a.ay}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span className="text-slate-300">{a.ay}</span>
                    <span className="text-rose-300">{para(a.tutar)}</span>
                  </div>
                  <div className="h-3 rounded-full bg-white/5">
                    <div
                      className="h-3 rounded-full bg-gradient-to-r from-rose-600 to-rose-400"
                      style={{ width: `${(a.tutar / maxGider) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-slate-400">
              Toplam gider: <span className="text-rose-300">{para(ozet.toplamGider)}</span>
            </p>
          </div>

          <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-6">
            <h3 className="mb-4 font-medium text-white">Son Harcamalar</h3>
            <ul className="space-y-3">
              {ozet.sonHarcamalar.map((h, i) => (
                <li key={i} className="flex justify-between gap-3 border-b border-white/5 pb-3 text-sm">
                  <div>
                    <p className="text-white">{h.aciklama}</p>
                    <p className="text-xs text-slate-500">{h.tarih}</p>
                  </div>
                  <span className="shrink-0 text-rose-300">{para(h.tutar)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {sekme === "performans" && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              baslik: "Proje Tamamlama",
              deger: ozet.projeDurumlari.find((p) => p.durum === "tamamlandi")?.adet ?? 0,
              toplam: ozet.projeDurumlari.reduce((t, p) => t + p.adet, 0),
              renk: "bg-indigo-500",
            },
            {
              baslik: "Destek Çözüm Oranı",
              deger: ozet.acikDestek === 0 ? 100 : Math.max(0, 100 - ozet.acikDestek * 15),
              toplam: 100,
              renk: "bg-teal-500",
              yuzde: true,
            },
            {
              baslik: "Pipeline / Gider Oranı",
              deger: ozet.toplamGider > 0 ? Math.round((ozet.pipelineDeger / ozet.toplamGider) * 100) : 0,
              toplam: 100,
              renk: "bg-violet-500",
              yuzde: true,
            },
          ].map((kart) => {
            const yuzde = kart.yuzde
              ? (kart.deger as number)
              : kart.toplam > 0
                ? Math.round(((kart.deger as number) / kart.toplam) * 100)
                : 0;
            return (
              <div
                key={kart.baslik}
                className="rounded-2xl border border-white/8 bg-white/[0.03] p-6 text-center"
              >
                <h3 className="text-sm text-slate-400">{kart.baslik}</h3>
                <div className="relative mx-auto my-4 h-24 w-24">
                  <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90">
                    <circle cx="18" cy="18" r="15.9" fill="none" stroke="rgb(255 255 255 / 0.08)" strokeWidth="3" />
                    <circle
                      cx="18"
                      cy="18"
                      r="15.9"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeDasharray={`${yuzde} ${100 - yuzde}`}
                      className={kart.renk.replace("bg-", "text-")}
                    />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-lg font-semibold text-white">
                    %{yuzde}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
