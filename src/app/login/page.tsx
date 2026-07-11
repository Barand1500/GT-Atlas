import type { Metadata } from "next";
import { LoginForm } from "@/components/LoginForm";

export const metadata: Metadata = {
  title: "Giriş | GT Atlas",
};

export default function LoginPage() {
  return (
    <div className="flex min-h-full flex-1 items-center justify-center bg-[radial-gradient(ellipse_at_top,_#1e3a5f_0%,_#0b1220_50%,_#070b14_100%)] px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-500/20 text-2xl font-bold text-sky-300 ring-1 ring-sky-400/30">
            GT
          </div>
          <h1 className="text-2xl font-bold text-white">GT Atlas</h1>
          <p className="mt-2 text-sm text-slate-400">
            Şirket yönetim paneline giriş yapın
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-8 shadow-2xl backdrop-blur-sm">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
