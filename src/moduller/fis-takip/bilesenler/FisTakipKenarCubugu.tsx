"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { logoutAction } from "@/app/actions";
import { FIS_ROL_ETIKET, type FisKullanici } from "../tipler";

interface FisTakipKenarCubuguProps {
  kullanici: FisKullanici;
}

const MENU = [
  { yol: "/apps/fis-takip/harcamalar", etiket: "Harcamalar", ikon: "🧾" },
  { yol: "/apps/fis-takip/raporlar", etiket: "Raporlar", ikon: "📊" },
  { yol: "/apps/fis-takip/kategoriler", etiket: "Kategoriler", ikon: "🏷️" },
  { yol: "/apps/fis-takip/kullanicilar", etiket: "Kullanıcılar", ikon: "👤" },
];

export function FisTakipKenarCubugu({ kullanici }: FisTakipKenarCubuguProps) {
  const yol = usePathname();
  const [gece, setGece] = useState(false);

  useEffect(() => {
    const kayitli = localStorage.getItem("fis-gece-modu");
    if (kayitli === "1") setGece(true);
  }, []);

  useEffect(() => {
    const kok = document.querySelector(".fis-takip-kok");
    if (kok) {
      kok.classList.toggle("gece", gece);
    }
    localStorage.setItem("fis-gece-modu", gece ? "1" : "0");
  }, [gece]);

  return (
    <aside className="fis-kenar-cubugu">
      <div className="fis-kenar-baslik">
        <small>Güzel Teknoloji</small>
        <strong>Fiş Takip</strong>
      </div>

      <nav className="fis-menu">
        {MENU.map((m) => (
          <Link
            key={m.yol}
            href={m.yol}
            prefetch
            className={yol === m.yol ? "aktif" : ""}
          >
            <span>{m.ikon}</span>
            {m.etiket}
          </Link>
        ))}
      </nav>

      <div className="fis-kenar-alt">
        <button
          type="button"
          className="fis-gece-dugme"
          onClick={() => setGece(!gece)}
        >
          {gece ? "☀️ Gündüz Modu" : "🌙 Gece Modu"}
        </button>

        <div className="fis-kullanici-kart">
          <p>{kullanici.adSoyad}</p>
          <span>{kullanici.email}</span>
          <br />
          <span>{FIS_ROL_ETIKET[kullanici.rol]}</span>
        </div>

        <Link href="/dashboard" className="fis-panel-don">
          ← GT Atlas Panel
        </Link>

        <form action={logoutAction}>
          <button type="submit" className="fis-cikis">
            Çıkış Yap
          </button>
        </form>
      </div>
    </aside>
  );
}
