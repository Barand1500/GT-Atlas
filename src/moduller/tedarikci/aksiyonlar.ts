"use server";

import { revalidatePath } from "next/cache";
import { benzersizId } from "@/lib/veri-depo";
import { modulYetkisiKontrol } from "@/lib/yetki";
import { tedarikciVerisiGetir, tedarikciVerisiKaydet } from "./depo";
import type { SiparisDurumu, TedarikciDurumu } from "./tipler";

const YOL = "/apps/tedarikci";

export async function tedarikciVerisiYukle() {
  await modulYetkisiKontrol("tedarikci");
  return tedarikciVerisiGetir();
}

export async function tedarikciEkleAction(formData: FormData) {
  await modulYetkisiKontrol("tedarikci");
  const veri = await tedarikciVerisiGetir();

  veri.tedarikciler.unshift({
    id: benzersizId("ted"),
    firmaAdi: String(formData.get("firmaAdi") ?? "").trim(),
    yetkili: String(formData.get("yetkili") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    telefon: String(formData.get("telefon") ?? "").trim(),
    kategori: String(formData.get("kategori") ?? "").trim(),
    durum: (formData.get("durum") as TedarikciDurumu) || "aktif",
    notlar: String(formData.get("notlar") ?? "").trim(),
  });

  await tedarikciVerisiKaydet(veri);
  revalidatePath(YOL);
}

export async function siparisEkleAction(formData: FormData) {
  await modulYetkisiKontrol("tedarikci");
  const veri = await tedarikciVerisiGetir();

  veri.siparisler.unshift({
    id: benzersizId("sip"),
    tedarikciId: String(formData.get("tedarikciId") ?? ""),
    no: String(formData.get("no") ?? "").trim(),
    tarih: String(formData.get("tarih") ?? ""),
    tutar: Number(formData.get("tutar") ?? 0),
    durum: (formData.get("durum") as SiparisDurumu) || "bekliyor",
    aciklama: String(formData.get("aciklama") ?? "").trim(),
    teslimTarihi: String(formData.get("teslimTarihi") ?? ""),
  });

  await tedarikciVerisiKaydet(veri);
  revalidatePath(YOL);
}

export async function siparisDurumGuncelleAction(
  id: string,
  durum: SiparisDurumu,
) {
  await modulYetkisiKontrol("tedarikci");
  const veri = await tedarikciVerisiGetir();
  const siparis = veri.siparisler.find((s) => s.id === id);
  if (siparis) siparis.durum = durum;
  await tedarikciVerisiKaydet(veri);
  revalidatePath(YOL);
}
