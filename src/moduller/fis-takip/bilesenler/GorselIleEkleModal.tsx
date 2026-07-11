"use client";

import { useState } from "react";
import type { FisKategori } from "../tipler";
import { harcamaTopluEkleAction } from "../aksiyonlar";
import { isoTarih } from "../yardimci";

interface GorselIleEkleModalProps {
  acik: boolean;
  kapat: () => void;
  kategoriler: FisKategori[];
  varsayilanKategoriId: number;
  yenile: () => void;
}

interface GorselTaslak {
  dosyaAdi: string;
  tarih: string;
  tutar: number;
  aciklama: string;
  kategoriId: number;
}

export function GorselIleEkleModal({
  acik,
  kapat,
  kategoriler,
  varsayilanKategoriId,
  yenile,
}: GorselIleEkleModalProps) {
  const [taslaklar, setTaslaklar] = useState<GorselTaslak[]>([]);
  const [bekliyor, setBekliyor] = useState(false);

  if (!acik) return null;

  function dosyaIsle(dosyalar: FileList | null) {
    if (!dosyalar) return;
    const yeni: GorselTaslak[] = Array.from(dosyalar).map((d) => ({
      dosyaAdi: d.name,
      tarih: isoTarih(new Date()),
      tutar: 0,
      aciklama: `Fiş: ${d.name.replace(/\.[^.]+$/, "")}`,
      kategoriId: varsayilanKategoriId,
    }));
    setTaslaklar((prev) => [...prev, ...yeni]);
  }

  async function kaydet() {
    const gecerli = taslaklar.filter((t) => t.tutar > 0);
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
    setTaslaklar([]);
    yenile();
    kapat();
  }

  return (
    <div className="fis-modal-arka" data-fis-modal onClick={kapat}>
      <div className="fis-modal" style={{ maxWidth: 800 }} onClick={(e) => e.stopPropagation()}>
        <div className="fis-modal-baslik">
          <div style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start" }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 8,
                background: "#dbeafe",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              📷
            </div>
            <div>
              <h2>Görsel ile Ekle</h2>
              <p>
                Fiş fotoğraflarından tarih ve tutar otomatik okunur. Açıklama
                hazırlanır, isterseniz düzenlersiniz.
              </p>
            </div>
          </div>
          <button type="button" className="fis-modal-kapat" data-fis-modal-kapat onClick={kapat}>
            ×
          </button>
        </div>

        <div className="fis-modal-govde">
          <div className="fis-gorsel-grid">
            <label className="fis-gorsel-kart">
              <input
                type="file"
                accept="image/*"
                multiple
                hidden
                onChange={(e) => dosyaIsle(e.target.files)}
              />
              <div style={{ fontSize: "2rem" }}>⬆️</div>
              <h3>Toplu fotoğraf yükle</h3>
              <p>Sürükleyip bırakın veya dosya seçin</p>
              <small>JPG, PNG · birden fazla fiş</small>
            </label>

            <div className="fis-gorsel-kart dolu">
              <div style={{ fontSize: "2rem" }}>📸</div>
              <h3>Kamera ile çek</h3>
              <p>Telefon veya web kamerasından fiş fotoğraflayın</p>
              <label>
                <input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  hidden
                  onChange={(e) => dosyaIsle(e.target.files)}
                />
                <span className="fis-dugme fis-dugme-mavi" style={{ display: "inline-block", marginTop: "0.5rem" }}>
                  Kamerayı Aç
                </span>
              </label>
            </div>
          </div>

          {taslaklar.length === 0 ? (
            <div className="fis-ornek-kutu" style={{ textAlign: "center", padding: "2rem" }}>
              Henüz fiş eklenmedi. Fotoğraf yükleyin veya kamerayı kullanın.
            </div>
          ) : (
            <div className="fis-tablo-kapsayici">
              <table className="fis-tablo">
                <thead>
                  <tr>
                    <th>Dosya</th>
                    <th>Tarih</th>
                    <th>Tutar</th>
                    <th>Açıklama</th>
                    <th>Kategori</th>
                  </tr>
                </thead>
                <tbody>
                  {taslaklar.map((t, i) => (
                    <tr key={i}>
                      <td style={{ fontSize: "0.8rem" }}>{t.dosyaAdi}</td>
                      <td>
                        <input
                          type="date"
                          className="fis-girdi"
                          value={t.tarih}
                          onChange={(e) => {
                            const k = [...taslaklar];
                            k[i] = { ...k[i], tarih: e.target.value };
                            setTaslaklar(k);
                          }}
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          step="0.01"
                          className="fis-girdi"
                          placeholder="Tutar girin"
                          value={t.tutar || ""}
                          onChange={(e) => {
                            const k = [...taslaklar];
                            k[i] = { ...k[i], tutar: Number(e.target.value) };
                            setTaslaklar(k);
                          }}
                        />
                      </td>
                      <td>
                        <input
                          className="fis-girdi"
                          value={t.aciklama}
                          onChange={(e) => {
                            const k = [...taslaklar];
                            k[i] = { ...k[i], aciklama: e.target.value };
                            setTaslaklar(k);
                          }}
                        />
                      </td>
                      <td>
                        <select
                          className="fis-girdi"
                          value={t.kategoriId}
                          onChange={(e) => {
                            const k = [...taslaklar];
                            k[i] = { ...k[i], kategoriId: Number(e.target.value) };
                            setTaslaklar(k);
                          }}
                        >
                          {kategoriler.map((kat) => (
                            <option key={kat.id} value={kat.id}>{kat.ad}</option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div style={{ padding: "1rem" }}>
                <button
                  type="button"
                  className="fis-dugme fis-dugme-mavi"
                  disabled={bekliyor}
                  onClick={kaydet}
                >
                  {bekliyor ? "Kaydediliyor..." : `Kaydet (${taslaklar.filter((t) => t.tutar > 0).length})`}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
