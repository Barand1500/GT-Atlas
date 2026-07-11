"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  fisKullaniciEkleAction,
  fisKullaniciGuncelleAction,
  fisKullaniciSilAction,
} from "../aksiyonlar";
import { kullaniciHarcamaSayisi } from "../veri-yardimci";
import { FIS_ROL_ETIKET, type FisTakipVerisi } from "../tipler";

export function KullanicilarSayfasi({ veri }: { veri: FisTakipVerisi }) {
  const router = useRouter();
  const [bekliyor, baslat] = useTransition();
  const [duzenle, setDuzenle] = useState<{
    id: number;
    alan: "adSoyad" | "email" | "rol";
    deger: string;
  } | null>(null);

  return (
    <>
      <div className="fis-ust-cubuk">
        <div className="fis-sayfa-baslik">
          <h1>Kullanıcılar</h1>
          <p>Çalışan ekleyin ve rol atayın. Sabit roller: Yönetici ve Çalışan.</p>
        </div>
        <button
          type="button"
          className="fis-dugme fis-dugme-mavi"
          onClick={() => document.getElementById("kullanici-form")?.scrollIntoView()}
        >
          + Yeni Kullanıcı
        </button>
      </div>

      <form
        id="kullanici-form"
        action={(fd) =>
          baslat(async () => {
            const s = await fisKullaniciEkleAction(fd);
            if (s.hata) alert(s.hata);
            router.refresh();
          })
        }
        className="fis-hizli-form"
        style={{ marginBottom: "1.5rem" }}
      >
        <input name="adSoyad" placeholder="Ad Soyad" className="fis-girdi" required />
        <input name="email" type="email" placeholder="E-posta" className="fis-girdi" required />
        <input name="sifre" type="password" placeholder="Şifre" className="fis-girdi" required />
        <select name="rol" defaultValue="calisan" className="fis-girdi">
          <option value="calisan">Çalışan</option>
          <option value="yonetici">Yönetici</option>
        </select>
        <button type="submit" className="fis-dugme fis-dugme-mavi" disabled={bekliyor}>
          Kaydet
        </button>
      </form>

      <div className="fis-tablo-kapsayici">
        <table className="fis-tablo">
          <thead>
            <tr>
              <th>ID</th>
              <th>Ad Soyad</th>
              <th>E-posta</th>
              <th>Rol</th>
              <th>Harcama</th>
              <th>İşlem</th>
            </tr>
          </thead>
          <tbody>
            {veri.kullanicilar.map((k) => (
              <tr key={k.id}>
                <td>{k.id}</td>
                <td
                  className="fis-duzenle-hucre"
                  onDoubleClick={() => setDuzenle({ id: k.id, alan: "adSoyad", deger: k.adSoyad })}
                >
                  {duzenle?.id === k.id && duzenle.alan === "adSoyad" ? (
                    <input
                      className="fis-duzenle-input"
                      defaultValue={k.adSoyad}
                      autoFocus
                      onBlur={(e) => {
                        baslat(async () => {
                          await fisKullaniciGuncelleAction(k.id, "adSoyad", e.target.value);
                          setDuzenle(null);
                          router.refresh();
                        });
                      }}
                    />
                  ) : (
                    k.adSoyad
                  )}
                </td>
                <td
                  className="fis-duzenle-hucre"
                  onDoubleClick={() => setDuzenle({ id: k.id, alan: "email", deger: k.email })}
                >
                  {duzenle?.id === k.id && duzenle.alan === "email" ? (
                    <input
                      className="fis-duzenle-input"
                      defaultValue={k.email}
                      autoFocus
                      onBlur={(e) => {
                        baslat(async () => {
                          await fisKullaniciGuncelleAction(k.id, "email", e.target.value);
                          setDuzenle(null);
                          router.refresh();
                        });
                      }}
                    />
                  ) : (
                    k.email
                  )}
                </td>
                <td
                  className="fis-duzenle-hucre"
                  onDoubleClick={() => setDuzenle({ id: k.id, alan: "rol", deger: k.rol })}
                >
                  {duzenle?.id === k.id && duzenle.alan === "rol" ? (
                    <select
                      className="fis-duzenle-input"
                      defaultValue={k.rol}
                      autoFocus
                      onBlur={(e) => {
                        baslat(async () => {
                          await fisKullaniciGuncelleAction(k.id, "rol", e.target.value);
                          setDuzenle(null);
                          router.refresh();
                        });
                      }}
                    >
                      <option value="calisan">Çalışan</option>
                      <option value="yonetici">Yönetici</option>
                    </select>
                  ) : (
                    FIS_ROL_ETIKET[k.rol]
                  )}
                </td>
                <td>{kullaniciHarcamaSayisi(veri, k.id)}</td>
                <td>
                  {k.rol !== "yonetici" && (
                    <button
                      type="button"
                      className="fis-sil-link"
                      onClick={() => {
                        baslat(async () => {
                          const s = await fisKullaniciSilAction(k.id);
                          if (s.hata) alert(s.hata);
                          router.refresh();
                        });
                      }}
                    >
                      Sil
                    </button>
                  )}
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
