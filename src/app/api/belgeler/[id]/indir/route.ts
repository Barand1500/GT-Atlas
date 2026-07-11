import { readFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import { getSession } from "@/lib/session";
import { belgeVerisiGetir } from "@/moduller/belge-arsivi/depo";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ hata: "Yetkisiz" }, { status: 401 });
  }

  const { id } = await params;
  const veri = await belgeVerisiGetir();
  const belge = veri.belgeler.find((b) => b.id === id);

  if (!belge) {
    return NextResponse.json({ hata: "Belge bulunamadı" }, { status: 404 });
  }

  if (belge.dosyaYolu.startsWith("ornek/")) {
    return NextResponse.json(
      { mesaj: "Örnek belge — gerçek dosya yüklemesiyle indirilebilir." },
      { status: 200 },
    );
  }

  const tamYol = path.join(process.cwd(), "data", belge.dosyaYolu);
  const buffer = await readFile(tamYol);

  return new NextResponse(buffer, {
    headers: {
      "Content-Type": belge.mimeType,
      "Content-Disposition": `attachment; filename="${belge.dosyaAdi}"`,
    },
  });
}
