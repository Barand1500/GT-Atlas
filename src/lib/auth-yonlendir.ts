import { clearSession } from "./session";
import { redirect } from "next/navigation";

/** Gecersiz oturumda cerezi silip login'e yonlendirir (redirect dongusunu onler). */
export async function loginSayfasinaYonlendir(): Promise<never> {
  await clearSession();
  redirect("/login");
}
