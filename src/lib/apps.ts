import type { AppModule } from "./types";

export const APP_MODULES: AppModule[] = [
  {
    id: "fis-takip",
    name: "Fiş Takip",
    description: "Gider fişleri, masraflar ve harcama kayıtları",
    icon: "🧾",
    color: "#0ea5e9",
    route: "/apps/fis-takip",
    status: "active",
  },
  {
    id: "musteri-crm",
    name: "Müşteri CRM",
    description: "Müşteriler, fırsatlar ve destek talepleri",
    icon: "👥",
    color: "#8b5cf6",
    route: "/apps/musteri-crm",
    status: "active",
  },
  {
    id: "stok-yonetimi",
    name: "Stok Yönetimi",
    description: "B2B stok yönetim sistemine git",
    icon: "📦",
    color: "#f59e0b",
    route: null,
    externalUrl: "https://b2b.guzelteknoloji.com/",
    status: "active",
  },
  {
    id: "proje-yonetimi",
    name: "Proje Yönetimi",
    description: "Proje planları, aşamalar, görevler ve kilometre taşları",
    icon: "📋",
    color: "#6366f1",
    route: "/apps/proje-yonetimi",
    status: "active",
  },
  {
    id: "belge-arsivi",
    name: "Belge Arşivi",
    description: "Dosya yükleme, arşivleme ve belge yönetimi",
    icon: "🗂️",
    color: "#64748b",
    route: "/apps/belge-arsivi",
    status: "active",
  },
  {
    id: "planlayici",
    name: "Planlayıcı",
    description: "Takvim, toplantılar ve görev yönetimi",
    icon: "📅",
    color: "#a855f7",
    route: "/apps/planlayici",
    status: "active",
  },
  {
    id: "fatura-teklif",
    name: "Fatura & Teklif",
    description: "Fatura kesimi, teklif hazırlama ve ödeme takibi",
    icon: "📄",
    color: "#10b981",
    route: "/apps/fatura-teklif",
    status: "active",
    paneldeGizle: false,
  },
  {
    id: "insan-kaynaklari",
    name: "İnsan Kaynakları",
    description: "İzin talepleri, bordro özeti ve personel dosyaları",
    icon: "🏢",
    color: "#ec4899",
    route: "/apps/insan-kaynaklari",
    status: "active",
  },
  {
    id: "raporlama",
    name: "Raporlama",
    description: "Satış, gider ve performans dashboardları",
    icon: "📊",
    color: "#3b82f6",
    route: "/apps/raporlama",
    status: "active",
  },
  {
    id: "tedarikci",
    name: "Tedarikçi Yönetimi",
    description: "Tedarikçi kartları, sipariş ve ödeme planları",
    icon: "🚚",
    color: "#ef4444",
    route: "/apps/tedarikci",
    status: "active",
  },
];

export function getAppById(id: string): AppModule | undefined {
  return APP_MODULES.find((app) => app.id === id);
}

export function getVisibleApps(
  role: "admin" | "user",
  allowedAppIds: string[],
): AppModule[] {
  const moduller = APP_MODULES.filter((app) => !app.paneldeGizle);

  if (role === "admin") {
    return moduller;
  }

  return moduller.filter((app) => allowedAppIds.includes(app.id));
}
