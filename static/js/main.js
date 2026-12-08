'use strict';
document.body.classList.add('js');
const partner = document.body.dataset.partner;
const campaign = document.body.dataset.campaign;
document.querySelectorAll('a[data-gyg-href]').forEach(a => {
  const url = new URL(a.dataset.gygHref);
  url.searchParams.set('partner_id', partner);
  url.searchParams.set('cmp', campaign);
  a.setAttribute('href', url.toString());
});
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-nav');
toggle?.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  toggle.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav?.classList.contains('open')) {
    nav.classList.remove('open'); toggle.setAttribute('aria-expanded','false'); toggle.focus();
  }
});

/* GALLERY END-STATE (flat skill step 9, standalone form for custom gallery JS):
   hide the arrow at either end of the strip (CSS: :disabled -> opacity 0). */
(function () {
  function init() {
    document.querySelectorAll('.gallery-section').forEach(function (sec) {
      var strip = sec.querySelector('.gallery-scroll, .gallery-track');
      var prev = sec.querySelector('.gallery-arrow--prev');
      var next = sec.querySelector('.gallery-arrow--next');
      if (!strip || (!prev && !next)) return;
      var upd = function () {
        var max = strip.scrollWidth - strip.clientWidth - 2;
        if (prev) prev.disabled = strip.scrollLeft <= 2;
        if (next) next.disabled = strip.scrollLeft >= max;
      };
      strip.addEventListener('scroll', function () { window.requestAnimationFrame(upd); }, { passive: true });
      window.addEventListener('resize', upd);
      upd();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

/* Booking-link safety net (2026-12-08): any GetYourGuide / Viator tour link that has no partner id after the page's
   own code has run gets this site's id. Runs after load and again on press, so late-added links are covered too. */
(function () {
  var GYG = '1MSALBX', CMP = 'sanpedrodeatacamatours', PID = 'P00285896';
  function fix(a) {
    if (!a || !a.href || a.closest('[data-gyg-widget]')) return;
    var u; try { u = new URL(a.href); } catch (e) { return; }
    if (u.protocol !== 'https:') return;
    var q = u.searchParams, done = false;
    if (/(^|\.)getyourguide\.com$/i.test(u.hostname)) {
      if (!/-(t|l|tc|lc)\d+(\/|$)|^\/s\/?$/.test(u.pathname) || q.get('partner_id')) return;
      if (/\?partner_id=/.test(decodeURIComponent(u.search.slice(1)))) q.set('q', (q.get('q') || '').split('?')[0]);
      q.set('partner_id', GYG); q.set('utm_medium', 'online_publisher'); if (!q.get('cmp')) q.set('cmp', CMP); done = true;
    } else if (/(^|\.)viator\.com$/i.test(u.hostname)) {
      if (!/\/d\d+-/.test(u.pathname) || q.get('pid')) return;
      q.set('pid', PID); q.set('mcid', '42383'); q.set('medium', 'link'); q.set('campaign', CMP + '-viator'); done = true;
    }
    if (done) { a.href = u.toString(); a.rel = 'sponsored nofollow noopener'; }
  }
  function all() { document.querySelectorAll('a[href*="getyourguide.com"],a[href*="viator.com"]').forEach(function (a) { try { fix(a); } catch (e) {} }); }
  if (document.readyState === 'complete') all(); else window.addEventListener('load', all);
  ['pointerdown', 'click', 'auxclick'].forEach(function (t) {
    document.addEventListener(t, function (e) { try { fix(e.target.closest && e.target.closest('a[href]')); } catch (x) {} }, true);
  });
})();
