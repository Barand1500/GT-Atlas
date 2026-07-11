"use client";

import { useMemo, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  arsivAyarlariGuncelleAction,
  belgeArsivleAction,
  belgeSilAction,
  belgeYukleAction,
  kategoriEkleAction,
} from "../aksiyonlar";
import type { BelgeArsiviVerisi } from "../tipler";

type Sekme = "belgeler" | "ayarlar";

function boyutFormat(byte: number) {
  if (byte < 1024) return `${byte} B`;
  if (byte < 1024 * 1024) return `${(byte / 1024).toFixed(1)} KB`;
  return `${(byte / (1024 * 1024)).toFixed(1)} MB`;
}

export function BelgeArsiviPanel({ veri }: { veri: BelgeArsiviVerisi }) {
  const router = useRouter();
  const [bekliyor, baslat] = useTransition();
  const [sekme, setSekme] = useState<Sekme>("belgeler");
  const [arama, setArama] = useState("");
  const [kategoriFiltre, setKategoriFiltre] = useState("tumu");
  const [sadeceArsiv, setSadeceArsiv] = useState(false);
  const [seciliDosya, setSeciliDosya] = useState<File | null>(null);
  const dosyaInputRef = useRef<HTMLInputElement>(null);

  const ozet = useMemo(
    () => ({
      toplam: veri.belgeler.length,
      arsiv: veri.belgeler.filter((b) => b.arsivlendi).length,
      boyut: veri.belgeler.reduce((t, b) => t + b.boyut, 0),
      kategori: veri.kategoriler.length,
    }),
    [veri],
  );

  const filtrelenmis = veri.belgeler.filter((b) => {
    const aramaUygun =
      !arama ||
      b.ad.toLowerCase().includes(arama.toLowerCase()) ||
      b.etiketler.some((e) => e.toLowerCase().includes(arama.toLowerCase()));
    const kategoriUygun = kategoriFiltre === "tumu" || b.kategori === kategoriFiltre;
    const arsivUygun = !sadeceArsiv || b.arsivlendi;
    return aramaUygun && kategoriUygun && arsivUygun;
  });

  function islem(yap: () => Promise<unknown>) {
    baslat(async () => {
      await yap();
      setSeciliDosya(null);
      router.refresh();
    });
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { e: "Toplam Belge", d: String(ozet.toplam) },
          { e: "Arşivlenen", d: String(ozet.arsiv) },
          { e: "Toplam Boyut", d: boyutFormat(ozet.boyut) },
          { e: "Kategori", d: String(ozet.kategori) },
        ].map((k) => (
          <div key={k.e} className="rounded-2xl border border-white/8 bg-white/[0.03] p-5">
            <p className="text-xs text-slate-400">{k.e}</p>
            <p className="mt-2 text-2xl font-semibold text-white">{k.d}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {(["belgeler", "ayarlar"] as Sekme[]).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setSekme(s)}
            className={`rounded-xl border px-4 py-2 text-sm ${
              sekme === s ? "sekme-aktif" : "sekme-pasif"
            }`}
          >
            {s === "belgeler" ? "Belgeler" : "Arşiv Ayarları"}
          </button>
        ))}
      </div>

      {sekme === "belgeler" && (
        <>
          <div className="flex flex-wrap gap-3">
            <input
              value={arama}
              onChange={(e) => setArama(e.target.value)}
              placeholder="Belge veya etiket ara..."
              className="form-alan min-w-[200px] flex-1"
            />
            <select
              value={kategoriFiltre}
              onChange={(e) => setKategoriFiltre(e.target.value)}
              className="form-alan"
            >
              <option value="tumu">Tüm Kategoriler</option>
              {veri.kategoriler.map((k) => (
                <option key={k} value={k}>{k}</option>
              ))}
            </select>
            <label className="flex items-center gap-2 text-sm text-slate-400">
              <input
                type="checkbox"
                checked={sadeceArsiv}
                onChange={(e) => setSadeceArsiv(e.target.checked)}
                className="accent-sky-500"
              />
              Sadece arşiv
            </label>
          </div>

          <form
            action={(fd) => islem(() => belgeYukleAction(fd))}
            className="grid gap-3 rounded-2xl border border-slate-400/20 bg-slate-400/5 p-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            <h3 className="text-sm font-medium text-white sm:col-span-2 lg:col-span-3">
              Dosya Yükle
            </h3>
            <input name="ad" placeholder="Belge adı" className="form-alan" />
            <select name="kategori" defaultValue={veri.ayarlar.varsayilanKategori} className="form-alan">
              {veri.kategoriler.map((k) => (
                <option key={k} value={k}>{k}</option>
              ))}
            </select>
            <input name="etiketler" placeholder="Etiketler (virgülle)" className="form-alan" />
            <input name="aciklama" placeholder="Açıklama" className="form-alan sm:col-span-2" />
            <div className="sm:col-span-2 lg:col-span-3">
              <input
                ref={dosyaInputRef}
                name="dosya"
                type="file"
                required
                accept={veri.ayarlar.izinVerilenUzantilar.join(",")}
                className="sr-only"
                onChange={(e) => setSeciliDosya(e.target.files?.[0] ?? null)}
              />
              <div className="rounded-2xl border border-dashed border-slate-400/30 bg-slate-950/30 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-white">
                      {seciliDosya ? seciliDosya.name : "Dosya seçilmedi"}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {seciliDosya
                        ? boyutFormat(seciliDosya.size)
                        : "Yüklemek istediğiniz belgeyi seçin."}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    {seciliDosya && (
                      <button
                        type="button"
                        onClick={() => {
                          setSeciliDosya(null);
                          if (dosyaInputRef.current) dosyaInputRef.current.value = "";
                        }}
                        className="rounded-xl border border-white/10 px-3 py-2 text-xs text-slate-300"
                      >
                        Temizle
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => dosyaInputRef.current?.click()}
                      className="rounded-xl bg-sky-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-sky-400"
                    >
                      Dosya Seç
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <p className="text-xs text-slate-500 sm:col-span-2 lg:col-span-3">
              Max {veri.ayarlar.maxBoyutMb} MB · İzinli: {veri.ayarlar.izinVerilenUzantilar.join(", ")}
            </p>
            <button type="submit" disabled={bekliyor} className="h-10 rounded-xl bg-slate-500 text-sm text-white sm:max-w-xs">
              {bekliyor ? "Yükleniyor..." : "Yükle ve Kaydet"}
            </button>
          </form>

          <div className="space-y-3">
            {filtrelenmis.map((b) => (
              <div
                key={b.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/8 bg-white/[0.03] p-5"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-white">{b.ad}</p>
                    {b.arsivlendi && (
                      <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] text-amber-300">
                        Arşiv
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-slate-400">
                    {b.kategori} · {b.dosyaAdi} · {boyutFormat(b.boyut)} · v{b.versiyon}
                  </p>
                  <p className="text-xs text-slate-500">
                    {b.yukleyen} · {b.yuklemeTarihi}
                  </p>
                  {b.etiketler.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {b.etiketler.map((t) => (
                        <span key={t} className="rounded bg-white/10 px-2 py-0.5 text-[10px] text-slate-400">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={`/api/belgeler/${b.id}/indir`}
                    className="rounded-lg bg-sky-500/15 px-3 py-1.5 text-xs text-sky-300"
                  >
                    İndir
                  </a>
                  <button
                    type="button"
                    onClick={() => islem(() => belgeArsivleAction(b.id, !b.arsivlendi))}
                    className="rounded-lg bg-amber-500/15 px-3 py-1.5 text-xs text-amber-300"
                  >
                    {b.arsivlendi ? "Arşivden Çıkar" : "Arşivle"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!veri.ayarlar.silmeOnayi || confirm("Belgeyi silmek istiyor musunuz?")) {
                        islem(() => belgeSilAction(b.id));
                      }
                    }}
                    className="rounded-lg bg-red-500/15 px-3 py-1.5 text-xs text-red-300"
                  >
                    Sil
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {sekme === "ayarlar" && (
        <div className="grid gap-6 lg:grid-cols-2">
          <form
            action={(fd) => islem(() => arsivAyarlariGuncelleAction(fd))}
            className="modul-yan-form rounded-2xl border border-slate-400/20 bg-slate-400/5 p-6"
          >
            <h3 className="font-medium text-white">Arşiv Ayarları</h3>
            <label className="block text-xs text-slate-400">
              Maksimum dosya boyutu (MB)
              <input name="maxBoyutMb" type="number" defaultValue={veri.ayarlar.maxBoyutMb} className="form-alan mt-1 w-full" />
            </label>
            <label className="block text-xs text-slate-400">
              İzin verilen uzantılar (virgülle)
              <input
                name="izinVerilenUzantilar"
                defaultValue={veri.ayarlar.izinVerilenUzantilar.join(", ")}
                className="form-alan mt-1 w-full"
              />
            </label>
            <label className="block text-xs text-slate-400">
              Otomatik arşiv (gün)
              <input name="otomatikArsivGun" type="number" defaultValue={veri.ayarlar.otomatikArsivGun} className="form-alan mt-1 w-full" />
            </label>
            <label className="block text-xs text-slate-400">
              Varsayılan kategori
              <select name="varsayilanKategori" defaultValue={veri.ayarlar.varsayilanKategori} className="form-alan mt-1 w-full">
                {veri.kategoriler.map((k) => (
                  <option key={k} value={k}>{k}</option>
                ))}
              </select>
            </label>
            <label className="flex items-center gap-2 text-sm text-slate-300">
              <input type="checkbox" name="yedeklemeAktif" defaultChecked={veri.ayarlar.yedeklemeAktif} />
              Yedekleme aktif
            </label>
            <label className="flex items-center gap-2 text-sm text-slate-300">
              <input type="checkbox" name="silmeOnayi" defaultChecked={veri.ayarlar.silmeOnayi} />
              Silmeden önce onay iste
            </label>
            <button type="submit" className="h-10 rounded-xl bg-slate-500 text-sm text-white">
              Ayarları Kaydet
            </button>
          </form>

          <form
            action={(fd) => islem(() => kategoriEkleAction(fd))}
            className="modul-yan-form rounded-2xl border border-white/8 bg-white/[0.03] p-6"
          >
            <h3 className="font-medium text-white">Kategoriler</h3>
            <ul className="space-y-1 text-sm text-slate-400">
              {veri.kategoriler.map((k) => (
                <li key={k} className="rounded-lg bg-black/20 px-3 py-2">{k}</li>
              ))}
            </ul>
            <input name="kategori" placeholder="Yeni kategori adı" className="form-alan w-full" />
            <button type="submit" className="h-10 rounded-xl bg-white/10 text-sm text-white">
              Kategori Ekle
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
