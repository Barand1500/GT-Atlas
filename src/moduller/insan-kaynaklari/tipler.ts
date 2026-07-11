export type PersonelDurumu = "aktif" | "izinli" | "ayrildi";
export type IzinTuru = "yillik" | "hastalik" | "mazeret" | "ucretsiz";
export type IzinDurumu = "bekliyor" | "onaylandi" | "reddedildi";

export interface Personel {
  id: string;
  adSoyad: string;
  departman: string;
  pozisyon: string;
  email: string;
  telefon: string;
  iseGiris: string;
  durum: PersonelDurumu;
  maas: number;
}

export interface IzinTalebi {
  id: string;
  personelId: string;
  tur: IzinTuru;
  baslangic: string;
  bitis: string;
  gunSayisi: number;
  durum: IzinDurumu;
  aciklama: string;
}

export interface BordroKaydi {
  id: string;
  personelId: string;
  donem: string;
  brutMaas: number;
  kesinti: number;
  netMaas: number;
  odemeTarihi: string;
}

export interface IkVerisi {
  departmanlar: string[];
  personeller: Personel[];
  izinTalepleri: IzinTalebi[];
  bordrolar: BordroKaydi[];
}

export const PERSONEL_DURUM_ETIKET: Record<PersonelDurumu, string> = {
  aktif: "Aktif",
  izinli: "İzinli",
  ayrildi: "Ayrıldı",
};

export const IZIN_TUR_ETIKET: Record<IzinTuru, string> = {
  yillik: "Yıllık İzin",
  hastalik: "Hastalık",
  mazeret: "Mazeret",
  ucretsiz: "Ücretsiz",
};

export const IZIN_DURUM_ETIKET: Record<IzinDurumu, string> = {
  bekliyor: "Bekliyor",
  onaylandi: "Onaylandı",
  reddedildi: "Reddedildi",
};
