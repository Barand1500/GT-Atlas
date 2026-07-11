"use server";

import { revalidatePath } from "next/cache";
import { benzersizId } from "@/lib/veri-depo";
import { modulYetkisiKontrol } from "@/lib/yetki";
import { projeVerisiGetir, projeVerisiKaydet } from "./depo";
import type {
  GorevDurumu,
  Oncelik,
  ProjeDurumu,
} from "./tipler";

const YOL = "/apps/proje-yonetimi";

export async function projeVerisiYukle() {
  await modulYetkisiKontrol("proje-yonetimi");
  return projeVerisiGetir();
}

export async function projeEkleAction(formData: FormData) {
  const { session } = await modulYetkisiKontrol("proje-yonetimi");
  const veri = await projeVerisiGetir();

  const projeId = benzersizId("prj");
  veri.projeler.unshift({
    id: projeId,
    ad: String(formData.get("ad")).trim(),
    aciklama: String(formData.get("aciklama")).trim(),
    durum: "planlama",
    oncelik: String(formData.get("oncelik")) as Oncelik,
    baslangic: String(formData.get("baslangic")),
    bitis: String(formData.get("bitis")),
    butce: Number(formData.get("butce")),
    harcanan: 0,
    yonetici: session.name,
    ekipUyeleri: [session.name],
    etiketler: String(formData.get("etiketler"))
      .split(",")
      .map((e) => e.trim())
      .filter(Boolean),
  });

  await projeVerisiKaydet(veri);
  revalidatePath(YOL);
  return { basarili: true, projeId };
}

export async function projeDurumGuncelleAction(
  id: string,
  durum: ProjeDurumu,
) {
  await modulYetkisiKontrol("proje-yonetimi");
  const veri = await projeVerisiGetir();
  const proje = veri.projeler.find((p) => p.id === id);
  if (!proje) return { hata: "Proje bulunamadı." };

  proje.durum = durum;
  await projeVerisiKaydet(veri);
  revalidatePath(YOL);
  return { basarili: true };
}

export async function asamaEkleAction(formData: FormData) {
  await modulYetkisiKontrol("proje-yonetimi");
  const veri = await projeVerisiGetir();
  const projeId = String(formData.get("projeId"));
  const mevcutAsamalar = veri.asamalar.filter((a) => a.projeId === projeId);

  veri.asamalar.push({
    id: benzersizId("asm"),
    projeId,
    ad: String(formData.get("ad")).trim(),
    sira: mevcutAsamalar.length + 1,
    durum: "yapilacak",
    baslangic: String(formData.get("baslangic")),
    bitis: String(formData.get("bitis")),
    aciklama: String(formData.get("aciklama")).trim(),
  });

  await projeVerisiKaydet(veri);
  revalidatePath(YOL);
  return { basarili: true };
}

export async function gorevEkleAction(formData: FormData) {
  const { session } = await modulYetkisiKontrol("proje-yonetimi");
  const veri = await projeVerisiGetir();

  veri.gorevler.push({
    id: benzersizId("pgr"),
    projeId: String(formData.get("projeId")),
    asamaId: String(formData.get("asamaId")),
    baslik: String(formData.get("baslik")).trim(),
    aciklama: String(formData.get("aciklama")).trim(),
    durum: "yapilacak",
    oncelik: String(formData.get("oncelik")) as Oncelik,
    atanan: String(formData.get("atanan") || session.name),
    baslangic: String(formData.get("baslangic")),
    bitis: String(formData.get("bitis")),
  });

  await projeVerisiKaydet(veri);
  revalidatePath(YOL);
  return { basarili: true };
}

export async function gorevDurumGuncelleAction(
  id: string,
  durum: GorevDurumu,
) {
  await modulYetkisiKontrol("proje-yonetimi");
  const veri = await projeVerisiGetir();
  const gorev = veri.gorevler.find((g) => g.id === id);
  if (!gorev) return { hata: "Görev bulunamadı." };

  gorev.durum = durum;
  await projeVerisiKaydet(veri);
  revalidatePath(YOL);
  return { basarili: true };
}

export async function kilometreTasiEkleAction(formData: FormData) {
  await modulYetkisiKontrol("proje-yonetimi");
  const veri = await projeVerisiGetir();

  veri.kilometreTaslari.push({
    id: benzersizId("km"),
    projeId: String(formData.get("projeId")),
    ad: String(formData.get("ad")).trim(),
    tarih: String(formData.get("tarih")),
    durum: "bekliyor",
    aciklama: String(formData.get("aciklama")).trim(),
  });

  await projeVerisiKaydet(veri);
  revalidatePath(YOL);
  return { basarili: true };
}

export async function kilometreTasiDurumGuncelleAction(
  id: string,
  durum: "bekliyor" | "tamamlandi" | "gecikti",
) {
  await modulYetkisiKontrol("proje-yonetimi");
  const veri = await projeVerisiGetir();
  const km = veri.kilometreTaslari.find((k) => k.id === id);
  if (!km) return { hata: "Kilometre taşı bulunamadı." };

  km.durum = durum;
  await projeVerisiKaydet(veri);
  revalidatePath(YOL);
  return { basarili: true };
}

export async function notEkleAction(formData: FormData) {
  const { session } = await modulYetkisiKontrol("proje-yonetimi");
  const veri = await projeVerisiGetir();

  veri.notlar.unshift({
    id: benzersizId("pn"),
    projeId: String(formData.get("projeId")),
    yazar: session.name,
    tarih: new Date().toISOString().slice(0, 10),
    icerik: String(formData.get("icerik")).trim(),
  });

  await projeVerisiKaydet(veri);
  revalidatePath(YOL);
  return { basarili: true };
}

export async function harcamaGuncelleAction(projeId: string, tutar: number) {
  await modulYetkisiKontrol("proje-yonetimi");
  if (!Number.isFinite(tutar) || tutar < 0) {
    return { hata: "Geçersiz tutar." };
  }

  const veri = await projeVerisiGetir();
  const proje = veri.projeler.find((p) => p.id === projeId);
  if (!proje) return { hata: "Proje bulunamadı." };

  proje.harcanan = tutar;
  await projeVerisiKaydet(veri);
  revalidatePath(YOL);
  return { basarili: true };
}
