"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  kategoriEkleAction,
  kategoriGuncelleAction,
  kategoriSilAction,
} from "../aksiyonlar";
import { kategoriHarcamaSayisi } from "../veri-yardimci";
import type { FisTakipVerisi } from "../tipler";

export function KategorilerSayfasi({ veri }: { veri: FisTakipVerisi }) {
  const router = useRouter();
  const [bekliyor, baslat] = useTransition();
  const [duzenle, setDuzenle] = useState<{ id: number; ad: string } | null>(null);

  return (
    <>
      <div className="fis-ust-cubuk">
        <div className="fis-sayfa-baslik">
          <h1>Kategoriler</h1>
          <p>Harcama kategorilerini ekleyin, düzenleyin veya silin.</p>
        </div>
      </div>

      <form
        action={(fd) =>
          baslat(async () => {
            await kategoriEkleAction(fd);
            router.refresh();
          })
        }
        className="fis-hizli-form"
        style={{ marginBottom: "1.5rem" }}
      >
        <input
          name="ad"
          placeholder="Yeni kategori adı"
          className="fis-girdi"
          style={{ flex: 1 }}
          required
        />
        <button type="submit" className="fis-dugme fis-dugme-mavi" disabled={bekliyor}>
          Ekle
        </button>
      </form>

      <div className="fis-tablo-kapsayici">
        <table className="fis-tablo">
          <thead>
            <tr>
              <th>ID</th>
              <th>Kategori Adı</th>
              <th>Harcama Sayısı</th>
              <th>İşlem</th>
            </tr>
          </thead>
          <tbody>
            {veri.kategoriler.map((k) => (
              <tr key={k.id}>
                <td>{k.id}</td>
                <td
                  className="fis-duzenle-hucre"
                  title="Düzenlemek için çift tıklayın"
                  onDoubleClick={() => setDuzenle({ id: k.id, ad: k.ad })}
                >
                  {duzenle?.id === k.id ? (
                    <input
                      className="fis-duzenle-input"
                      value={duzenle.ad}
                      autoFocus
                      onChange={(e) => setDuzenle({ ...duzenle, ad: e.target.value })}
                      onBlur={() => {
                        baslat(async () => {
                          await kategoriGuncelleAction(k.id, duzenle.ad);
                          setDuzenle(null);
                          router.refresh();
                        });
                      }}
                      onKeyDown={(e) => e.key === "Enter" && (e.target as HTMLInputElement).blur()}
                    />
                  ) : (
                    k.ad
                  )}
                </td>
                <td>{kategoriHarcamaSayisi(veri, k.id)}</td>
                <td>
                  <button
                    type="button"
                    className="fis-sil-link"
                    onClick={() => {
                      baslat(async () => {
                        const s = await kategoriSilAction(k.id);
                        if (s.hata) alert(s.hata);
                        router.refresh();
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
    </>
  );
}
