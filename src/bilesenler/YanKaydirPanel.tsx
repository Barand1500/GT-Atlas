"use client";

import { useEffect } from "react";

interface YanKaydirPanelProps {
  acik: boolean;
  baslik: string;
  altBaslik?: string;
  onKapat: () => void;
  children: React.ReactNode;
}

export function YanKaydirPanel({
  acik,
  baslik,
  altBaslik,
  onKapat,
  children,
}: YanKaydirPanelProps) {
  useEffect(() => {
    if (!acik) return;

    const oncekiOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = oncekiOverflow;
    };
  }, [acik]);

  if (!acik) return null;

  return (
    <div
      data-yan-panel
      className="yan-kaydir-sayfa fixed inset-0 z-[70] flex min-h-0 flex-col bg-[radial-gradient(ellipse_at_top,_#1e3a5f_0%,_#0b1220_50%,_#070b14_100%)]"
    >
      <header className="shrink-0 border-b border-white/8 px-6 py-4 lg:px-10">
        <div className="flex items-center gap-4">
          <button
            type="button"
            data-yan-panel-kapat
            onClick={onKapat}
            className="rounded-xl border border-white/10 px-3 py-2 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white"
          >
            ← Geri
          </button>
          <div>
            {altBaslik && (
              <p className="text-xs uppercase tracking-widest text-slate-500">
                {altBaslik}
              </p>
            )}
            <h1 className="text-xl font-semibold text-white">{baslik}</h1>
          </div>
        </div>
      </header>
      <main className="mx-auto min-h-0 w-full max-w-7xl flex-1 overflow-y-auto px-6 py-8 lg:px-10">
        {children}
      </main>
    </div>
  );
}
