"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  harcamaEkleAction,
  harcamaGuncelleAction,
  harcamaSilAction,
  harcamaTopluSilAction,
} from "../aksiyonlar";
import { kategoriAdi } from "../veri-yardimci";
import type { FisTakipVerisi } from "../tipler";
import { excelIndir, isoTarih, tarihGoster, tutarGoster } from "../yardimci";
import { GorselIleEkleModal } from "./GorselIleEkleModal";
import { HizliTopluEkleModal } from "./HizliTopluEkleModal";

type Siralama = "tarih-yeni" | "tarih-eski" | "tutar-yuksek" | "tutar-dusuk";

export function HarcamalarSayfasi({ veri }: { veri: FisTakipVerisi }) {
  const router = useRouter();
  const [bekliyor, baslat] = useTransition();
  const [secili, setSecili] = useState<number[]>([]);
  const [baslangic, setBaslangic] = useState("");
  const [bitis, setBitis] = useState("");
  const [kategoriFiltre, setKategoriFiltre] = useState("tumu");
  const [siralama, setSiralama] = useState<Siralama>("tarih-yeni");
  const [topluAcik, setTopluAcik] = useState(false);
  const [gorselAcik, setGorselAcik] = useState(false);
  const [duzenle, setDuzenle] = useState<{
    id: number;
    alan: "tarih" | "tutar" | "aciklama" | "kategoriId";
  } | null>(null);

  const varsayilanKat =
    veri.kategoriler.find((k) => k.ad === "Öğle Yemeği")?.id ??
    veri.kategoriler[0]?.id ??
    1;

  const liste = useMemo(() => {
    let kayitlar = [...veri.harcamalar];
    if (baslangic) kayitlar = kayitlar.filter((h) => h.tarih >= baslangic);
    if (bitis) kayitlar = kayitlar.filter((h) => h.tarih <= bitis);
    if (kategoriFiltre !== "tumu") {
      kayitlar = kayitlar.filter((h) => h.kategoriId === Number(kategoriFiltre));
    }
    kayitlar.sort((a, b) => {
      if (siralama === "tarih-yeni") {
        return b.tarih.localeCompare(a.tarih) || b.id - a.id;
      }
      if (siralama === "tarih-eski") {
        return a.tarih.localeCompare(b.tarih) || a.id - b.id;
      }
      if (siralama === "tutar-yuksek") {
        return b.tutar - a.tutar || b.id - a.id;
      }
      return a.tutar - b.tutar || a.id - b.id;
    });
    return kayitlar;
  }, [veri.harcamalar, baslangic, bitis, kategoriFiltre, siralama]);

  const toplam = liste.reduce((t, h) => t + h.tutar, 0);

  function yenile() {
    router.refresh();
  }

  function hucreKaydet(id: number, alan: typeof duzenle extends null ? never : NonNullable<typeof duzenle>["alan"], deger: string) {
    baslat(async () => {
      await harcamaGuncelleAction(id, alan, deger);
      setDuzenle(null);
      yenile();
    });
  }

  function excelAktar() {
    excelIndir(
      ["ID", "Tarih", "Tutar", "Açıklama", "Kategori"],
      liste.map((h) => [
        h.id,
        tarihGoster(h.tarih),
        h.tutar,
        h.aciklama,
        kategoriAdi(veri, h.kategoriId),
      ]),
      "harcamalar.csv",
    );
  }

  return (
    <>
      <div className="fis-ust-cubuk">
        <div className="fis-sayfa-baslik">
          <h1>Harcamalar</h1>
          <p>Çift tıklayarak hücreleri düzenleyin. Excel olarak indirebilirsiniz.</p>
        </div>
        <div className="fis-dugme-grup">
          <button type="button" className="fis-dugme fis-dugme-yesil" onClick={() => setGorselAcik(true)}>
            📷 Görsel ile Ekle
          </button>
          <button type="button" className="fis-dugme fis-dugme-mavi" onClick={() => document.getElementById("hizli-form")?.scrollIntoView({ behavior: "smooth" })}>
            + Yeni Ekle
          </button>
          <button type="button" className="fis-dugme" onClick={() => setTopluAcik(true)}>
            Hızlı Toplu Ekle
          </button>
          <button type="button" className="fis-dugme" onClick={excelAktar}>
            Excel İndir
          </button>
          <button
            type="button"
            className="fis-dugme fis-dugme-kirmizi"
            disabled={secili.length === 0}
            onClick={() => {
              if (!confirm(`${secili.length} kayıt silinsin mi?`)) return;
              baslat(async () => {
                await harcamaTopluSilAction(secili);
                setSecili([]);
                yenile();
              });
            }}
          >
            Toplu Sil
          </button>
        </div>
      </div>

      <form
        id="hizli-form"
        action={(fd) =>
          baslat(async () => {
            await harcamaEkleAction(fd);
            yenile();
          })
        }
        className="fis-hizli-form"
      >
        <input
          name="tarih"
          type="date"
          defaultValue={isoTarih(new Date())}
          className="fis-girdi"
          required
        />
        <input
          name="tutar"
          type="number"
          step="0.01"
          placeholder="Tutar (₺)"
          className="fis-girdi"
          style={{ width: 120 }}
          required
        />
        <input
          name="aciklama"
          placeholder="Ne alındı?"
          className="fis-girdi"
          style={{ flex: 1, minWidth: 160 }}
          required
        />
        <select name="kategoriId" defaultValue={varsayilanKat} className="fis-girdi">
          {veri.kategoriler.map((k) => (
            <option key={k.id} value={k.id}>{k.ad}</option>
          ))}
        </select>
        <button type="submit" className="fis-dugme fis-dugme-mavi" disabled={bekliyor}>
          Kaydet
        </button>
      </form>

      <div className="fis-filtre-cubugu">
        <label>
          Başlangıç{" "}
          <input type="date" className="fis-girdi" value={baslangic} onChange={(e) => setBaslangic(e.target.value)} />
        </label>
        <label>
          Bitiş{" "}
          <input type="date" className="fis-girdi" value={bitis} onChange={(e) => setBitis(e.target.value)} />
        </label>
        <select className="fis-girdi" value={kategoriFiltre} onChange={(e) => setKategoriFiltre(e.target.value)}>
          <option value="tumu">Tüm kategoriler</option>
          {veri.kategoriler.map((k) => (
            <option key={k.id} value={k.id}>{k.ad}</option>
          ))}
        </select>
        <select className="fis-girdi" value={siralama} onChange={(e) => setSiralama(e.target.value as Siralama)}>
          <option value="tarih-yeni">Sırala: Tarih (Yeni → Eski)</option>
          <option value="tarih-eski">Tarih (Eski → Yeni)</option>
          <option value="tutar-yuksek">Tutar (Yüksek → Düşük)</option>
          <option value="tutar-dusuk">Tutar (Düşük → Yüksek)</option>
        </select>
        <span className="fis-toplam">Toplam: {tutarGoster(toplam)}</span>
      </div>

      <div className="fis-tablo-kapsayici">
        <table className="fis-tablo">
          <thead>
            <tr>
              <th style={{ width: 40 }}>
                <input
                  type="checkbox"
                  checked={secili.length === liste.length && liste.length > 0}
                  onChange={(e) =>
                    setSecili(e.target.checked ? liste.map((h) => h.id) : [])
                  }
                />
              </th>
              <th>ID</th>
              <th>Tarih</th>
              <th>Tutar (₺)</th>
              <th>Açıklama</th>
              <th>Kategori</th>
              <th>İşlem</th>
            </tr>
          </thead>
          <tbody>
            {liste.map((h) => (
              <tr key={h.id}>
                <td>
                  <input
                    type="checkbox"
                    checked={secili.includes(h.id)}
                    onChange={(e) =>
                      setSecili(
                        e.target.checked
                          ? [...secili, h.id]
                          : secili.filter((id) => id !== h.id),
                      )
                    }
                  />
                </td>
                <td>{h.id}</td>
                <td
                  className="fis-duzenle-hucre"
                  title="Düzenlemek için çift tıklayın"
                  onDoubleClick={() => setDuzenle({ id: h.id, alan: "tarih" })}
                >
                  {duzenle?.id === h.id && duzenle.alan === "tarih" ? (
                    <input
                      type="date"
                      className="fis-duzenle-input"
                      defaultValue={h.tarih}
                      autoFocus
                      onBlur={(e) => hucreKaydet(h.id, "tarih", e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && (e.target as HTMLInputElement).blur()}
                    />
                  ) : (
                    tarihGoster(h.tarih)
                  )}
                </td>
                <td
                  className="fis-duzenle-hucre"
                  onDoubleClick={() => setDuzenle({ id: h.id, alan: "tutar" })}
                >
                  {duzenle?.id === h.id && duzenle.alan === "tutar" ? (
                    <input
                      type="number"
                      step="0.01"
                      className="fis-duzenle-input"
                      defaultValue={h.tutar}
                      autoFocus
                      onBlur={(e) => hucreKaydet(h.id, "tutar", e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && (e.target as HTMLInputElement).blur()}
                    />
                  ) : (
                    tutarGoster(h.tutar)
                  )}
                </td>
                <td
                  className="fis-duzenle-hucre"
                  onDoubleClick={() => setDuzenle({ id: h.id, alan: "aciklama" })}
                >
                  {duzenle?.id === h.id && duzenle.alan === "aciklama" ? (
                    <input
                      className="fis-duzenle-input"
                      defaultValue={h.aciklama}
                      autoFocus
                      onBlur={(e) => hucreKaydet(h.id, "aciklama", e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && (e.target as HTMLInputElement).blur()}
                    />
                  ) : (
                    h.aciklama
                  )}
                </td>
                <td
                  className="fis-duzenle-hucre"
                  onDoubleClick={() => setDuzenle({ id: h.id, alan: "kategoriId" })}
                >
                  {duzenle?.id === h.id && duzenle.alan === "kategoriId" ? (
                    <select
                      className="fis-duzenle-input"
                      defaultValue={h.kategoriId}
                      autoFocus
                      onBlur={(e) => hucreKaydet(h.id, "kategoriId", e.target.value)}
                    >
                      {veri.kategoriler.map((k) => (
                        <option key={k.id} value={k.id}>{k.ad}</option>
                      ))}
                    </select>
                  ) : (
                    kategoriAdi(veri, h.kategoriId)
                  )}
                </td>
                <td>
                  <button
                    type="button"
                    className="fis-sil-link"
                    onClick={() => {
                      if (!confirm("Silinsin mi?")) return;
                      baslat(async () => {
                        await harcamaSilAction(h.id);
                        yenile();
                      });
                    }}
                  >
                    Sil
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="fis-tablo-alt-not">
          Düzenlenebilir hücrelere çift tıklayarak Excel gibi düzenleyebilirsiniz.
        </p>
      </div>

      <HizliTopluEkleModal
        acik={topluAcik}
        kapat={() => setTopluAcik(false)}
        kategoriler={veri.kategoriler}
        varsayilanKategoriId={varsayilanKat}
        yenile={yenile}
      />
      <GorselIleEkleModal
        acik={gorselAcik}
        kapat={() => setGorselAcik(false)}
        kategoriler={veri.kategoriler}
        varsayilanKategoriId={varsayilanKat}
        yenile={yenile}
      />
    </>
  );
}
