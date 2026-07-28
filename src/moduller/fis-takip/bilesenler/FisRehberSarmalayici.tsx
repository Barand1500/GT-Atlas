"use client";

import { usePathname } from "next/navigation";
import { ModulRehberi } from "@/bilesenler/ModulRehberi";

const YOL_ANAHTAR: Record<string, string> = {
  "/apps/fis-takip/harcamalar": "fis-harcamalar",
  "/apps/fis-takip/raporlar": "fis-raporlar",
  "/apps/fis-takip/kategoriler": "fis-kategoriler",
  "/apps/fis-takip/kullanicilar": "fis-kullanicilar",
};

export function FisRehberSarmalayici() {
  const yol = usePathname();
  const anahtar = YOL_ANAHTAR[yol];

  if (!anahtar) return null;

  return (
    <div className="fis-rehber-sabit">
      <ModulRehberi key={anahtar} rehberAnahtar={anahtar} />
    </div>
  );
}
