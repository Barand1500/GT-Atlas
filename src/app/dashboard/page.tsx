import { redirect } from "next/navigation";
import { AppTile } from "@/components/AppTile";
import { PanelHeader } from "@/components/PanelHeader";
import { getVisibleApps } from "@/lib/apps";
import { getDashboardUser } from "@/app/actions";
import { loginSayfasinaYonlendir } from "@/lib/auth-yonlendir";

export default async function DashboardPage() {
  const { session, user } = await getDashboardUser().catch(() =>
    loginSayfasinaYonlendir(),
  );

  const apps = getVisibleApps(user.role, user.allowedAppIds);

  return (
    <div className="min-h-full bg-[radial-gradient(ellipse_at_top,_#1e3a5f_0%,_#0b1220_50%,_#070b14_100%)]">
      <PanelHeader userName={session.name} isAdmin={session.role === "admin"} />

      <main className="mx-auto max-w-6xl px-6 py-10 lg:px-10">
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-white">Uygulamalar</h2>
          <p className="mt-2 text-slate-400">
            Kullanmak istediğiniz modüle tıklayın
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4">
          {apps.map((app) => (
            <AppTile key={app.id} app={app} />
          ))}
        </div>
      </main>
    </div>
  );
}
