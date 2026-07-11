"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  faturaDurumGuncelleAction,
  faturaEkleAction,
  odemeEkleAction,
  teklifDurumGuncelleAction,
  teklifEkleAction,
} from "../aksiyonlar";
import {
  FATURA_DURUM_ETIKET,
  ODEME_DURUM_ETIKET,
  TEKLIF_DURUM_ETIKET,
  type FaturaDurumu,
  type FaturaTeklifVerisi,
  type TeklifDurumu,
} from "../tipler";

type Sekme = "faturalar" | "teklifler" | "odemeler";

function para(t: number) {
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 0,
  }).format(t);
}

function durumRozet(sinif: string, metin: string) {
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-medium ${sinif}`}
    >
      {metin}
    </span>
  );
}

function faturaRozet(durum: FaturaDurumu) {
  const siniflar: Record<FaturaDurumu, string> = {
    taslak: "bg-slate-500/20 text-slate-300",
    gonderildi: "bg-sky-500/20 text-sky-300",
    odendi: "bg-emerald-500/20 text-emerald-300",
    gecikti: "bg-rose-500/20 text-rose-300",
  };
  return durumRozet(siniflar[durum], FATURA_DURUM_ETIKET[durum]);
}

function teklifRozet(durum: TeklifDurumu) {
  const siniflar: Record<TeklifDurumu, string> = {
    taslak: "bg-slate-500/20 text-slate-300",
    gonderildi: "bg-sky-500/20 text-sky-300",
    onaylandi: "bg-emerald-500/20 text-emerald-300",
    reddedildi: "bg-rose-500/20 text-rose-300",
  };
  return durumRozet(siniflar[durum], TEKLIF_DURUM_ETIKET[durum]);
}

interface FaturaTeklifPanelProps {
  veri: FaturaTeklifVerisi;
}

export function FaturaTeklifPanel({ veri }: FaturaTeklifPanelProps) {
  const router = useRouter();
  const [sekme, setSekme] = useState<Sekme>("faturalar");
  const [bekliyor, baslat] = useTransition();

  const ozet = useMemo(() => {
    const toplamFatura = veri.faturalar.reduce((t, f) => t + f.tutar, 0);
    const tahsil = veri.odemeler
      .filter((o) => o.durum === "tamamlandi" || o.durum === "kismi")
      .reduce((t, o) => t + o.tutar, 0);
    const bekleyenTeklif = veri.teklifler.filter(
      (t) => t.durum === "gonderildi",
    ).length;
    const geciken = veri.faturalar.filter((f) => f.durum === "gecikti").length;
    return { toplamFatura, tahsil, bekleyenTeklif, geciken };
  }, [veri]);

  function islem(yap: () => Promise<unknown>) {
    baslat(async () => {
      await yap();
      router.refresh();
    });
  }

  const sekmeler: { id: Sekme; etiket: string }[] = [
    { id: "faturalar", etiket: "Faturalar" },
    { id: "teklifler", etiket: "Teklifler" },
    { id: "odemeler", etiket: "Ödemeler" },
  ];

  function faturaNo(id: string) {
    return veri.faturalar.find((f) => f.id === id)?.no ?? "—";
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { etiket: "Toplam Fatura", deger: para(ozet.toplamFatura), renk: "text-emerald-400" },
          { etiket: "Tahsil Edilen", deger: para(ozet.tahsil), renk: "text-sky-400" },
          { etiket: "Bekleyen Teklif", deger: String(ozet.bekleyenTeklif), renk: "text-violet-400" },
          { etiket: "Geciken Fatura", deger: String(ozet.geciken), renk: "text-rose-400" },
        ].map((k) => (
          <div
            key={k.etiket}
            className="rounded-2xl border border-white/8 bg-white/[0.03] p-5"
          >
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

      {sekme === "faturalar" && (
        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <div className="overflow-hidden rounded-2xl border border-white/8">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/[0.04] text-xs uppercase text-slate-400">
                <tr>
                  <th className="px-4 py-3">No</th>
                  <th className="px-4 py-3">Müşteri</th>
                  <th className="px-4 py-3">Tutar</th>
                  <th className="px-4 py-3">Vade</th>
                  <th className="px-4 py-3">Durum</th>
                  <th className="px-4 py-3">İşlem</th>
                </tr>
              </thead>
              <tbody>
                {veri.faturalar.map((f) => (
                  <tr key={f.id} className="border-t border-white/5">
                    <td className="px-4 py-3 font-medium text-white">{f.no}</td>
                    <td className="px-4 py-3 text-slate-300">{f.musteri}</td>
                    <td className="px-4 py-3 text-emerald-300">{para(f.tutar)}</td>
                    <td className="px-4 py-3 text-slate-400">{f.vadeTarihi}</td>
                    <td className="px-4 py-3">{faturaRozet(f.durum)}</td>
                    <td className="px-4 py-3">
                      <select
                        className="form-alan text-xs"
                        value={f.durum}
                        disabled={bekliyor}
                        onChange={(e) =>
                          islem(() =>
                            faturaDurumGuncelleAction(
                              f.id,
                              e.target.value as FaturaDurumu,
                            ),
                          )
                        }
                      >
                        {Object.entries(FATURA_DURUM_ETIKET).map(([k, v]) => (
                          <option key={k} value={k}>
                            {v}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <form
            action={(fd) => islem(() => faturaEkleAction(fd))}
            className="modul-yan-form rounded-2xl border border-white/8 bg-white/[0.03] p-5"
          >
            <h3 className="font-medium text-white">Yeni Fatura</h3>
            <input name="no" placeholder="Fatura no" className="form-alan" required />
            <input name="musteri" placeholder="Müşteri" className="form-alan" required />
            <input name="tarih" type="date" className="form-alan" required />
            <input name="vadeTarihi" type="date" className="form-alan" required />
            <input name="tutar" type="number" placeholder="Tutar (₺)" className="form-alan" required />
            <input name="kdvOrani" type="number" defaultValue={20} className="form-alan" />
            <select name="durum" className="form-alan" defaultValue="taslak">
              {Object.entries(FATURA_DURUM_ETIKET).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
            <textarea name="aciklama" placeholder="Açıklama" className="form-alan" rows={2} />
            <button type="submit" disabled={bekliyor} className="btn-birincil w-full">
              Fatura Ekle
            </button>
          </form>
        </div>
      )}

      {sekme === "teklifler" && (
        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <div className="overflow-hidden rounded-2xl border border-white/8">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/[0.04] text-xs uppercase text-slate-400">
                <tr>
                  <th className="px-4 py-3">No</th>
                  <th className="px-4 py-3">Müşteri</th>
                  <th className="px-4 py-3">Tutar</th>
                  <th className="px-4 py-3">Geçerlilik</th>
                  <th className="px-4 py-3">Durum</th>
                  <th className="px-4 py-3">İşlem</th>
                </tr>
              </thead>
              <tbody>
                {veri.teklifler.map((t) => (
                  <tr key={t.id} className="border-t border-white/5">
                    <td className="px-4 py-3 font-medium text-white">{t.no}</td>
                    <td className="px-4 py-3 text-slate-300">{t.musteri}</td>
                    <td className="px-4 py-3 text-emerald-300">{para(t.tutar)}</td>
                    <td className="px-4 py-3 text-slate-400">{t.gecerlilikTarihi}</td>
                    <td className="px-4 py-3">{teklifRozet(t.durum)}</td>
                    <td className="px-4 py-3">
                      <select
                        className="form-alan text-xs"
                        value={t.durum}
                        disabled={bekliyor}
                        onChange={(e) =>
                          islem(() =>
                            teklifDurumGuncelleAction(
                              t.id,
                              e.target.value as TeklifDurumu,
                            ),
                          )
                        }
                      >
                        {Object.entries(TEKLIF_DURUM_ETIKET).map(([k, v]) => (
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
            action={(fd) => islem(() => teklifEkleAction(fd))}
            className="modul-yan-form rounded-2xl border border-white/8 bg-white/[0.03] p-5"
          >
            <h3 className="font-medium text-white">Yeni Teklif</h3>
            <input name="no" placeholder="Teklif no" className="form-alan" required />
            <input name="musteri" placeholder="Müşteri" className="form-alan" required />
            <input name="tarih" type="date" className="form-alan" required />
            <input name="gecerlilikTarihi" type="date" className="form-alan" required />
            <input name="tutar" type="number" placeholder="Tutar (₺)" className="form-alan" required />
            <select name="durum" className="form-alan" defaultValue="taslak">
              {Object.entries(TEKLIF_DURUM_ETIKET).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
            <textarea name="aciklama" placeholder="Açıklama" className="form-alan" rows={2} />
            <button type="submit" disabled={bekliyor} className="btn-birincil w-full">
              Teklif Ekle
            </button>
          </form>
        </div>
      )}

      {sekme === "odemeler" && (
        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <div className="overflow-hidden rounded-2xl border border-white/8">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/[0.04] text-xs uppercase text-slate-400">
                <tr>
                  <th className="px-4 py-3">Fatura</th>
                  <th className="px-4 py-3">Tarih</th>
                  <th className="px-4 py-3">Tutar</th>
                  <th className="px-4 py-3">Yöntem</th>
                  <th className="px-4 py-3">Durum</th>
                  <th className="px-4 py-3">Not</th>
                </tr>
              </thead>
              <tbody>
                {veri.odemeler.map((o) => (
                  <tr key={o.id} className="border-t border-white/5">
                    <td className="px-4 py-3 font-medium text-white">{faturaNo(o.faturaId)}</td>
                    <td className="px-4 py-3 text-slate-400">{o.tarih}</td>
                    <td className="px-4 py-3 text-emerald-300">{para(o.tutar)}</td>
                    <td className="px-4 py-3 text-slate-300">{o.yontem}</td>
                    <td className="px-4 py-3">
                      {durumRozet(
                        o.durum === "tamamlandi"
                          ? "bg-emerald-500/20 text-emerald-300"
                          : o.durum === "kismi"
                            ? "bg-amber-500/20 text-amber-300"
                            : "bg-slate-500/20 text-slate-300",
                        ODEME_DURUM_ETIKET[o.durum],
                      )}
                    </td>
                    <td className="px-4 py-3 text-slate-400">{o.not}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <form
            action={(fd) => islem(() => odemeEkleAction(fd))}
            className="modul-yan-form rounded-2xl border border-white/8 bg-white/[0.03] p-5"
          >
            <h3 className="font-medium text-white">Ödeme Kaydı</h3>
            <select name="faturaId" className="form-alan" required>
              <option value="">Fatura seçin</option>
              {veri.faturalar.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.no} — {f.musteri}
                </option>
              ))}
            </select>
            <input name="tarih" type="date" className="form-alan" required />
            <input name="tutar" type="number" placeholder="Tutar (₺)" className="form-alan" required />
            <input name="yontem" placeholder="Ödeme yöntemi" className="form-alan" />
            <select name="durum" className="form-alan" defaultValue="bekliyor">
              {Object.entries(ODEME_DURUM_ETIKET).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
            <textarea name="not" placeholder="Not" className="form-alan" rows={2} />
            <button type="submit" disabled={bekliyor} className="btn-birincil w-full">
              Ödeme Ekle
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
