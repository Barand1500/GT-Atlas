export type ProjeDurumu =
  | "planlama"
  | "devam"
  | "beklemede"
  | "tamamlandi"
  | "iptal";
export type GorevDurumu = "yapilacak" | "devam" | "inceleme" | "tamamlandi";
export type Oncelik = "dusuk" | "orta" | "yuksek" | "kritik";

export interface Proje {
  id: string;
  ad: string;
  aciklama: string;
  durum: ProjeDurumu;
  oncelik: Oncelik;
  baslangic: string;
  bitis: string;
  butce: number;
  harcanan: number;
  yonetici: string;
  ekipUyeleri: string[];
  etiketler: string[];
}

export interface Asama {
  id: string;
  projeId: string;
  ad: string;
  sira: number;
  durum: GorevDurumu;
  baslangic: string;
  bitis: string;
  aciklama: string;
}

export interface ProjeGorevi {
  id: string;
  projeId: string;
  asamaId: string;
  baslik: string;
  aciklama: string;
  durum: GorevDurumu;
  oncelik: Oncelik;
  atanan: string;
  baslangic: string;
  bitis: string;
}

export interface KilometreTasi {
  id: string;
  projeId: string;
  ad: string;
  tarih: string;
  durum: "bekliyor" | "tamamlandi" | "gecikti";
  aciklama: string;
}

export interface ProjeNotu {
  id: string;
  projeId: string;
  yazar: string;
  tarih: string;
  icerik: string;
}

export interface ProjeVerisi {
  projeler: Proje[];
  asamalar: Asama[];
  gorevler: ProjeGorevi[];
  kilometreTaslari: KilometreTasi[];
  notlar: ProjeNotu[];
}

export const PROJE_DURUM_ETIKET: Record<ProjeDurumu, string> = {
  planlama: "Planlama",
  devam: "Devam Ediyor",
  beklemede: "Beklemede",
  tamamlandi: "Tamamlandı",
  iptal: "İptal",
};

export const GOREV_DURUM_ETIKET: Record<GorevDurumu, string> = {
  yapilacak: "Yapılacak",
  devam: "Devam",
  inceleme: "İnceleme",
  tamamlandi: "Tamamlandı",
};

export const ONCELIK_ETIKET: Record<Oncelik, string> = {
  dusuk: "Düşük",
  orta: "Orta",
  yuksek: "Yüksek",
  kritik: "Kritik",
};
