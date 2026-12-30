// AYARLAR BURADA — marka, telefon, alan adı. Değişiklikten sonra: node build.mjs
export const SITE = {
  name: 'Uzman Su Tesisatçısı',
  domain: 'uzmansutesistacisi.com',
  url: 'https://uzmansutesistacisi.com', // canonical, sitemap, Open Graph ve şemalar bunu kullanır
  owner: 'Yıldıra Güler',
  phoneDisplay: '0551 856 91 22',
  phoneE164: '+905518569122',
  wa: '905518569122',
  updated: '2026-12-30', // yasal sayfalarda ve sitemap.xml'de görünen tarih
  gscVerification: '', // Search Console doğrulama kodu (isteğe bağlı)
  adsTakipKey: 'a15a1b34cc1d5ff9d77e4ab5', // Web Portal Faaliyetleri Ads Takip site anahtarı (boş bırakılırsa kod eklenmez)
  ga4: '', // G-XXXXXXX (isteğe bağlı; eklenirse gizlilik sayfası otomatik güncellenir)
};

// Tesisatın üç hattı: site genelindeki renk kodu buradan gelir
export const LINES = {
  temiz: { name: 'Temiz su hattı', text: 'Musluğa, rezervuara ve cihazlara basınçlı su taşıyan borular.' },
  pis: { name: 'Pis su ve gider hattı', text: 'Kullanılmış suyu eğimle dışarı taşıyan borular ve bacalar.' },
  isitma: { name: 'Isıtma hattı', text: 'Kombi ile petekler arasında dolaşan kapalı devre su.' },
};
