export interface ModulRehberIcerik {
  baslik: string;
  altBaslik: string;
  /** Kısa özet maddeleri — modalda madde listesi olarak gösterilir */
  aciklama: string[];
  kisayollar: string[];
  ipucu: string;
}

export const MODUL_REHBERLERI: Record<string, ModulRehberIcerik> = {
  dashboard: {
    baslik: "GT Atlas Panel",
    altBaslik: "Ana panel hakkında",
    aciklama: [
      "Şirket modüllerine tek noktadan erişirsiniz.",
      "Yetkinize göre listelenen uygulamalara tıklayarak geçiş yapın.",
    ],
    kisayollar: [
      "F1 — rehberi aç / kapat",
      "ESC — rehberi kapat veya ana panele dön",
    ],
    ipucu: "Yönetici iseniz sağ üstten Yönetim paneline erişebilirsiniz.",
  },
  "musteri-crm": {
    baslik: "Müşteri CRM",
    altBaslik: "Müşteri CRM modülü hakkında",
    aciklama: [
      "Müşteri kartları, fırsatlar, görüşmeler ve destek taleplerini yönetin.",
      "Pipeline değeri ve açık destek sayısını özet kartlardan izleyin.",
    ],
    kisayollar: [
      "F1 — rehberi aç / kapat",
      "Sekmeler: Müşteriler · Fırsatlar · Görüşmeler · Destek",
    ],
    ipucu: "Listeden bir firmaya tıklayarak sağda detay bilgilerini görün.",
  },
  "proje-yonetimi": {
    baslik: "Proje Yönetimi",
    altBaslik: "Proje Yönetimi modülü hakkında",
    aciklama: [
      "Projeleri aşama, görev, kilometre taşı ve notlarla planlayın.",
      "Bütçe ve harcama takibi yapın; durumu hızlıca güncelleyin.",
    ],
    kisayollar: [
      "F1 — rehberi aç / kapat",
      "Soldan proje seçin; sağda detay sekmelerine geçin",
    ],
    ipucu: "Genel Bakış’ta harcama tutarını güncelleyerek bütçe kullanımını izleyin.",
  },
  "belge-arsivi": {
    baslik: "Belge Arşivi",
    altBaslik: "Belge Arşivi modülü hakkında",
    aciklama: [
      "Belgeleri yükleyin, kategorilere ayırın ve arşivleyin.",
      "Dosya boyutu, uzantı ve otomatik arşiv ayarlarını yapılandırın.",
    ],
    kisayollar: [
      "F1 — rehberi aç / kapat",
      "Sekmeler: Belgeler · Ayarlar",
    ],
    ipucu: "Dosya Seç ile belge yükleyin; etiket ekleyerek aramayı kolaylaştırın.",
  },
  planlayici: {
    baslik: "Planlayıcı",
    altBaslik: "Planlayıcı modülü hakkında",
    aciklama: [
      "Takvim üzerinden toplantı ve görev planlayın.",
      "Toplantılar ve Görevler sekmelerinden kayıt ekleyin veya silin.",
    ],
    kisayollar: [
      "F1 — rehberi aç / kapat",
      "Etkinlik olan güne tıklayarak gün detayını açın",
    ],
    ipucu: "Etkinlik olmayan güne tıkladığınızda plan olmadığı bilgisi gösterilir.",
  },
  "fatura-teklif": {
    baslik: "Fatura & Teklif",
    altBaslik: "Fatura & Teklif modülü hakkında",
    aciklama: [
      "Faturaları kesin, teklifleri hazırlayın, ödemeleri izleyin.",
      "Tahsilat, geciken fatura ve bekleyen teklif özetlerini takip edin.",
    ],
    kisayollar: [
      "F1 — rehberi aç / kapat",
      "Sekmeler: Faturalar · Teklifler · Ödemeler",
    ],
    ipucu: "Fatura ve teklif durumlarını listeden hızlıca güncelleyebilirsiniz.",
  },
  "insan-kaynaklari": {
    baslik: "İnsan Kaynakları",
    altBaslik: "İnsan Kaynakları modülü hakkında",
    aciklama: [
      "Personel, izin talepleri ve bordro özetlerini yönetin.",
      "Personel kartından izin takvimini ve istatistikleri görün.",
    ],
    kisayollar: [
      "F1 — rehberi aç / kapat",
      "İzin tarih aralığında gün sayısı otomatik hesaplanır",
    ],
    ipucu: "Personel adına tıklayarak detay panelinde aylık izin takvimini inceleyin.",
  },
  raporlama: {
    baslik: "Raporlama",
    altBaslik: "Raporlama modülü hakkında",
    aciklama: [
      "Satış, gider ve performans metriklerini dashboard’da izleyin.",
      "Dönemsel karşılaştırmalar ve kategori dağılımlarını inceleyin.",
    ],
    kisayollar: [
      "F1 — rehberi aç / kapat",
      "Özet kartlar ve grafikler genel performansı gösterir",
    ],
    ipucu: "Rapor dönemini değiştirerek farklı ayların verilerini karşılaştırın.",
  },
  tedarikci: {
    baslik: "Tedarikçi Yönetimi",
    altBaslik: "Tedarikçi modülü hakkında",
    aciklama: [
      "Tedarikçi kartları, siparişler ve ödeme planlarını yönetin.",
      "Açık sipariş ve geciken ödemeleri özet kartlardan takip edin.",
    ],
    kisayollar: [
      "F1 — rehberi aç / kapat",
      "Sekmeler: Tedarikçiler · Siparişler · Ödeme Planları",
    ],
    ipucu: "Sipariş durumunu listeden güncelleyerek tedarik sürecini izleyin.",
  },
  "fis-harcamalar": {
    baslik: "Fiş Takip — Harcamalar",
    altBaslik: "Harcamalar sayfası hakkında",
    aciklama: [
      "Üst formdan tek harcama ekleyin (tarih, tutar, açıklama, kategori).",
      "Tabloda hücreye çift tıklayarak düzenleyin.",
      "Tarih / kategori / sıralama ile listeyi filtreleyin.",
    ],
    kisayollar: [
      "F1 — rehberi aç / kapat · ESC — kapat",
      "Satır seç → Toplu Sil",
      "Excel İndir → görünür listeyi indir",
    ],
    ipucu:
      "Görsel ile Ekle: fotoğraf ekleyip tutarı elle girin. Hızlı Toplu Ekle: yapıştırın, Excel yükleyin veya tabloya satır ekleyin.",
  },
  "fis-raporlar": {
    baslik: "Fiş Takip — Raporlar",
    altBaslik: "Raporlar sayfası hakkında",
    aciklama: [
      "Özet kartlar: toplam, bu ay, kayıt sayısı, kategori adedi.",
      "Alt tabloda kategori bazlı adet, tutar ve yüzde oranını görün.",
    ],
    kisayollar: [
      "F1 — rehberi aç / kapat · ESC — kapat",
      "Dağılım tutara göre büyükten küçüğe sıralıdır",
    ],
    ipucu:
      "Dönem veya kullanıcı filtresi yoktur; detay için Harcamalar sayfasını kullanın.",
  },
  "fis-kategoriler": {
    baslik: "Fiş Takip — Kategoriler",
    altBaslik: "Kategoriler sayfası hakkında",
    aciklama: [
      "Üst formdan yeni kategori ekleyin.",
      "Ada çift tıklayarak yeniden adlandırın.",
      "Her satırda o kategoriye bağlı harcama sayısı görünür.",
    ],
    kisayollar: [
      "F1 — rehberi aç / kapat · ESC — kapat",
      "Çift tık → Enter veya dışarı tık → kaydet",
    ],
    ipucu:
      "Üzerinde harcama olan kategori silinemez. Önce harcamaları taşıyın veya silin.",
  },
  "fis-kullanicilar": {
    baslik: "Fiş Takip — Kullanıcılar",
    altBaslik: "Kullanıcılar sayfası hakkında",
    aciklama: [
      "Formdan ad, e-posta, şifre ve rol ekleyin.",
      "Ad / e-posta / rol hücrelerine çift tıklayarak düzenleyin.",
      "Harcama sütunu kişinin kayıt sayısını gösterir.",
    ],
    kisayollar: [
      "F1 — rehberi aç / kapat · ESC — kapat",
      "+ Yeni Kullanıcı → formu görünür alana kaydırır",
    ],
    ipucu: "Yönetici silinemez. Yalnızca Çalışan rolündeki kullanıcılar silinebilir.",
  },
};

export function modulRehberiGetir(anahtar: string): ModulRehberIcerik | null {
  return MODUL_REHBERLERI[anahtar] ?? null;
}
