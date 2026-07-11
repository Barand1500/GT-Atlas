import { ModulKabuk } from "@/bilesenler/ModulKabuk";
import { planlayiciVerisiYukle } from "@/moduller/planlayici/aksiyonlar";
import { PlanlayiciPanel } from "@/moduller/planlayici/bilesenler/PlanlayiciPanel";

export default async function PlanlayiciSayfasi() {
  const veri = await planlayiciVerisiYukle();

  return (
    <ModulKabuk
      baslik="Planlayıcı"
      altBaslik="Takvim & Görevler"
      renk="text-purple-400"
      rehberAnahtar="planlayici"
    >
      <PlanlayiciPanel veri={veri} />
    </ModulKabuk>
  );
}
