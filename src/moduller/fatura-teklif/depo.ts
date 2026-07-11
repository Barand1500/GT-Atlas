import { cache } from "react";
import { veriOku, veriYaz } from "@/lib/veri-depo";
import type { FaturaTeklifVerisi } from "./tipler";

const DOSYA = "fatura-teklif.json";

export const faturaTeklifVerisiGetir = cache(
  async (): Promise<FaturaTeklifVerisi> => {
    return veriOku<FaturaTeklifVerisi>(DOSYA);
  },
);

export async function faturaTeklifVerisiKaydet(
  veri: FaturaTeklifVerisi,
): Promise<void> {
  await veriYaz(DOSYA, veri);
}
