"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { PlanYokModal } from "@/bilesenler/PlanYokModal";
import { YanKaydirPanel } from "@/bilesenler/YanKaydirPanel";
import {
  DuzenleIkonButon,
  IptalIkonButon,
  SilIkonButon,
} from "@/bilesenler/IslemIkonButonlari";
import {
  gorevDurumGuncelleAction,
  gorevEkleAction,
  gorevGuncelleAction,
  toplantiEkleAction,
  toplantiGuncelleAction,
  toplantiSilAction,
} from "../aksiyonlar";
import {
  GOREV_DURUM_ETIKET,
  GOREV_ONCELIGI_ETIKET,
  type GorevDurumu,
  type GorevOnceligi,
  type PlanlayiciGorevi,
  type PlanlayiciVerisi,
  type Toplanti,
} from "../tipler";

type Sekme = "takvim" | "toplantilar" | "gorevler";
type DuzenlemeModu =
  | { tur: "toplanti"; id: string }
  | { tur: "gorev"; id: string }
  | null;

const GUNLER = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"];

function tarihFormat(tarih: string) {
  return new Date(`${tarih}T12:00:00`).toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    weekday: "long",
  });
}

function kisaTarih(tarih: string) {
  return new Date(`${tarih}T12:00:00`).toLocaleDateString("tr-TR");
}

export function PlanlayiciPanel({ veri }: { veri: PlanlayiciVerisi }) {
  const router = useRouter();
  const [bekliyor, baslat] = useTransition();
  const [sekme, setSekme] = useState<Sekme>("takvim");
  const [ay, setAy] = useState(new Date());
  const [seciliGun, setSeciliGun] = useState<string | null>(null);
  const [planYokGunu, setPlanYokGunu] = useState<string | null>(null);
  const [duzenlemeModu, setDuzenlemeModu] = useState<DuzenlemeModu>(null);

  const ozet = useMemo(
    () => ({
      toplanti: veri.toplantilar.length,
      gorev: veri.gorevler.length,
      bugunToplanti: veri.toplantilar.filter(
        (t) => t.tarih === new Date().toISOString().slice(0, 10),
      ).length,
      acikGorev: veri.gorevler.filter((g) => g.durum !== "tamamlandi").length,
    }),
    [veri],
  );

  const takvimGunleri = useMemo(() => {
    const yil = ay.getFullYear();
    const ayIdx = ay.getMonth();
    const ilkGun = new Date(yil, ayIdx, 1);
    const sonGun = new Date(yil, ayIdx + 1, 0);
    const baslangic = (ilkGun.getDay() + 6) % 7;
    const hucreler: { tarih: string | null; gun: number | null }[] = [];

    for (let i = 0; i < baslangic; i++) hucreler.push({ tarih: null, gun: null });
    for (let g = 1; g <= sonGun.getDate(); g++) {
      const tarih = `${yil}-${String(ayIdx + 1).padStart(2, "0")}-${String(g).padStart(2, "0")}`;
      hucreler.push({ tarih, gun: g });
    }
    return hucreler;
  }, [ay]);

  const duzenlenenToplanti =
    duzenlemeModu?.tur === "toplanti"
      ? veri.toplantilar.find((t) => t.id === duzenlemeModu.id)
      : undefined;

  const duzenlenenGorev =
    duzenlemeModu?.tur === "gorev"
      ? veri.gorevler.find((g) => g.id === duzenlemeModu.id)
      : undefined;

  function islem(yap: () => Promise<unknown>) {
    baslat(async () => {
      await yap();
      router.refresh();
    });
  }

  function gunEtkinlikleri(tarih: string | null) {
    if (!tarih) return { toplantilar: [], gorevler: [] };
    return {
      toplantilar: veri.toplantilar.filter((t) => t.tarih === tarih),
      gorevler: veri.gorevler.filter((g) => g.tarih === tarih),
    };
  }

  function duzenleToplanti(toplanti: Toplanti) {
    setSeciliGun(null);
    setSekme("toplantilar");
    setDuzenlemeModu({ tur: "toplanti", id: toplanti.id });
  }

  function duzenleGorev(gorev: PlanlayiciGorevi) {
    setSeciliGun(null);
    setSekme("gorevler");
    setDuzenlemeModu({ tur: "gorev", id: gorev.id });
  }

  const ayAdi = ay.toLocaleDateString("tr-TR", { month: "long", year: "numeric" });
  const seciliGunEtkinlikleri = gunEtkinlikleri(seciliGun);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { e: "Toplantı", d: String(ozet.toplanti) },
          { e: "Görev", d: String(ozet.gorev) },
          { e: "Bugün Toplantı", d: String(ozet.bugunToplanti) },
          { e: "Açık Görev", d: String(ozet.acikGorev) },
        ].map((k) => (
          <div key={k.e} className="rounded-2xl border border-white/8 bg-white/[0.03] p-5">
            <p className="text-xs text-slate-400">{k.e}</p>
            <p className="mt-2 text-2xl font-semibold text-white">{k.d}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {([
          { id: "takvim" as Sekme, etiket: "Takvim" },
          { id: "toplantilar" as Sekme, etiket: "Toplantılar" },
          { id: "gorevler" as Sekme, etiket: "Görevler" },
        ]).map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setSekme(s.id)}
            className={`rounded-xl border px-4 py-2 text-sm ${
              sekme === s.id ? "sekme-aktif" : "sekme-pasif"
            }`}
          >
            {s.etiket}
          </button>
        ))}
      </div>

      {sekme === "takvim" && (
        <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-semibold capitalize text-white">{ayAdi}</h3>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setAy(new Date(ay.getFullYear(), ay.getMonth() - 1, 1))}
                className="rounded-lg bg-white/10 px-3 py-1 text-sm text-slate-300"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => setAy(new Date())}
                className="rounded-lg bg-white/10 px-3 py-1 text-sm text-slate-300"
              >
                Bugün
              </button>
              <button
                type="button"
                onClick={() => setAy(new Date(ay.getFullYear(), ay.getMonth() + 1, 1))}
                className="rounded-lg bg-white/10 px-3 py-1 text-sm text-slate-300"
              >
                →
              </button>
            </div>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center text-xs text-slate-500">
            {GUNLER.map((g) => (
              <div key={g} className="py-2 font-medium">{g}</div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {takvimGunleri.map((hucre, i) => {
              const etkinlik = gunEtkinlikleri(hucre.tarih);
              const bugun = hucre.tarih === new Date().toISOString().slice(0, 10);
              const etkinlikVar = etkinlik.toplantilar.length + etkinlik.gorevler.length > 0;
              return (
                <button
                  key={i}
                  type="button"
                  disabled={!hucre.gun || !hucre.tarih}
                  onClick={() => {
                    if (!etkinlikVar) {
                      setPlanYokGunu(hucre.tarih);
                      return;
                    }
                    setSeciliGun(hucre.tarih);
                  }}
                  className={`min-h-[90px] rounded-lg border p-1 text-left transition ${
                    hucre.gun
                      ? bugun
                        ? "border-purple-400/40 bg-purple-400/10 hover:bg-purple-400/20"
                        : etkinlikVar
                          ? "border-sky-400/30 bg-sky-400/10 hover:bg-sky-400/15"
                          : "border-white/8 bg-black/20 hover:bg-white/5"
                      : "border-transparent"
                  }`}
                >
                  {hucre.gun && (
                    <>
                      <span className="text-xs font-medium text-slate-300">{hucre.gun}</span>
                      {etkinlik.toplantilar.slice(0, 2).map((t) => (
                        <p key={t.id} className="mt-0.5 truncate rounded bg-purple-500/20 px-1 text-[9px] text-purple-200">
                          {t.baslangicSaati} {t.baslik}
                        </p>
                      ))}
                      {etkinlik.gorevler.slice(0, 2).map((g) => (
                        <p key={g.id} className="mt-0.5 truncate rounded bg-emerald-500/20 px-1 text-[9px] text-emerald-200">
                          ✓ {g.baslik}
                        </p>
                      ))}
                    </>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {sekme === "toplantilar" && (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-3 lg:col-span-2">
            {[...veri.toplantilar]
              .sort((a, b) => a.tarih.localeCompare(b.tarih))
              .map((t) => (
                <div key={t.id} className="rounded-2xl border border-white/8 bg-white/[0.03] p-5">
                  <div className="flex justify-between gap-3">
                    <p className="font-medium text-white">{t.baslik}</p>
                    <div className="flex gap-1">
                      <DuzenleIkonButon onClick={() => duzenleToplanti(t)} />
                      <SilIkonButon onClick={() => islem(() => toplantiSilAction(t.id))} />
                    </div>
                  </div>
                  <p className="mt-1 text-sm text-purple-300">
                    {kisaTarih(t.tarih)} · {t.baslangicSaati}–{t.bitisSaati}
                  </p>
                  <p className="text-sm text-slate-400">{t.konum}</p>
                  <p className="mt-2 text-sm text-slate-500">{t.aciklama}</p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {t.katilimcilar.map((k) => (
                      <span key={k} className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] text-slate-400">{k}</span>
                    ))}
                  </div>
                </div>
              ))}
          </div>
          <form
            key={duzenlenenToplanti?.id ?? "yeni-toplanti"}
            action={(fd) =>
              islem(async () => {
                if (duzenlenenToplanti) {
                  await toplantiGuncelleAction(duzenlenenToplanti.id, fd);
                  setDuzenlemeModu(null);
                } else {
                  await toplantiEkleAction(fd);
                }
              })
            }
            className="modul-yan-form h-fit rounded-2xl border border-purple-400/20 bg-purple-400/5 p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-medium text-white">
                {duzenlenenToplanti ? "Toplantıyı Düzenle" : "Yeni Toplantı"}
              </h3>
              {duzenlenenToplanti && (
                <IptalIkonButon onClick={() => setDuzenlemeModu(null)} />
              )}
            </div>
            <input name="baslik" required placeholder="Başlık" defaultValue={duzenlenenToplanti?.baslik} className="form-alan w-full" />
            <input name="tarih" type="date" required defaultValue={duzenlenenToplanti?.tarih} className="form-alan w-full" />
            <input name="baslangicSaati" type="time" required defaultValue={duzenlenenToplanti?.baslangicSaati ?? "10:00"} className="form-alan w-full" />
            <input name="bitisSaati" type="time" required defaultValue={duzenlenenToplanti?.bitisSaati ?? "11:00"} className="form-alan w-full" />
            <input name="konum" placeholder="Konum" defaultValue={duzenlenenToplanti?.konum} className="form-alan w-full" />
            <input name="katilimcilar" placeholder="Katılımcılar (virgülle)" defaultValue={duzenlenenToplanti?.katilimcilar.join(", ")} className="form-alan w-full" />
            <textarea name="aciklama" placeholder="Açıklama" defaultValue={duzenlenenToplanti?.aciklama} className="form-alan-text w-full" />
            <label className="flex items-center gap-2 text-sm text-slate-300">
              <input type="checkbox" name="hatirlatma" defaultChecked={duzenlenenToplanti?.hatirlatma ?? true} />
              Hatırlatma gönder
            </label>
            <button type="submit" disabled={bekliyor} className="h-10 w-full rounded-xl bg-purple-500 text-sm text-white disabled:opacity-50">
              {duzenlenenToplanti ? "Kaydet" : "Planla"}
            </button>
          </form>
        </div>
      )}

      {sekme === "gorevler" && (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-3 lg:col-span-2">
            {[...veri.gorevler]
              .sort((a, b) => a.tarih.localeCompare(b.tarih))
              .map((g) => (
                <div key={g.id} className="rounded-2xl border border-white/8 bg-white/[0.03] p-5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <p className="font-medium text-white">{g.baslik}</p>
                    <div className="flex items-center gap-2">
                      <DuzenleIkonButon onClick={() => duzenleGorev(g)} />
                      <span className="rounded-full bg-white/10 px-2 py-1 text-xs text-slate-300">
                        {GOREV_DURUM_ETIKET[g.durum]}
                      </span>
                    </div>
                  </div>
                  <p className="mt-1 text-sm text-slate-400">{g.aciklama}</p>
                  <p className="mt-2 text-xs text-slate-500">
                    {g.tarih} · {g.atanan} · {GOREV_ONCELIGI_ETIKET[g.oncelik]}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1">
                    {(Object.keys(GOREV_DURUM_ETIKET) as GorevDurumu[]).map((d) => (
                      <button
                        key={d}
                        type="button"
                        disabled={g.durum === d}
                        onClick={() => islem(() => gorevDurumGuncelleAction(g.id, d))}
                        className="rounded-lg bg-white/5 px-2 py-1 text-xs text-slate-400 disabled:opacity-50"
                      >
                        {GOREV_DURUM_ETIKET[d]}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
          </div>
          <form
            key={duzenlenenGorev?.id ?? "yeni-gorev"}
            action={(fd) =>
              islem(async () => {
                if (duzenlenenGorev) {
                  await gorevGuncelleAction(duzenlenenGorev.id, fd);
                  setDuzenlemeModu(null);
                } else {
                  await gorevEkleAction(fd);
                }
              })
            }
            className="modul-yan-form h-fit rounded-2xl border border-emerald-400/20 bg-emerald-400/5 p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-medium text-white">
                {duzenlenenGorev ? "Görevi Düzenle" : "Yeni Görev"}
              </h3>
              {duzenlenenGorev && (
                <IptalIkonButon onClick={() => setDuzenlemeModu(null)} />
              )}
            </div>
            <input name="baslik" required placeholder="Görev başlığı" defaultValue={duzenlenenGorev?.baslik} className="form-alan w-full" />
            <textarea name="aciklama" placeholder="Açıklama" defaultValue={duzenlenenGorev?.aciklama} className="form-alan-text w-full" />
            <input name="tarih" type="date" required defaultValue={duzenlenenGorev?.tarih} className="form-alan w-full" />
            <input name="atanan" placeholder="Atanan" defaultValue={duzenlenenGorev?.atanan} className="form-alan w-full" />
            <select name="oncelik" defaultValue={duzenlenenGorev?.oncelik ?? "orta"} className="form-alan w-full">
              {(Object.keys(GOREV_ONCELIGI_ETIKET) as GorevOnceligi[]).map((k) => (
                <option key={k} value={k}>{GOREV_ONCELIGI_ETIKET[k]}</option>
              ))}
            </select>
            {duzenlenenGorev && (
              <select name="durum" defaultValue={duzenlenenGorev.durum} className="form-alan w-full">
                {(Object.keys(GOREV_DURUM_ETIKET) as GorevDurumu[]).map((k) => (
                  <option key={k} value={k}>{GOREV_DURUM_ETIKET[k]}</option>
                ))}
              </select>
            )}
            {!duzenlenenGorev && <input type="hidden" name="durum" value="yapilacak" />}
            <select name="iliskiliToplantiId" defaultValue={duzenlenenGorev?.iliskiliToplantiId ?? ""} className="form-alan w-full">
              <option value="">Toplantı bağlantısı yok</option>
              {veri.toplantilar.map((t) => (
                <option key={t.id} value={t.id}>{t.baslik}</option>
              ))}
            </select>
            <button type="submit" disabled={bekliyor} className="h-10 w-full rounded-xl bg-emerald-500 text-sm text-white disabled:opacity-50">
              {duzenlenenGorev ? "Kaydet" : "Görev Ekle"}
            </button>
          </form>
        </div>
      )}

      <YanKaydirPanel
        acik={Boolean(seciliGun)}
        baslik={seciliGun ? tarihFormat(seciliGun) : ""}
        altBaslik="Gün Detayı"
        onKapat={() => setSeciliGun(null)}
      >
        <div className="space-y-6">
          <section>
            <h3 className="mb-3 text-sm font-semibold text-purple-300">
              Toplantılar ({seciliGunEtkinlikleri.toplantilar.length})
            </h3>
            <div className="space-y-3">
              {seciliGunEtkinlikleri.toplantilar.length === 0 && (
                <p className="rounded-2xl border border-white/8 bg-white/[0.03] p-4 text-sm text-slate-500">
                  Bu gün için toplantı yok.
                </p>
              )}
              {seciliGunEtkinlikleri.toplantilar.map((t) => (
                <div key={t.id} className="rounded-2xl border border-purple-400/20 bg-purple-400/5 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-medium text-white">{t.baslik}</p>
                      <p className="text-sm text-purple-300">{t.baslangicSaati}–{t.bitisSaati}</p>
                    </div>
                    <DuzenleIkonButon onClick={() => duzenleToplanti(t)} />
                  </div>
                  <p className="mt-2 text-sm text-slate-400">{t.konum}</p>
                  <p className="mt-1 text-sm text-slate-500">{t.aciklama}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="mb-3 text-sm font-semibold text-emerald-300">
              Görevler ({seciliGunEtkinlikleri.gorevler.length})
            </h3>
            <div className="space-y-3">
              {seciliGunEtkinlikleri.gorevler.length === 0 && (
                <p className="rounded-2xl border border-white/8 bg-white/[0.03] p-4 text-sm text-slate-500">
                  Bu gün için görev yok.
                </p>
              )}
              {seciliGunEtkinlikleri.gorevler.map((g) => (
                <div key={g.id} className="rounded-2xl border border-emerald-400/20 bg-emerald-400/5 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-medium text-white">{g.baslik}</p>
                      <p className="text-sm text-slate-400">{g.atanan} · {GOREV_ONCELIGI_ETIKET[g.oncelik]}</p>
                    </div>
                    <DuzenleIkonButon onClick={() => duzenleGorev(g)} />
                  </div>
                  <p className="mt-2 text-sm text-slate-500">{g.aciklama}</p>
                  <span className="mt-3 inline-block rounded-full bg-white/10 px-2 py-1 text-xs text-slate-300">
                    {GOREV_DURUM_ETIKET[g.durum]}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </YanKaydirPanel>

      <PlanYokModal tarih={planYokGunu} onKapat={() => setPlanYokGunu(null)} />
    </div>
  );
}
