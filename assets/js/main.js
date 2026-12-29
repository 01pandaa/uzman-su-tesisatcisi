/* Uzman Su Tesisatçısı: form mesajı, menü ve tıklama ölçümü */
(function () {
  'use strict';
  var form = document.querySelector('form[data-wa]');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var lines = ['Merhaba, site üzerinden yazıyorum.'];
    form.querySelectorAll('[data-f]').forEach(function (el) { lines.push(el.dataset.f + ': ' + el.value.trim()); });
    if (window.gtag) window.gtag('event', 'generate_lead', { method: 'form' });
    window.open(form.action + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
  });
  var menu = document.querySelector('.menu');
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); }
  });
  document.addEventListener('click', function (e) {
    if (menu.open && !menu.contains(e.target)) menu.open = false;
    var a = e.target.closest('a[href^="tel:"],a[href^="https://wa.me"]');
    if (a && window.gtag) window.gtag('event', a.protocol === 'tel:' ? 'phone_click' : 'whatsapp_click', { page_path: location.pathname });
  });
})();
