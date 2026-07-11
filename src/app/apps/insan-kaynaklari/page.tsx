import { ModulKabuk } from "@/bilesenler/ModulKabuk";
import { ikVerisiYukle } from "@/moduller/insan-kaynaklari/aksiyonlar";
import { IkPanel } from "@/moduller/insan-kaynaklari/bilesenler/IkPanel";

export default async function InsanKaynaklariSayfasi() {
  const veri = await ikVerisiYukle();

  return (
    <ModulKabuk
      baslik="İnsan Kaynakları"
      altBaslik="Personel"
      renk="text-pink-400"
      rehberAnahtar="insan-kaynaklari"
    >
      <IkPanel veri={veri} />
    </ModulKabuk>
  );
}
