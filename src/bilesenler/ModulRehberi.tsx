"use client";

import { useEffect, useState } from "react";
import { modulRehberiGetir } from "@/lib/modul-rehberleri";

interface ModulRehberiProps {
  rehberAnahtar: string;
  className?: string;
}

export function ModulRehberi({ rehberAnahtar, className }: ModulRehberiProps) {
  const [acik, setAcik] = useState(false);
  const icerik = modulRehberiGetir(rehberAnahtar);

  useEffect(() => {
    function tusBasildi(e: KeyboardEvent) {
      if (e.key !== "F1") return;

      const hedefTag = (e.target as HTMLElement)?.tagName;
      if (
        hedefTag === "INPUT" ||
        hedefTag === "TEXTAREA" ||
        (hedefTag === "SELECT" && (e.target as HTMLSelectElement).size <= 1)
      ) {
        return;
      }

      e.preventDefault();
      setAcik((onceki) => !onceki);
    }

    window.addEventListener("keydown", tusBasildi);
    return () => window.removeEventListener("keydown", tusBasildi);
  }, []);

  useEffect(() => {
    if (!acik) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [acik]);

  if (!icerik) return null;

  function kapat() {
    setAcik(false);
  }

  return (
    <>
      <div className={`rehber-tetikleyici-wrap ${className ?? ""}`}>
        <button
          type="button"
          className="rehber-tetikleyici"
          onClick={() => setAcik(true)}
          title="Modül rehberi (F1)"
          aria-label="Modül rehberi"
        >
          <span className="rehber-halka" aria-hidden />
          <span className="rehber-ikon-ic">?</span>
        </button>
      </div>

      {acik && (
        <div
          className="rehber-modal-arka"
          data-modul-rehber
          onClick={kapat}
        >
          <div
            className="rehber-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="rehber-modal-ust">
              <div className="flex items-start gap-4">
                <div className="rehber-modal-ikon-kutu">?</div>
                <div>
                  <h2 className="text-xl font-semibold text-white">Modül Rehberi</h2>
                  <p className="mt-1 text-sm text-orange-400">{icerik.altBaslik}</p>
                </div>
              </div>
              <button
                type="button"
                data-modul-rehber-kapat
                onClick={kapat}
                className="rehber-modal-kapat"
              >
                X ESC
              </button>
            </div>

            <div className="rehber-modal-govde">
              <section className="rehber-kart">
                <h3 className="rehber-kart-baslik">Modül</h3>
                <p className="text-sm leading-relaxed text-slate-300">{icerik.aciklama}</p>
              </section>

              <section className="rehber-kart">
                <h3 className="rehber-kart-baslik">Kısayollar</h3>
                <ul className="space-y-2 text-sm text-slate-300">
                  {icerik.kisayollar.map((satir) => (
                    <li key={satir} className="flex gap-2">
                      <span className="text-orange-400">⌨</span>
                      <span>{satir}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <div className="rehber-ipucu">
                <span className="text-lg">💡</span>
                <p className="text-sm text-slate-300">
                  <span className="font-medium text-orange-300">İpucu: </span>
                  {icerik.ipucu}
                </p>
              </div>
            </div>

            <div className="rehber-modal-alt">
              <button
                type="button"
                data-modul-rehber-kapat
                onClick={kapat}
                className="rehber-anladim-buton"
              >
                Anladım ✓
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
