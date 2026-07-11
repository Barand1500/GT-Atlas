import { ModulKabuk } from "@/bilesenler/ModulKabuk";
import { tedarikciVerisiYukle } from "@/moduller/tedarikci/aksiyonlar";
import { TedarikciPanel } from "@/moduller/tedarikci/bilesenler/TedarikciPanel";

export default async function TedarikciSayfasi() {
  const veri = await tedarikciVerisiYukle();

  return (
    <ModulKabuk
      baslik="Tedarikçi Yönetimi"
      altBaslik="Tedarik"
      renk="text-red-400"
      rehberAnahtar="tedarikci"
    >
      <TedarikciPanel veri={veri} />
    </ModulKabuk>
  );
}
