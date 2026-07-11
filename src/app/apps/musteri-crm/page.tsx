import { ModulKabuk } from "@/bilesenler/ModulKabuk";
import { crmVerisiYukle } from "@/moduller/musteri-crm/aksiyonlar";
import { CrmPanel } from "@/moduller/musteri-crm/bilesenler/CrmPanel";

export default async function MusteriCrmSayfasi() {
  const veri = await crmVerisiYukle();

  return (
    <ModulKabuk
      baslik="Müşteri CRM"
      altBaslik="Müşteri & Destek"
      renk="text-violet-400"
      rehberAnahtar="musteri-crm"
    >
      <CrmPanel veri={veri} />
    </ModulKabuk>
  );
}
