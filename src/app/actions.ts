"use server";

import { cache } from "react";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { findUserByEmail } from "@/lib/users";
import { clearSession, requireAdmin, requireSession, setSession } from "@/lib/session";
import {
  createUser,
  deleteUser,
  getUsers,
  updateUser,
} from "@/lib/users";
import { APP_MODULES } from "@/lib/apps";
import type { User } from "@/lib/types";

export async function loginAction(
  _prev: { error?: string } | null,
  formData: FormData,
): Promise<{ error?: string }> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "E-posta ve şifre gereklidir." };
  }

  const user = await findUserByEmail(email);
  if (!user || user.password !== password) {
    return { error: "E-posta veya şifre hatalı." };
  }

  await setSession({
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
  });

  redirect("/dashboard");
}

export async function logoutAction(): Promise<void> {
  await clearSession();
  redirect("/login");
}

export async function getAdminData(): Promise<{
  users: User[];
  apps: typeof APP_MODULES;
}> {
  await requireAdmin();
  const users = await getUsers();
  return { users, apps: APP_MODULES };
}

export async function updateUserAppsAction(
  userId: string,
  allowedAppIds: string[],
): Promise<{ success: boolean; error?: string }> {
  try {
    await requireAdmin();
    const users = await getUsers();
    const user = users.find((u) => u.id === userId);
    if (!user) return { success: false, error: "Kullanıcı bulunamadı." };
    if (user.role === "admin") {
      return { success: false, error: "Admin yetkileri değiştirilemez." };
    }

    await updateUser(userId, { allowedAppIds });
    revalidatePath("/admin");
    revalidatePath("/dashboard");
    return { success: true };
  } catch {
    return { success: false, error: "Yetkisiz işlem." };
  }
}

export async function createUserAction(
  _prev: { error?: string; success?: boolean } | null,
  formData: FormData,
): Promise<{ error?: string; success?: boolean }> {
  try {
    await requireAdmin();

    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");

    if (!name || !email || !password) {
      return { error: "Tüm alanlar zorunludur." };
    }

    const existing = await findUserByEmail(email);
    if (existing) {
      return { error: "Bu e-posta zaten kayıtlı." };
    }

    const allowedAppIds = APP_MODULES.filter((app) =>
      formData.get(`app-${app.id}`),
    ).map((app) => app.id);

    await createUser({
      email,
      password,
      name,
      role: "user",
      allowedAppIds,
    });

    revalidatePath("/admin");
    return { success: true };
  } catch {
    return { error: "Yetkisiz işlem." };
  }
}

export async function deleteUserAction(
  userId: string,
): Promise<{ success: boolean; error?: string }> {
  try {
    await requireAdmin();
    const ok = await deleteUser(userId);
    if (!ok) return { success: false, error: "Kullanıcı silinemedi." };
    revalidatePath("/admin");
    return { success: true };
  } catch {
    return { success: false, error: "Yetkisiz işlem." };
  }
}

export const getDashboardUser = cache(async () => {
  const session = await requireSession();
  const user = await findUserByEmail(session.email);
  if (!user) throw new Error("UNAUTHORIZED");
  return { session, user };
});
