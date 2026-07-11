import { cache } from "react";
import { redirect } from "next/navigation";
import { getDashboardUser } from "@/app/actions";

export const modulYetkisiKontrol = cache(async (modulId: string) => {
  const { session, user } = await getDashboardUser().catch(() => {
    redirect("/login");
  });

  const erisimVar =
    session.role === "admin" || user.allowedAppIds.includes(modulId);

  if (!erisimVar) {
    redirect("/dashboard");
  }

  return { session, user };
});
