"use server";

import { revalidatePath } from "next/cache";
import { benzersizId } from "@/lib/veri-depo";
import { modulYetkisiKontrol } from "@/lib/yetki";
import { faturaTeklifVerisiGetir, faturaTeklifVerisiKaydet } from "./depo";
import type { FaturaDurumu, OdemeDurumu, TeklifDurumu } from "./tipler";

const YOL = "/apps/fatura-teklif";

export async function faturaTeklifVerisiYukle() {
  await modulYetkisiKontrol("fatura-teklif");
  return faturaTeklifVerisiGetir();
}

export async function faturaEkleAction(formData: FormData) {
  await modulYetkisiKontrol("fatura-teklif");
  const veri = await faturaTeklifVerisiGetir();

  veri.faturalar.unshift({
    id: benzersizId("fat"),
    no: String(formData.get("no") ?? "").trim(),
    musteri: String(formData.get("musteri") ?? "").trim(),
    tarih: String(formData.get("tarih") ?? ""),
    vadeTarihi: String(formData.get("vadeTarihi") ?? ""),
    tutar: Number(formData.get("tutar") ?? 0),
    kdvOrani: Number(formData.get("kdvOrani") ?? 20),
    durum: (formData.get("durum") as FaturaDurumu) || "taslak",
    aciklama: String(formData.get("aciklama") ?? "").trim(),
  });

  await faturaTeklifVerisiKaydet(veri);
  revalidatePath(YOL);
}

export async function faturaDurumGuncelleAction(
  id: string,
  durum: FaturaDurumu,
) {
  await modulYetkisiKontrol("fatura-teklif");
  const veri = await faturaTeklifVerisiGetir();
  const fatura = veri.faturalar.find((f) => f.id === id);
  if (fatura) fatura.durum = durum;
  await faturaTeklifVerisiKaydet(veri);
  revalidatePath(YOL);
}

export async function teklifEkleAction(formData: FormData) {
  await modulYetkisiKontrol("fatura-teklif");
  const veri = await faturaTeklifVerisiGetir();

  veri.teklifler.unshift({
    id: benzersizId("tek"),
    no: String(formData.get("no") ?? "").trim(),
    musteri: String(formData.get("musteri") ?? "").trim(),
    tarih: String(formData.get("tarih") ?? ""),
    gecerlilikTarihi: String(formData.get("gecerlilikTarihi") ?? ""),
    tutar: Number(formData.get("tutar") ?? 0),
    durum: (formData.get("durum") as TeklifDurumu) || "taslak",
    aciklama: String(formData.get("aciklama") ?? "").trim(),
  });

  await faturaTeklifVerisiKaydet(veri);
  revalidatePath(YOL);
}

export async function teklifDurumGuncelleAction(
  id: string,
  durum: TeklifDurumu,
) {
  await modulYetkisiKontrol("fatura-teklif");
  const veri = await faturaTeklifVerisiGetir();
  const teklif = veri.teklifler.find((t) => t.id === id);
  if (teklif) teklif.durum = durum;
  await faturaTeklifVerisiKaydet(veri);
  revalidatePath(YOL);
}

export async function odemeEkleAction(formData: FormData) {
  await modulYetkisiKontrol("fatura-teklif");
  const veri = await faturaTeklifVerisiGetir();

  veri.odemeler.unshift({
    id: benzersizId("ode"),
    faturaId: String(formData.get("faturaId") ?? ""),
    tarih: String(formData.get("tarih") ?? ""),
    tutar: Number(formData.get("tutar") ?? 0),
    yontem: String(formData.get("yontem") ?? "").trim(),
    durum: (formData.get("durum") as OdemeDurumu) || "bekliyor",
    not: String(formData.get("not") ?? "").trim(),
  });

  await faturaTeklifVerisiKaydet(veri);
  revalidatePath(YOL);
}
