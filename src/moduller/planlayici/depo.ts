import { cache } from "react";
import { veriOku, veriYaz } from "@/lib/veri-depo";
import type { PlanlayiciVerisi } from "./tipler";

const DOSYA = "planlayici.json";

export const planlayiciVerisiGetir = cache(async (): Promise<PlanlayiciVerisi> => {
  return veriOku<PlanlayiciVerisi>(DOSYA);
});

export async function planlayiciVerisiKaydet(veri: PlanlayiciVerisi): Promise<void> {
  await veriYaz(DOSYA, veri);
}
