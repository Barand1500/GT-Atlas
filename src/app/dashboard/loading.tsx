export default function PanelYukleniyor() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(ellipse_at_top,_#1e3a5f_0%,_#0b1220_50%,_#070b14_100%)]">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-sky-400 border-t-transparent" />
        <p className="text-sm text-slate-400">Panel yükleniyor...</p>
      </div>
    </div>
  );
}
