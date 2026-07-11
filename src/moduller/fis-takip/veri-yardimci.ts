import type { FisTakipVerisi } from "./tipler";

export function kategoriAdi(
  veri: FisTakipVerisi,
  kategoriId: number,
): string {
  return veri.kategoriler.find((k) => k.id === kategoriId)?.ad ?? "—";
}

export function kategoriHarcamaSayisi(
  veri: FisTakipVerisi,
  kategoriId: number,
): number {
  return veri.harcamalar.filter((h) => h.kategoriId === kategoriId).length;
}

export function kullaniciHarcamaSayisi(
  veri: FisTakipVerisi,
  kullaniciId: number,
): number {
  return veri.harcamalar.filter((h) => h.ekleyenId === kullaniciId).length;
}
