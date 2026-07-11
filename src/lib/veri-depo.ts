import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";

const VERI_KLASORU = path.join(process.cwd(), "data");

export async function veriOku<T>(dosyaAdi: string): Promise<T> {
  const dosyaYolu = path.join(VERI_KLASORU, dosyaAdi);
  const ham = await readFile(dosyaYolu, "utf-8");
  return JSON.parse(ham) as T;
}

export async function veriYaz<T>(dosyaAdi: string, veri: T): Promise<void> {
  const dosyaYolu = path.join(VERI_KLASORU, dosyaAdi);
  await writeFile(dosyaYolu, JSON.stringify(veri, null, 2), "utf-8");
}

export async function klasorOlustur(goreceliYol: string): Promise<string> {
  const tamYol = path.join(VERI_KLASORU, goreceliYol);
  await mkdir(tamYol, { recursive: true });
  return tamYol;
}

export function benzersizId(onEk = "kayit"): string {
  return `${onEk}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
