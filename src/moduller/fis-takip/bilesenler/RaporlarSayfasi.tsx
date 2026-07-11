"use client";

import { useMemo } from "react";
import type { FisTakipVerisi } from "../tipler";
import { tutarGoster } from "../yardimci";

export function RaporlarSayfasi({ veri }: { veri: FisTakipVerisi }) {
  const ozet = useMemo(() => {
    const toplam = veri.harcamalar.reduce((t, h) => t + h.tutar, 0);
    const buAy = new Date().toISOString().slice(0, 7);
    const buAyToplam = veri.harcamalar
      .filter((h) => h.tarih.startsWith(buAy))
      .reduce((t, h) => t + h.tutar, 0);

    const kategoriDagilimi = veri.kategoriler
      .map((k) => ({
        ad: k.ad,
        tutar: veri.harcamalar
          .filter((h) => h.kategoriId === k.id)
          .reduce((t, h) => t + h.tutar, 0),
        adet: veri.harcamalar.filter((h) => h.kategoriId === k.id).length,
      }))
      .filter((k) => k.adet > 0)
      .sort((a, b) => b.tutar - a.tutar);

    return { toplam, buAyToplam, kategoriDagilimi };
  }, [veri]);

  return (
    <>
      <div className="fis-sayfa-baslik" style={{ marginBottom: "1.5rem" }}>
        <h1>Raporlar</h1>
        <p>Harcama özetleri ve kategori dağılımı.</p>
      </div>

      <div className="fis-rapor-grid">
        <div className="fis-rapor-kart">
          <h3>Toplam Harcama</h3>
          <p>{tutarGoster(ozet.toplam)}</p>
        </div>
        <div className="fis-rapor-kart">
          <h3>Bu Ay</h3>
          <p>{tutarGoster(ozet.buAyToplam)}</p>
        </div>
        <div className="fis-rapor-kart">
          <h3>Kayıt Sayısı</h3>
          <p>{veri.harcamalar.length}</p>
        </div>
        <div className="fis-rapor-kart">
          <h3>Kategori</h3>
          <p>{veri.kategoriler.length}</p>
        </div>
      </div>

      <div className="fis-tablo-kapsayici">
        <table className="fis-tablo">
          <thead>
            <tr>
              <th>Kategori</th>
              <th>Adet</th>
              <th>Toplam</th>
              <th>Oran</th>
            </tr>
          </thead>
          <tbody>
            {ozet.kategoriDagilimi.map((k) => (
              <tr key={k.ad}>
                <td>{k.ad}</td>
                <td>{k.adet}</td>
                <td>{tutarGoster(k.tutar)}</td>
                <td>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <div
                      style={{
                        height: 8,
                        borderRadius: 4,
                        background: "#2563eb",
                        width: `${ozet.toplam ? (k.tutar / ozet.toplam) * 120 : 0}px`,
                      }}
                    />
                    {ozet.toplam ? Math.round((k.tutar / ozet.toplam) * 100) : 0}%
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
