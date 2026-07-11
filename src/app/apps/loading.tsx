export default function UygulamaYukleniyor() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#070b14]">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-sky-400 border-t-transparent" />
        <p className="text-sm text-slate-400">Yükleniyor...</p>
      </div>
    </div>
  );
}
