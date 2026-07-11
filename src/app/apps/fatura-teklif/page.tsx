import { ModulKabuk } from "@/bilesenler/ModulKabuk";
import { faturaTeklifVerisiYukle } from "@/moduller/fatura-teklif/aksiyonlar";
import { FaturaTeklifPanel } from "@/moduller/fatura-teklif/bilesenler/FaturaTeklifPanel";

export default async function FaturaTeklifSayfasi() {
  const veri = await faturaTeklifVerisiYukle();

  return (
    <ModulKabuk
      baslik="Fatura & Teklif"
      altBaslik="Finans"
      renk="text-emerald-400"
      rehberAnahtar="fatura-teklif"
    >
      <FaturaTeklifPanel veri={veri} />
    </ModulKabuk>
  );
}
