export interface ModulRehberIcerik {
  baslik: string;
  altBaslik: string;
  aciklama: string;
  kisayollar: string[];
  ipucu: string;
}

export const MODUL_REHBERLERI: Record<string, ModulRehberIcerik> = {
  dashboard: {
    baslik: "GT Atlas Panel",
    altBaslik: "Ana panel hakkında",
    aciklama:
      "GT Atlas ana panelinde şirket modüllerine tek noktadan erişirsiniz. Yetkinize göre listelenen uygulamalara tıklayarak ilgili modüle geçebilirsiniz.",
    kisayollar: [
      "F1 ile bu rehberi açıp kapatabilirsiniz. ESC ile de kapanır.",
      "ESC ile açık modülden ana panele dönebilirsiniz.",
    ],
    ipucu: "Yönetici iseniz sağ üstten Yönetim paneline erişebilirsiniz.",
  },
  "musteri-crm": {
    baslik: "Müşteri CRM",
    altBaslik: "Müşteri CRM modülü hakkında",
    aciklama:
      "Müşteri kartları, satış fırsatları, görüşme kayıtları ve destek taleplerini tek yerden yönetin. Pipeline değerini ve açık destek sayısını özet kartlardan takip edin.",
    kisayollar: [
      "F1 ile bu rehberi açıp kapatabilirsiniz. ESC ile de kapanır.",
      "Sekmeler arasında Müşteriler, Fırsatlar, Görüşmeler ve Destek arasında geçiş yapın.",
    ],
    ipucu: "Müşteri listesinden bir firmaya tıklayarak sağda detay bilgilerini görüntüleyin.",
  },
  "proje-yonetimi": {
    baslik: "Proje Yönetimi",
    altBaslik: "Proje Yönetimi modülü hakkında",
    aciklama:
      "Projelerinizi aşama, görev, kilometre taşı ve notlarla planlayın. Bütçe ve harcama takibi yapın; proje durumunu hızlıca güncelleyin.",
    kisayollar: [
      "F1 ile bu rehberi açıp kapatabilirsiniz. ESC ile de kapanır.",
      "Sol listeden proje seçin; sağda detay sekmeleri arasında gezin.",
    ],
    ipucu: "Genel Bakış sekmesinde harcama tutarını güncelleyerek bütçe kullanımını izleyin.",
  },
  "belge-arsivi": {
    baslik: "Belge Arşivi",
    altBaslik: "Belge Arşivi modülü hakkında",
    aciklama:
      "Şirket belgelerini yükleyin, kategorilere ayırın ve arşivleyin. Dosya boyutu, uzantı ve otomatik arşiv ayarlarını yapılandırın.",
    kisayollar: [
      "F1 ile bu rehberi açıp kapatabilirsiniz. ESC ile de kapanır.",
      "Belgeler ve Ayarlar sekmeleri arasında geçiş yapın.",
    ],
    ipucu: "Dosya Seç butonuyla belge yükleyin; etiket ekleyerek aramayı kolaylaştırın.",
  },
  planlayici: {
    baslik: "Planlayıcı",
    altBaslik: "Planlayıcı modülü hakkında",
    aciklama:
      "Takvim üzerinden toplantı ve görevlerinizi planlayın. Toplantılar ve Görevler sekmelerinden kayıt ekleyin, düzenleyin veya silin.",
    kisayollar: [
      "F1 ile bu rehberi açıp kapatabilirsiniz. ESC ile de kapanır.",
      "Etkinlik olan güne tıklayarak gün detayını açın.",
    ],
    ipucu: "Etkinlik olmayan güne tıkladığınızda plan olmadığı bilgisi gösterilir.",
  },
  "fatura-teklif": {
    baslik: "Fatura & Teklif",
    altBaslik: "Fatura & Teklif modülü hakkında",
    aciklama:
      "Faturaları kesin, teklifleri hazırlayın ve ödeme durumlarını izleyin. Tahsilat, geciken fatura ve bekleyen teklif özetlerini takip edin.",
    kisayollar: [
      "F1 ile bu rehberi açıp kapatabilirsiniz. ESC ile de kapanır.",
      "Faturalar, Teklifler ve Ödemeler sekmelerini kullanın.",
    ],
    ipucu: "Fatura ve teklif durumlarını listeden hızlıca güncelleyebilirsiniz.",
  },
  "insan-kaynaklari": {
    baslik: "İnsan Kaynakları",
    altBaslik: "İnsan Kaynakları modülü hakkında",
    aciklama:
      "Personel kayıtları, izin talepleri ve bordro özetlerini yönetin. Personel kartına tıklayarak izin takvimini ve istatistikleri görüntüleyin.",
    kisayollar: [
      "F1 ile bu rehberi açıp kapatabilirsiniz. ESC ile de kapanır.",
      "İzin tarih aralığı seçildiğinde gün sayısı otomatik hesaplanır.",
    ],
    ipucu: "Personel adına tıklayarak detay panelinde aylık izin takvimini inceleyin.",
  },
  raporlama: {
    baslik: "Raporlama",
    altBaslik: "Raporlama modülü hakkında",
    aciklama:
      "Satış, gider ve performans metriklerini dashboard görünümünde izleyin. Dönemsel karşılaştırmalar ve kategori dağılımlarını inceleyin.",
    kisayollar: [
      "F1 ile bu rehberi açıp kapatabilirsiniz. ESC ile de kapanır.",
      "Özet kartlar ve grafikler modülün genel performansını gösterir.",
    ],
    ipucu: "Rapor dönemini değiştirerek farklı ayların verilerini karşılaştırın.",
  },
  tedarikci: {
    baslik: "Tedarikçi Yönetimi",
    altBaslik: "Tedarikçi modülü hakkında",
    aciklama:
      "Tedarikçi kartları, siparişler ve ödeme planlarını tek ekranda yönetin. Açık sipariş ve geciken ödemeleri özet kartlardan takip edin.",
    kisayollar: [
      "F1 ile bu rehberi açıp kapatabilirsiniz. ESC ile de kapanır.",
      "Tedarikçiler, Siparişler ve Ödeme Planları sekmelerini kullanın.",
    ],
    ipucu: "Sipariş durumunu listeden güncelleyerek tedarik sürecini izleyin.",
  },
  "fis-harcamalar": {
    baslik: "Fiş Takip — Harcamalar",
    altBaslik: "Harcamalar sayfası hakkında",
    aciklama:
      "Gider fişlerini ve harcama kayıtlarını listeleyin, filtreleyin ve Excel olarak dışa aktarın. Hücrelere çift tıklayarak hızlı düzenleme yapın.",
    kisayollar: [
      "F1 ile bu rehberi açıp kapatabilirsiniz. ESC ile de kapanır.",
      "Çift tıklama ile hücre düzenleme; toplu seçim ile silme.",
    ],
    ipucu: "Görsel ile ekle veya hızlı toplu ekle modallarını kullanarak kayıt girişini hızlandırın.",
  },
  "fis-raporlar": {
    baslik: "Fiş Takip — Raporlar",
    altBaslik: "Raporlar sayfası hakkında",
    aciklama:
      "Harcama raporlarını kategori, dönem ve kullanıcı bazında görüntüleyin. Özet grafiklerle gider dağılımını analiz edin.",
    kisayollar: [
      "F1 ile bu rehberi açıp kapatabilirsiniz. ESC ile de kapanır.",
    ],
    ipucu: "Dönem filtresini değiştirerek aylık harcama trendlerini karşılaştırın.",
  },
  "fis-kategoriler": {
    baslik: "Fiş Takip — Kategoriler",
    altBaslik: "Kategoriler sayfası hakkında",
    aciklama:
      "Harcama kategorilerini ekleyin, düzenleyin veya silin. Kategori adına çift tıklayarak Excel benzeri hızlı düzenleme yapın.",
    kisayollar: [
      "F1 ile bu rehberi açıp kapatabilirsiniz. ESC ile de kapanır.",
    ],
    ipucu: "Yeni kategori eklerken anlamlı ve kısa isimler kullanın.",
  },
  "fis-kullanicilar": {
    baslik: "Fiş Takip — Kullanıcılar",
    altBaslik: "Kullanıcılar sayfası hakkında",
    aciklama:
      "Fiş Takip modülü kullanıcılarını yönetin. Ad, e-posta ve rol bilgilerini çift tıklayarak düzenleyin.",
    kisayollar: [
      "F1 ile bu rehberi açıp kapatabilirsiniz. ESC ile de kapanır.",
    ],
    ipucu: "Yönetici rolü tüm fiş işlemlerine erişim sağlar.",
  },
};

export function modulRehberiGetir(anahtar: string): ModulRehberIcerik | null {
  return MODUL_REHBERLERI[anahtar] ?? null;
}
