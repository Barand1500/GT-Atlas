export type FaturaDurumu = "taslak" | "gonderildi" | "odendi" | "gecikti";
export type TeklifDurumu = "taslak" | "gonderildi" | "onaylandi" | "reddedildi";
export type OdemeDurumu = "bekliyor" | "kismi" | "tamamlandi";

export interface Fatura {
  id: string;
  no: string;
  musteri: string;
  tarih: string;
  vadeTarihi: string;
  tutar: number;
  kdvOrani: number;
  durum: FaturaDurumu;
  aciklama: string;
}

export interface Teklif {
  id: string;
  no: string;
  musteri: string;
  tarih: string;
  gecerlilikTarihi: string;
  tutar: number;
  durum: TeklifDurumu;
  aciklama: string;
}

export interface Odeme {
  id: string;
  faturaId: string;
  tarih: string;
  tutar: number;
  yontem: string;
  durum: OdemeDurumu;
  not: string;
}

export interface FaturaTeklifVerisi {
  faturalar: Fatura[];
  teklifler: Teklif[];
  odemeler: Odeme[];
}

export const FATURA_DURUM_ETIKET: Record<FaturaDurumu, string> = {
  taslak: "Taslak",
  gonderildi: "Gönderildi",
  odendi: "Ödendi",
  gecikti: "Gecikti",
};

export const TEKLIF_DURUM_ETIKET: Record<TeklifDurumu, string> = {
  taslak: "Taslak",
  gonderildi: "Gönderildi",
  onaylandi: "Onaylandı",
  reddedildi: "Reddedildi",
};

export const ODEME_DURUM_ETIKET: Record<OdemeDurumu, string> = {
  bekliyor: "Bekliyor",
  kismi: "Kısmi",
  tamamlandi: "Tamamlandı",
};
