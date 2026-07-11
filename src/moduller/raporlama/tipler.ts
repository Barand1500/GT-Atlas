export interface RaporOzet {
  toplamGider: number;
  toplamSatis: number;
  aktifMusteri: number;
  acikProje: number;
  pipelineDeger: number;
  acikDestek: number;
  aylikGiderler: { ay: string; tutar: number }[];
  sektorDagilimi: { sektor: string; adet: number }[];
  projeDurumlari: { durum: string; adet: number }[];
  sonHarcamalar: { tarih: string; aciklama: string; tutar: number }[];
}

export interface RaporVerisi {
  ozet: RaporOzet;
  guncellemeTarihi: string;
}
