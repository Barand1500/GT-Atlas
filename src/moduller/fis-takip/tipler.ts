export type FisRol = "yonetici" | "calisan";

export interface FisKategori {
  id: number;
  ad: string;
}

export interface Harcama {
  id: number;
  tarih: string;
  tutar: number;
  aciklama: string;
  kategoriId: number;
  ekleyenId: number;
}

export interface FisKullanici {
  id: number;
  adSoyad: string;
  email: string;
  sifre: string;
  rol: FisRol;
}

export interface FisTakipVerisi {
  kategoriler: FisKategori[];
  harcamalar: Harcama[];
  kullanicilar: FisKullanici[];
  sonrakiHarcamaId: number;
  sonrakiKategoriId: number;
  sonrakiKullaniciId: number;
}

export const FIS_ROL_ETIKET: Record<FisRol, string> = {
  yonetici: "Yönetici",
  calisan: "Çalışan",
};
