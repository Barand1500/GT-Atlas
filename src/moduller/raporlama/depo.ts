import { cache } from "react";
import { modulYetkisiKontrol } from "@/lib/yetki";
import { crmVerisiGetir } from "@/moduller/musteri-crm/depo";
import { fisVerisiGetir } from "@/moduller/fis-takip/depo";
import { projeVerisiGetir } from "@/moduller/proje-yonetimi/depo";
import type { RaporVerisi } from "./tipler";

const AYLAR = [
  "Oca", "Şub", "Mar", "Nis", "May", "Haz",
  "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara",
];

export const raporVerisiGetir = cache(async (): Promise<RaporVerisi> => {
  const [fis, crm, proje] = await Promise.all([
    fisVerisiGetir(),
    crmVerisiGetir(),
    projeVerisiGetir(),
  ]);

  const toplamGider = fis.harcamalar.reduce((t, h) => t + h.tutar, 0);

  const pipelineDeger = crm.firsatlar
    .filter((f) => f.asama !== "kaybedildi")
    .reduce((t, f) => t + f.deger, 0);

  const kazanilanSatis = crm.firsatlar
    .filter((f) => f.asama === "kazanildi")
    .reduce((t, f) => t + f.deger, 0);

  const aylikMap = new Map<string, number>();
  for (const h of fis.harcamalar) {
    const ay = h.tarih.slice(0, 7);
    aylikMap.set(ay, (aylikMap.get(ay) ?? 0) + h.tutar);
  }
  const aylikGiderler = [...aylikMap.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-6)
    .map(([ay, tutar]) => ({
      ay: `${AYLAR[Number(ay.slice(5, 7)) - 1]} ${ay.slice(0, 4)}`,
      tutar,
    }));

  const sektorMap = new Map<string, number>();
  for (const m of crm.musteriler) {
    sektorMap.set(m.sektor, (sektorMap.get(m.sektor) ?? 0) + 1);
  }
  const sektorDagilimi = [...sektorMap.entries()]
    .map(([sektor, adet]) => ({ sektor, adet }))
    .sort((a, b) => b.adet - a.adet);

  const durumMap = new Map<string, number>();
  for (const p of proje.projeler) {
    durumMap.set(p.durum, (durumMap.get(p.durum) ?? 0) + 1);
  }
  const projeDurumlari = [...durumMap.entries()].map(([durum, adet]) => ({
    durum,
    adet,
  }));

  const sonHarcamalar = [...fis.harcamalar]
    .sort((a, b) => b.tarih.localeCompare(a.tarih))
    .slice(0, 5)
    .map((h) => ({
      tarih: h.tarih,
      aciklama: h.aciklama,
      tutar: h.tutar,
    }));

  return {
    guncellemeTarihi: new Date().toISOString().slice(0, 10),
    ozet: {
      toplamGider,
      toplamSatis: kazanilanSatis,
      aktifMusteri: crm.musteriler.filter((m) => m.durum === "aktif").length,
      acikProje: proje.projeler.filter((p) => p.durum !== "tamamlandi").length,
      pipelineDeger,
      acikDestek: crm.destekTalepleri.filter((d) => d.durum !== "cozuldu")
        .length,
      aylikGiderler,
      sektorDagilimi,
      projeDurumlari,
      sonHarcamalar,
    },
  };
});

export async function raporVerisiYukle() {
  await modulYetkisiKontrol("raporlama");
  return raporVerisiGetir();
}
