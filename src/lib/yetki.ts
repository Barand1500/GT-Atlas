import { cache } from "react";
import { redirect } from "next/navigation";
import { getDashboardUser } from "@/app/actions";
import { loginSayfasinaYonlendir } from "@/lib/auth-yonlendir";

export const modulYetkisiKontrol = cache(async (modulId: string) => {
  const { session, user } = await getDashboardUser().catch(() =>
    loginSayfasinaYonlendir(),
  );

  const erisimVar =
    session.role === "admin" || user.allowedAppIds.includes(modulId);

  if (!erisimVar) {
    redirect("/dashboard");
  }

  return { session, user };
});
