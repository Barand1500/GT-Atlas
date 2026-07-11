import { fisVerisiYukle } from "@/moduller/fis-takip/aksiyonlar";
import { RaporlarSayfasi } from "@/moduller/fis-takip/bilesenler/RaporlarSayfasi";

export default async function RaporlarPage() {
  const veri = await fisVerisiYukle();
  return <RaporlarSayfasi veri={veri} />;
}
