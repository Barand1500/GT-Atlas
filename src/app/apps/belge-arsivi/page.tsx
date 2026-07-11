import { ModulKabuk } from "@/bilesenler/ModulKabuk";
import { belgeVerisiYukle } from "@/moduller/belge-arsivi/aksiyonlar";
import { BelgeArsiviPanel } from "@/moduller/belge-arsivi/bilesenler/BelgeArsiviPanel";

export default async function BelgeArsiviSayfasi() {
  const veri = await belgeVerisiYukle();

  return (
    <ModulKabuk
      baslik="Belge Arşivi"
      altBaslik="Dijital Arşiv"
      renk="text-slate-400"
      rehberAnahtar="belge-arsivi"
    >
      <BelgeArsiviPanel veri={veri} />
    </ModulKabuk>
  );
}
