"use server";

import { revalidatePath } from "next/cache";
import { benzersizId } from "@/lib/veri-depo";
import { modulYetkisiKontrol } from "@/lib/yetki";
import { planlayiciVerisiGetir, planlayiciVerisiKaydet } from "./depo";
import type { GorevDurumu, GorevOnceligi } from "./tipler";

const YOL = "/apps/planlayici";

export async function planlayiciVerisiYukle() {
  await modulYetkisiKontrol("planlayici");
  return planlayiciVerisiGetir();
}

export async function toplantiEkleAction(formData: FormData) {
  await modulYetkisiKontrol("planlayici");
  const veri = await planlayiciVerisiGetir();

  veri.toplantilar.push({
    id: benzersizId("top"),
    baslik: String(formData.get("baslik")).trim(),
    tarih: String(formData.get("tarih")),
    baslangicSaati: String(formData.get("baslangicSaati")),
    bitisSaati: String(formData.get("bitisSaati")),
    konum: String(formData.get("konum")).trim(),
    katilimcilar: String(formData.get("katilimcilar"))
      .split(",")
      .map((k) => k.trim())
      .filter(Boolean),
    aciklama: String(formData.get("aciklama")).trim(),
    hatirlatma: formData.get("hatirlatma") === "on",
  });

  await planlayiciVerisiKaydet(veri);
  revalidatePath(YOL);
  return { basarili: true };
}

export async function toplantiGuncelleAction(id: string, formData: FormData) {
  await modulYetkisiKontrol("planlayici");
  const veri = await planlayiciVerisiGetir();
  const toplanti = veri.toplantilar.find((t) => t.id === id);
  if (!toplanti) return { hata: "Toplantı bulunamadı." };

  toplanti.baslik = String(formData.get("baslik")).trim();
  toplanti.tarih = String(formData.get("tarih"));
  toplanti.baslangicSaati = String(formData.get("baslangicSaati"));
  toplanti.bitisSaati = String(formData.get("bitisSaati"));
  toplanti.konum = String(formData.get("konum")).trim();
  toplanti.katilimcilar = String(formData.get("katilimcilar"))
    .split(",")
    .map((k) => k.trim())
    .filter(Boolean);
  toplanti.aciklama = String(formData.get("aciklama")).trim();
  toplanti.hatirlatma = formData.get("hatirlatma") === "on";

  await planlayiciVerisiKaydet(veri);
  revalidatePath(YOL);
  return { basarili: true };
}

export async function gorevEkleAction(formData: FormData) {
  const { session } = await modulYetkisiKontrol("planlayici");
  const veri = await planlayiciVerisiGetir();

  veri.gorevler.push({
    id: benzersizId("plg"),
    baslik: String(formData.get("baslik")).trim(),
    aciklama: String(formData.get("aciklama")).trim(),
    tarih: String(formData.get("tarih")),
    oncelik: String(formData.get("oncelik")) as GorevOnceligi,
    durum: "yapilacak",
    atanan: String(formData.get("atanan") || session.name),
    iliskiliToplantiId: String(formData.get("iliskiliToplantiId") || "") || null,
  });

  await planlayiciVerisiKaydet(veri);
  revalidatePath(YOL);
  return { basarili: true };
}

export async function gorevGuncelleAction(id: string, formData: FormData) {
  const { session } = await modulYetkisiKontrol("planlayici");
  const veri = await planlayiciVerisiGetir();
  const gorev = veri.gorevler.find((g) => g.id === id);
  if (!gorev) return { hata: "Görev bulunamadı." };

  gorev.baslik = String(formData.get("baslik")).trim();
  gorev.aciklama = String(formData.get("aciklama")).trim();
  gorev.tarih = String(formData.get("tarih"));
  gorev.oncelik = String(formData.get("oncelik")) as GorevOnceligi;
  gorev.durum = String(formData.get("durum")) as GorevDurumu;
  gorev.atanan = String(formData.get("atanan") || session.name);
  gorev.iliskiliToplantiId =
    String(formData.get("iliskiliToplantiId") || "") || null;

  await planlayiciVerisiKaydet(veri);
  revalidatePath(YOL);
  return { basarili: true };
}

export async function gorevDurumGuncelleAction(id: string, durum: GorevDurumu) {
  await modulYetkisiKontrol("planlayici");
  const veri = await planlayiciVerisiGetir();
  const gorev = veri.gorevler.find((g) => g.id === id);
  if (!gorev) return { hata: "Görev bulunamadı." };

  gorev.durum = durum;
  await planlayiciVerisiKaydet(veri);
  revalidatePath(YOL);
  return { basarili: true };
}

export async function toplantiSilAction(id: string) {
  await modulYetkisiKontrol("planlayici");
  const veri = await planlayiciVerisiGetir();
  veri.toplantilar = veri.toplantilar.filter((t) => t.id !== id);
  veri.gorevler.forEach((g) => {
    if (g.iliskiliToplantiId === id) g.iliskiliToplantiId = null;
  });
  await planlayiciVerisiKaydet(veri);
  revalidatePath(YOL);
  return { basarili: true };
}
