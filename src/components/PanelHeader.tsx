import { ModulRehberi } from "@/bilesenler/ModulRehberi";
import { logoutAction } from "@/app/actions";

interface PanelHeaderProps {
  userName: string;
  isAdmin?: boolean;
}

export function PanelHeader({ userName, isAdmin }: PanelHeaderProps) {
  return (
    <header className="flex items-center justify-between border-b border-white/8 px-6 py-4 lg:px-10">
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-sky-400">
          Güzel Teknoloji
        </p>
        <h1 className="mt-1 text-xl font-semibold text-white">GT Atlas Panel</h1>
      </div>

      <div className="flex items-center gap-3">
        <ModulRehberi rehberAnahtar="dashboard" />
        <span className="hidden text-sm text-slate-400 sm:inline">
          Hoş geldin, <span className="text-white">{userName}</span>
        </span>
        {isAdmin && (
          <a
            href="/admin"
            className="rounded-xl border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-sm font-medium text-amber-200 transition hover:bg-amber-400/20"
          >
            Yönetim
          </a>
        )}
        <form action={logoutAction}>
          <button
            type="submit"
            className="rounded-xl border border-white/10 px-4 py-2 text-sm text-slate-300 transition hover:border-white/20 hover:text-white"
          >
            Çıkış
          </button>
        </form>
      </div>
    </header>
  );
}
