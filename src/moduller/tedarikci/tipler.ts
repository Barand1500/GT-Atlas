export type TedarikciDurumu = "aktif" | "pasif" | "degerlendirme";
export type SiparisDurumu = "bekliyor" | "yolda" | "teslim" | "iptal";
export type TedarikciOdemeDurumu = "planlandi" | "odendi" | "gecikti";

export interface Tedarikci {
  id: string;
  firmaAdi: string;
  yetkili: string;
  email: string;
  telefon: string;
  kategori: string;
  durum: TedarikciDurumu;
  notlar: string;
}

export interface Siparis {
  id: string;
  tedarikciId: string;
  no: string;
  tarih: string;
  tutar: number;
  durum: SiparisDurumu;
  aciklama: string;
  teslimTarihi: string;
}

export interface TedarikciOdeme {
  id: string;
  siparisId: string;
  vadeTarihi: string;
  tutar: number;
  durum: TedarikciOdemeDurumu;
  not: string;
}

export interface TedarikciVerisi {
  kategoriler: string[];
  tedarikciler: Tedarikci[];
  siparisler: Siparis[];
  odemeler: TedarikciOdeme[];
}

export const TEDARIKCI_DURUM_ETIKET: Record<TedarikciDurumu, string> = {
  aktif: "Aktif",
  pasif: "Pasif",
  degerlendirme: "Değerlendirme",
};

export const SIPARIS_DURUM_ETIKET: Record<SiparisDurumu, string> = {
  bekliyor: "Bekliyor",
  yolda: "Yolda",
  teslim: "Teslim Edildi",
  iptal: "İptal",
};

export const TEDARIKCI_ODEME_ETIKET: Record<TedarikciOdemeDurumu, string> = {
  planlandi: "Planlandı",
  odendi: "Ödendi",
  gecikti: "Gecikti",
};
