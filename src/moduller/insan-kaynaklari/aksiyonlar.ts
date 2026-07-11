"use server";

import { revalidatePath } from "next/cache";
import { benzersizId } from "@/lib/veri-depo";
import { modulYetkisiKontrol } from "@/lib/yetki";
import { ikVerisiGetir, ikVerisiKaydet } from "./depo";
import type { IzinDurumu, IzinTuru, PersonelDurumu } from "./tipler";

const YOL = "/apps/insan-kaynaklari";

export async function ikVerisiYukle() {
  await modulYetkisiKontrol("insan-kaynaklari");
  return ikVerisiGetir();
}

export async function personelEkleAction(formData: FormData) {
  await modulYetkisiKontrol("insan-kaynaklari");
  const veri = await ikVerisiGetir();

  veri.personeller.unshift({
    id: benzersizId("per"),
    adSoyad: String(formData.get("adSoyad") ?? "").trim(),
    departman: String(formData.get("departman") ?? "").trim(),
    pozisyon: String(formData.get("pozisyon") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    telefon: String(formData.get("telefon") ?? "").trim(),
    iseGiris: String(formData.get("iseGiris") ?? ""),
    durum: (formData.get("durum") as PersonelDurumu) || "aktif",
    maas: Number(formData.get("maas") ?? 0),
  });

  await ikVerisiKaydet(veri);
  revalidatePath(YOL);
}

export async function izinTalebiEkleAction(formData: FormData) {
  await modulYetkisiKontrol("insan-kaynaklari");
  const veri = await ikVerisiGetir();

  veri.izinTalepleri.unshift({
    id: benzersizId("izn"),
    personelId: String(formData.get("personelId") ?? ""),
    tur: (formData.get("tur") as IzinTuru) || "yillik",
    baslangic: String(formData.get("baslangic") ?? ""),
    bitis: String(formData.get("bitis") ?? ""),
    gunSayisi: Number(formData.get("gunSayisi") ?? 1),
    durum: "bekliyor",
    aciklama: String(formData.get("aciklama") ?? "").trim(),
  });

  await ikVerisiKaydet(veri);
  revalidatePath(YOL);
}

export async function izinDurumGuncelleAction(id: string, durum: IzinDurumu) {
  await modulYetkisiKontrol("insan-kaynaklari");
  const veri = await ikVerisiGetir();
  const izin = veri.izinTalepleri.find((i) => i.id === id);
  if (izin) izin.durum = durum;
  await ikVerisiKaydet(veri);
  revalidatePath(YOL);
}
