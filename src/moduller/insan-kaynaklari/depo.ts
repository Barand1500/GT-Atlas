import { cache } from "react";
import { veriOku, veriYaz } from "@/lib/veri-depo";
import type { IkVerisi } from "./tipler";

const DOSYA = "insan-kaynaklari.json";

export const ikVerisiGetir = cache(async (): Promise<IkVerisi> => {
  return veriOku<IkVerisi>(DOSYA);
});

export async function ikVerisiKaydet(veri: IkVerisi): Promise<void> {
  await veriYaz(DOSYA, veri);
}
