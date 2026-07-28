import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LoginScreen } from "@/components/login/LoginScreen";
import { getSession } from "@/lib/session";

export const metadata: Metadata = {
  title: "Giriş | GT Atlas",
};

export default async function LoginPage() {
  const session = await getSession();
  if (session) redirect("/dashboard");

  return <LoginScreen />;
}
