"use server";

import { revalidatePath } from "next/cache";
import { benzersizId } from "@/lib/veri-depo";
import { modulYetkisiKontrol } from "@/lib/yetki";
import { crmVerisiGetir, crmVerisiKaydet } from "./depo";
import type {
  DestekDurumu,
  DestekOnceligi,
  FirsatAsamasi,
  MusteriDurumu,
} from "./tipler";

const YOL = "/apps/musteri-crm";

export async function crmVerisiYukle() {
  await modulYetkisiKontrol("musteri-crm");
  return crmVerisiGetir();
}

export async function musteriEkleAction(formData: FormData) {
  await modulYetkisiKontrol("musteri-crm");
  const veri = await crmVerisiGetir();

  veri.musteriler.unshift({
    id: benzersizId("mus"),
    firmaAdi: String(formData.get("firmaAdi")).trim(),
    yetkili: String(formData.get("yetkili")).trim(),
    email: String(formData.get("email")).trim(),
    telefon: String(formData.get("telefon")).trim(),
    sektor: String(formData.get("sektor")),
    durum: String(formData.get("durum")) as MusteriDurumu,
    adres: String(formData.get("adres")).trim(),
    notlar: String(formData.get("notlar")).trim(),
    olusturmaTarihi: new Date().toISOString().slice(0, 10),
  });

  await crmVerisiKaydet(veri);
  revalidatePath(YOL);
  return { basarili: true };
}

export async function gorusmeEkleAction(formData: FormData) {
  const { session } = await modulYetkisiKontrol("musteri-crm");
  const veri = await crmVerisiGetir();

  veri.gorusmeler.unshift({
    id: benzersizId("gor"),
    musteriId: String(formData.get("musteriId")),
    tarih: String(formData.get("tarih")),
    konu: String(formData.get("konu")).trim(),
    not: String(formData.get("not")).trim(),
    sonrakiAdim: String(formData.get("sonrakiAdim")).trim(),
    gorusmeyiYapan: session.name,
  });

  await crmVerisiKaydet(veri);
  revalidatePath(YOL);
  return { basarili: true };
}

export async function firsatEkleAction(formData: FormData) {
  await modulYetkisiKontrol("musteri-crm");
  const veri = await crmVerisiGetir();

  veri.firsatlar.unshift({
    id: benzersizId("fir"),
    musteriId: String(formData.get("musteriId")),
    baslik: String(formData.get("baslik")).trim(),
    deger: Number(formData.get("deger")),
    asama: String(formData.get("asama")) as FirsatAsamasi,
    kapanisTarihi: String(formData.get("kapanisTarihi")),
    aciklama: String(formData.get("aciklama")).trim(),
  });

  await crmVerisiKaydet(veri);
  revalidatePath(YOL);
  return { basarili: true };
}

export async function destekTalebiEkleAction(formData: FormData) {
  const { session } = await modulYetkisiKontrol("musteri-crm");
  const veri = await crmVerisiGetir();
  const bugun = new Date().toISOString().slice(0, 10);

  veri.destekTalepleri.unshift({
    id: benzersizId("des"),
    musteriId: String(formData.get("musteriId")),
    baslik: String(formData.get("baslik")).trim(),
    aciklama: String(formData.get("aciklama")).trim(),
    oncelik: String(formData.get("oncelik")) as DestekOnceligi,
    durum: "yeni",
    atanan: session.name,
    olusturmaTarihi: bugun,
    guncellemeTarihi: bugun,
    yanitlar: [],
  });

  await crmVerisiKaydet(veri);
  revalidatePath(YOL);
  return { basarili: true };
}

export async function destekDurumGuncelleAction(
  id: string,
  durum: DestekDurumu,
) {
  await modulYetkisiKontrol("musteri-crm");
  const veri = await crmVerisiGetir();
  const talep = veri.destekTalepleri.find((t) => t.id === id);
  if (!talep) return { hata: "Talep bulunamadı." };

  talep.durum = durum;
  talep.guncellemeTarihi = new Date().toISOString().slice(0, 10);
  await crmVerisiKaydet(veri);
  revalidatePath(YOL);
  return { basarili: true };
}

export async function destekYanitEkleAction(formData: FormData) {
  const { session } = await modulYetkisiKontrol("musteri-crm");
  const veri = await crmVerisiGetir();
  const id = String(formData.get("talepId"));
  const talep = veri.destekTalepleri.find((t) => t.id === id);
  if (!talep) return { hata: "Talep bulunamadı." };

  talep.yanitlar.push({
    id: benzersizId("yan"),
    yazar: session.name,
    tarih: new Date().toISOString().slice(0, 10),
    mesaj: String(formData.get("mesaj")).trim(),
  });
  talep.guncellemeTarihi = new Date().toISOString().slice(0, 10);
  if (talep.durum === "yeni") talep.durum = "devam";

  await crmVerisiKaydet(veri);
  revalidatePath(YOL);
  return { basarili: true };
}

export async function firsatAsamaGuncelleAction(
  id: string,
  asama: FirsatAsamasi,
) {
  await modulYetkisiKontrol("musteri-crm");
  const veri = await crmVerisiGetir();
  const firsat = veri.firsatlar.find((f) => f.id === id);
  if (!firsat) return { hata: "Fırsat bulunamadı." };

  firsat.asama = asama;
  await crmVerisiKaydet(veri);
  revalidatePath(YOL);
  return { basarili: true };
}
