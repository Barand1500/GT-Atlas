import Link from "next/link";
import { BackButton } from "@/components/BackButton";
import { EscIleCikis } from "@/bilesenler/EscIleCikis";
import { ModulRehberi } from "@/bilesenler/ModulRehberi";

interface ModulKabukProps {
  baslik: string;
  altBaslik?: string;
  renk?: string;
  rehberAnahtar?: string;
  children: React.ReactNode;
}

export function ModulKabuk({
  baslik,
  altBaslik = "Uygulama",
  renk = "text-sky-400",
  rehberAnahtar,
  children,
}: ModulKabukProps) {
  return (
    <div className="min-h-full bg-[radial-gradient(ellipse_at_top,_#1e3a5f_0%,_#0b1220_50%,_#070b14_100%)]">
      <EscIleCikis />
      <header className="flex items-center justify-between border-b border-white/8 px-6 py-4 lg:px-10">
        <div className="flex items-center gap-4">
          <BackButton />
          <div>
            <p className={`text-xs uppercase tracking-widest ${renk}`}>
              {altBaslik}
            </p>
            <h1 className="text-xl font-semibold text-white">{baslik}</h1>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {rehberAnahtar && <ModulRehberi rehberAnahtar={rehberAnahtar} />}
          <Link
            href="/dashboard"
            className="text-sm text-slate-400 transition hover:text-white"
          >
            GT Atlas
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-6 py-8 lg:px-10">{children}</main>
    </div>
  );
}
