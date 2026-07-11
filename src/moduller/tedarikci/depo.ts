import { cache } from "react";
import { veriOku, veriYaz } from "@/lib/veri-depo";
import type { TedarikciVerisi } from "./tipler";

const DOSYA = "tedarikci.json";

export const tedarikciVerisiGetir = cache(async (): Promise<TedarikciVerisi> => {
  return veriOku<TedarikciVerisi>(DOSYA);
});

export async function tedarikciVerisiKaydet(veri: TedarikciVerisi): Promise<void> {
  await veriYaz(DOSYA, veri);
}
