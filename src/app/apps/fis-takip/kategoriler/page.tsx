import { fisVerisiYukle } from "@/moduller/fis-takip/aksiyonlar";
import { KategorilerSayfasi } from "@/moduller/fis-takip/bilesenler/KategorilerSayfasi";

export default async function KategorilerPage() {
  const veri = await fisVerisiYukle();
  return <KategorilerSayfasi veri={veri} />;
}
