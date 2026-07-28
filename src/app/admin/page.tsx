import { redirect } from "next/navigation";
import { AdminPanel } from "@/components/AdminPanel";
import { BackButton } from "@/components/BackButton";
import { getAdminData } from "@/app/actions";
import { loginSayfasinaYonlendir } from "@/lib/auth-yonlendir";

export default async function AdminPage() {
  const data = await getAdminData().catch(() => loginSayfasinaYonlendir());

  return (
    <div className="min-h-full bg-[radial-gradient(ellipse_at_top,_#1e3a5f_0%,_#0b1220_50%,_#070b14_100%)]">
      <header className="flex items-center justify-between border-b border-white/8 px-6 py-4 lg:px-10">
        <div className="flex items-center gap-4">
          <BackButton />
          <div>
            <p className="text-xs uppercase tracking-widest text-amber-400">
              Yönetim
            </p>
            <h1 className="text-xl font-semibold text-white">
              Kullanıcı & Uygulama Yetkileri
            </h1>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10 lg:px-10">
        <AdminPanel users={data.users} apps={data.apps} />
      </main>
    </div>
  );
}
