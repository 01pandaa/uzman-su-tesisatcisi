# uzmansutesistacisi.com: Uzman Su Tesisatçısı

Şehir adı içermeyen, ulusal/genel SEO odaklı su tesisatçısı sitesi. Bağımlılıksız statik yapı: HTML dosyaları depoda hazır durur, yayın için derleme gerekmez.

## Düzenleme

HTML dosyalarını elle değiştirmeyin. `src/` içinde düzenleyip yeniden üretin:

```bash
node build.mjs     # sayfalar, sitemap.xml, robots.txt, CNAME
npm run dev        # üretir ve http://localhost:4173 adresinde önizler
```

| Ne değişecek? | Nerede? |
|---|---|
| Telefon, WhatsApp, alan adı, yetkili, GA4, Search Console | `src/site.mjs` |
| Hizmet sayfalarının içeriği, yeni hizmet | `src/services.mjs` |
| Ana sayfa, hizmetler, hakkımızda, SSS, iletişim, yasal metinler | `src/pages.mjs` |
| Menü, alt bilgi, meta etiketleri, JSON-LD | `src/layout.mjs` |
| Ana sayfadaki ev kesiti çizimi | `src/house.mjs` |
| Görünüm | `assets/css/style.css` |

İçerik değişince `src/site.mjs` içindeki `updated` tarihini de güncelleyin; sitemap bunu kullanır. Alan adı değişirse `_redirects` dosyasını da düzeltin. `assets/img/og.png` telefon numarasını içerir, numara değişirse yenilenmelidir.

`build.mjs` şu durumlarda hata verip durur: birden fazla `<h1>`, yinelenen başlık/açıklama, kırık iç link, eksik dosya, arama/WhatsApp butonu olmayan sayfa veya **metinde il, bölge ya da büyük ilçe adı**.

## Yayın

- **GitHub Pages:** Settings → Pages → Branch: `main` / root. `CNAME` ve `.nojekyll` hazır.
- **Vercel:** Framework: Other, build komutu yok, çıktı dizini kök. `vercel.json` hazır.
- **Cloudflare Pages:** Build komutu yok, çıktı dizini `/`. `_headers` ve `_redirects` hazır.
