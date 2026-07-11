export type GorevDurumu = "yapilacak" | "devam" | "tamamlandi";
export type GorevOnceligi = "dusuk" | "orta" | "yuksek";

export interface Toplanti {
  id: string;
  baslik: string;
  tarih: string;
  baslangicSaati: string;
  bitisSaati: string;
  konum: string;
  katilimcilar: string[];
  aciklama: string;
  hatirlatma: boolean;
}

export interface PlanlayiciGorevi {
  id: string;
  baslik: string;
  aciklama: string;
  tarih: string;
  oncelik: GorevOnceligi;
  durum: GorevDurumu;
  atanan: string;
  iliskiliToplantiId: string | null;
}

export interface PlanlayiciVerisi {
  toplantilar: Toplanti[];
  gorevler: PlanlayiciGorevi[];
}

export const GOREV_DURUM_ETIKET: Record<GorevDurumu, string> = {
  yapilacak: "Yapılacak",
  devam: "Devam",
  tamamlandi: "Tamamlandı",
};

export const GOREV_ONCELIGI_ETIKET: Record<GorevOnceligi, string> = {
  dusuk: "Düşük",
  orta: "Orta",
  yuksek: "Yüksek",
};
