import { cache } from "react";
import { veriOku, veriYaz } from "@/lib/veri-depo";
import type { FisKategori, FisTakipVerisi, Harcama } from "./tipler";

const DOSYA = "fis-takip.json";

export const fisVerisiGetir = cache(async (): Promise<FisTakipVerisi> => {
  return veriOku<FisTakipVerisi>(DOSYA);
});

export async function fisVerisiKaydet(veri: FisTakipVerisi): Promise<void> {
  await veriYaz(DOSYA, veri);
}

export function yeniHarcamaId(veri: FisTakipVerisi): number {
  const id = veri.sonrakiHarcamaId;
  veri.sonrakiHarcamaId += 1;
  return id;
}

export function yeniKategoriId(veri: FisTakipVerisi): number {
  const id = veri.sonrakiKategoriId;
  veri.sonrakiKategoriId += 1;
  return id;
}

export function yeniKullaniciId(veri: FisTakipVerisi): number {
  const id = veri.sonrakiKullaniciId;
  veri.sonrakiKullaniciId += 1;
  return id;
}

export function harcamaEkle(
  veri: FisTakipVerisi,
  kayit: Omit<Harcama, "id">,
): Harcama {
  const yeni: Harcama = { ...kayit, id: yeniHarcamaId(veri) };
  veri.harcamalar.unshift(yeni);
  return yeni;
}

export function kategoriEkle(veri: FisTakipVerisi, ad: string): FisKategori {
  const yeni: FisKategori = { id: yeniKategoriId(veri), ad };
  veri.kategoriler.push(yeni);
  return yeni;
}
