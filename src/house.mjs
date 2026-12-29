// Ana sayfadaki kesit çizimi: her etiket ilgili hizmet sayfasına bağlıdır.
const tag = (href, x, y, w, text, px, py, line) => `
  <a href="${href}" class="hot hot-${line}">
    <path d="M${px} ${py}L${x + w / 2} ${y + 18}" class="lead"/>
    <circle cx="${px}" cy="${py}" r="7" class="dot"/>
    <rect x="${x}" y="${y}" width="${w}" height="38" rx="6"/>
    <text x="${x + w / 2}" y="${y + 26}" text-anchor="middle">${text}</text>
  </a>`;

export const house = () => `
<svg class="house" viewBox="0 0 600 580" role="group" aria-label="Ev kesiti: sorunun olduğu yeri seçin">
  <g aria-hidden="true">
    <path d="M40 132 300 24 560 132z" fill="#dfe9f2"/>
    <path d="M40 132 300 24 560 132" fill="none" stroke="#fff" stroke-width="8" stroke-linejoin="round"/>
    <rect x="70" y="132" width="460" height="320" fill="#fff"/>
    <rect x="70" y="132" width="226" height="154" fill="#e3f0f9"/>
    <rect x="304" y="298" width="226" height="154" fill="#f3f6f9"/>
    <path d="M70 292H530M300 132V452" stroke="#c3d1de" stroke-width="12"/>
    <path d="M70 132V452M530 132V452" stroke="#c3d1de" stroke-width="10"/>
    <rect y="452" width="1800" height="130" fill="#0a2038"/><path d="M0 452H1800" stroke="#4e6a85" stroke-width="5"/>
    <g class="ground-l"><rect x="-600" y="452" width="601" height="130" fill="#0a2038"/><path d="M-600 452H1" stroke="#4e6a85" stroke-width="5"/><path d="M-600 482H1" stroke="#1583d6" stroke-width="7"/></g>
    <!-- banyo -->
    <path d="M196 226h54c0 26-14 34-28 36v18h-22v-20c-6-6-6-20-4-34z" fill="#fff" stroke="#7f95aa" stroke-width="3"/>
    <rect x="240" y="180" width="24" height="54" rx="3" fill="#fff" stroke="#7f95aa" stroke-width="3"/>
    <path d="M112 168h34v8" fill="none" stroke="#7f95aa" stroke-width="6"/><path d="M134 178h24l5 10h-34z" fill="#7f95aa"/>
    <path d="M92 276h84" stroke="#7f95aa" stroke-width="8" stroke-linecap="round"/>
    <path d="M138 196v66M146 196v66M154 196v66" stroke="#8cc4ea" stroke-width="2" stroke-dasharray="7 7"/>
    <!-- petek -->
    <g fill="#fff" stroke="#7f95aa" stroke-width="3"><rect x="376" y="214" width="18" height="56" rx="7"/><rect x="396" y="214" width="18" height="56" rx="7"/><rect x="416" y="214" width="18" height="56" rx="7"/><rect x="436" y="214" width="18" height="56" rx="7"/><rect x="456" y="214" width="18" height="56" rx="7"/></g>
    <!-- mutfak -->
    <rect x="112" y="392" width="164" height="54" fill="#e3eaf1" stroke="#7f95aa" stroke-width="3"/><path d="M104 390h180" stroke="#7f95aa" stroke-width="8"/>
    <path d="M194 386v-26c0-16 26-16 26 0v5" fill="none" stroke="#54697e" stroke-width="7"/>
    <path d="M186 395h62v18c0 8-6 12-14 12h-34c-8 0-14-4-14-12z" fill="#fff" stroke="#7f95aa" stroke-width="3"/>
    <!-- kombi -->
    <rect x="482" y="312" width="36" height="58" rx="4" fill="#fff" stroke="#7f95aa" stroke-width="3"/><circle cx="500" cy="352" r="5" fill="#d8402f"/>
    <!-- ısıtma hattı -->
    <path d="M492 310V262H476M508 310V222H476" fill="none" stroke="#d8402f" stroke-width="6" stroke-linejoin="round"/>
    <!-- temiz su hattı -->
    <path d="M0 482H88V168H112M88 372H160V386M88 214H176V206H240M88 440H372V396M372 396V372H482" fill="none" stroke="#1583d6" stroke-width="7" stroke-linejoin="round"/>
    <!-- pis su hattı -->
    <path d="M212 280V286H300V512H440M216 426V436H300M130 276V286H220" fill="none" stroke="#8b9aa9" stroke-width="13" stroke-linejoin="round"/>
    <path d="M440 520H1800" stroke="#8b9aa9" stroke-width="13"/>
    <!-- rögar -->
    <path d="M432 458V540H500V458" fill="#16395d" stroke="#8b9aa9" stroke-width="6"/><path d="M422 454h88" stroke="#dfe9f2" stroke-width="10" stroke-linecap="round"/>
    <path d="M436 524H496V536H436z" fill="#5d7387"/>
    <!-- kaçak -->
    <path d="M372 408c-9 13-13 18-13 25a13 13 0 0 0 26 0c0-7-4-12-13-25z" fill="#1583d6"/><circle cx="372" cy="396" r="12" class="pulse"/>
  </g>
  ${tag('/klozet-ve-lavabo-tamiri', 150, 142, 92, 'Klozet', 250, 206, 'temiz')}
  ${tag('/kalorifer-ve-petek-temizligi', 330, 150, 88, 'Petek', 425, 222, 'isitma')}
  ${tag('/musluk-ve-batarya-degisimi', 96, 304, 100, 'Batarya', 206, 352, 'temiz')}
  ${tag('/su-kacagi-tespiti', 322, 318, 130, 'Gizli kaçak', 372, 396, 'temiz')}
  ${tag('/gider-acma', 130, 474, 130, 'Gider hattı', 300, 505, 'pis')}
  ${tag('/rogar-ve-logar-temizligi', 505, 474, 84, 'Rögar', 466, 500, 'pis')}
</svg>`;
