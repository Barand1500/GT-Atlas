import { ModulKabuk } from "@/bilesenler/ModulKabuk";
import { raporVerisiYukle } from "@/moduller/raporlama/depo";
import { RaporPanel } from "@/moduller/raporlama/bilesenler/RaporPanel";

export default async function RaporlamaSayfasi() {
  const veri = await raporVerisiYukle();

  return (
    <ModulKabuk
      baslik="Raporlama"
      altBaslik="Analitik"
      renk="text-blue-400"
      rehberAnahtar="raporlama"
    >
      <RaporPanel veri={veri} />
    </ModulKabuk>
  );
}
