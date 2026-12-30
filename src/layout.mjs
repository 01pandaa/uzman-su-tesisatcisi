import { SITE, LINES } from './site.mjs';
import { SERVICES } from './services.mjs';

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const abs = (p) => SITE.url + p;
export const TEL = `tel:${SITE.phoneE164}`;
export const WA = `https://wa.me/${SITE.wa}`;
const waHref = (text) => (text ? `${WA}?text=${encodeURIComponent(text)}` : WA);
const jsonld = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;

export const ICON = {
  phone: '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>',
  wa: '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm3 5v2h10V8zm0 4v2h7v-2z"/></svg>',
};

/* ---------- Şemalar ---------- */
// Not: schema.org'da "PlumbingService" adlı tür yoktur; doğru karşılığı LocalBusiness alt türü olan "Plumber"dır.
export const businessSchema = () => ({
  '@context': 'https://schema.org', '@type': ['Plumber', 'LocalBusiness'], '@id': SITE.url + '/#isletme',
  name: SITE.name, url: SITE.url, telephone: SITE.phoneE164,
  description: 'Su tesisatı, tıkanıklık açma, su kaçağı tespiti ve gider işleri için 7/24 servis.',
  image: abs('/assets/img/og.png'), logo: abs('/assets/img/icon-512.png'),
  employee: { '@type': 'Person', name: SITE.owner, jobTitle: 'Yetkili' },
  address: { '@type': 'PostalAddress', addressCountry: 'TR' },
  areaServed: { '@type': 'Country', name: 'Türkiye' },
  openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '00:00', closes: '23:59' },
  contactPoint: { '@type': 'ContactPoint', telephone: SITE.phoneE164, contactType: 'customer service', availableLanguage: 'Turkish' },
  hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Hizmetler', itemListElement: SERVICES.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, url: abs('/' + s.slug) } })) },
});
export const serviceSchema = (s) => ({
  '@context': 'https://schema.org', '@type': 'Service', name: s.name, serviceType: s.name, description: s.desc, url: abs('/' + s.slug),
  provider: { '@type': 'Plumber', '@id': SITE.url + '/#isletme', name: SITE.name, telephone: SITE.phoneE164, url: SITE.url },
  areaServed: { '@type': 'Country', name: 'Türkiye' },
});
export const faqSchema = (faq) => ({
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});
const crumbSchema = (c) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: c.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path) })),
});

/* ---------- Ortak bileşenler ---------- */
export const cta = (text) => `<div class="cta">
  <a class="btn btn-call" href="${TEL}">${ICON.phone}Hemen Ara</a>
  <a class="btn btn-wa" href="${waHref(text)}" target="_blank" rel="noopener">${ICON.wa}WhatsApp'tan Yaz</a>
</div>`;

export const faqBlock = (faq, tag = 'h3') => `<div class="faq">
${faq.map(([q, a]) => `<details><summary><${tag}>${esc(q)}</${tag}></summary><p>${esc(a)}</p></details>`).join('\n')}
</div>`;

export const closing = (title, body, text) => `
<section class="closing" aria-labelledby="son">
  <div class="wrap closing-in">
    <div><h2 id="son">${title}</h2><p>${body}</p></div>
    <div><a class="bignum" href="${TEL}">${SITE.phoneDisplay}</a>${cta(text)}</div>
  </div>
</section>`;

const crumbs = (c) => `<nav class="crumbs wrap" aria-label="Sayfa yolu"><ol>${c.map(([n, p], i) => `<li>${i === c.length - 1 ? `<span aria-current="page">${esc(n)}</span>` : `<a href="${p}">${esc(n)}</a>`}</li>`).join('')}</ol></nav>`;

const NAV = [['/hizmetler', 'Hizmetler'], ['/tikaniklik-acma', 'Tıkanıklık açma'], ['/su-kacagi-tespiti', 'Su kaçağı tespiti'], ['/sss', 'Sorular'], ['/hakkimizda', 'Hakkımızda'], ['/iletisim', 'İletişim']];
const LEGAL = [['/gizlilik-politikasi', 'Gizlilik politikası'], ['/kullanim-sartlari', 'Kullanım şartları'], ['/servis-kosullari', 'Servis koşulları']];
const logo = `<a class="logo" href="/" aria-label="${SITE.name}, ana sayfa"><svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true"><rect width="34" height="34" rx="6" fill="#ffc629"/><path d="M10 7v10a7 7 0 0 0 14 0V7" fill="none" stroke="#0b2a4a" stroke-width="5"/><path d="M6.500 8h7M20.500 8h7" stroke="#0b2a4a" stroke-width="3"/></svg><span>Uzman Su Tesisatçısı</span></a>`;
const cur = (p, path) => (p === path ? ' aria-current="page"' : '');

export function layout(p) {
  const url = abs(p.path);
  const schemas = [...(p.schemas || [])];
  if (p.crumbs) schemas.push(crumbSchema(p.crumbs));
  const wa = waHref(p.waText);
  return `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.desc)}">
<meta name="robots" content="${p.noindex ? 'noindex' : 'index, follow, max-image-preview:large'}">
${p.noindex ? '' : `<link rel="canonical" href="${url}">`}
<meta property="og:type" content="website">
<meta property="og:locale" content="tr_TR">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${abs('/assets/img/og.png')}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${SITE.name}, 7/24 ${SITE.phoneDisplay}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0b2a4a">
<meta name="format-detection" content="telephone=no">
${SITE.gscVerification ? `<meta name="google-site-verification" content="${esc(SITE.gscVerification)}">` : ''}
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/assets/font/archivo.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/style.css?v=${p.assetV}">
<script src="/assets/js/main.js?v=${p.assetV}" defer></script>
${SITE.ga4 ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${SITE.ga4}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${SITE.ga4}')</script>` : ''}
${schemas.map(jsonld).join('\n')}
${SITE.adsTakipKey ? `<!-- Web Portal Faaliyetleri — Ads Takip -->
<script src="https://www.webportalfaaliyetleri.com/ads-takip/tracker.js"
        data-site-key="${SITE.adsTakipKey}"
        data-api="https://uabeahpwhlujxzrsfgfq.supabase.co/functions/v1/ads-takip" async></script>` : ''}
</head>
<body>
<a class="skip" href="#icerik">İçeriğe geç</a>
<header class="top">
  <div class="wrap top-in">
    ${logo}
    <nav class="nav" aria-label="Ana menü">${NAV.map(([h, n]) => `<a href="${h}"${cur(h, p.path)}>${n}</a>`).join('')}</nav>
    <a class="btn btn-call top-call" href="${TEL}">${ICON.phone}${SITE.phoneDisplay}</a>
    <details class="menu"><summary>Menü</summary>
      <nav class="menu-panel" aria-label="Mobil menü">
        <a href="/"${cur('/', p.path)}>Ana sayfa</a>${NAV.filter(([h]) => !/acma|tespiti/.test(h)).map(([h, n]) => `<a href="${h}"${cur(h, p.path)}>${n}</a>`).join('')}
        <p>Hizmetler</p>${SERVICES.map((s) => `<a class="m-${s.line}" href="/${s.slug}"${cur('/' + s.slug, p.path)}>${s.name}</a>`).join('')}
      </nav>
    </details>
  </div>
</header>
${p.crumbs ? crumbs(p.crumbs) : ''}
<main id="icerik">
${p.body}
</main>
<footer class="foot">
  <div class="wrap foot-grid">
    <div>
      ${logo}
      <p>Yetkili: ${SITE.owner}</p>
      <p><a class="foot-tel" href="${TEL}">${SITE.phoneDisplay}</a><br>7/24 arama ve <a href="${WA}" target="_blank" rel="noopener">WhatsApp</a></p>
    </div>
    ${Object.entries(LINES).filter(([k]) => k !== 'isitma').map(([k, l]) => `<nav aria-label="${l.name}"><h2>${k === 'temiz' ? 'Temiz su ve ısıtma' : l.name}</h2><ul>${SERVICES.filter((s) => s.line === k || (k === 'temiz' && s.line === 'isitma')).map((s) => `<li><a href="/${s.slug}">${s.name}</a></li>`).join('')}</ul></nav>`).join('\n    ')}
    <nav aria-label="Kurumsal"><h2>Kurumsal</h2><ul>${[['/hizmetler', 'Tüm hizmetler'], ['/hakkimizda', 'Hakkımızda'], ['/sss', 'Sıkça sorulan sorular'], ['/iletisim', 'İletişim'], ...LEGAL].map(([h, n]) => `<li><a href="${h}">${n}</a></li>`).join('')}</ul></nav>
  </div>
  <p class="wrap copy">© ${SITE.updated.slice(0, 4)} ${SITE.name}. Varış süresi bulunduğunuz konuma ve ekip müsaitliğine göre değişir, telefonda bildirilir.</p>
</footer>
<div class="sticky" role="group" aria-label="Hızlı iletişim">
  <a class="btn-call" href="${TEL}">${ICON.phone}Hemen Ara</a>
  <a class="btn-wa" href="${wa}" target="_blank" rel="noopener">${ICON.wa}WhatsApp</a>
</div>
</body>
</html>
`.replace(/\n{2,}/g, '\n');
}
