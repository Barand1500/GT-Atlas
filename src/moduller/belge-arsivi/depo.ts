import { cache } from "react";
import { veriOku, veriYaz, klasorOlustur } from "@/lib/veri-depo";
import type { BelgeArsiviVerisi } from "./tipler";
import path from "path";

const DOSYA = "belge-arsivi.json";
const YUKLEME_KLASORU = "yuklemeler";

export const belgeVerisiGetir = cache(async (): Promise<BelgeArsiviVerisi> => {
  return veriOku<BelgeArsiviVerisi>(DOSYA);
});

export async function belgeVerisiKaydet(veri: BelgeArsiviVerisi): Promise<void> {
  await veriYaz(DOSYA, veri);
}

export async function yuklemeKlasoruHazirla(): Promise<string> {
  return klasorOlustur(YUKLEME_KLASORU);
}

export function dosyaUzantisi(dosyaAdi: string): string {
  return path.extname(dosyaAdi).toLowerCase();
}
