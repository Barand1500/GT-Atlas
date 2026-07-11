import { fisVerisiYukle } from "@/moduller/fis-takip/aksiyonlar";
import { HarcamalarSayfasi } from "@/moduller/fis-takip/bilesenler/HarcamalarSayfasi";

export default async function HarcamalarPage() {
  const veri = await fisVerisiYukle();
  return <HarcamalarSayfasi veri={veri} />;
}
