export function tarihGoster(iso: string) {
  const [y, m, d] = iso.split("-");
  return `${d}.${m}.${y}`;
}

export function isoTarih(d: Date) {
  return d.toISOString().slice(0, 10);
}

export function tutarGoster(tutar: number) {
  return (
    new Intl.NumberFormat("tr-TR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(tutar) + " ₺"
  );
}

export function tutarParse(metin: string) {
  return Number(metin.replace(/\./g, "").replace(",", ".").replace("₺", "").trim());
}

export function yapistirMetniAyikla(metin: string) {
  return metin
    .split("\n")
    .map((satir) => satir.trim())
    .filter(Boolean)
    .map((satir) => {
      const parcalar = satir.split(/\t+/);
      if (parcalar.length >= 3) {
        const tarihHam = parcalar[0].trim();
        const tutarHam = parcalar[1].trim();
        const aciklama = parcalar.slice(2).join(" ").trim();
        const tarih = tarihHam.includes(".")
          ? tarihHam.split(".").reverse().join("-").replace(/-(\d)$/, "-0$1")
          : tarihHam;
        return {
          tarih: tarih.length === 10 ? tarih : isoTarih(new Date()),
          tutar: tutarParse(tutarHam),
          aciklama,
        };
      }
      const bosluk = satir.split(/\s{2,}/);
      if (bosluk.length >= 3) {
        return {
          tarih: isoTarih(new Date()),
          tutar: tutarParse(bosluk[1]),
          aciklama: bosluk.slice(2).join(" "),
        };
      }
      return null;
    })
    .filter((k): k is { tarih: string; tutar: number; aciklama: string } =>
      Boolean(k && k.tutar > 0),
    );
}

export function excelIndir(
  basliklar: string[],
  satirlar: (string | number)[][],
  dosyaAdi: string,
) {
  const csv = [basliklar, ...satirlar]
    .map((satir) =>
      satir.map((h) => `"${String(h).replace(/"/g, '""')}"`).join(";"),
    )
    .join("\n");
  const blob = new Blob(["\uFEFF" + csv], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = dosyaAdi;
  a.click();
  URL.revokeObjectURL(url);
}
