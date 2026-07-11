import Link from "next/link";
import type { AppModule } from "@/lib/types";

interface AppTileProps {
  app: AppModule;
  disabled?: boolean;
}

export function AppTile({ app, disabled }: AppTileProps) {
  const hariciLink = Boolean(app.externalUrl);
  const dahiliAktif = app.status === "active" && app.route && !disabled;
  const aktif = (dahiliAktif || hariciLink) && !disabled;

  const content = (
    <>
      <div
        className="flex h-14 w-14 items-center justify-center rounded-2xl text-3xl shadow-lg"
        style={{
          backgroundColor: `${app.color}22`,
          border: `1px solid ${app.color}44`,
        }}
      >
        {app.icon}
      </div>
      <div className="mt-4 text-center">
        <h3 className="text-sm font-semibold text-white">{app.name}</h3>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-400">
          {app.description}
        </p>
      </div>
      {hariciLink && (
        <span className="mt-3 rounded-full bg-amber-400/10 px-2.5 py-1 text-[10px] font-medium text-amber-300">
          Harici Sistem
        </span>
      )}
      {!aktif && (
        <span className="mt-3 rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wide text-slate-400">
          Yakında
        </span>
      )}
    </>
  );

  const sinif =
    "group flex aspect-square flex-col items-center justify-center rounded-2xl border border-white/8 bg-white/[0.03] p-4 transition duration-200 " +
    (aktif
      ? "cursor-pointer hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.06] hover:shadow-xl hover:shadow-black/20"
      : "cursor-default opacity-70");

  if (hariciLink && app.externalUrl) {
    return (
      <a
        href={app.externalUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={sinif}
      >
        {content}
      </a>
    );
  }

  if (dahiliAktif && app.route) {
    return (
      <Link href={app.route} prefetch className={sinif}>
        {content}
      </Link>
    );
  }

  return <div className={sinif}>{content}</div>;
}
