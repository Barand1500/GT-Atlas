import { cache } from "react";
import { veriOku, veriYaz } from "@/lib/veri-depo";
import type { MusteriCrmVerisi } from "./tipler";

const DOSYA = "musteri-crm.json";

export const crmVerisiGetir = cache(async (): Promise<MusteriCrmVerisi> => {
  return veriOku<MusteriCrmVerisi>(DOSYA);
});

export async function crmVerisiKaydet(veri: MusteriCrmVerisi): Promise<void> {
  await veriYaz(DOSYA, veri);
}
