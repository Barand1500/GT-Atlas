import { cache } from "react";
import { veriOku, veriYaz } from "@/lib/veri-depo";
import type { ProjeVerisi } from "./tipler";

const DOSYA = "proje-yonetimi.json";

export const projeVerisiGetir = cache(async (): Promise<ProjeVerisi> => {
  return veriOku<ProjeVerisi>(DOSYA);
});

export async function projeVerisiKaydet(veri: ProjeVerisi): Promise<void> {
  await veriYaz(DOSYA, veri);
}
