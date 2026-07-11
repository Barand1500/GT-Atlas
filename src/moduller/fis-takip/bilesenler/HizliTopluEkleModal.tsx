"use client";

import { useState } from "react";
import type { FisKategori, FisTakipVerisi } from "../tipler";
import { harcamaTopluEkleAction } from "../aksiyonlar";
import { isoTarih, yapistirMetniAyikla } from "../yardimci";

interface HizliTopluEkleModalProps {
  acik: boolean;
  kapat: () => void;
  kategoriler: FisKategori[];
  varsayilanKategoriId: number;
  yenile: () => void;
}

type Sekme = "yapistir" | "excel" | "tablo";

interface TaslakSatir {
  tarih: string;
  tutar: number;
  aciklama: string;
  kategoriId: number;
}

export function HizliTopluEkleModal({
  acik,
  kapat,
  kategoriler,
  varsayilanKategoriId,
  yenile,
}: HizliTopluEkleModalProps) {
  const [sekme, setSekme] = useState<Sekme>("yapistir");
  const [yapistir, setYapistir] = useState("");
  const [satirlar, setSatirlar] = useState<TaslakSatir[]>([]);
  const [bekliyor, setBekliyor] = useState(false);

  if (!acik) return null;

  function listeyeAktar() {
    const ayik = yapistirMetniAyikla(yapistir).map((k) => ({
      ...k,
      kategoriId: varsayilanKategoriId,
    }));
    setSatirlar((prev) => [...prev, ...ayik]);
    setSekme("tablo");
  }

  function satirEkle(adet: number) {
    const yeni: TaslakSatir[] = Array.from({ length: adet }, () => ({
      tarih: isoTarih(new Date()),
      tutar: 0,
      aciklama: "",
      kategoriId: varsayilanKategoriId,
    }));
    setSatirlar((prev) => [...prev, ...yeni]);
    setSekme("tablo");
  }

  async function tumunuKaydet() {
    const gecerli = satirlar.filter((s) => s.tutar > 0);
    if (gecerli.length === 0) return;
    setBekliyor(true);
    await harcamaTopluEkleAction(
      gecerli.map(({ tarih, tutar, aciklama, kategoriId }) => ({
        tarih,
        tutar,
        aciklama,
        kategoriId,
      })),
    );
    setBekliyor(false);
    setSatirlar([]);
    setYapistir("");
    yenile();
    kapat();
  }

  return (
    <div className="fis-modal-arka" data-fis-modal onClick={kapat}>
      <div className="fis-modal" onClick={(e) => e.stopPropagation()}>
        <div className="fis-modal-baslik">
          <div>
            <h2>Hızlı Toplu Ekle</h2>
            <p>
              Excel&apos;den yapıştırın veya dosya yükleyin — her fiş farklı
              tarihte olabilir.
            </p>
          </div>
          <button type="button" className="fis-modal-kapat" data-fis-modal-kapat onClick={kapat}>
            ×
          </button>
        </div>

        <div className="fis-sekmeler">
          {(
            [
              ["yapistir", "Yapıştır"],
              ["excel", "Excel Yükle"],
              ["tablo", `Tablo (${satirlar.length})`],
            ] as const
          ).map(([id, etiket]) => (
            <button
              key={id}
              type="button"
              className={`fis-sekme ${sekme === id ? "aktif" : ""}`}
              onClick={() => setSekme(id)}
            >
              {etiket}
            </button>
          ))}
        </div>

        <div className="fis-modal-govde">
          {sekme === "yapistir" && (
            <>
              <p style={{ fontSize: "0.85rem", color: "var(--fis-metin-soluk)" }}>
                Excel veya Google Sheets&apos;te satırları seçip <strong>Ctrl+C</strong>,
                buraya <strong>Ctrl+V</strong> yapın.
              </p>
              <div className="fis-ornek-kutu">
                02.04.2025&nbsp;&nbsp;150,50&nbsp;&nbsp;Market alışverişi
                <br />
                15.03.2025&nbsp;&nbsp;89,90&nbsp;&nbsp;Kırtasiye
                <br />
                <small>Tarih · Tutar · Açıklama (sütunlar tab ile ayrılmış)</small>
              </div>
              <textarea
                className="fis-yapistir-alan"
                value={yapistir}
                onChange={(e) => setYapistir(e.target.value)}
                placeholder="02.04.2025  150,50  Market&#10;15.03.2025  89,90   Kırtasiye"
              />
              <div className="fis-dugme-grup" style={{ marginTop: "1rem" }}>
                <button type="button" className="fis-dugme fis-dugme-mavi" onClick={listeyeAktar}>
                  Listeye Aktar
                </button>
                <button type="button" className="fis-dugme" onClick={() => setYapistir("")}>
                  Temizle
                </button>
              </div>
            </>
          )}

          {sekme === "excel" && (
            <div>
              <p style={{ fontSize: "0.85rem", marginBottom: "1rem" }}>
                .csv veya .xlsx dosyası seçin. İlk satır başlık olabilir.
              </p>
              <input
                type="file"
                accept=".csv,.xlsx,.xls,.txt"
                onChange={async (e) => {
                  const dosya = e.target.files?.[0];
                  if (!dosya) return;
                  const metin = await dosya.text();
                  setYapistir(metin);
                  setSekme("yapistir");
                }}
              />
            </div>
          )}

          {sekme === "tablo" && (
            <>
              <div className="fis-tablo-kapsayici" style={{ marginBottom: "1rem" }}>
                <table className="fis-tablo">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Tarih</th>
                      <th>Tutar (₺)</th>
                      <th>Açıklama</th>
                      <th>Kategori</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {satirlar.map((s, i) => (
                      <tr key={i}>
                        <td>{i + 1}</td>
                        <td>
                          <input
                            type="date"
                            className="fis-girdi"
                            value={s.tarih}
                            onChange={(e) => {
                              const kopya = [...satirlar];
                              kopya[i] = { ...kopya[i], tarih: e.target.value };
                              setSatirlar(kopya);
                            }}
                          />
                        </td>
                        <td>
                          <input
                            type="number"
                            step="0.01"
                            className="fis-girdi"
                            value={s.tutar || ""}
                            onChange={(e) => {
                              const kopya = [...satirlar];
                              kopya[i] = { ...kopya[i], tutar: Number(e.target.value) };
                              setSatirlar(kopya);
                            }}
                          />
                        </td>
                        <td>
                          <input
                            className="fis-girdi"
                            placeholder="Ne alındı?"
                            value={s.aciklama}
                            onChange={(e) => {
                              const kopya = [...satirlar];
                              kopya[i] = { ...kopya[i], aciklama: e.target.value };
                              setSatirlar(kopya);
                            }}
                          />
                        </td>
                        <td>
                          <select
                            className="fis-girdi"
                            value={s.kategoriId}
                            onChange={(e) => {
                              const kopya = [...satirlar];
                              kopya[i] = { ...kopya[i], kategoriId: Number(e.target.value) };
                              setSatirlar(kopya);
                            }}
                          >
                            {kategoriler.map((k) => (
                              <option key={k.id} value={k.id}>{k.ad}</option>
                            ))}
                          </select>
                        </td>
                        <td>
                          <button
                            type="button"
                            className="fis-sil-link"
                            onClick={() => setSatirlar(satirlar.filter((_, j) => j !== i))}
                          >
                            Sil
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="fis-dugme-grup">
                <button type="button" className="fis-dugme" onClick={() => satirEkle(5)}>
                  +5 satır
                </button>
                <button type="button" className="fis-dugme" onClick={() => satirEkle(10)}>
                  +10 satır
                </button>
                <button type="button" className="fis-dugme" onClick={listeyeAktar}>
                  Yapıştırdan ekle
                </button>
                <button
                  type="button"
                  className="fis-dugme fis-dugme-mavi"
                  style={{ marginLeft: "auto" }}
                  disabled={bekliyor || satirlar.filter((s) => s.tutar > 0).length === 0}
                  onClick={tumunuKaydet}
                >
                  Tümünü Kaydet ({satirlar.filter((s) => s.tutar > 0).length})
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
