"use server";

import { writeFile } from "fs/promises";
import path from "path";
import { revalidatePath } from "next/cache";
import { benzersizId } from "@/lib/veri-depo";
import { modulYetkisiKontrol } from "@/lib/yetki";
import {
  belgeVerisiGetir,
  belgeVerisiKaydet,
  dosyaUzantisi,
  yuklemeKlasoruHazirla,
} from "./depo";
import type { ArsivAyarlari } from "./tipler";

const YOL = "/apps/belge-arsivi";

export async function belgeVerisiYukle() {
  await modulYetkisiKontrol("belge-arsivi");
  return belgeVerisiGetir();
}

export async function belgeYukleAction(formData: FormData) {
  const { session } = await modulYetkisiKontrol("belge-arsivi");
  const veri = await belgeVerisiGetir();
  const dosya = formData.get("dosya") as File | null;

  if (!dosya || dosya.size === 0) {
    return { hata: "Dosya seçilmedi." };
  }

  const uzanti = dosyaUzantisi(dosya.name);
  if (!veri.ayarlar.izinVerilenUzantilar.includes(uzanti)) {
    return { hata: `İzin verilmeyen dosya türü: ${uzanti}` };
  }

  const maxBoyut = veri.ayarlar.maxBoyutMb * 1024 * 1024;
  if (dosya.size > maxBoyut) {
    return { hata: `Dosya boyutu ${veri.ayarlar.maxBoyutMb} MB sınırını aşıyor.` };
  }

  const klasor = await yuklemeKlasoruHazirla();
  const guvenliAd = `${benzersizId("dosya")}${uzanti}`;
  const tamYol = path.join(klasor, guvenliAd);
  const buffer = Buffer.from(await dosya.arrayBuffer());
  await writeFile(tamYol, buffer);

  veri.belgeler.unshift({
    id: benzersizId("bel"),
    ad: String(formData.get("ad") || dosya.name).trim(),
    kategori: String(formData.get("kategori") || veri.ayarlar.varsayilanKategori),
    etiketler: String(formData.get("etiketler"))
      .split(",")
      .map((e) => e.trim())
      .filter(Boolean),
    dosyaAdi: dosya.name,
    dosyaYolu: `yuklemeler/${guvenliAd}`,
    boyut: dosya.size,
    mimeType: dosya.type || "application/octet-stream",
    yukleyen: session.name,
    yuklemeTarihi: new Date().toISOString().slice(0, 10),
    arsivlendi: false,
    aciklama: String(formData.get("aciklama")).trim(),
    versiyon: 1,
  });

  await belgeVerisiKaydet(veri);
  revalidatePath(YOL);
  return { basarili: true };
}

export async function belgeArsivleAction(id: string, arsivlendi: boolean) {
  await modulYetkisiKontrol("belge-arsivi");
  const veri = await belgeVerisiGetir();
  const belge = veri.belgeler.find((b) => b.id === id);
  if (!belge) return { hata: "Belge bulunamadı." };

  belge.arsivlendi = arsivlendi;
  await belgeVerisiKaydet(veri);
  revalidatePath(YOL);
  return { basarili: true };
}

export async function belgeSilAction(id: string) {
  await modulYetkisiKontrol("belge-arsivi");
  const veri = await belgeVerisiGetir();
  veri.belgeler = veri.belgeler.filter((b) => b.id !== id);
  await belgeVerisiKaydet(veri);
  revalidatePath(YOL);
  return { basarili: true };
}

export async function arsivAyarlariGuncelleAction(formData: FormData) {
  await modulYetkisiKontrol("belge-arsivi");
  const veri = await belgeVerisiGetir();

  const ayarlar: ArsivAyarlari = {
    maxBoyutMb: Number(formData.get("maxBoyutMb")),
    izinVerilenUzantilar: String(formData.get("izinVerilenUzantilar"))
      .split(",")
      .map((e) => e.trim())
      .filter(Boolean),
    otomatikArsivGun: Number(formData.get("otomatikArsivGun")),
    varsayilanKategori: String(formData.get("varsayilanKategori")),
    yedeklemeAktif: formData.get("yedeklemeAktif") === "on",
    silmeOnayi: formData.get("silmeOnayi") === "on",
  };

  veri.ayarlar = ayarlar;
  await belgeVerisiKaydet(veri);
  revalidatePath(YOL);
  return { basarili: true };
}

export async function kategoriEkleAction(formData: FormData) {
  await modulYetkisiKontrol("belge-arsivi");
  const veri = await belgeVerisiGetir();
  const kategori = String(formData.get("kategori")).trim();

  if (!kategori || veri.kategoriler.includes(kategori)) {
    return { hata: "Geçersiz veya mevcut kategori." };
  }

  veri.kategoriler.push(kategori);
  await belgeVerisiKaydet(veri);
  revalidatePath(YOL);
  return { basarili: true };
}
