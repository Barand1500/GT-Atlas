"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { YanKaydirPanel } from "@/bilesenler/YanKaydirPanel";
import { PersonelDetayPanel } from "./PersonelDetayPanel";
import {
  izinDurumGuncelleAction,
  izinTalebiEkleAction,
  personelEkleAction,
} from "../aksiyonlar";
import {
  IZIN_DURUM_ETIKET,
  IZIN_TUR_ETIKET,
  PERSONEL_DURUM_ETIKET,
  type IkVerisi,
  type IzinDurumu,
} from "../tipler";

type Sekme = "personel" | "izinler" | "bordro";

function para(t: number) {
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 0,
  }).format(t);
}

function gunSayisiHesapla(baslangic: string, bitis: string) {
  if (!baslangic || !bitis || bitis < baslangic) return 0;

  const baslangicTarihi = new Date(`${baslangic}T12:00:00`);
  const bitisTarihi = new Date(`${bitis}T12:00:00`);
  const fark = bitisTarihi.getTime() - baslangicTarihi.getTime();

  return Math.floor(fark / 86_400_000) + 1;
}

interface IkPanelProps {
  veri: IkVerisi;
}

export function IkPanel({ veri }: IkPanelProps) {
  const router = useRouter();
  const [sekme, setSekme] = useState<Sekme>("personel");
  const [bekliyor, baslat] = useTransition();
  const [seciliPersonelId, setSeciliPersonelId] = useState<string | null>(null);
  const [izinBaslangic, setIzinBaslangic] = useState("");
  const [izinBitis, setIzinBitis] = useState("");

  const ozet = useMemo(
    () => ({
      personel: veri.personeller.filter((p) => p.durum === "aktif").length,
      izinli: veri.personeller.filter((p) => p.durum === "izinli").length,
      bekleyenIzin: veri.izinTalepleri.filter((i) => i.durum === "bekliyor")
        .length,
      toplamMaas: veri.bordrolar.reduce((t, b) => t + b.netMaas, 0),
    }),
    [veri],
  );

  function islem(yap: () => Promise<unknown>) {
    baslat(async () => {
      await yap();
      router.refresh();
    });
  }

  function personelAdi(id: string) {
    return veri.personeller.find((p) => p.id === id)?.adSoyad ?? "—";
  }

  const izinGunSayisi = gunSayisiHesapla(izinBaslangic, izinBitis);
  const seciliPersonel = seciliPersonelId
    ? veri.personeller.find((p) => p.id === seciliPersonelId)
    : undefined;

  const sekmeler: { id: Sekme; etiket: string }[] = [
    { id: "personel", etiket: "Personel" },
    { id: "izinler", etiket: "İzin Talepleri" },
    { id: "bordro", etiket: "Bordro Özeti" },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { etiket: "Aktif Personel", deger: String(ozet.personel), renk: "text-pink-400" },
          { etiket: "İzinli", deger: String(ozet.izinli), renk: "text-amber-400" },
          { etiket: "Bekleyen İzin", deger: String(ozet.bekleyenIzin), renk: "text-sky-400" },
          { etiket: "Son Bordro (Net)", deger: para(ozet.toplamMaas), renk: "text-emerald-400" },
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

      {sekme === "personel" && (
        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <div className="grid gap-3 sm:grid-cols-2">
            {veri.personeller.map((p) => (
              <button
                type="button"
                key={p.id}
                onClick={() => setSeciliPersonelId(p.id)}
                className="rounded-2xl border border-white/8 bg-white/[0.03] p-5 text-left transition hover:border-pink-400/30 hover:bg-pink-400/5"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-white">{p.adSoyad}</h3>
                    <p className="text-sm text-slate-400">{p.pozisyon}</p>
                  </div>
                  <span className="rounded-full bg-pink-500/15 px-2 py-0.5 text-[11px] text-pink-300">
                    {PERSONEL_DURUM_ETIKET[p.durum]}
                  </span>
                </div>
                <div className="mt-3 space-y-1 text-sm text-slate-400">
                  <p>{p.departman}</p>
                  <p>{p.email}</p>
                  <p>{p.telefon}</p>
                  <p>İşe giriş: {p.iseGiris}</p>
                  <p className="text-emerald-300">{para(p.maas)} / ay</p>
                </div>
              </button>
            ))}
          </div>

          <form
            action={(fd) => islem(() => personelEkleAction(fd))}
            className="modul-yan-form rounded-2xl border border-white/8 bg-white/[0.03] p-5 h-fit"
          >
            <h3 className="font-medium text-white">Yeni Personel</h3>
            <input name="adSoyad" placeholder="Ad Soyad" className="form-alan" required />
            <select name="departman" className="form-alan" required>
              <option value="">Departman</option>
              {veri.departmanlar.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
            <input name="pozisyon" placeholder="Pozisyon" className="form-alan" required />
            <input name="email" type="email" placeholder="E-posta" className="form-alan" />
            <input name="telefon" placeholder="Telefon" className="form-alan" />
            <input name="iseGiris" type="date" className="form-alan" required />
            <input name="maas" type="number" placeholder="Maaş (₺)" className="form-alan" required />
            <select name="durum" className="form-alan" defaultValue="aktif">
              {Object.entries(PERSONEL_DURUM_ETIKET).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
            <button type="submit" disabled={bekliyor} className="btn-birincil w-full">
              Personel Ekle
            </button>
          </form>
        </div>
      )}

      {sekme === "izinler" && (
        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <div className="overflow-hidden rounded-2xl border border-white/8">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/[0.04] text-xs uppercase text-slate-400">
                <tr>
                  <th className="px-4 py-3">Personel</th>
                  <th className="px-4 py-3">Tür</th>
                  <th className="px-4 py-3">Tarih</th>
                  <th className="px-4 py-3">Gün</th>
                  <th className="px-4 py-3">Durum</th>
                  <th className="px-4 py-3">İşlem</th>
                </tr>
              </thead>
              <tbody>
                {veri.izinTalepleri.map((i) => (
                  <tr key={i.id} className="border-t border-white/5">
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => setSeciliPersonelId(i.personelId)}
                        className="font-medium text-white transition hover:text-pink-300"
                      >
                        {personelAdi(i.personelId)}
                      </button>
                    </td>
                    <td className="px-4 py-3 text-slate-300">{IZIN_TUR_ETIKET[i.tur]}</td>
                    <td className="px-4 py-3 text-slate-400">
                      {i.baslangic} — {i.bitis}
                    </td>
                    <td className="px-4 py-3">{i.gunSayisi}</td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-white/10 px-2 py-0.5 text-[11px]">
                        {IZIN_DURUM_ETIKET[i.durum]}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        className="form-alan text-xs"
                        value={i.durum}
                        disabled={bekliyor}
                        onChange={(e) =>
                          islem(() =>
                            izinDurumGuncelleAction(
                              i.id,
                              e.target.value as IzinDurumu,
                            ),
                          )
                        }
                      >
                        {Object.entries(IZIN_DURUM_ETIKET).map(([k, v]) => (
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
            action={(fd) => {
              if (izinGunSayisi < 1) return;
              islem(async () => {
                await izinTalebiEkleAction(fd);
                setIzinBaslangic("");
                setIzinBitis("");
              });
            }}
            className="modul-yan-form rounded-2xl border border-white/8 bg-white/[0.03] p-5 h-fit"
          >
            <h3 className="font-medium text-white">İzin Talebi</h3>
            <select name="personelId" className="form-alan" required>
              <option value="">Personel seçin</option>
              {veri.personeller.map((p) => (
                <option key={p.id} value={p.id}>{p.adSoyad}</option>
              ))}
            </select>
            <select name="tur" className="form-alan">
              {Object.entries(IZIN_TUR_ETIKET).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
            <input
              name="baslangic"
              type="date"
              value={izinBaslangic}
              onChange={(e) => setIzinBaslangic(e.target.value)}
              className="form-alan"
              required
            />
            <input
              name="bitis"
              type="date"
              value={izinBitis}
              onChange={(e) => setIzinBitis(e.target.value)}
              className="form-alan"
              required
            />
            <label className="block text-xs text-slate-400">
              Gün sayısı otomatik hesaplanır
              <input
                name="gunSayisi"
                type="number"
                min={1}
                value={izinGunSayisi || ""}
                readOnly
                className="form-alan mt-1 cursor-not-allowed bg-white/[0.03] text-slate-300"
              />
            </label>
            {izinBaslangic && izinBitis && izinGunSayisi < 1 && (
              <p className="rounded-xl bg-rose-500/10 px-3 py-2 text-xs text-rose-300">
                Bitiş tarihi başlangıçtan önce olamaz.
              </p>
            )}
            <textarea name="aciklama" placeholder="Açıklama" className="form-alan" rows={2} />
            <button type="submit" disabled={bekliyor || izinGunSayisi < 1} className="btn-birincil w-full">
              Talep Oluştur
            </button>
          </form>
        </div>
      )}

      {sekme === "bordro" && (
        <div className="overflow-hidden rounded-2xl border border-white/8">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/[0.04] text-xs uppercase text-slate-400">
              <tr>
                <th className="px-4 py-3">Personel</th>
                <th className="px-4 py-3">Dönem</th>
                <th className="px-4 py-3">Brüt</th>
                <th className="px-4 py-3">Kesinti</th>
                <th className="px-4 py-3">Net</th>
                <th className="px-4 py-3">Ödeme</th>
              </tr>
            </thead>
            <tbody>
              {veri.bordrolar.map((b) => (
                <tr key={b.id} className="border-t border-white/5">
                  <td className="px-4 py-3 font-medium text-white">
                    {personelAdi(b.personelId)}
                  </td>
                  <td className="px-4 py-3 text-slate-400">{b.donem}</td>
                  <td className="px-4 py-3">{para(b.brutMaas)}</td>
                  <td className="px-4 py-3 text-rose-300">-{para(b.kesinti)}</td>
                  <td className="px-4 py-3 font-medium text-emerald-300">
                    {para(b.netMaas)}
                  </td>
                  <td className="px-4 py-3 text-slate-400">{b.odemeTarihi}</td>
                </tr>
              ))}
            </tbody>
            <tfoot className="border-t border-white/10 bg-white/[0.02]">
              <tr>
                <td colSpan={4} className="px-4 py-3 text-right text-slate-400">
                  Toplam Net
                </td>
                <td className="px-4 py-3 font-semibold text-emerald-300">
                  {para(ozet.toplamMaas)}
                </td>
                <td />
              </tr>
            </tfoot>
          </table>
        </div>
      )}

      <YanKaydirPanel
        acik={Boolean(seciliPersonel)}
        baslik={seciliPersonel?.adSoyad ?? ""}
        altBaslik="Personel Detayı"
        onKapat={() => setSeciliPersonelId(null)}
      >
        {seciliPersonel && (
          <PersonelDetayPanel
            personel={seciliPersonel}
            izinler={veri.izinTalepleri.filter(
              (i) => i.personelId === seciliPersonel.id,
            )}
            bordrolar={veri.bordrolar.filter(
              (b) => b.personelId === seciliPersonel.id,
            )}
          />
        )}
      </YanKaydirPanel>
    </div>
  );
}
