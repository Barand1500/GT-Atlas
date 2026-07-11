"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  destekDurumGuncelleAction,
  destekTalebiEkleAction,
  destekYanitEkleAction,
  firsatAsamaGuncelleAction,
  firsatEkleAction,
  gorusmeEkleAction,
  musteriEkleAction,
} from "../aksiyonlar";
import {
  DESTEK_DURUM_ETIKET,
  DESTEK_ONCELIGI_ETIKET,
  FIRSAT_ASAMA_ETIKET,
  MUSTERI_DURUM_ETIKET,
  type DestekDurumu,
  type FirsatAsamasi,
  type MusteriCrmVerisi,
  type MusteriDurumu,
} from "../tipler";

type Sekme = "musteriler" | "firsatlar" | "gorusmeler" | "destek";

interface CrmPanelProps {
  veri: MusteriCrmVerisi;
}

function para(t: number) {
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 0,
  }).format(t);
}

function musteriAdi(veri: MusteriCrmVerisi, id: string) {
  return veri.musteriler.find((m) => m.id === id)?.firmaAdi ?? "—";
}

export function CrmPanel({ veri }: CrmPanelProps) {
  const router = useRouter();
  const [sekme, setSekme] = useState<Sekme>("musteriler");
  const [bekliyor, baslat] = useTransition();
  const [seciliMusteri, setSeciliMusteri] = useState<string | null>(null);
  const [seciliDestek, setSeciliDestek] = useState<string | null>(null);

  const ozet = useMemo(
    () => ({
      musteri: veri.musteriler.length,
      aktifFirsat: veri.firsatlar.filter(
        (f) => f.asama !== "kazanildi" && f.asama !== "kaybedildi",
      ).length,
      acikDestek: veri.destekTalepleri.filter((d) => d.durum !== "cozuldu")
        .length,
      pipeline: veri.firsatlar
        .filter((f) => f.asama !== "kaybedildi")
        .reduce((t, f) => t + f.deger, 0),
    }),
    [veri],
  );

  function islem(yap: () => Promise<unknown>) {
    baslat(async () => {
      await yap();
      router.refresh();
    });
  }

  const sekmeler: { id: Sekme; etiket: string }[] = [
    { id: "musteriler", etiket: "Müşteriler" },
    { id: "firsatlar", etiket: "Fırsatlar" },
    { id: "gorusmeler", etiket: "Görüşmeler" },
    { id: "destek", etiket: "Destek Talepleri" },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { e: "Müşteri", d: String(ozet.musteri) },
          { e: "Aktif Fırsat", d: String(ozet.aktifFirsat) },
          { e: "Açık Destek", d: String(ozet.acikDestek) },
          { e: "Pipeline", d: para(ozet.pipeline) },
        ].map((k) => (
          <div key={k.e} className="rounded-2xl border border-white/8 bg-white/[0.03] p-5">
            <p className="text-xs text-slate-400">{k.e}</p>
            <p className="mt-2 text-2xl font-semibold text-white">{k.d}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {sekmeler.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setSekme(s.id)}
            className={`rounded-xl border px-4 py-2 text-sm font-medium transition ${
              sekme === s.id ? "sekme-aktif" : "sekme-pasif"
            }`}
          >
            {s.etiket}
          </button>
        ))}
      </div>

      {sekme === "musteriler" && (
        <MusterilerSekmesi
          veri={veri}
          bekliyor={bekliyor}
          secili={seciliMusteri}
          sec={setSeciliMusteri}
          islem={islem}
          musteriEkle={musteriEkleAction}
        />
      )}
      {sekme === "firsatlar" && (
        <FirsatlarSekmesi veri={veri} bekliyor={bekliyor} islem={islem} />
      )}
      {sekme === "gorusmeler" && (
        <GorusmelerSekmesi veri={veri} bekliyor={bekliyor} islem={islem} />
      )}
      {sekme === "destek" && (
        <DestekSekmesi
          veri={veri}
          bekliyor={bekliyor}
          secili={seciliDestek}
          sec={setSeciliDestek}
          islem={islem}
        />
      )}
    </div>
  );
}

function MusterilerSekmesi({
  veri,
  bekliyor,
  secili,
  sec,
  islem,
  musteriEkle,
}: {
  veri: MusteriCrmVerisi;
  bekliyor: boolean;
  secili: string | null;
  sec: (id: string | null) => void;
  islem: (yap: () => Promise<unknown>) => void;
  musteriEkle: typeof musteriEkleAction;
}) {
  const detay = veri.musteriler.find((m) => m.id === secili);

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-4">
        {veri.musteriler.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => sec(m.id)}
            className={`w-full rounded-2xl border p-5 text-left transition ${
              secili === m.id
                ? "border-violet-400/40 bg-violet-400/10"
                : "border-white/8 bg-white/[0.03] hover:bg-white/[0.05]"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-semibold text-white">{m.firmaAdi}</p>
                <p className="text-sm text-slate-400">
                  {m.yetkili} · {m.sektor}
                </p>
              </div>
              <span className="rounded-full bg-white/10 px-2 py-1 text-xs text-slate-300">
                {MUSTERI_DURUM_ETIKET[m.durum]}
              </span>
            </div>
            <p className="mt-2 text-sm text-slate-500">{m.email} · {m.telefon}</p>
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {detay && (
          <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-5">
            <h3 className="font-semibold text-white">{detay.firmaAdi}</h3>
            <dl className="mt-4 space-y-2 text-sm">
              <div><dt className="text-slate-500">Yetkili</dt><dd className="text-slate-200">{detay.yetkili}</dd></div>
              <div><dt className="text-slate-500">Adres</dt><dd className="text-slate-200">{detay.adres}</dd></div>
              <div><dt className="text-slate-500">Notlar</dt><dd className="text-slate-200">{detay.notlar || "—"}</dd></div>
            </dl>
          </div>
        )}

        <form
          action={(fd) => islem(() => musteriEkle(fd))}
          className="modul-yan-form rounded-2xl border border-violet-400/20 bg-violet-400/5 p-5"
        >
          <h3 className="font-medium text-white">Yeni Müşteri</h3>
          <input name="firmaAdi" required placeholder="Firma adı" className="form-alan w-full" />
          <input name="yetkili" required placeholder="Yetkili" className="form-alan w-full" />
          <input name="email" type="email" required placeholder="E-posta" className="form-alan w-full" />
          <input name="telefon" placeholder="Telefon" className="form-alan w-full" />
          <select name="sektor" className="form-alan w-full">
            {veri.sektorler.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          <select name="durum" defaultValue="potansiyel" className="form-alan w-full">
            {(Object.keys(MUSTERI_DURUM_ETIKET) as MusteriDurumu[]).map((k) => (
              <option key={k} value={k}>{MUSTERI_DURUM_ETIKET[k]}</option>
            ))}
          </select>
          <input name="adres" placeholder="Adres" className="form-alan w-full" />
          <textarea name="notlar" placeholder="Notlar" className="form-alan-text w-full" />
          <button type="submit" disabled={bekliyor} className="h-10 w-full rounded-xl bg-violet-500 text-sm font-medium text-white">
            Kaydet
          </button>
        </form>
      </div>
    </div>
  );
}

function FirsatlarSekmesi({
  veri,
  bekliyor,
  islem,
}: {
  veri: MusteriCrmVerisi;
  bekliyor: boolean;
  islem: (yap: () => Promise<unknown>) => void;
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-3">
        {veri.firsatlar.map((f) => (
          <div key={f.id} className="rounded-2xl border border-white/8 bg-white/[0.03] p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-semibold text-white">{f.baslik}</p>
                <p className="text-sm text-slate-400">{musteriAdi(veri, f.musteriId)}</p>
              </div>
              <p className="text-lg font-semibold text-emerald-300">{para(f.deger)}</p>
            </div>
            <p className="mt-2 text-sm text-slate-500">{f.aciklama}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <span className="rounded-full bg-violet-500/15 px-2 py-1 text-xs text-violet-300">
                {FIRSAT_ASAMA_ETIKET[f.asama]}
              </span>
              <span className="text-xs text-slate-500">
                Kapanış: {new Date(f.kapanisTarihi).toLocaleDateString("tr-TR")}
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-1">
              {(Object.keys(FIRSAT_ASAMA_ETIKET) as FirsatAsamasi[]).map((a) => (
                <button
                  key={a}
                  type="button"
                  disabled={bekliyor || f.asama === a}
                  onClick={() => islem(() => firsatAsamaGuncelleAction(f.id, a))}
                  className="rounded-lg bg-white/5 px-2 py-1 text-xs text-slate-400 hover:text-white"
                >
                  {FIRSAT_ASAMA_ETIKET[a]}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <form
        action={(fd) => islem(() => firsatEkleAction(fd))}
        className="modul-yan-form rounded-2xl border border-violet-400/20 bg-violet-400/5 p-5 h-fit"
      >
        <h3 className="font-medium text-white">Yeni Fırsat</h3>
        <select name="musteriId" required className="form-alan w-full">
          {veri.musteriler.map((m) => (
            <option key={m.id} value={m.id}>{m.firmaAdi}</option>
          ))}
        </select>
        <input name="baslik" required placeholder="Başlık" className="form-alan w-full" />
        <input name="deger" type="number" required placeholder="Değer (TL)" className="form-alan w-full" />
        <input name="kapanisTarihi" type="date" required className="form-alan w-full" />
        <select name="asama" defaultValue="ilk_temas" className="form-alan w-full">
          {(Object.keys(FIRSAT_ASAMA_ETIKET) as FirsatAsamasi[]).map((k) => (
            <option key={k} value={k}>{FIRSAT_ASAMA_ETIKET[k]}</option>
          ))}
        </select>
        <textarea name="aciklama" placeholder="Açıklama" className="form-alan-text w-full" />
        <button type="submit" disabled={bekliyor} className="h-10 w-full rounded-xl bg-violet-500 text-sm text-white">
          Ekle
        </button>
      </form>
    </div>
  );
}

function GorusmelerSekmesi({
  veri,
  bekliyor,
  islem,
}: {
  veri: MusteriCrmVerisi;
  bekliyor: boolean;
  islem: (yap: () => Promise<unknown>) => void;
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-3">
        {veri.gorusmeler.map((g) => (
          <div key={g.id} className="rounded-2xl border border-white/8 bg-white/[0.03] p-5">
            <div className="flex justify-between gap-3">
              <p className="font-medium text-white">{g.konu}</p>
              <span className="text-xs text-slate-500">
                {new Date(g.tarih).toLocaleDateString("tr-TR")}
              </span>
            </div>
            <p className="mt-1 text-sm text-violet-300">{musteriAdi(veri, g.musteriId)}</p>
            <p className="mt-2 text-sm text-slate-400">{g.not}</p>
            <p className="mt-2 text-xs text-slate-500">
              Sonraki adım: {g.sonrakiAdim} · {g.gorusmeyiYapan}
            </p>
          </div>
        ))}
      </div>

      <form
        action={(fd) => islem(() => gorusmeEkleAction(fd))}
        className="modul-yan-form rounded-2xl border border-violet-400/20 bg-violet-400/5 p-5 h-fit"
      >
        <h3 className="font-medium text-white">Görüşme Kaydı</h3>
        <select name="musteriId" required className="form-alan w-full">
          {veri.musteriler.map((m) => (
            <option key={m.id} value={m.id}>{m.firmaAdi}</option>
          ))}
        </select>
        <input name="tarih" type="date" required defaultValue={new Date().toISOString().slice(0, 10)} className="form-alan w-full" />
        <input name="konu" required placeholder="Konu" className="form-alan w-full" />
        <textarea name="not" required placeholder="Görüşme notu" className="form-alan-text w-full" />
        <input name="sonrakiAdim" placeholder="Sonraki adım" className="form-alan w-full" />
        <button type="submit" disabled={bekliyor} className="h-10 w-full rounded-xl bg-violet-500 text-sm text-white">
          Kaydet
        </button>
      </form>
    </div>
  );
}

function DestekSekmesi({
  veri,
  bekliyor,
  secili,
  sec,
  islem,
}: {
  veri: MusteriCrmVerisi;
  bekliyor: boolean;
  secili: string | null;
  sec: (id: string | null) => void;
  islem: (yap: () => Promise<unknown>) => void;
}) {
  const talep = veri.destekTalepleri.find((t) => t.id === secili);

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-3">
        {veri.destekTalepleri.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => sec(t.id)}
            className={`w-full rounded-2xl border p-5 text-left ${
              secili === t.id
                ? "border-teal-400/40 bg-teal-400/10"
                : "border-white/8 bg-white/[0.03]"
            }`}
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <p className="font-medium text-white">{t.baslik}</p>
              <span className="rounded-full bg-white/10 px-2 py-1 text-xs text-slate-300">
                {DESTEK_DURUM_ETIKET[t.durum]}
              </span>
            </div>
            <p className="mt-1 text-sm text-slate-400">
              {musteriAdi(veri, t.musteriId)} · {DESTEK_ONCELIGI_ETIKET[t.oncelik]} öncelik
            </p>
            <p className="mt-2 line-clamp-2 text-sm text-slate-500">{t.aciklama}</p>
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {talep && (
          <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-5">
            <h3 className="font-semibold text-white">{talep.baslik}</h3>
            <p className="mt-2 text-sm text-slate-400">{talep.aciklama}</p>
            <div className="mt-3 flex flex-wrap gap-1">
              {(Object.keys(DESTEK_DURUM_ETIKET) as DestekDurumu[]).map((d) => (
                <button
                  key={d}
                  type="button"
                  disabled={bekliyor}
                  onClick={() => islem(() => destekDurumGuncelleAction(talep.id, d))}
                  className="rounded-lg bg-white/5 px-2 py-1 text-xs text-slate-400"
                >
                  {DESTEK_DURUM_ETIKET[d]}
                </button>
              ))}
            </div>
            <div className="mt-4 space-y-2">
              {talep.yanitlar.map((y) => (
                <div key={y.id} className="rounded-lg bg-black/20 p-3 text-sm">
                  <p className="text-slate-300">{y.mesaj}</p>
                  <p className="mt-1 text-xs text-slate-500">{y.yazar} · {y.tarih}</p>
                </div>
              ))}
            </div>
            <form
              action={(fd) => islem(() => destekYanitEkleAction(fd))}
              className="mt-4 space-y-2"
            >
              <input type="hidden" name="talepId" value={talep.id} />
              <textarea name="mesaj" required placeholder="Yanıt yaz..." className="form-alan-text w-full" />
              <button type="submit" disabled={bekliyor} className="h-9 rounded-lg bg-teal-500 px-4 text-sm text-white">
                Yanıtla
              </button>
            </form>
          </div>
        )}

        <form
          action={(fd) => islem(() => destekTalebiEkleAction(fd))}
          className="modul-yan-form rounded-2xl border border-teal-400/20 bg-teal-400/5 p-5"
        >
          <h3 className="font-medium text-white">Yeni Destek Talebi</h3>
          <select name="musteriId" required className="form-alan w-full">
            {veri.musteriler.map((m) => (
              <option key={m.id} value={m.id}>{m.firmaAdi}</option>
            ))}
          </select>
          <input name="baslik" required placeholder="Başlık" className="form-alan w-full" />
          <textarea name="aciklama" required placeholder="Sorun açıklaması" className="form-alan-text w-full" />
          <select name="oncelik" defaultValue="orta" className="form-alan w-full">
            <option value="dusuk">Düşük</option>
            <option value="orta">Orta</option>
            <option value="yuksek">Yüksek</option>
            <option value="acil">Acil</option>
          </select>
          <button type="submit" disabled={bekliyor} className="h-10 w-full rounded-xl bg-teal-500 text-sm text-white">
            Talep Oluştur
          </button>
        </form>
      </div>
    </div>
  );
}
