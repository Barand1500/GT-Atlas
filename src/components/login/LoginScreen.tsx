"use client";

import { useActionState, useState } from "react";
import { loginAction } from "@/app/actions";
import { LoginMascot } from "./LoginMascot";

export function LoginScreen() {
  const [state, formAction, pending] = useActionState(loginAction, null);
  const [sifreOdakta, setSifreOdakta] = useState(false);

  return (
    <div className="flex min-h-full flex-1 items-center justify-center bg-[#dceaf5] px-4 py-6 sm:px-6 sm:py-10">
      <div className="flex w-full max-w-[980px] flex-col overflow-hidden rounded-3xl bg-white shadow-[0_24px_80px_rgba(15,23,42,0.14)] sm:min-h-[600px] sm:flex-row">
        {/* Sol panel */}
        <div className="relative w-full sm:w-[46%]">
          <LoginMascot gozlerKapali={sifreOdakta} />
        </div>

        {/* Sağ panel — form */}
        <div className="flex w-full flex-col justify-center px-6 py-8 sm:w-[54%] sm:px-10 sm:py-12 lg:px-14">
          <div className="mb-8 text-center sm:mb-10">
            <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-sm font-bold text-white">
              GT
            </div>
            <p className="text-xs font-semibold tracking-[0.2em] text-slate-500">
              GT ATLAS
            </p>
          </div>

          <div className="mb-8 sm:mb-10">
            <h1 className="text-center text-2xl font-bold tracking-tight text-slate-900 sm:text-[1.65rem]">
              Tekrar hoş geldiniz
            </h1>
            <p className="mt-2 text-center text-sm text-slate-500">
              Hesabınıza erişmek için e-posta ve şifrenizi girin
            </p>
          </div>

          <form action={formAction} className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <label
                htmlFor="email"
                className="text-sm font-medium text-slate-600"
              >
                E-posta
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="ornek@guzelteknoloji.com"
                className="h-12 w-full rounded-xl border border-transparent bg-slate-100 px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-300 focus:bg-white focus:ring-2 focus:ring-slate-900/10"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="password"
                className="text-sm font-medium text-slate-600"
              >
                Şifre
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                placeholder="Şifrenizi girin"
                onFocus={() => setSifreOdakta(true)}
                onBlur={() => setSifreOdakta(false)}
                className="h-12 w-full rounded-xl border border-transparent bg-slate-100 px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-300 focus:bg-white focus:ring-2 focus:ring-slate-900/10"
              />
            </div>

            {state?.error && (
              <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
                {state.error}
              </p>
            )}

            <button
              type="submit"
              disabled={pending}
              className="mt-1 h-12 rounded-xl bg-slate-900 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {pending ? "Giriş yapılıyor..." : "Giriş Yap"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
