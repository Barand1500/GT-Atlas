"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  asamaEkleAction,
  gorevDurumGuncelleAction,
  gorevEkleAction,
  harcamaGuncelleAction,
  kilometreTasiDurumGuncelleAction,
  kilometreTasiEkleAction,
  notEkleAction,
  projeDurumGuncelleAction,
  projeEkleAction,
} from "../aksiyonlar";
import {
  GOREV_DURUM_ETIKET,
  ONCELIK_ETIKET,
  PROJE_DURUM_ETIKET,
  type GorevDurumu,
  type Oncelik,
  type ProjeDurumu,
  type ProjeVerisi,
} from "../tipler";

type DetaySekme = "ozet" | "asamalar" | "gorevler" | "kilometre" | "notlar";

function para(t: number) {
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 0,
  }).format(t);
}

function ilerlemeYuzdesi(veri: ProjeVerisi, projeId: string) {
  const gorevler = veri.gorevler.filter((g) => g.projeId === projeId);
  if (gorevler.length === 0) return 0;
  const tamamlanan = gorevler.filter((g) => g.durum === "tamamlandi").length;
  return Math.round((tamamlanan / gorevler.length) * 100);
}

export function ProjePanel({ veri }: { veri: ProjeVerisi }) {
  const router = useRouter();
  const [bekliyor, baslat] = useTransition();
  const [seciliProje, setSeciliProje] = useState(veri.projeler[0]?.id ?? "");
  const [detaySekme, setDetaySekme] = useState<DetaySekme>("ozet");

  const proje = veri.projeler.find((p) => p.id === seciliProje);
  const projeAsamalari = veri.asamalar
    .filter((a) => a.projeId === seciliProje)
    .sort((a, b) => a.sira - b.sira);
  const projeGorevleri = veri.gorevler.filter((g) => g.projeId === seciliProje);
  const projeKm = veri.kilometreTaslari.filter((k) => k.projeId === seciliProje);
  const projeNotlari = veri.notlar.filter((n) => n.projeId === seciliProje);

  const ozet = useMemo(
    () => ({
      toplam: veri.projeler.length,
      devam: veri.projeler.filter((p) => p.durum === "devam").length,
      gorev: veri.gorevler.length,
      tamamlanan: veri.gorevler.filter((g) => g.durum === "tamamlandi").length,
    }),
    [veri],
  );

  function islem(yap: () => Promise<unknown>) {
    baslat(async () => {
      await yap();
      router.refresh();
    });
  }

  const detaySekmeler: { id: DetaySekme; etiket: string }[] = [
    { id: "ozet", etiket: "Genel Bakış" },
    { id: "asamalar", etiket: "Aşamalar" },
    { id: "gorevler", etiket: "Görevler" },
    { id: "kilometre", etiket: "Kilometre Taşları" },
    { id: "notlar", etiket: "Notlar" },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { e: "Proje", d: String(ozet.toplam) },
          { e: "Devam Eden", d: String(ozet.devam) },
          { e: "Toplam Görev", d: String(ozet.gorev) },
          { e: "Tamamlanan Görev", d: String(ozet.tamamlanan) },
        ].map((k) => (
          <div key={k.e} className="rounded-2xl border border-white/8 bg-white/[0.03] p-5">
            <p className="text-xs text-slate-400">{k.e}</p>
            <p className="mt-2 text-2xl font-semibold text-white">{k.d}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-12">
        <div className="xl:col-span-4 space-y-3">
          <h3 className="text-sm font-medium text-slate-400">Projeler</h3>
          {veri.projeler.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setSeciliProje(p.id);
                setDetaySekme("ozet");
              }}
              className={`w-full rounded-2xl border p-4 text-left transition ${
                seciliProje === p.id
                  ? "border-indigo-400/40 bg-indigo-400/10"
                  : "border-white/8 bg-white/[0.03] hover:bg-white/[0.05]"
              }`}
            >
              <p className="font-semibold text-white">{p.ad}</p>
              <p className="mt-1 text-xs text-slate-500">{PROJE_DURUM_ETIKET[p.durum]}</p>
              <div className="mt-3 h-1.5 rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-indigo-400"
                  style={{ width: `${ilerlemeYuzdesi(veri, p.id)}%` }}
                />
              </div>
              <p className="mt-1 text-xs text-slate-500">%{ilerlemeYuzdesi(veri, p.id)} tamamlandı</p>
            </button>
          ))}

          <form
            action={(fd) =>
              islem(async () => {
                const s = await projeEkleAction(fd);
                if (s.projeId) setSeciliProje(s.projeId);
              })
            }
            className="modul-yan-form rounded-2xl border border-indigo-400/20 bg-indigo-400/5 p-4"
          >
            <h4 className="text-sm font-medium text-white">Yeni Proje</h4>
            <input name="ad" required placeholder="Proje adı" className="form-alan w-full" />
            <textarea name="aciklama" placeholder="Açıklama" className="form-alan-text w-full" />
            <input name="baslangic" type="date" required className="form-alan w-full" />
            <input name="bitis" type="date" required className="form-alan w-full" />
            <input name="butce" type="number" required placeholder="Bütçe (TL)" className="form-alan w-full" />
            <select name="oncelik" defaultValue="orta" className="form-alan w-full">
              {(Object.keys(ONCELIK_ETIKET) as Oncelik[]).map((k) => (
                <option key={k} value={k}>{ONCELIK_ETIKET[k]}</option>
              ))}
            </select>
            <input name="etiketler" placeholder="Etiketler" className="form-alan w-full" />
            <button type="submit" disabled={bekliyor} className="h-9 w-full rounded-xl bg-indigo-500 text-sm text-white">
              Proje Oluştur
            </button>
          </form>
        </div>

        {proje && (
          <div className="xl:col-span-8 space-y-4">
            <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl font-semibold text-white">{proje.ad}</h2>
                  <p className="mt-1 text-sm text-slate-400">{proje.aciklama}</p>
                </div>
                <div className="flex flex-wrap gap-1">
                  {(Object.keys(PROJE_DURUM_ETIKET) as ProjeDurumu[]).map((d) => (
                    <button
                      key={d}
                      type="button"
                      disabled={bekliyor}
                      onClick={() => islem(() => projeDurumGuncelleAction(proje.id, d))}
                      className={`rounded-lg px-2 py-1 text-xs ${
                        proje.durum === d
                          ? "bg-indigo-500/20 text-indigo-300"
                          : "bg-white/5 text-slate-500"
                      }`}
                    >
                      {PROJE_DURUM_ETIKET[d]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-3 text-sm">
                <div><span className="text-slate-500">Yönetici:</span> <span className="text-white">{proje.yonetici}</span></div>
                <div><span className="text-slate-500">Bütçe:</span> <span className="text-white">{para(proje.butce)}</span></div>
                <div><span className="text-slate-500">Harcanan:</span> <span className="text-white">{para(proje.harcanan)}</span></div>
              </div>

              <form
                key={proje.id}
                action={(fd) =>
                  islem(async () => {
                    const tutar = Number(fd.get("harcanan"));
                    if (!Number.isFinite(tutar) || tutar < 0) return;
                    await harcamaGuncelleAction(proje.id, tutar);
                  })
                }
                className="mt-3 flex items-center gap-2"
              >
                <input
                  name="harcanan"
                  type="number"
                  min={0}
                  defaultValue={proje.harcanan}
                  className="form-alan !w-auto min-w-[180px] max-w-[240px] flex-1"
                />
                <button
                  type="submit"
                  disabled={bekliyor}
                  className="btn-birincil shrink-0 px-4"
                >
                  Harcamayı Güncelle
                </button>
              </form>
            </div>

            <div className="flex flex-wrap gap-2">
              {detaySekmeler.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setDetaySekme(s.id)}
                  className={`rounded-xl border px-3 py-1.5 text-sm ${
                    detaySekme === s.id ? "sekme-aktif" : "sekme-pasif"
                  }`}
                >
                  {s.etiket}
                </button>
              ))}
            </div>

            {detaySekme === "ozet" && (
              <div className="grid gap-4 sm:grid-cols-2">
                <OzetKart baslik="Aşama" deger={String(projeAsamalari.length)} />
                <OzetKart baslik="Görev" deger={String(projeGorevleri.length)} />
                <OzetKart baslik="Kilometre Taşı" deger={String(projeKm.length)} />
                <OzetKart baslik="İlerleme" deger={`%${ilerlemeYuzdesi(veri, proje.id)}`} />
                <div className="sm:col-span-2 rounded-2xl border border-white/8 p-4">
                  <p className="text-sm text-slate-400">Ekip</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {proje.ekipUyeleri.map((u) => (
                      <span key={u} className="rounded-full bg-white/10 px-3 py-1 text-xs text-slate-300">{u}</span>
                    ))}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {proje.etiketler.map((t) => (
                      <span key={t} className="rounded-full bg-indigo-500/15 px-3 py-1 text-xs text-indigo-300">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {detaySekme === "asamalar" && (
              <div className="space-y-3">
                {projeAsamalari.map((a, i) => (
                  <div key={a.id} className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-500/20 text-sm font-bold text-indigo-300">
                        {i + 1}
                      </span>
                      <div>
                        <p className="font-medium text-white">{a.ad}</p>
                        <p className="text-xs text-slate-500">
                          {a.baslangic} → {a.bitis} · {GOREV_DURUM_ETIKET[a.durum]}
                        </p>
                      </div>
                    </div>
                    <p className="mt-2 text-sm text-slate-400">{a.aciklama}</p>
                  </div>
                ))}
                <form
                  action={(fd) => islem(() => asamaEkleAction(fd))}
                  className="grid gap-2 rounded-2xl border border-indigo-400/20 bg-indigo-400/5 p-4 sm:grid-cols-2"
                >
                  <input type="hidden" name="projeId" value={proje.id} />
                  <input name="ad" required placeholder="Aşama adı" className="form-alan sm:col-span-2" />
                  <input name="baslangic" type="date" required className="form-alan" />
                  <input name="bitis" type="date" required className="form-alan" />
                  <input name="aciklama" placeholder="Açıklama" className="form-alan sm:col-span-2" />
                  <button type="submit" className="h-9 rounded-xl bg-indigo-500 text-sm text-white sm:col-span-2 sm:max-w-xs">
                    Aşama Ekle
                  </button>
                </form>
              </div>
            )}

            {detaySekme === "gorevler" && (
              <div className="space-y-4">
                <div className="grid gap-3 md:grid-cols-4">
                  {(Object.keys(GOREV_DURUM_ETIKET) as GorevDurumu[]).map((durum) => (
                    <div key={durum} className="rounded-2xl border border-white/8 bg-white/[0.02] p-3">
                      <p className="mb-2 text-xs font-medium text-slate-400">{GOREV_DURUM_ETIKET[durum]}</p>
                      <div className="space-y-2">
                        {projeGorevleri
                          .filter((g) => g.durum === durum)
                          .map((g) => (
                            <div key={g.id} className="rounded-lg border border-white/8 bg-black/20 p-3">
                              <p className="text-sm font-medium text-white">{g.baslik}</p>
                              <p className="text-xs text-slate-500">{g.atanan} · {ONCELIK_ETIKET[g.oncelik]}</p>
                              <div className="mt-2 flex flex-wrap gap-1">
                                {(Object.keys(GOREV_DURUM_ETIKET) as GorevDurumu[])
                                  .filter((d) => d !== g.durum)
                                  .map((d) => (
                                    <button
                                      key={d}
                                      type="button"
                                      onClick={() => islem(() => gorevDurumGuncelleAction(g.id, d))}
                                      className="rounded bg-white/5 px-1.5 py-0.5 text-[10px] text-slate-400"
                                    >
                                      → {GOREV_DURUM_ETIKET[d]}
                                    </button>
                                  ))}
                              </div>
                            </div>
                          ))}
                      </div>
                    </div>
                  ))}
                </div>
                <form
                  action={(fd) => islem(() => gorevEkleAction(fd))}
                  className="grid gap-2 rounded-2xl border border-indigo-400/20 bg-indigo-400/5 p-4 sm:grid-cols-2"
                >
                  <input type="hidden" name="projeId" value={proje.id} />
                  <select name="asamaId" required className="form-alan sm:col-span-2">
                    {projeAsamalari.map((a) => (
                      <option key={a.id} value={a.id}>{a.ad}</option>
                    ))}
                  </select>
                  <input name="baslik" required placeholder="Görev başlığı" className="form-alan sm:col-span-2" />
                  <input name="atanan" placeholder="Atanan" className="form-alan" />
                  <select name="oncelik" defaultValue="orta" className="form-alan">
                    {(Object.keys(ONCELIK_ETIKET) as Oncelik[]).map((k) => (
                      <option key={k} value={k}>{ONCELIK_ETIKET[k]}</option>
                    ))}
                  </select>
                  <input name="baslangic" type="date" required className="form-alan" />
                  <input name="bitis" type="date" required className="form-alan" />
                  <textarea name="aciklama" placeholder="Açıklama" className="form-alan-text sm:col-span-2" />
                  <button type="submit" className="h-9 rounded-xl bg-indigo-500 text-sm text-white sm:max-w-xs">
                    Görev Ekle
                  </button>
                </form>
              </div>
            )}

            {detaySekme === "kilometre" && (
              <div className="space-y-3">
                {projeKm
                  .sort((a, b) => a.tarih.localeCompare(b.tarih))
                  .map((km) => (
                    <div key={km.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/8 p-4">
                      <div>
                        <p className="font-medium text-white">{km.ad}</p>
                        <p className="text-sm text-slate-400">{km.aciklama}</p>
                        <p className="text-xs text-slate-500">{new Date(km.tarih).toLocaleDateString("tr-TR")}</p>
                      </div>
                      <div className="flex gap-1">
                        {(["bekliyor", "tamamlandi", "gecikti"] as const).map((d) => (
                          <button
                            key={d}
                            type="button"
                            onClick={() => islem(() => kilometreTasiDurumGuncelleAction(km.id, d))}
                            className={`rounded-lg px-2 py-1 text-xs capitalize ${
                              km.durum === d ? "bg-indigo-500/20 text-indigo-300" : "bg-white/5 text-slate-500"
                            }`}
                          >
                            {d}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                <form
                  action={(fd) => islem(() => kilometreTasiEkleAction(fd))}
                  className="grid gap-2 rounded-2xl border border-indigo-400/20 bg-indigo-400/5 p-4 sm:grid-cols-2"
                >
                  <input type="hidden" name="projeId" value={proje.id} />
                  <input name="ad" required placeholder="Kilometre taşı adı" className="form-alan sm:col-span-2" />
                  <input name="tarih" type="date" required className="form-alan" />
                  <input name="aciklama" placeholder="Açıklama" className="form-alan" />
                  <button type="submit" className="h-9 rounded-xl bg-indigo-500 text-sm text-white sm:col-span-2 sm:max-w-xs">
                    Ekle
                  </button>
                </form>
              </div>
            )}

            {detaySekme === "notlar" && (
              <div className="space-y-3">
                {projeNotlari.map((n) => (
                  <div key={n.id} className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                    <p className="text-sm text-slate-300">{n.icerik}</p>
                    <p className="mt-2 text-xs text-slate-500">{n.yazar} · {n.tarih}</p>
                  </div>
                ))}
                <form
                  action={(fd) => islem(() => notEkleAction(fd))}
                  className="modul-yan-form rounded-2xl border border-indigo-400/20 bg-indigo-400/5 p-4"
                >
                  <input type="hidden" name="projeId" value={proje.id} />
                  <textarea name="icerik" required placeholder="Proje notu..." className="form-alan-text w-full" />
                  <button type="submit" className="h-9 rounded-xl bg-indigo-500 px-4 text-sm text-white">
                    Not Ekle
                  </button>
                </form>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function OzetKart({ baslik, deger }: { baslik: string; deger: string }) {
  return (
    <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
      <p className="text-xs text-slate-400">{baslik}</p>
      <p className="mt-1 text-xl font-semibold text-white">{deger}</p>
    </div>
  );
}
