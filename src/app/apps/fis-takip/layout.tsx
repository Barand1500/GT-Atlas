import "@/moduller/fis-takip/fis-takip.css";
import { EscIleCikis } from "@/bilesenler/EscIleCikis";
import { FisRehberSarmalayici } from "@/moduller/fis-takip/bilesenler/FisRehberSarmalayici";
import { FisTakipKenarCubugu } from "@/moduller/fis-takip/bilesenler/FisTakipKenarCubugu";
import { getDashboardUser } from "@/app/actions";
import { loginSayfasinaYonlendir } from "@/lib/auth-yonlendir";
import type { FisKullanici } from "@/moduller/fis-takip/tipler";

export default async function FisTakipLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { session } = await getDashboardUser().catch(() =>
    loginSayfasinaYonlendir(),
  );

  const fisKullanici: FisKullanici = {
    id: 0,
    adSoyad: session.name,
    email: session.email,
    sifre: "",
    rol: session.role === "admin" ? "yonetici" : "calisan",
  };

  return (
    <div className="fis-takip-kok">
      <EscIleCikis />
      <FisTakipKenarCubugu kullanici={fisKullanici} />
      <div className="fis-icerik">
        <FisRehberSarmalayici />
        {children}
      </div>
    </div>
  );
}
