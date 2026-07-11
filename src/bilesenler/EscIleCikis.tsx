"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

interface EscIleCikisProps {
  hedef?: string;
}

export function EscIleCikis({ hedef = "/dashboard" }: EscIleCikisProps) {
  const router = useRouter();

  useEffect(() => {
    function tusBasildi(e: KeyboardEvent) {
      if (e.key !== "Escape") return;

      const rehber = document.querySelector("[data-modul-rehber]");
      if (rehber) {
        const kapat = rehber.querySelector<HTMLButtonElement>("[data-modul-rehber-kapat]");
        kapat?.click();
        return;
      }

      const bilgiModal = document.querySelector("[data-bilgi-modal]");
      if (bilgiModal) {
        const kapat = bilgiModal.querySelector<HTMLButtonElement>("[data-bilgi-modal-kapat]");
        kapat?.click();
        return;
      }

      const modal = document.querySelector("[data-fis-modal]");
      if (modal) {
        const kapat = modal.querySelector<HTMLButtonElement>("[data-fis-modal-kapat]");
        kapat?.click();
        return;
      }

      const yanPanel = document.querySelector("[data-yan-panel]");
      if (yanPanel) {
        const kapat = yanPanel.querySelector<HTMLButtonElement>("[data-yan-panel-kapat]");
        kapat?.click();
        return;
      }

      const hedefTag = (e.target as HTMLElement)?.tagName;
      if (
        hedefTag === "INPUT" ||
        hedefTag === "TEXTAREA" ||
        (hedefTag === "SELECT" && (e.target as HTMLSelectElement).size <= 1)
      ) {
        (e.target as HTMLElement).blur();
        return;
      }

      router.push(hedef);
    }

    window.addEventListener("keydown", tusBasildi);
    return () => window.removeEventListener("keydown", tusBasildi);
  }, [router, hedef]);

  return null;
}
