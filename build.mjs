#!/usr/bin/env node
// Bağımlılıksız statik site üretici.  Kullanım:  node build.mjs
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE } from './src/site.mjs';
import { SERVICES } from './src/services.mjs';
import { layout, abs, TEL, WA } from './src/layout.mjs';
import { homePage, servicesPage, servicePage, aboutPage, faqPage, contactPage, legalPages, notFound } from './src/pages.mjs';

const ROOT = dirname(fileURLToPath(import.meta.url));
const write = (f, c) => { const p = join(ROOT, f); mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, c); };
const assetV = createHash('sha1').update(readFileSync(join(ROOT, 'assets/css/style.css'))).update(readFileSync(join(ROOT, 'assets/js/main.js'))).digest('hex').slice(0, 8);

const pages = [
  { ...homePage(), priority: '1.0' }, { ...servicesPage(), priority: '0.9' },
  ...SERVICES.map((s) => ({ ...servicePage(s), priority: '0.9' })),
  { ...aboutPage(), priority: '0.6' }, { ...faqPage(), priority: '0.7' }, { ...contactPage(), priority: '0.8' },
  ...legalPages().map((p) => ({ ...p, priority: '0.2' })), notFound(),
];

// Sitede il, bölge ve büyük ilçe adı geçmemeli. Büyük harfle başlayan tam sözcük (ve ekli hali) aranır.
const YER = 'Adana Adıyaman Afyon Afyonkarahisar Ağrı Aksaray Amasya Ankara Antalya Ardahan Artvin Aydın Balıkesir Bartın Batman Bayburt Bilecik Bingöl Bitlis Bolu Burdur Bursa Çanakkale Çankırı Çorum Denizli Diyarbakır Düzce Edirne Elazığ Erzincan Erzurum Eskişehir Gaziantep Giresun Gümüşhane Hakkari Hatay Iğdır Isparta İstanbul İzmir Kahramanmaraş Karabük Karaman Kars Kastamonu Kayseri Kilis Kırıkkale Kırklareli Kırşehir Kocaeli Konya Kütahya Malatya Manisa Mardin Mersin Muğla Muş Nevşehir Niğde Ordu Osmaniye Rize Sakarya Samsun Şanlıurfa Siirt Sinop Şırnak Sivas Tekirdağ Tokat Trabzon Tunceli Uşak Van Yalova Yozgat Zonguldak Anadolu Marmara Ege Akdeniz Karadeniz Trakya Kadıköy Üsküdar Ümraniye Ataşehir Maltepe Kartal Pendik Tuzla Beykoz Çekmeköy Sancaktepe Sultanbeyli Beşiktaş Şişli Bakırköy Fatih Beyoğlu Çankaya Keçiören Bornova Karşıyaka'.split(' ');
const yerRe = new RegExp(`(?<![\\p{L}])(${YER.join('|')})(?=$|[^\\p{L}])`, 'u');

const paths = new Set(pages.map((p) => p.path));
const seen = new Set();
const warn = [];
for (const p of pages) {
  const html = layout({ ...p, assetV });
  const fail = (m) => { throw new Error(`${p.path}: ${m}`); };
  if ((html.match(/<h1[\s>]/g) || []).length !== 1) fail('tek <h1> olmalı');
  for (const k of [p.title, p.desc]) { if (seen.has(k)) fail('yinelenen başlık/açıklama'); seen.add(k); }
  if (!p.noindex && p.title.length > 62) warn.push(`${p.path}: başlık ${p.title.length}`);
  if (!p.noindex && (p.desc.length > 165 || p.desc.length < 100)) warn.push(`${p.path}: açıklama ${p.desc.length}`);
  const yer = html.match(yerRe); if (yer) fail(`yer adı geçiyor → ${yer[1]}`);
  if (!html.includes(`href="${TEL}"`) || !html.includes(`href="${WA}`)) fail('arama/WhatsApp butonu yok');
  for (const m of html.matchAll(/(?:href|src)="(\/[^"#?]*)[^"]*"/g)) {
    if (/\.\w+$/.test(m[1])) { if (!existsSync(join(ROOT, m[1]))) fail(`eksik dosya → ${m[1]}`); }
    else if (!paths.has(m[1])) fail(`kırık iç link → ${m[1]}`);
  }
  for (const m of html.matchAll(/href="#([^"]+)"/g)) if (!html.includes(`id="${m[1]}"`)) fail(`kırık çapa → #${m[1]}`);
  for (const m of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)) JSON.parse(m[1]);
  write(p.file, html);
}
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.filter((p) => !p.noindex).map((p) => `  <url><loc>${abs(p.path)}</loc><lastmod>${SITE.updated}</lastmod><priority>${p.priority}</priority></url>`).join('\n')}
</urlset>
`);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);
// CNAME bilerek üretilmez: GitHub Pages ayarından yönetilir.
warn.forEach((w) => console.warn('!', w));
console.log(`${pages.length} sayfa üretildi → ${SITE.url}`);
