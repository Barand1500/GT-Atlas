"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface LoginMascotProps {
  gozlerKapali?: boolean;
}

type MousePos = { x: number; y: number };

const BASLANGIC: MousePos = { x: 0, y: 0 };
const GECIS = "opacity 1s cubic-bezier(0.22, 1, 0.36, 1)";

export function LoginMascot({ gozlerKapali = false }: LoginMascotProps) {
  const kapsayiciRef = useRef<HTMLDivElement>(null);
  const hedefRef = useRef<MousePos>(BASLANGIC);
  const yumusakRef = useRef<MousePos>(BASLANGIC);
  const [fare, setFare] = useState<MousePos>(BASLANGIC);

  useEffect(() => {
    let raf = 0;

    const guncelle = (e: MouseEvent) => {
      const el = kapsayiciRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      hedefRef.current = {
        x: Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2)),
        y: Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2)),
      };
    };

    const animasyon = () => {
      const hedef = hedefRef.current;
      const yumusak = yumusakRef.current;
      yumusak.x += (hedef.x - yumusak.x) * 0.09;
      yumusak.y += (hedef.y - yumusak.y) * 0.09;
      setFare({ x: yumusak.x, y: yumusak.y });
      raf = requestAnimationFrame(animasyon);
    };

    window.addEventListener("mousemove", guncelle, { passive: true });
    raf = requestAnimationFrame(animasyon);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", guncelle);
    };
  }, []);

  const parallaxX = fare.x * -22;
  const parallaxY = fare.y * -14;
  const donusY = fare.x * 6;
  const donusX = fare.y * -4;

  const katmanStili = {
    transform: `translate3d(${parallaxX}px, ${parallaxY}px, 0) rotateY(${donusY}deg) rotateX(${donusX}deg) scale(1.04)`,
  };

  return (
    <div
      ref={kapsayiciRef}
      className="relative h-full min-h-[280px] w-full overflow-hidden bg-[#8ec8ef] sm:min-h-0"
      style={{ perspective: "900px" }}
    >
      {/* Gozler acik */}
      <div
        className="absolute inset-0 will-change-[opacity]"
        style={{
          opacity: gozlerKapali ? 0 : 1,
          transition: GECIS,
          zIndex: gozlerKapali ? 0 : 1,
        }}
      >
        <div className="absolute inset-[-5%] will-change-transform" style={katmanStili}>
          <Image
            src="/login-hero-open.png"
            alt="GT Atlas maskot"
            fill
            priority
            sizes="(max-width: 640px) 100vw, 46vw"
            className="object-cover object-center"
            draggable={false}
          />
        </div>
      </div>

      {/* Gozler kapali — her zaman mount, crossfade */}
      <div
        className="absolute inset-0 will-change-[opacity]"
        style={{
          opacity: gozlerKapali ? 1 : 0,
          transition: GECIS,
          zIndex: gozlerKapali ? 1 : 0,
        }}
      >
        <div className="absolute inset-[-5%] will-change-transform" style={katmanStili}>
          <Image
            src="/login-hero-closed.png"
            alt="GT Atlas maskot"
            fill
            priority
            sizes="(max-width: 640px) 100vw, 46vw"
            className="object-cover object-center"
            draggable={false}
          />
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-black/35 via-transparent to-transparent" />

      <div className="absolute bottom-6 left-6 right-6 z-10 sm:bottom-8 sm:left-8">
        <p className="text-lg font-extrabold leading-tight tracking-wide text-white drop-shadow-lg sm:text-2xl">
          KEŞFET.
          <br />
          YÖNET. BÜYÜ.
        </p>
      </div>
    </div>
  );
}
