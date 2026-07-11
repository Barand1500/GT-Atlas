"use client";

import { useRouter } from "next/navigation";
import { useActionState, useState, useTransition } from "react";
import type { AppModule, User } from "@/lib/types";
import {
  createUserAction,
  deleteUserAction,
  updateUserAppsAction,
} from "@/app/actions";

interface AdminPanelProps {
  users: User[];
  apps: AppModule[];
}

export function AdminPanel({ users, apps }: AdminPanelProps) {
  const router = useRouter();
  const regularUsers = users.filter((u) => u.role !== "admin");
  const [createState, createAction, createPending] = useActionState(
    createUserAction,
    null,
  );
  const [selectedApps, setSelectedApps] = useState<string[]>([
    "fis-takip",
    "musteri-crm",
    "stok-yonetimi",
    "proje-yonetimi",
    "belge-arsivi",
    "planlayici",
  ]);
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function toggleNewUserApp(appId: string) {
    setSelectedApps((prev) =>
      prev.includes(appId)
        ? prev.filter((id) => id !== appId)
        : [...prev, appId],
    );
  }

  function handlePermissionChange(userId: string, appId: string, checked: boolean) {
    const user = regularUsers.find((u) => u.id === userId);
    if (!user) return;

    const next = checked
      ? [...user.allowedAppIds, appId]
      : user.allowedAppIds.filter((id) => id !== appId);

    startTransition(async () => {
      const result = await updateUserAppsAction(userId, next);
      setMessage(result.success ? "Yetkiler güncellendi." : result.error ?? "Hata oluştu.");
      if (result.success) router.refresh();
    });
  }

  function handleDelete(userId: string) {
    if (!confirm("Bu kullanıcıyı silmek istediğinize emin misiniz?")) return;
    startTransition(async () => {
      const result = await deleteUserAction(userId);
      setMessage(result.success ? "Kullanıcı silindi." : result.error ?? "Hata oluştu.");
      if (result.success) router.refresh();
    });
  }

  return (
    <div className="space-y-10">
      {message && (
        <p className="rounded-xl border border-sky-400/20 bg-sky-400/10 px-4 py-3 text-sm text-sky-200">
          {message}
        </p>
      )}

      <section className="rounded-2xl border border-white/8 bg-white/[0.03] p-6">
        <h2 className="text-lg font-semibold text-white">Yeni Kullanıcı Ekle</h2>
        <p className="mt-1 text-sm text-slate-400">
          Kullanıcının panelde göreceği uygulama kutularını seçin.
        </p>

        <form action={createAction} className="mt-6 grid gap-4 lg:grid-cols-3">
          <input
            name="name"
            required
            placeholder="Ad Soyad"
            className="koyu-girdi h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-white outline-none focus:border-sky-400/50"
          />
          <input
            name="email"
            type="email"
            required
            placeholder="E-posta"
            className="koyu-girdi h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-white outline-none focus:border-sky-400/50"
          />
          <input
            name="password"
            type="password"
            required
            placeholder="Şifre"
            className="koyu-girdi h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-white outline-none focus:border-sky-400/50"
          />

          <div className="lg:col-span-3">
            <p className="mb-3 text-sm font-medium text-slate-300">Görünür Uygulamalar</p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
              {apps.map((app) => (
                <label
                  key={app.id}
                  className="flex cursor-pointer items-center gap-2 rounded-lg border border-white/8 bg-white/[0.02] px-3 py-2 text-sm text-slate-300 hover:bg-white/[0.05]"
                >
                  <input
                    type="checkbox"
                    name={`app-${app.id}`}
                    checked={selectedApps.includes(app.id)}
                    onChange={() => toggleNewUserApp(app.id)}
                    className="accent-sky-500"
                  />
                  <span>{app.icon}</span>
                  <span className="truncate">{app.name}</span>
                </label>
              ))}
            </div>
          </div>

          {createState?.error && (
            <p className="text-sm text-red-300 lg:col-span-3">{createState.error}</p>
          )}
          {createState?.success && (
            <p className="text-sm text-emerald-300 lg:col-span-3">
              Kullanıcı başarıyla oluşturuldu.
            </p>
          )}

          <button
            type="submit"
            disabled={createPending}
            className="h-11 rounded-xl bg-sky-500 font-medium text-white transition hover:bg-sky-400 disabled:opacity-60 lg:col-span-3 lg:max-w-xs"
          >
            {createPending ? "Ekleniyor..." : "Kullanıcı Ekle"}
          </button>
        </form>
      </section>

      <section className="rounded-2xl border border-white/8 bg-white/[0.03] p-6">
        <h2 className="text-lg font-semibold text-white">Kullanıcı Yetkileri</h2>
        <p className="mt-1 text-sm text-slate-400">
          Her kullanıcı için hangi kutuların görüneceğini işaretleyin.
        </p>

        {regularUsers.length === 0 ? (
          <p className="mt-6 text-sm text-slate-500">
            Henüz normal kullanıcı yok. Yukarıdan ekleyebilirsiniz.
          </p>
        ) : (
          <div className="mt-6 space-y-6">
            {regularUsers.map((user) => (
              <div
                key={user.id}
                className="rounded-xl border border-white/8 bg-black/20 p-5"
              >
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-medium text-white">{user.name}</p>
                    <p className="text-sm text-slate-400">{user.email}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDelete(user.id)}
                    disabled={isPending}
                    className="rounded-lg border border-red-400/30 px-3 py-1.5 text-xs text-red-300 hover:bg-red-400/10"
                  >
                    Sil
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
                  {apps.map((app) => (
                    <label
                      key={app.id}
                      className="flex cursor-pointer items-center gap-2 rounded-lg border border-white/8 px-3 py-2 text-sm text-slate-300"
                    >
                      <input
                        type="checkbox"
                        checked={user.allowedAppIds.includes(app.id)}
                        onChange={(e) =>
                          handlePermissionChange(user.id, app.id, e.target.checked)
                        }
                        disabled={isPending}
                        className="accent-sky-500"
                      />
                      <span>{app.icon}</span>
                      <span className="truncate">{app.name}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
