import { fisVerisiYukle } from "@/moduller/fis-takip/aksiyonlar";
import { KullanicilarSayfasi } from "@/moduller/fis-takip/bilesenler/KullanicilarSayfasi";

export default async function KullanicilarPage() {
  const veri = await fisVerisiYukle();
  return <KullanicilarSayfasi veri={veri} />;
}
