"use client";

import { useMemo, useState } from "react";
import {
  IZIN_DURUM_ETIKET,
  IZIN_TUR_ETIKET,
  PERSONEL_DURUM_ETIKET,
  type BordroKaydi,
  type IzinTalebi,
  type Personel,
} from "../tipler";

const GUNLER = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"];

function para(t: number) {
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 0,
  }).format(t);
}

function tarihAnahtari(tarih: Date) {
  return `${tarih.getFullYear()}-${String(tarih.getMonth() + 1).padStart(2, "0")}-${String(tarih.getDate()).padStart(2, "0")}`;
}

function tarihAraligindaMi(tarih: string, baslangic: string, bitis: string) {
  return tarih >= baslangic && tarih <= bitis;
}

function isGunuMu(tarih: Date) {
  const gun = tarih.getDay();
  return gun !== 0 && gun !== 6;
}

interface PersonelDetayPanelProps {
  personel: Personel;
  izinler: IzinTalebi[];
  bordrolar: BordroKaydi[];
}

export function PersonelDetayPanel({
  personel,
  izinler,
  bordrolar,
}: PersonelDetayPanelProps) {
  const [ay, setAy] = useState(new Date());

  const ayBilgisi = useMemo(() => {
    const yil = ay.getFullYear();
    const ayIdx = ay.getMonth();
    const ilkGun = new Date(yil, ayIdx, 1);
    const sonGun = new Date(yil, ayIdx + 1, 0);
    const baslangic = (ilkGun.getDay() + 6) % 7;
    const hucreler: { tarih: string | null; gun: number | null; haftaSonu: boolean }[] = [];

    for (let i = 0; i < baslangic; i++) {
      hucreler.push({ tarih: null, gun: null, haftaSonu: false });
    }

    let isGunu = 0;
    let izinGunu = 0;

    for (let g = 1; g <= sonGun.getDate(); g++) {
      const tarih = new Date(yil, ayIdx, g);
      const anahtar = tarihAnahtari(tarih);
      const haftaSonu = !isGunuMu(tarih);
      const izinli = izinler.some(
        (i) =>
          i.durum === "onaylandi" &&
          tarihAraligindaMi(anahtar, i.baslangic, i.bitis),
      );

      if (!haftaSonu) {
        isGunu++;
        if (izinli) izinGunu++;
      }

      hucreler.push({ tarih: anahtar, gun: g, haftaSonu });
    }

    return {
      hucreler,
      izinGunu,
      calismaGunu: Math.max(isGunu - izinGunu, 0),
      ayAdi: ay.toLocaleDateString("tr-TR", { month: "long", year: "numeric" }),
    };
  }, [ay, izinler]);

  const toplamOnayliIzin = izinler
    .filter((i) => i.durum === "onaylandi")
    .reduce((t, i) => t + i.gunSayisi, 0);

  const sonBordro = [...bordrolar].sort((a, b) => b.donem.localeCompare(a.donem))[0];

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/8 bg-white/[0.03] p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-white">{personel.adSoyad}</h3>
            <p className="text-sm text-slate-400">{personel.pozisyon}</p>
          </div>
          <span className="rounded-full bg-pink-500/15 px-2 py-1 text-xs text-pink-300">
            {PERSONEL_DURUM_ETIKET[personel.durum]}
          </span>
        </div>
        <div className="mt-4 grid gap-3 text-sm text-slate-400">
          <p>{personel.departman}</p>
          <p>{personel.email}</p>
          <p>{personel.telefon}</p>
          <p>İşe giriş: {personel.iseGiris}</p>
          <p className="text-emerald-300">Maaş: {para(personel.maas)}</p>
        </div>
      </section>

      <section className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
          <p className="text-xs text-slate-500">Bu Ay İzin</p>
          <p className="mt-1 text-xl font-semibold text-amber-300">
            {ayBilgisi.izinGunu} gün
          </p>
        </div>
        <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
          <p className="text-xs text-slate-500">Bu Ay Çalışma</p>
          <p className="mt-1 text-xl font-semibold text-sky-300">
            {ayBilgisi.calismaGunu} gün
          </p>
        </div>
        <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
          <p className="text-xs text-slate-500">Toplam Onaylı İzin</p>
          <p className="mt-1 text-xl font-semibold text-pink-300">
            {toplamOnayliIzin} gün
          </p>
        </div>
      </section>

      <section className="rounded-2xl border border-white/8 bg-white/[0.03] p-5">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-medium capitalize text-white">{ayBilgisi.ayAdi}</h3>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setAy(new Date(ay.getFullYear(), ay.getMonth() - 1, 1))}
              className="rounded-lg bg-white/10 px-3 py-1 text-sm text-slate-300"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => setAy(new Date())}
              className="rounded-lg bg-white/10 px-3 py-1 text-sm text-slate-300"
            >
              Bugün
            </button>
            <button
              type="button"
              onClick={() => setAy(new Date(ay.getFullYear(), ay.getMonth() + 1, 1))}
              className="rounded-lg bg-white/10 px-3 py-1 text-sm text-slate-300"
            >
              →
            </button>
          </div>
        </div>
        <div className="grid grid-cols-7 gap-1 text-center text-xs text-slate-500">
          {GUNLER.map((g) => (
            <div key={g} className="py-1">{g}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {ayBilgisi.hucreler.map((h, index) => {
            const izinli =
              h.tarih &&
              izinler.some(
                (i) =>
                  i.durum === "onaylandi" &&
                  tarihAraligindaMi(h.tarih!, i.baslangic, i.bitis),
              );

            return (
              <div
                key={`${h.tarih ?? "bos"}-${index}`}
                className={`flex h-10 items-center justify-center rounded-lg border text-xs ${
                  !h.gun
                    ? "border-transparent"
                    : izinli
                      ? "border-amber-400/30 bg-amber-400/15 text-amber-200"
                      : h.haftaSonu
                        ? "border-white/5 bg-white/[0.02] text-slate-600"
                        : "border-white/8 bg-white/[0.04] text-slate-300"
                }`}
              >
                {h.gun}
              </div>
            );
          })}
        </div>
        <p className="mt-4 text-xs text-slate-500">
          Bu ay: {ayBilgisi.izinGunu} gün izin · {ayBilgisi.calismaGunu} gün çalışıldı.
        </p>
      </section>

      <section className="rounded-2xl border border-white/8 bg-white/[0.03] p-5">
        <h3 className="font-medium text-white">İzin Geçmişi</h3>
        <div className="mt-3 space-y-2">
          {izinler.length === 0 && (
            <p className="text-sm text-slate-500">Bu personel için izin kaydı yok.</p>
          )}
          {izinler.map((i) => (
            <div key={i.id} className="rounded-xl bg-black/20 p-3 text-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="text-white">{IZIN_TUR_ETIKET[i.tur]}</span>
                <span className="rounded-full bg-white/10 px-2 py-0.5 text-[11px] text-slate-300">
                  {IZIN_DURUM_ETIKET[i.durum]}
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-500">
                {i.baslangic} — {i.bitis} · {i.gunSayisi} gün
              </p>
            </div>
          ))}
        </div>
      </section>

      {sonBordro && (
        <section className="rounded-2xl border border-white/8 bg-white/[0.03] p-5 text-sm">
          <h3 className="font-medium text-white">Son Bordro</h3>
          <div className="mt-3 grid gap-2 text-slate-400">
            <p>Dönem: {sonBordro.donem}</p>
            <p>Brüt: {para(sonBordro.brutMaas)}</p>
            <p>Kesinti: -{para(sonBordro.kesinti)}</p>
            <p className="text-emerald-300">Net: {para(sonBordro.netMaas)}</p>
          </div>
        </section>
      )}
    </div>
  );
}
