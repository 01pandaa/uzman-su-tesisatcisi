import { SITE, LINES } from './site.mjs';
import { SERVICES, bySlug } from './services.mjs';
import { house } from './house.mjs';
import { esc, cta, faqBlock, closing, businessSchema, serviceSchema, faqSchema, TEL, WA, ICON } from './layout.mjs';

const HOME = ['Ana sayfa', '/'];
const page = (path, o) => ({ path, file: path === '/' ? 'index.html' : path.slice(1) + '.html', ...o });

const SUREC = [
  ['Arayın veya yazın', 'Sorunu birkaç cümleyle anlatın. Fotoğraf ya da kısa video, doğru ekipmanla gelmemizi sağlar. Gerekiyorsa suyu nasıl keseceğinizi de telefonda söyleriz.'],
  ['Yakın ekip yönlendirilir', 'Bulunduğunuz konuma en yakın müsait ekip belirlenir, tahmini varış süresi size bildirilir.'],
  ['Cihazla tespit, işçilik bilgisi', 'Arızanın yeri kamera, termal görüntüleme veya basınç testiyle aranır. Yapılacak iş ve işçilik ücreti anlatılır, onayınız olmadan başlanmaz.'],
  ['Onarım ve deneme', 'İş bitince hat yanınızda çalıştırılır. Garantinin neyi kapsadığını teslim sırasında öğrenirsiniz.'],
];

const HOME_FAQ = [
  ['Gece veya resmî tatilde servis var mı?', 'Evet, telefon hattı 7/24 açıktır. Aradığınızda konumunuza en yakın ekibin müsaitliğine göre varış süresini söyleriz.'],
  ['Ücret işe başlamadan belli oluyor mu?', 'Evet. Telefonda yaklaşık bilgi verilir, kesin işçilik ücreti arıza yerinde görüldükten sonra söylenir. Onay vermezseniz işlem yapılmaz.'],
  ['Kırmadan tespit her zaman mümkün mü?', 'Çoğu durumda arızanın yeri kırmadan belirlenir veya dar bir alana indirilir. Borunun kendisi kırıksa onarım için o noktanın açılması gerekir. Bunu önceden söyleriz.'],
  ['Yapılan işin garantisi var mı?', 'İşçilik garanti kapsamındadır. Süre ve kapsam işin türüne göre değiştiği için işe başlamadan önce size bildirilir. Yabancı cisim atılması gibi kullanım kaynaklı sorunlar kapsam dışıdır.'],
  ['Aramadan önce ne yapmalıyım?', 'Su kaçağında ana vanayı kapatın, tıkanıklıkta su kullanmayı bırakın. Su elektriğe yaklaştıysa güvenli şekilde ulaşabiliyorsanız sigortayı kapatın.'],
];

const card = (s, h = 'h3') => `<li><a class="fit fit-${s.line}" href="/${s.slug}"><${h}>${s.name}</${h}><span>${s.card}</span></a></li>`;
const group = (k) => `<div class="pipe pipe-${k}"><h3>${LINES[k].name}</h3><p>${LINES[k].text}</p><ul>${SERVICES.filter((s) => s.line === k).map((s) => card(s, 'h4')).join('')}</ul></div>`;
const unsure = `<div class="unsure"><h3>Hangisi olduğundan emin değil misiniz?</h3><p>Sorunun fotoğrafını gönderin, hangi hatla ilgili olduğunu birlikte bulalım.</p><a class="btn btn-wa" href="${WA}?text=${encodeURIComponent('Merhaba, sorunun fotoğrafını gönderiyorum. Hangi hizmet gerekiyor?')}" target="_blank" rel="noopener">${ICON.wa}Fotoğraf gönder</a></div>`;
const groups = `<div class="pipes">${group('temiz')}${group('pis')}<div>${group('isitma')}${unsure}</div></div>`;

export const homePage = () => page('/', {
  title: 'Uzman Su Tesisatçısı | 7/24 Tesisat ve Tıkanıklık Açma',
  desc: 'Su kaçağı, tıkanıklık, musluk ve gider arızalarında 7/24 uzman su tesisatçısı. Cihazla kırmadan tespit, önceden işçilik bilgisi. Hemen arayın: 0551 856 91 22.',
  schemas: [businessSchema(), faqSchema(HOME_FAQ)],
  body: `
<section class="hero">
  <div class="wrap hero-in">
    <div class="hero-text">
      <h1>Uzman su tesisatçısı, günün her saati</h1>
      <p>Patlayan boru, tıkanan gider, yeri bilinmeyen kaçak. Sorunu cihazla kırmadan buluruz, işçiliği baştan söyleriz, onayınızla onarırız.</p>
      ${cta()}
      <p class="hero-num">7/24 açık hat: <a href="${TEL}">${SITE.phoneDisplay}</a></p>
    </div>
    <figure>
      <figcaption>Sorun evin neresinde? Etikete dokunun.</figcaption>
      ${house()}
    </figure>
  </div>
</section>

<section class="sec" aria-labelledby="hizmetler">
  <div class="wrap">
    <h2 id="hizmetler">Evinizde üç ayrı hat var, sorun bunlardan birinde</h2>
    <p class="intro">Doğru hizmeti bulmak için sorunun hangi hatta olduğuna bakın. Tümünü yan yana görmek isterseniz <a href="/hizmetler">hizmet karşılaştırmasını</a> açın.</p>
    ${groups}
  </div>
</section>

<section class="sec tint" aria-labelledby="neden">
  <div class="wrap split">
    <h2 id="neden">Neden Uzman Su Tesisatçısı?</h2>
    <dl class="why">
      <div><dt>Önce tespit, sonra kırım</dt><dd>Kamera, <a href="/su-kacagi-tespiti">termal görüntüleme ve akustik dinleme</a> ile arızanın yeri daraltılır. Duvar, ancak gerekiyorsa ve yalnızca o noktada açılır.</dd></div>
      <div><dt>İşçilik baştan konuşulur</dt><dd>Yapılacak iş ve ücreti başlamadan önce anlatılır. İş sırasında farklı bir sorun çıkarsa durup yeniden sorarız.</dd></div>
      <div><dt>7/24 ulaşılan tek numara</dt><dd>Gece, hafta sonu ve tatilde aynı hat açıktır. Acil durumda ekip yola çıkmadan önce suyu nasıl durduracağınızı anlatırız.</dd></div>
      <div><dt>Garanti kapsamı açıktır</dt><dd>Neyin garantide olduğu, neyin olmadığı işe başlamadan söylenir. Ayrıntılar <a href="/servis-kosullari">servis koşullarında</a> yazılıdır.</dd></div>
    </dl>
  </div>
</section>

<section class="sec" aria-labelledby="surec">
  <div class="wrap">
    <h2 id="surec">Aramanızdan teslime dört adım</h2>
    <ol class="steps">${SUREC.map(([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol>
  </div>
</section>

<section class="sec tint" aria-labelledby="sss">
  <div class="wrap split">
    <div><h2 id="sss">Sıkça sorulan sorular</h2><p>Kaçak, tıkanıklık ve garantiyle ilgili diğer yanıtlar <a href="/sss">tüm sorular</a> sayfasında.</p></div>
    ${faqBlock(HOME_FAQ)}
  </div>
</section>
${closing('Su akmaya devam ediyorsa beklemeyin', 'Ana vanayı kapatın ve arayın. Sonraki adımı telefonda birlikte belirleyelim.')}`,
});

export const servicesPage = () => page('/hizmetler', {
  title: 'Tesisat Hizmetleri | Karşılaştırmalı Hizmet Rehberi',
  desc: 'On bir tesisat ve gider hizmetini belirti, yöntem ve kırım ihtiyacına göre karşılaştırın, sorununuza uyan hizmeti seçin. 7/24 arama ve WhatsApp.',
  crumbs: [HOME, ['Hizmetler', '/hizmetler']],
  schemas: [{ '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: SERVICES.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.name, url: SITE.url + '/' + s.slug })) }],
  body: `
<section class="phead"><div class="wrap">
  <h1>Tesisat ve gider hizmetleri: hangisine ihtiyacınız var?</h1>
  <p>Aynı belirti farklı nedenlerden kaynaklanabilir. Aşağıdaki tabloda yaşadığınız sorunu bulun, ilgili sayfada yöntemi, ekipmanı ve fiyatı etkileyen unsurları okuyun.</p>
  ${cta()}
</div></section>
<section class="sec" aria-labelledby="tablo"><div class="wrap">
  <h2 id="tablo">Hizmet karşılaştırması</h2>
  <div class="tbl"><table class="cmp">
    <thead><tr><th scope="col">Hizmet</th><th scope="col">Ne zaman gerekir?</th><th scope="col">Başlıca ekipman</th><th scope="col">Kırım gerekir mi?</th></tr></thead>
    <tbody>${SERVICES.map((s) => `<tr><th scope="row" class="c-${s.line}"><a href="/${s.slug}">${s.name}</a></th><td data-l="Ne zaman">${COMPARE[s.slug][0]}</td><td data-l="Ekipman">${s.ekipman[0][0]}, ${s.ekipman[1][0].charAt(0) === 'P' && /^PPRC/.test(s.ekipman[1][0]) ? s.ekipman[1][0] : s.ekipman[1][0].charAt(0).toLocaleLowerCase('tr') + s.ekipman[1][0].slice(1)}</td><td data-l="Kırım">${COMPARE[s.slug][1]}</td></tr>`).join('')}</tbody>
  </table></div>
</div></section>
<section class="sec tint" aria-labelledby="karistirilan"><div class="wrap">
  <h2 id="karistirilan">En çok karıştırılan hizmetler</h2>
  <div class="prose cols">
    <div><h3>Tıkanıklık açma ve gider açma</h3><p>İkisi de suyu yeniden akıtır. <a href="/tikaniklik-acma">Tıkanıklık açma</a> sayfası robot, kamera ve basınçlı su yöntemlerini, <a href="/gider-acma">gider açma</a> sayfası ise mutfak, banyo ve balkona göre nedenleri anlatır.</p></div>
    <div><h3>Kaçak tespiti ve sızıntı giderme</h3><p>Islaklığın yeri belirsizse <a href="/su-kacagi-tespiti">cihazla tespit</a> gerekir. Lavabo altı veya klozet çevresi gibi görünen bir yerdeyse doğrudan <a href="/kotu-koku-ve-sizinti-giderme">sızıntı giderme</a> yapılır.</p></div>
    <div><h3>Pis su hattı ve rögar</h3><p>Bina içindeki boru <a href="/pimapen-ve-pis-su-hatti">pis su hattı</a> kapsamındadır. Dışarıdaki kapaklı baca ve çıkış hattı için <a href="/rogar-ve-logar-temizligi">rögar temizliğine</a> bakın.</p></div>
    <div><h3>Boru onarımı ve yeni tesisat</h3><p>Tek noktadaki arıza için <a href="/su-tesisatcisi">su tesisatçısı</a>, tadilatta veya eski borunun tamamında <a href="/temiz-su-tesisati">temiz su tesisatı</a> sayfası size uyar.</p></div>
  </div>
</div></section>
${closing('Tabloda sorununuzu bulamadınız mı?', 'Bir fotoğraf gönderin veya arayın. Bizim yapmadığımız bir işse bunu da açıkça söyleriz.')}`,
});
const COMPARE = {
  'su-tesisatcisi': ['Boru patladı, basınç düştü, vana çalışmıyor', 'Boru duvar içindeyse yalnızca arıza noktasında'],
  'tikaniklik-acma': ['Tuvalet, lavabo veya ana hat tamamen durdu', 'Genellikle hayır'],
  'gider-acma': ['Mutfak, banyo veya balkon gideri yavaşladı', 'Genellikle hayır'],
  'su-kacagi-tespiti': ['Leke var, fatura arttı, kaçağın yeri belli değil', 'Tespit için hayır'],
  'klozet-ve-lavabo-tamiri': ['Rezervuar akıyor, klozet oynuyor, sifon sızdırıyor', 'Nadiren, gömme rezervuar gövdesi çatlaksa'],
  'musluk-ve-batarya-degisimi': ['Musluk damlıyor, hortum veya ara vana eskidi', 'Hayır, ankastre gövde değişimi hariç'],
  'pimapen-ve-pis-su-hatti': ['Boru kırık, eğim ters, tıkanıklık tekrar ediyor', 'Boru gömülüyse evet, kusurlu bölümde'],
  'temiz-su-tesisati': ['Tadilat, yeni yapı veya eski boruların değişimi', 'Çoğunlukla evet, sıva üstü seçenek hariç'],
  'kalorifer-ve-petek-temizligi': ['Petek altı soğuk, ev geç ısınıyor', 'Hayır'],
  'rogar-ve-logar-temizligi': ['Bina dışındaki baca doldu, kapak kırık', 'Yalnızca kapak veya çerçeve yenilenirse'],
  'kotu-koku-ve-sizinti-giderme': ['Banyodan koku geliyor, dolap altı ıslanıyor', 'Genellikle hayır'],
};

export const servicePage = (s) => page('/' + s.slug, {
  title: s.title, desc: s.desc,
  crumbs: [HOME, ['Hizmetler', '/hizmetler'], [s.name, '/' + s.slug]],
  schemas: [serviceSchema(s), faqSchema(s.sss)],
  waText: `Merhaba, "${s.name}" hizmeti için bilgi almak istiyorum.`,
  body: `
<article class="svc svc-${s.line}">
<header class="phead"><div class="wrap">
  <p class="line"><a href="/hizmetler">${LINES[s.line].name}</a></p>
  <h1>${s.h1}</h1>
  <p>${s.lead}</p>
  ${cta(`Merhaba, "${s.name}" hizmeti için bilgi almak istiyorum.`)}
</div></header>
<section class="wrap first" aria-labelledby="ilk"><h2 id="ilk">${s.hazirlik ? 'İşe başlamadan önce' : 'Ekip gelene kadar yapabilecekleriniz'}</h2><ul>${s.acil.map((x) => `<li>${x}</li>`).join('')}</ul></section>
<section class="sec" aria-labelledby="belirti"><div class="wrap">
  <h2 id="belirti">${s.belirtiBaslik}</h2>
  <div class="tbl"><table>
    <thead><tr><th scope="col">${s.hazirlik ? 'Durum' : 'Belirti'}</th><th scope="col">Muhtemel neden</th><th scope="col">Çözüm</th></tr></thead>
    <tbody>${s.belirti.map(([a, b, c]) => `<tr><th scope="row">${a}</th><td data-l="Muhtemel neden">${b}</td><td data-l="Çözüm">${c}</td></tr>`).join('')}</tbody>
  </table></div>
</div></section>
<section class="sec tint" aria-labelledby="adim"><div class="wrap">
  <h2 id="adim">${s.surecBaslik}</h2>
  <ol class="steps">${s.surec.map(([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol>
</div></section>
<section class="sec" aria-labelledby="ozel"><div class="wrap split">
  <h2 id="ozel">${s.ozel.baslik}</h2>
  <div class="prose">${s.ozel.html}</div>
</div></section>
<section class="sec tint" aria-label="Ekipman ve fiyat"><div class="wrap two">
  <div><h2>Kullanılan ekipmanlar</h2><dl class="tools">${s.ekipman.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl></div>
  <div><h2>Fiyatı etkileyen unsurlar</h2><ul class="price">${s.fiyat.map((x) => `<li>${x}</li>`).join('')}</ul><p>Kesin işçilik ücreti arıza görüldükten sonra, iş başlamadan önce söylenir. Telefonda veya WhatsApp'ta yaklaşık bilgi alabilirsiniz.</p></div>
</div></section>
<section class="sec" aria-labelledby="sss"><div class="wrap split">
  <h2 id="sss">${s.name} hakkında sorular</h2>
  ${faqBlock(s.sss)}
</div></section>
<section class="sec tint" aria-labelledby="ilgili"><div class="wrap split">
  <h2 id="ilgili">Sorununuz buna tam uymuyorsa</h2>
  <ul class="rel">${s.ilgili.map(([k, why]) => `<li><a class="fit fit-${bySlug[k].line}" href="/${k}"><h3>${bySlug[k].name}</h3><span>${why}</span></a></li>`).join('')}</ul>
</div></section>
</article>
${closing(`${s.name} için bize ulaşın`, 'Sorunu kısaca anlatın, fotoğraf varsa WhatsApp\'tan gönderin. Konumunuza en yakın ekibin müsaitliğini söyleyelim.', `Merhaba, "${s.name}" hizmeti için bilgi almak istiyorum.`)}`,
});

export const aboutPage = () => page('/hakkimizda', {
  title: 'Hakkımızda | Uzman Su Tesisatçısı ve Çalışma Anlayışı',
  desc: 'Yıldıra Güler yönetimindeki Uzman Su Tesisatçısı nasıl çalışır? Cihazlı tespit, açık işçilik bilgisi, temiz teslim ve 7/24 ulaşılabilirlik anlayışımız.',
  crumbs: [HOME, ['Hakkımızda', '/hakkimizda']], schemas: [businessSchema()],
  body: `
<section class="phead"><div class="wrap"><h1>Önce anlarız, sonra onarırız</h1>
<p>Uzman Su Tesisatçısı, ${SITE.owner} yönetiminde su tesisatı, gider ve ısıtma hattı arızalarına 7/24 bakan bir servis ekibidir.</p>${cta()}</div></section>
<article>
<section class="sec" aria-labelledby="ekip"><div class="wrap split"><h2 id="ekip">Ekip yaklaşımımız</h2><div class="prose">
<p>Tesisat arızası çoğu zaman stresli bir anda ortaya çıkar. Su akıyordur, komşu aramıştır, saat geçtir. Böyle bir anda ihtiyacınız olan ilk şey, suyu nasıl durduracağınızı sakin sakin anlatan biridir. Telefonu açtığımızda önce bunu yaparız.</p>
<p>Eve geldiğimizde sizi dinleriz. "Dün de olmuştu", "yalnızca duştan sonra çıkıyor" gibi ayrıntılar, cihazdan önce yol gösterir. Bulduğumuz arızayı size gösterir, neden oluştuğunu anlatırız.</p></div></div></section>
<section class="sec tint" aria-labelledby="standart"><div class="wrap split"><h2 id="standart">Cihazlı servis standardımız</h2><dl class="why">
<div><dt>Kamera</dt><dd>Tekrarlayan <a href="/tikaniklik-acma">tıkanıklıkta</a> borunun içini görmeden değişim önermeyiz.</dd></div>
<div><dt>Termal görüntüleme ve akustik dinleme</dt><dd><a href="/su-kacagi-tespiti">Gizli kaçakta</a> iki yöntemin sonucunu karşılaştırır, açılacak alanı küçültürüz.</dd></div>
<div><dt>Basınç testi</dt><dd><a href="/temiz-su-tesisati">Yeni hatlarda</a> duvar kapanmadan önce sızdırmazlık denenir.</dd></div>
<div><dt>Boru çapına uygun uç</dt><dd>Robotik makinede yanlış uç boruyu yıpratır, bu yüzden hat çapı baştan kontrol edilir.</dd></div></dl></div></section>
<section class="sec" aria-labelledby="kalite"><div class="wrap split"><h2 id="kalite">Kalite ve memnuniyetten ne anlıyoruz?</h2><div class="prose">
<p>${SITE.owner} için iyi iş, ikinci kez aynı arıza için aranmamak demektir. Bunun için dört kurala uyarız:</p>
<ul><li>Onay almadan iş başlatmayız, kapsam değişirse yeniden sorarız.</li><li>Parça onarımı yeterliyse komple değişim önermeyiz.</li><li>Teslimden önce hattı yanınızda çalıştırırız.</li><li>Çalıştığımız alanı toparlar, çıkan parçayı isterseniz size bırakırız.</li></ul>
<p>Memnun kalmadığınız bir nokta olursa aynı numaradan bize ulaşın. Hangi durumların garanti kapsamına girdiğini <a href="/servis-kosullari">servis koşulları</a> sayfasında bulabilirsiniz.</p></div></div></section>
</article>
${closing('Bir sorunuz mu var?', 'Acil olmasa da arayabilirsiniz. Tadilat planı veya boru seçimi için de bilgi veririz.')}`,
});

const FAQ_ALL = [
  ['Tıkanıklık ve gider', [
    ['Tıkanıklığın ana hatta olduğunu nasıl anlarım?', 'Bir gideri kullanınca başka bir giderden su yükseliyorsa sorun ortak hattadır. Örneğin sifon çekildiğinde duş süzgecinden su gelmesi bunun tipik işaretidir.'],
    ['Robotla tıkanıklık açma ne demektir?', 'Elektrikli makine, ucunda özel bıçak veya kanca bulunan çelik spirali borunun içinde döndürerek ilerletir. Tıkaç parçalanır ya da dışarı çekilir, duvar veya zemin kırılmaz.'],
    ['Açılan gider neden tekrar tıkanır?', 'Ya tıkaç tam temizlenmemiştir ya da boruda ters eğim, sarkma, kırık gibi yapısal bir sorun vardır. İkinci tekrarda kamerayla bakılmasını öneririz.'],
    ['Kimyasal lavabo açıcı döktüm, açılmadı. Şimdi ne yapmalıyım?', 'Üzerine başka bir ürün dökmeyin ve pompa kullanmayın. Odayı havalandırın, gideri kullanmayın ve arayınca hangi ürünü döktüğünüzü söyleyin.'],
    ['Klozete telefon, oyuncak gibi bir cisim düştü, alınabilir mi?', 'Sifonu çekmediyseniz çoğu zaman klozet sökülerek alınabilir. Çektiyseniz cismin yeri kamerayla aranır. Hattı kullanmaya devam etmeyin.'],
  ]],
  ['Su kaçağı', [
    ['Evimde kaçak olup olmadığını nasıl test ederim?', 'Bütün muslukları ve makineleri kapatın, sayacın değerini not edin. Bir saat su kullanmadan tekrar bakın. Değer değiştiyse hatta kaçak vardır.'],
    ['Termal kamera duvarın içini gösterir mi?', 'Hayır. Yalnızca yüzeydeki sıcaklık farkını gösterir. Duvar içindeki sıcak su veya nem yüzey sıcaklığını değiştirdiği için dolaylı bilgi verir. Bu nedenle akustik dinleme ve basınç testiyle birlikte kullanılır.'],
    ['Kaçak sigorta kapsamına girer mi?', 'Bazı konut sigortaları dahili su hasarını ve tespit masrafını karşılar. Poliçenize bakın veya sigortacınızı arayın. Onarımdan önce fotoğraf çekmeniz işinizi kolaylaştırır.'],
    ['Tavanımdaki leke kurudu, yine de baktırmalı mıyım?', 'Leke aralıklı büyüyorsa evet. Yalnızca duş veya yağmur sonrası ıslanan yerler genellikle gider ya da yalıtım kaynaklıdır ve kendiliğinden düzelmez.'],
  ]],
  ['Müdahale süresi', [
    ['Ne kadar sürede gelirsiniz?', 'Süre bulunduğunuz konuma, trafiğe ve en yakın ekibin müsaitliğine bağlıdır. Tutamayacağımız sabit bir dakika sözü vermek yerine, aradığınızda size gerçek tahmini süreyi söyleriz.'],
    ['Bulunduğum yere hizmet veriyor musunuz?', 'Aradığınızda veya WhatsApp\'tan konum gönderdiğinizde yakın ekip olup olmadığını hemen söyleriz. Uygun ekip yoksa sizi bekletmeden bunu bildiririz.'],
    ['Gece gelmek için ek ücret alınır mı?', 'Çalışma saati ücreti etkileyen unsurlardan biridir. Fark varsa ekip yola çıkmadan önce telefonda söylenir.'],
    ['Bir tıkanıklığı açmak ne kadar sürer?', 'Daire içindeki basit bir tıkanıklık çoğu zaman bir saatten kısa sürer. Ana hat, kök veya kırık boru varsa süre uzar.'],
  ]],
  ['Ücret ve ödeme', [
    ['Sitede neden fiyat listesi yok?', 'Aynı belirti çok farklı işler gerektirebilir. Yanıltıcı bir başlangıç fiyatı yazmak yerine, her hizmet sayfasında ücreti neyin değiştirdiğini açıkladık. Yaklaşık bilgiyi telefonda alabilirsiniz.'],
    ['Gelip işi yapmazsanız ücret öder miyim?', 'Kontrol veya yol ücreti olup olmadığı, ekip yola çıkmadan önce size söylenir. Söylenmemiş bir ücret talep edilmez.'],
    ['Malzeme ücrete dahil mi?', 'İşçilik ve malzeme ayrı ayrı belirtilir. Dilerseniz malzemeyi kendiniz de alabilirsiniz, bu durumda malzemenin garantisi satıcısına aittir.'],
  ]],
  ['Garanti', [
    ['Garanti neyi kapsar?', 'Yaptığımız onarımın veya taktığımız parçanın işçiliğini kapsar. Süre iş türüne göre değişir ve başlamadan önce bildirilir.'],
    ['Tıkanıklık açmada garanti olur mu?', 'Aynı noktada, aynı nedenle oluşan tekrar için kapsam işe başlamadan önce belirtilir. Sonradan atılan ıslak mendil, yağ gibi maddeler ve borunun yapısal kusuru kapsam dışıdır.'],
    ['Garanti için ne yapmam gerekir?', 'İşin yapıldığı tarihi ve sorunu anlatan bir mesajı aynı WhatsApp numarasına gönderin. Onarılan bölüme başkası müdahale etmeden önce bizi aramanız önemlidir.'],
  ]],
];
export const faqPage = () => page('/sss', {
  title: 'Sıkça Sorulan Sorular | Tıkanıklık, Kaçak ve Garanti',
  desc: 'Tıkanıklık açma, su kaçağı tespiti, varış süresi, ücret ve garanti hakkında en çok sorulan soruların açık yanıtları.',
  crumbs: [HOME, ['Sıkça sorulan sorular', '/sss']],
  schemas: [faqSchema(FAQ_ALL.flatMap(([, f]) => f))],
  body: `
<section class="phead"><div class="wrap"><h1>Sıkça sorulan sorular</h1><p>Aramadan önce merak edilenleri konu başlıklarına ayırdık. Yanıtını bulamadığınız soruyu WhatsApp'tan sorabilirsiniz.</p>
<ul class="jump">${FAQ_ALL.map(([t], i) => `<li><a href="#konu-${i + 1}">${t}</a></li>`).join('')}</ul>${cta()}</div></section>
${FAQ_ALL.map(([t, f], i) => `<section class="sec${i % 2 ? ' tint' : ''}" id="konu-${i + 1}" aria-labelledby="k${i + 1}"><div class="wrap split"><div><h2 id="k${i + 1}">${t}</h2>${FAQ_LINK[i]}</div>${faqBlock(f)}</div></section>`).join('\n')}
${closing('Sorunuz burada yok mu?', 'Yazın veya arayın, durumu dinleyip yanıtlayalım.')}`,
});
const FAQ_LINK = [
  '<p>Yöntemler için: <a href="/tikaniklik-acma">tıkanıklık açma</a> ve <a href="/gider-acma">gider açma</a></p>',
  '<p>Tespit adımları için: <a href="/su-kacagi-tespiti">su kaçağı tespiti</a></p>',
  '<p>Konum göndermek için: <a href="/iletisim">iletişim</a></p>',
  '<p>Hizmetleri kıyaslamak için: <a href="/hizmetler">hizmetler</a></p>',
  '<p>Tam metin için: <a href="/servis-kosullari">servis koşulları</a></p>',
];

export const contactPage = () => page('/iletisim', {
  title: 'İletişim | 7/24 Tesisatçı Telefonu ve WhatsApp',
  desc: 'Uzman Su Tesisatçısı\'na 0551 856 91 22 numarasından 7/24 ulaşın. Hemen arayın, WhatsApp\'tan fotoğraf gönderin veya formu doldurun.',
  crumbs: [HOME, ['İletişim', '/iletisim']], schemas: [businessSchema()],
  body: `
<section class="phead"><div class="wrap"><h1>Bize ulaşın, hat 7/24 açık</h1>
<p>Acil durumda aramak en hızlı yoldur. Fotoğraf veya konum göndermek için WhatsApp'ı kullanın.</p>
<a class="bignum" href="${TEL}">${SITE.phoneDisplay}</a>${cta()}</div></section>
<section class="sec"><div class="wrap two">
  <div>
    <h2>Yazarak anlatın</h2>
    <p>Formu doldurunca mesajınız WhatsApp'ta hazır açılır, göndermeden önce okuyup değiştirebilirsiniz.</p>
    <form class="form" data-wa action="${WA}" method="get" target="_blank">
      <input type="hidden" name="text" value="Merhaba, tesisat servisi için yazıyorum.">
      <label for="f-ad">Adınız</label><input id="f-ad" data-f="Ad" autocomplete="name" required>
      <label for="f-tel">Telefon numaranız</label><input id="f-tel" data-f="Telefon" type="tel" inputmode="tel" autocomplete="tel" pattern="[0-9 +()]{10,17}" title="Örnek: 05xx xxx xx xx" required>
      <label for="f-is">Konu</label><select id="f-is" data-f="Konu">${SERVICES.map((s) => `<option>${s.name}</option>`).join('')}<option>Emin değilim</option></select>
      <label for="f-msj">Sorunu kısaca anlatın</label><textarea id="f-msj" data-f="Sorun" rows="4" required></textarea>
      <button class="btn btn-wa" type="submit">${ICON.wa}WhatsApp'ta aç</button>
      <p class="fine">Bilgiler bu sitede saklanmaz. Ayrıntı: <a href="/gizlilik-politikasi">gizlilik politikası</a></p>
    </form>
  </div>
  <div class="prose">
    <h2>Aradığınızda ne soracağız?</h2>
    <ul><li>Sorun nedir ve ne zaman başladı?</li><li>Su hâlâ akıyor mu, vanayı kapatabildiniz mi?</li><li>Ev mi iş yeri mi, kaçıncı kat?</li><li>Daha önce müdahale edildi mi, kimyasal kullanıldı mı?</li><li>Bulunduğunuz konum. WhatsApp'tan paylaşmanız yeterlidir.</li></ul>
    <h2>Sonra ne olur?</h2>
    <p>Yakın bir ekip müsaitse tahmini varış süresini ve varsa yol ya da kontrol ücretini söyleriz. Uygun ekip yoksa bunu hemen bildiririz.</p>
    <p>Yetkili: ${SITE.owner}</p>
    <p>Hangi hizmetin gerektiğinden emin değilseniz <a href="/hizmetler">karşılaştırma tablosuna</a>, garanti için <a href="/servis-kosullari">servis koşullarına</a> bakın.</p>
  </div>
</div></section>
${closing('Acil durumda form yerine arayın', 'Su akıyorsa ana vanayı kapatın, ardından bu numarayı arayın.')}`,
});

const legal = (path, name, title, desc, h1, body) => page(path, {
  title, desc, crumbs: [HOME, [name, path]],
  body: `<article><header class="phead plain"><div class="wrap"><h1>${h1}</h1><p>Son güncelleme: <time datetime="${SITE.updated}">${SITE.updated.split('-').reverse().join('.')}</time></p></div></header><div class="wrap prose legal">${body}</div></article>
${closing('Metinle ilgili sorunuz mu var?', 'Aynı numaradan bize ulaşabilirsiniz.')}`,
});
export const legalPages = () => [
  legal('/gizlilik-politikasi', 'Gizlilik politikası', 'Gizlilik Politikası | Uzman Su Tesisatçısı', 'Uzman Su Tesisatçısı web sitesinde, telefonda ve WhatsApp\'ta paylaştığınız bilgilerin nasıl kullanıldığını ve haklarınızı açıklar.', 'Gizlilik politikası', `
<h2>Bilgilerinizden kim sorumlu?</h2><p>Bu site ${SITE.name} tarafından yönetilir. Yetkili kişi ${SITE.owner}, iletişim numarası <a href="${TEL}">${SITE.phoneDisplay}</a>.</p>
<h2>Hangi bilgileri alıyoruz?</h2><p>Aradığınızda telefon numaranız; WhatsApp'tan yazdığınızda profil adınız, numaranız ve gönderdiğiniz mesaj, fotoğraf ya da konum bize ulaşır. Servis verebilmek için adres bilgisi isteriz.</p>
<p>İletişim formu bir veritabanına kayıt yapmaz. Yazdıklarınız tarayıcınızda WhatsApp mesajına dönüştürülür ve yalnızca siz gönderirseniz bize ulaşır.</p>
<h2>Ne için kullanıyoruz?</h2><ul><li>Size geri dönmek ve ekip yönlendirmek,</li><li>Yapılan işi ve garanti taleplerini takip etmek,</li><li>Yasal yükümlülükleri yerine getirmek.</li></ul><p>Bilgilerinizi reklam amacıyla satmayız veya kiralamayız.</p>
<h2>Kimlerle paylaşılır?</h2><p>Adres ve telefon bilginiz yalnızca işe gidecek ekiple paylaşılır. WhatsApp mesajları ayrıca WhatsApp'ın kendi gizlilik koşullarına tabidir. Yetkili kurumların yasal talepleri saklıdır.</p>
<h2>Çerezler ve teknik kayıtlar</h2><p>${SITE.ga4 ? 'Site, ziyaret sayısını ölçmek için Google Analytics kullanır. Bu hizmet çerez yerleştirebilir ve kullanım verisini Google sunucularında işler. Tarayıcınızdan çerezleri engelleyebilirsiniz.' : 'Bu sürümde site, izleme veya reklam çerezi kullanmaz.'} ${SITE.adsTakipKey ? 'Siteye bir Google reklamından geldiyseniz, sahte tıklamaları ayırt etmek için reklam tıklama kimliği, IP adresi, ziyaret edilen sayfa, kalma süresi ve ekran boyutu, dil gibi cihaz bilgileri reklam yönetimini yapan Web Portal Faaliyetleri tarafından kaydedilir. Şüpheli bulunan IP adreslerine reklam gösterimi engellenebilir.' : ''} Barındırma sağlayıcısı güvenlik amacıyla IP adresi ve erişim zamanı gibi standart kayıtlar tutabilir.</p>
<h2>Haklarınız</h2><p>6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında bilgilerinizin işlenip işlenmediğini öğrenebilir, düzeltilmesini veya silinmesini isteyebilir, işlemeye itiraz edebilirsiniz. Talebinizi yukarıdaki numaraya iletmeniz yeterlidir.</p>`),
  legal('/kullanim-sartlari', 'Kullanım şartları', 'Kullanım Şartları | Uzman Su Tesisatçısı', 'uzmansutesistacisi.com sitesindeki bilgilerin kapsamı, sorumluluk sınırları, içerik hakları ve dış bağlantılara ilişkin kullanım şartları.', 'Kullanım şartları', `
<h2>Sitenin amacı</h2><p>${SITE.domain}, tesisat hizmetleri hakkında bilgi vermek ve bize ulaşmanızı kolaylaştırmak için hazırlanmıştır. Siteyi kullanmak tek başına bir hizmet sözleşmesi oluşturmaz.</p>
<h2>Bilgilerin sınırı</h2><p>Sayfalardaki arıza nedenleri ve öneriler geneldir, yerinde yapılacak kontrolün yerini tutmaz. Elektrik, doğal gaz ve kapalı baca gibi tehlikeli durumlarda kendiniz müdahale etmeyin, ilgili acil hattı arayın.</p>
<h2>Fiyat ve süre bilgisi</h2><p>Sitede kesin fiyat veya varış süresi taahhüdü yer almaz. Bağlayıcı bilgi, işe başlamadan önce size bildirilen ve onayladığınız bilgidir.</p>
<h2>İçerik hakları</h2><p>Metinler ve çizimler ${SITE.name} için hazırlanmıştır. Kaynak göstererek kısa alıntı yapabilirsiniz, izinsiz toplu kopyalama yapılamaz. Çizimler temsilidir.</p>
<h2>Dış bağlantılar</h2><p>WhatsApp bağlantısı sizi üçüncü taraf bir hizmete götürür. O hizmetin koşulları ve kesintileri bizim denetimimizde değildir.</p>
<h2>Değişiklikler</h2><p>Bu şartlar güncellenebilir. Geçerli sürüm bu sayfadaki tarihli metindir. Hizmetin kendisine ilişkin kurallar <a href="/servis-kosullari">servis koşullarında</a> yer alır.</p>`),
  legal('/servis-kosullari', 'Servis koşulları', 'Servis Koşulları | Ücret, Onay ve Garanti Kapsamı', 'Servis talebi, işçilik bilgisi, onay, iptal, müşteri hazırlığı ve garanti kapsamına ilişkin Uzman Su Tesisatçısı servis koşulları.', 'Servis koşulları', `
<h2>Talep ve randevu</h2><p>Servis talebi telefonla veya WhatsApp'tan alınır. Varış süresi tahminidir; konum, trafik ve ekip müsaitliğine göre değişebilir. Gecikme olursa size bilgi verilir.</p>
<h2>Ücret ve onay</h2><ul><li>Telefonda verilen bilgi yaklaşıktır.</li><li>Yol veya kontrol ücreti varsa ekip yola çıkmadan önce söylenir.</li><li>Kesin işçilik ücreti arıza görüldükten sonra bildirilir, onayınız olmadan işe başlanmaz.</li><li>İş sırasında kapsam değişirse durulur ve yeniden onay alınır.</li></ul>
<h2>İptal</h2><p>Ekip yola çıkmadan önce ücretsiz iptal edebilirsiniz. Yola çıktıktan sonraki iptalde, yalnızca önceden bildirilmişse yol ücreti istenebilir.</p>
<h2>Sizden beklediklerimiz</h2><ul><li>Çalışma alanındaki eşyaların mümkün olduğunca kaldırılması,</li><li>Ana vana ve sigorta yerinin gösterilmesi,</li><li>Gidere dökülen kimyasalların bildirilmesi,</li><li>Ortak alandaki işlerde yönetim izninin alınması.</li></ul>
<h2>Kırım ve onarım</h2><p>Kırım gerekiyorsa yeri ve yaklaşık boyutu önceden gösterilir. Seramik, boya ve benzeri kapama işleri aksi konuşulmadıkça işçiliğe dahil değildir.</p>
<h2>Garanti kapsamı</h2><p>Garanti, yapılan onarımın işçiliğini ve tarafımızdan sağlanan parçayı kapsar. Süre iş türüne göre belirlenir ve işe başlamadan önce bildirilir. Şu durumlar kapsam dışıdır:</p><ul><li>Gidere yabancı cisim, yağ veya kimyasal atılması,</li><li>Onarılan bölüme başkasının müdahale etmesi,</li><li>Hattın onarılmayan bölümünde çıkan ayrı arıza,</li><li>Önceden bildirilen ve onarımı istenmeyen yapısal kusurlar,</li><li>Müşterinin sağladığı malzemenin kendi kusuru.</li></ul>
<h2>Yasal haklar</h2><p>Bu koşullar tüketici mevzuatından doğan haklarınızı sınırlamaz.</p>`),
];

export const notFound = () => page('/404', {
  title: 'Sayfa bulunamadı | Uzman Su Tesisatçısı', desc: 'Aradığınız sayfa bulunamadı.', noindex: true,
  body: `<section class="phead"><div class="wrap"><h1>Bu adreste bir sayfa yok</h1><p>Bağlantı eski veya hatalı olabilir. <a href="/hizmetler">Hizmetler</a> sayfasından devam edebilir ya da doğrudan arayabilirsiniz.</p>${cta()}</div></section>`,
});
