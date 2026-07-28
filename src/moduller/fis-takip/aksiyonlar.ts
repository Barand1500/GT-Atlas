"use server";

import { revalidatePath } from "next/cache";
import { modulYetkisiKontrol } from "@/lib/yetki";
import {
  fisVerisiGetir,
  fisVerisiKaydet,
  harcamaEkle,
  harcamaIdSayaciniGuncelle,
  kategoriEkle,
  yeniKullaniciId,
} from "./depo";
import type { FisRol, Harcama } from "./tipler";

const KOK = "/apps/fis-takip";

function yenile() {
  revalidatePath(KOK, "layout");
}

export async function fisVerisiYukle() {
  await modulYetkisiKontrol("fis-takip");
  return fisVerisiGetir();
}

export async function harcamaEkleAction(formData: FormData) {
  const { session } = await modulYetkisiKontrol("fis-takip");
  const veri = await fisVerisiGetir();
  const fisKullanici = veri.kullanicilar.find(
    (k) => k.email.toLowerCase() === session.email.toLowerCase(),
  );

  const tutar = Number(String(formData.get("tutar")).replace(",", "."));
  if (!tutar || tutar <= 0) return { hata: "Geçerli tutar girin." };

  harcamaEkle(veri, {
    tarih: String(formData.get("tarih")),
    tutar,
    aciklama: String(formData.get("aciklama")).trim(),
    kategoriId: Number(formData.get("kategoriId")),
    ekleyenId: fisKullanici?.id ?? 1,
  });

  await fisVerisiKaydet(veri);
  yenile();
  return { basarili: true };
}

export async function harcamaGuncelleAction(
  id: number,
  alan: keyof Pick<Harcama, "tarih" | "tutar" | "aciklama" | "kategoriId">,
  deger: string | number,
) {
  await modulYetkisiKontrol("fis-takip");
  const veri = await fisVerisiGetir();
  const kayit = veri.harcamalar.find((h) => h.id === id);
  if (!kayit) return { hata: "Kayıt bulunamadı." };

  if (alan === "tutar") {
    kayit.tutar = Number(String(deger).replace(",", "."));
  } else if (alan === "kategoriId") {
    kayit.kategoriId = Number(deger);
  } else if (alan === "tarih") {
    kayit.tarih = String(deger);
  } else {
    kayit.aciklama = String(deger);
  }

  await fisVerisiKaydet(veri);
  yenile();
  return { basarili: true };
}

export async function harcamaSilAction(id: number) {
  await modulYetkisiKontrol("fis-takip");
  const veri = await fisVerisiGetir();
  veri.harcamalar = veri.harcamalar.filter((h) => h.id !== id);
  harcamaIdSayaciniGuncelle(veri);
  await fisVerisiKaydet(veri);
  yenile();
  return { basarili: true };
}

export async function harcamaTopluSilAction(ids: number[]) {
  await modulYetkisiKontrol("fis-takip");
  const veri = await fisVerisiGetir();
  veri.harcamalar = veri.harcamalar.filter((h) => !ids.includes(h.id));
  harcamaIdSayaciniGuncelle(veri);
  await fisVerisiKaydet(veri);
  yenile();
  return { basarili: true };
}

export async function harcamaTopluEkleAction(
  kayitlar: Omit<Harcama, "id" | "ekleyenId">[],
) {
  const { session } = await modulYetkisiKontrol("fis-takip");
  const veri = await fisVerisiGetir();
  const fisKullanici = veri.kullanicilar.find(
    (k) => k.email.toLowerCase() === session.email.toLowerCase(),
  );

  for (const kayit of kayitlar) {
    if (!kayit.tutar || kayit.tutar <= 0) continue;
    harcamaEkle(veri, {
      ...kayit,
      ekleyenId: fisKullanici?.id ?? 1,
    });
  }

  await fisVerisiKaydet(veri);
  yenile();
  return { basarili: true, adet: kayitlar.length };
}

export async function kategoriEkleAction(formData: FormData) {
  await modulYetkisiKontrol("fis-takip");
  const veri = await fisVerisiGetir();
  const ad = String(formData.get("ad")).trim();
  if (!ad) return { hata: "Kategori adı gerekli." };
  if (veri.kategoriler.some((k) => k.ad.toLowerCase() === ad.toLowerCase())) {
    return { hata: "Bu kategori zaten var." };
  }

  kategoriEkle(veri, ad);
  await fisVerisiKaydet(veri);
  yenile();
  return { basarili: true };
}

export async function kategoriGuncelleAction(id: number, ad: string) {
  await modulYetkisiKontrol("fis-takip");
  const veri = await fisVerisiGetir();
  const kat = veri.kategoriler.find((k) => k.id === id);
  if (!kat) return { hata: "Kategori bulunamadı." };
  kat.ad = ad.trim();
  await fisVerisiKaydet(veri);
  yenile();
  return { basarili: true };
}

export async function kategoriSilAction(id: number) {
  await modulYetkisiKontrol("fis-takip");
  const veri = await fisVerisiGetir();
  const kullanim = veri.harcamalar.filter((h) => h.kategoriId === id).length;
  if (kullanim > 0) {
    return { hata: `Bu kategoride ${kullanim} harcama var, silinemez.` };
  }
  veri.kategoriler = veri.kategoriler.filter((k) => k.id !== id);
  await fisVerisiKaydet(veri);
  yenile();
  return { basarili: true };
}

export async function fisKullaniciEkleAction(formData: FormData) {
  await modulYetkisiKontrol("fis-takip");
  const veri = await fisVerisiGetir();

  const adSoyad = String(formData.get("adSoyad")).trim();
  const email = String(formData.get("email")).trim().toLowerCase();
  const sifre = String(formData.get("sifre"));
  const rol = String(formData.get("rol")) as FisRol;

  if (!adSoyad || !email || !sifre) {
    return { hata: "Tüm alanlar zorunlu." };
  }
  if (veri.kullanicilar.some((k) => k.email === email)) {
    return { hata: "E-posta kayıtlı." };
  }

  veri.kullanicilar.push({
    id: yeniKullaniciId(veri),
    adSoyad,
    email,
    sifre,
    rol,
  });

  await fisVerisiKaydet(veri);
  yenile();
  return { basarili: true };
}

export async function fisKullaniciSilAction(id: number) {
  await modulYetkisiKontrol("fis-takip");
  const veri = await fisVerisiGetir();
  const kullanici = veri.kullanicilar.find((k) => k.id === id);
  if (!kullanici || kullanici.rol === "yonetici") {
    return { hata: "Kullanıcı silinemez." };
  }
  veri.kullanicilar = veri.kullanicilar.filter((k) => k.id !== id);
  await fisVerisiKaydet(veri);
  yenile();
  return { basarili: true };
}

export async function fisKullaniciGuncelleAction(
  id: number,
  alan: "adSoyad" | "email" | "rol",
  deger: string,
) {
  await modulYetkisiKontrol("fis-takip");
  const veri = await fisVerisiGetir();
  const kullanici = veri.kullanicilar.find((k) => k.id === id);
  if (!kullanici) return { hata: "Kullanıcı bulunamadı." };

  if (alan === "adSoyad") kullanici.adSoyad = deger;
  else if (alan === "email") kullanici.email = deger.toLowerCase();
  else kullanici.rol = deger as FisRol;

  await fisVerisiKaydet(veri);
  yenile();
  return { basarili: true };
}
