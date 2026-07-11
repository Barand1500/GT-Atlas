export type MusteriDurumu = "aktif" | "potansiyel" | "pasif";
export type FirsatAsamasi =
  | "ilk_temas"
  | "teklif"
  | "muzakere"
  | "kazanildi"
  | "kaybedildi";
export type DestekOnceligi = "dusuk" | "orta" | "yuksek" | "acil";
export type DestekDurumu = "yeni" | "devam" | "beklemede" | "cozuldu";

export interface Musteri {
  id: string;
  firmaAdi: string;
  yetkili: string;
  email: string;
  telefon: string;
  sektor: string;
  durum: MusteriDurumu;
  adres: string;
  notlar: string;
  olusturmaTarihi: string;
}

export interface Gorusme {
  id: string;
  musteriId: string;
  tarih: string;
  konu: string;
  not: string;
  sonrakiAdim: string;
  gorusmeyiYapan: string;
}

export interface Firsat {
  id: string;
  musteriId: string;
  baslik: string;
  deger: number;
  asama: FirsatAsamasi;
  kapanisTarihi: string;
  aciklama: string;
}

export interface DestekYaniti {
  id: string;
  yazar: string;
  tarih: string;
  mesaj: string;
}

export interface DestekTalebi {
  id: string;
  musteriId: string;
  baslik: string;
  aciklama: string;
  oncelik: DestekOnceligi;
  durum: DestekDurumu;
  atanan: string;
  olusturmaTarihi: string;
  guncellemeTarihi: string;
  yanitlar: DestekYaniti[];
}

export interface MusteriCrmVerisi {
  musteriler: Musteri[];
  gorusmeler: Gorusme[];
  firsatlar: Firsat[];
  destekTalepleri: DestekTalebi[];
  sektorler: string[];
}

export const MUSTERI_DURUM_ETIKET: Record<MusteriDurumu, string> = {
  aktif: "Aktif",
  potansiyel: "Potansiyel",
  pasif: "Pasif",
};

export const FIRSAT_ASAMA_ETIKET: Record<FirsatAsamasi, string> = {
  ilk_temas: "İlk Temas",
  teklif: "Teklif",
  muzakere: "Müzakere",
  kazanildi: "Kazanıldı",
  kaybedildi: "Kaybedildi",
};

export const DESTEK_ONCELIGI_ETIKET: Record<DestekOnceligi, string> = {
  dusuk: "Düşük",
  orta: "Orta",
  yuksek: "Yüksek",
  acil: "Acil",
};

export const DESTEK_DURUM_ETIKET: Record<DestekDurumu, string> = {
  yeni: "Yeni",
  devam: "Devam Ediyor",
  beklemede: "Beklemede",
  cozuldu: "Çözüldü",
};
