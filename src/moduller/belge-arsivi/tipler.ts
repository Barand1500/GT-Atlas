export interface BelgeKaydi {
  id: string;
  ad: string;
  kategori: string;
  etiketler: string[];
  dosyaAdi: string;
  dosyaYolu: string;
  boyut: number;
  mimeType: string;
  yukleyen: string;
  yuklemeTarihi: string;
  arsivlendi: boolean;
  aciklama: string;
  versiyon: number;
}

export interface ArsivAyarlari {
  maxBoyutMb: number;
  izinVerilenUzantilar: string[];
  otomatikArsivGun: number;
  varsayilanKategori: string;
  yedeklemeAktif: boolean;
  silmeOnayi: boolean;
}

export interface BelgeArsiviVerisi {
  belgeler: BelgeKaydi[];
  kategoriler: string[];
  ayarlar: ArsivAyarlari;
}
