import { ModulKabuk } from "@/bilesenler/ModulKabuk";
import { projeVerisiYukle } from "@/moduller/proje-yonetimi/aksiyonlar";
import { ProjePanel } from "@/moduller/proje-yonetimi/bilesenler/ProjePanel";

export default async function ProjeYonetimiSayfasi() {
  const veri = await projeVerisiYukle();

  return (
    <ModulKabuk
      baslik="Proje Yönetimi"
      altBaslik="Proje & Görev"
      renk="text-indigo-400"
      rehberAnahtar="proje-yonetimi"
    >
      <ProjePanel veri={veri} />
    </ModulKabuk>
  );
}
