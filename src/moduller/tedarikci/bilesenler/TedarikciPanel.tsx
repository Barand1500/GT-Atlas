"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  siparisDurumGuncelleAction,
  siparisEkleAction,
  tedarikciEkleAction,
} from "../aksiyonlar";
import {
  SIPARIS_DURUM_ETIKET,
  TEDARIKCI_DURUM_ETIKET,
  TEDARIKCI_ODEME_ETIKET,
  type SiparisDurumu,
  type TedarikciVerisi,
} from "../tipler";

type Sekme = "tedarikciler" | "siparisler" | "odemeler";

function para(t: number) {
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 0,
  }).format(t);
}

interface TedarikciPanelProps {
  veri: TedarikciVerisi;
}

export function TedarikciPanel({ veri }: TedarikciPanelProps) {
  const router = useRouter();
  const [sekme, setSekme] = useState<Sekme>("tedarikciler");
  const [bekliyor, baslat] = useTransition();

  const ozet = useMemo(
    () => ({
      tedarikci: veri.tedarikciler.filter((t) => t.durum === "aktif").length,
      acikSiparis: veri.siparisler.filter(
        (s) => s.durum === "bekliyor" || s.durum === "yolda",
      ).length,
      toplamSiparis: veri.siparisler.reduce((t, s) => t + s.tutar, 0),
      gecikenOdeme: veri.odemeler.filter((o) => o.durum === "gecikti").length,
    }),
    [veri],
  );

  function islem(yap: () => Promise<unknown>) {
    baslat(async () => {
      await yap();
      router.refresh();
    });
  }

  function tedarikciAdi(id: string) {
    return veri.tedarikciler.find((t) => t.id === id)?.firmaAdi ?? "—";
  }

  function siparisNo(id: string) {
    return veri.siparisler.find((s) => s.id === id)?.no ?? "—";
  }

  const sekmeler: { id: Sekme; etiket: string }[] = [
    { id: "tedarikciler", etiket: "Tedarikçiler" },
    { id: "siparisler", etiket: "Siparişler" },
    { id: "odemeler", etiket: "Ödeme Planları" },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { etiket: "Aktif Tedarikçi", deger: String(ozet.tedarikci), renk: "text-red-400" },
          { etiket: "Açık Sipariş", deger: String(ozet.acikSiparis), renk: "text-amber-400" },
          { etiket: "Toplam Sipariş", deger: para(ozet.toplamSiparis), renk: "text-sky-400" },
          { etiket: "Geciken Ödeme", deger: String(ozet.gecikenOdeme), renk: "text-rose-400" },
        ].map((k) => (
          <div key={k.etiket} className="rounded-2xl border border-white/8 bg-white/[0.03] p-5">
            <p className="text-xs text-slate-400">{k.etiket}</p>
            <p className={`mt-1 text-2xl font-semibold ${k.renk}`}>{k.deger}</p>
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

      {sekme === "tedarikciler" && (
        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {veri.tedarikciler.map((t) => (
              <div
                key={t.id}
                className="rounded-2xl border border-white/8 bg-white/[0.03] p-5"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-white">{t.firmaAdi}</h3>
                  <span className="shrink-0 rounded-full bg-red-500/15 px-2 py-0.5 text-[11px] text-red-300">
                    {TEDARIKCI_DURUM_ETIKET[t.durum]}
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate-400">{t.yetkili}</p>
                <div className="mt-3 space-y-1 text-sm text-slate-400">
                  <p>{t.kategori}</p>
                  <p>{t.email}</p>
                  <p>{t.telefon}</p>
                  {t.notlar && <p className="text-xs italic">{t.notlar}</p>}
                </div>
              </div>
            ))}
          </div>

          <form
            action={(fd) => islem(() => tedarikciEkleAction(fd))}
            className="modul-yan-form rounded-2xl border border-white/8 bg-white/[0.03] p-5 h-fit"
          >
            <h3 className="font-medium text-white">Yeni Tedarikçi</h3>
            <input name="firmaAdi" placeholder="Firma adı" className="form-alan" required />
            <input name="yetkili" placeholder="Yetkili" className="form-alan" required />
            <select name="kategori" className="form-alan" required>
              <option value="">Kategori</option>
              {veri.kategoriler.map((k) => (
                <option key={k} value={k}>{k}</option>
              ))}
            </select>
            <input name="email" type="email" placeholder="E-posta" className="form-alan" />
            <input name="telefon" placeholder="Telefon" className="form-alan" />
            <select name="durum" className="form-alan" defaultValue="aktif">
              {Object.entries(TEDARIKCI_DURUM_ETIKET).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
            <textarea name="notlar" placeholder="Notlar" className="form-alan" rows={2} />
            <button type="submit" disabled={bekliyor} className="btn-birincil w-full">
              Tedarikçi Ekle
            </button>
          </form>
        </div>
      )}

      {sekme === "siparisler" && (
        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <div className="overflow-hidden rounded-2xl border border-white/8">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/[0.04] text-xs uppercase text-slate-400">
                <tr>
                  <th className="px-4 py-3">No</th>
                  <th className="px-4 py-3">Tedarikçi</th>
                  <th className="px-4 py-3">Tutar</th>
                  <th className="px-4 py-3">Teslim</th>
                  <th className="px-4 py-3">Durum</th>
                  <th className="px-4 py-3">İşlem</th>
                </tr>
              </thead>
              <tbody>
                {veri.siparisler.map((s) => (
                  <tr key={s.id} className="border-t border-white/5">
                    <td className="px-4 py-3 font-medium text-white">{s.no}</td>
                    <td className="px-4 py-3 text-slate-300">{tedarikciAdi(s.tedarikciId)}</td>
                    <td className="px-4 py-3 text-emerald-300">{para(s.tutar)}</td>
                    <td className="px-4 py-3 text-slate-400">{s.teslimTarihi}</td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-white/10 px-2 py-0.5 text-[11px]">
                        {SIPARIS_DURUM_ETIKET[s.durum]}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        className="form-alan text-xs"
                        value={s.durum}
                        disabled={bekliyor}
                        onChange={(e) =>
                          islem(() =>
                            siparisDurumGuncelleAction(
                              s.id,
                              e.target.value as SiparisDurumu,
                            ),
                          )
                        }
                      >
                        {Object.entries(SIPARIS_DURUM_ETIKET).map(([k, v]) => (
                          <option key={k} value={k}>{v}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <form
            action={(fd) => islem(() => siparisEkleAction(fd))}
            className="modul-yan-form rounded-2xl border border-white/8 bg-white/[0.03] p-5 h-fit"
          >
            <h3 className="font-medium text-white">Yeni Sipariş</h3>
            <select name="tedarikciId" className="form-alan" required>
              <option value="">Tedarikçi seçin</option>
              {veri.tedarikciler.map((t) => (
                <option key={t.id} value={t.id}>{t.firmaAdi}</option>
              ))}
            </select>
            <input name="no" placeholder="Sipariş no" className="form-alan" required />
            <input name="tarih" type="date" className="form-alan" required />
            <input name="teslimTarihi" type="date" className="form-alan" required />
            <input name="tutar" type="number" placeholder="Tutar (₺)" className="form-alan" required />
            <select name="durum" className="form-alan" defaultValue="bekliyor">
              {Object.entries(SIPARIS_DURUM_ETIKET).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
            <textarea name="aciklama" placeholder="Açıklama" className="form-alan" rows={2} />
            <button type="submit" disabled={bekliyor} className="btn-birincil w-full">
              Sipariş Ekle
            </button>
          </form>
        </div>
      )}

      {sekme === "odemeler" && (
        <div className="overflow-hidden rounded-2xl border border-white/8">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/[0.04] text-xs uppercase text-slate-400">
              <tr>
                <th className="px-4 py-3">Sipariş</th>
                <th className="px-4 py-3">Vade</th>
                <th className="px-4 py-3">Tutar</th>
                <th className="px-4 py-3">Durum</th>
                <th className="px-4 py-3">Not</th>
              </tr>
            </thead>
            <tbody>
              {veri.odemeler.map((o) => (
                <tr key={o.id} className="border-t border-white/5">
                  <td className="px-4 py-3 font-medium text-white">{siparisNo(o.siparisId)}</td>
                  <td className="px-4 py-3 text-slate-400">{o.vadeTarihi}</td>
                  <td className="px-4 py-3 text-emerald-300">{para(o.tutar)}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] ${
                        o.durum === "gecikti"
                          ? "bg-rose-500/20 text-rose-300"
                          : o.durum === "odendi"
                            ? "bg-emerald-500/20 text-emerald-300"
                            : "bg-slate-500/20 text-slate-300"
                      }`}
                    >
                      {TEDARIKCI_ODEME_ETIKET[o.durum]}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-400">{o.not}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
