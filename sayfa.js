(function () {
'use strict';
var $ = function (s) { return document.querySelector(s); };
var GUN = [['dag', 'Pzt', 'Pazartesi'], ['deniz', 'Sal', 'Salı'], ['orman', 'Çar', 'Çarşamba'], ['cam', 'Per', 'Perşembe'], ['kumul', 'Cum', 'Cuma'], ['gol', 'Cmt', 'Cumartesi'], ['ipek', 'Paz', 'Pazar']];
var ISIK = [['safak', 'Şafak', '07:12'], ['gunduz', 'Gündüz', '13:05'], ['aksam', 'Akşam', '18:20'], ['gece', 'Gece', '22:48']];
var KELIME = { dag: 'challenge: zorluk', deniz: 'wave: dalga', orman: 'breathe: nefes almak', cam: 'reflect: yansıtmak', kumul: 'journey: yolculuk', gol: 'calm: sakin', ipek: 'gentle: nazik, yumuşak' };
var sakin = matchMedia('(prefers-reduced-motion:reduce)').matches, dar = matchMedia('(max-width:900px)');

/* Uygulamadaki kural: safak ve aksam mevsime gore kayar (39. enlem). */
function isikBul(d) {
  var t = d.getHours() + d.getMinutes() / 60, n = Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5), r = Math.PI / 180;
  var e = 23.44 * r * Math.sin(2 * Math.PI * (n - 81) / 365), y = Math.acos(Math.max(-1, Math.min(1, -Math.tan(39 * r) * Math.tan(e)))) / r / 15, a = 12.7 - y, b = 12.7 + y;
  return t < a - 1 ? 3 : t < a + 1.5 ? 0 : t < b - 1.5 ? 1 : t < b + 1 ? 2 : 3;
}
var simdi = new Date(), g = (simdi.getDay() + 6) % 7, i = isikBul(simdi), g0 = g, i0 = i;
if (simdi.getHours() < 5) g = g0 = (g + 6) % 7;

function goster(ilk) {
  var k = GUN[g][0] + '_' + ISIK[i][0], r = RENK[k], s = document.documentElement.style, canli = g === g0 && i === i0, d = new Date();
  s.setProperty('--sun', r[0]); s.setProperty('--deep', r[1]); s.setProperty('--front', r[2]); $('meta[name=theme-color]').content = r[1];
  s.setProperty('--resim', 'url(' + new URL('img/d_' + k + '.webp', location.href).href + ')');
  document.documentElement.dataset.g = GUN[g][0];
  var u = 'img/' + (dar.matches ? 'd_' : 'g_') + k + '.webp', gok = $('#gok'), im = new Image();
  im.onload = function () { if (GUN[g][0] + '_' + ISIK[i][0] !== k) return; var e = document.createElement('div'); e.style.backgroundImage = 'url(' + u + ')'; gok.appendChild(e); e.getBoundingClientRect(); e.className = 'on'; setTimeout(function () { while (gok.children.length > 1 && gok.firstChild !== e) gok.removeChild(gok.firstChild); }, 950); };
  im.src = u;
  var tel = $('#kilit'), t2 = new Image(), v = 'img/k_' + k + '.webp'; t2.onload = function () { if (GUN[g][0] + '_' + ISIK[i][0] === k) tel.src = v; }; t2.src = v;
  tel.alt = 'Ufuk ile kilit ekranı. ' + GUN[g][2] + ', ' + ISIK[i][1].toLocaleLowerCase('tr') + '. Kelime ' + KELIME[GUN[g][0]] + '.';
  $('#saat').textContent = canli ? ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2) : ISIK[i][2];
  $('#tarih').textContent = canli ? d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', weekday: 'long' }) : GUN[g][2];
  isaretle($('#gunler'), g); isaretle($('#isiklar'), i);
}
function isaretle(kutu, n) { Array.prototype.forEach.call(kutu.children, function (b, k) { b.setAttribute('aria-checked', k === n); b.tabIndex = k === n ? 0 : -1; }); }
function dizi(kutu, liste, al, ver) {
  liste.forEach(function (x, k) { var b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('aria-label', x[2].indexOf(':') < 0 ? x[2] : x[1]); b.textContent = x[1]; b.onclick = function () { ver(k); goster(); }; kutu.appendChild(b); });
  kutu.addEventListener('keydown', function (e) { var d = /Right|Down/.test(e.key) ? 1 : /Left|Up/.test(e.key) ? -1 : 0; var h = e.key === 'Home' ? 0 : e.key === 'End' ? liste.length - 1 : -1; if (!d && h < 0) return; e.preventDefault(); ver(h >= 0 ? h : (al() + d + liste.length) % liste.length); goster(); kutu.children[al()].focus(); });
}
dizi($('#gunler'), GUN, function () { return g; }, function (k) { g = k; });
dizi($('#isiklar'), ISIK, function () { return i; }, function (k) { i = k; });
goster(true); setInterval(function () { if (g === g0 && i === i0) { var d = new Date(); $('#saat').textContent = ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); } }, 15000);
dar.addEventListener('change', function () { goster(); });

/* ---- kartlar ---- */
var kutu = $('#kartlar'), n = 0, bilinen = 0, mesgul = false;
function el(t, c, y, dil) { var e = document.createElement(t); if (c) e.className = c; if (y) e.textContent = y; if (dil) e.lang = dil; return e; }
function kart(x) {
  var ipa = el('p', 'ipa'), d = el('button', 'dinle'); d.type = 'button'; d.setAttribute('aria-label', x.w + ', sesli dinle'); d.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9.500v5h3.200L13 18.500v-13L8.200 9.500zM16 9a4.200 4.200 0 0 1 0 6M18.500 6.500a8 8 0 0 1 0 11"/></svg>'; d.onclick = function () { cal(x.w); }; ipa.append(d, x.ipa);
  var k = el('article', 'kart'); k.append(el('p', 'sv', x.lv + ', ' + x.f), el('h3', '', x.w, 'en'), ipa, el('p', 'tr', x.tr));
  var h = x.forms ? x.forms.split(',') : []; if (h.length === 3) { var s = el('p', 'hal'); s.lang = 'en'; h.forEach(function (f) { s.append(el('span', '', f.trim())); }); k.append(s); }
  k.append(el('p', 'ex', x.ex, 'en'), el('p', 'ext', x.exTr));
  ['r', 'l'].forEach(function (y) { var d = el('span', 'damga ' + y, y === 'r' ? 'Biliyorum' : 'Bilmiyorum'); d.setAttribute('aria-hidden', true); k.append(d); }); return k;
}
var ses = null;
function cal(w) { if (ses) ses.pause(); ses = new Audio('ses/' + w.replace(/ /g, '-') + '.mp3'); ses.play().catch(function () {}); }
function ciz(odak) {
  var elde = odak || document.activeElement === $('#evet') || document.activeElement === $('#hayir');
  kutu.textContent = ''; var son = n >= KART.length;
  $('#evet').disabled = $('#hayir').disabled = son; $('.tuslar').style.display = son ? 'none' : ''; if (son) $('#durum').textContent = '';
  if (son) { var s = el('div', 'kart son'); s.append(el('h3', '', KART.length + ' kelimeden ' + bilinen + ' tanesini biliyordun'), el('p', '', bilinen === KART.length ? 'Uygulamada seni daha zorları bekliyor.' : 'Bilmediklerin uygulamada önce yarın, sonra 3 ve 7 gün arayla yeniden çıkardı.')); var b = el('button', '', 'Baştan dene'); b.type = 'button'; b.onclick = function () { n = bilinen = 0; $('#durum').textContent = ''; ciz(); $('#evet').focus({ preventScroll: true }); }; var al = document.querySelector('[data-indir]').cloneNode(true); s.append(al, b); kutu.append(s); if (elde) b.focus({ preventScroll: true }); return; }
  for (var k = Math.min(2, KART.length - 1 - n); k >= 0; k--) { var c = kart(KART[n + k]); if (k) { c.classList.add(k === 1 ? 'arka' : 'arka2'); c.setAttribute('aria-hidden', true); } else tut(c); if (k) c.inert = true; kutu.append(c); }
}
function at(bildi) {
  var c = kutu.lastElementChild; if (mesgul || n >= KART.length) return; mesgul = true; if (bildi) bilinen++;
  $('#durum').textContent = KART[n].w + (bildi ? ': bir daha çıkmaz' : ': yakında yeniden çıkar');
  c.classList.remove('tut'); c.style.setProperty(bildi ? '--r' : '--l', 1); c.style.transform = sakin ? '' : 'translateX(' + (bildi ? 130 : -130) + '%) rotate(' + (bildi ? 10 : -10) + 'deg)'; c.style.opacity = 0;
  setTimeout(function () { n++; mesgul = false; ciz(); }, sakin ? 60 : 270);
}
function tut(c) {
  var id = null, x0, y0, dx = 0, on = false;
  c.addEventListener('pointerdown', function (e) { if (mesgul || e.button || e.target.closest('button')) return; id = e.pointerId; x0 = e.clientX; y0 = e.clientY; dx = 0; on = false; });
  c.addEventListener('pointermove', function (e) {
    if (e.pointerId !== id) return; dx = e.clientX - x0;
    if (!on) { if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(e.clientY - y0) * 1.2) return; on = true; c.setPointerCapture(id); c.classList.add('tut'); }
    var k = Math.min(1, Math.abs(dx) / 110); c.style.transform = 'translateX(' + dx + 'px) rotate(' + dx * .025 + 'deg)'; c.style.setProperty('--r', dx > 0 ? k : 0); c.style.setProperty('--l', dx < 0 ? k : 0);
  });
  var bit = function (e) { if (e.pointerId !== id) return; id = null; if (!on) return; if (e.type === 'pointerup' && Math.abs(dx) > 110) return at(dx > 0); c.classList.remove('tut'); c.style.transform = ''; c.style.setProperty('--r', 0); c.style.setProperty('--l', 0); };
  c.addEventListener('pointerup', bit); c.addEventListener('pointercancel', bit);
}
$('#evet').onclick = function () { at(true); }; $('#hayir').onclick = function () { at(false); };
ciz();

/* ---- surum bilgisi: yeni surum konunca sayfa kendiliginden guncellenir ---- */
fetch('surum.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (s) {
  if (!s || !/^[\d.]+$/.test(s.name)) return;
  var y = String(s.url), dosya = y.split('/').pop(); if (!/^ufuk-[\d.]+\.apk$/.test(dosya)) return;
  if (y.indexOf('https://github.com/bilalabic/ufuk-indir/releases/download/') === 0) dosya = y;
  document.querySelectorAll('[data-indir]').forEach(function (a) { a.href = dosya; });
  /* Ek, son sayinin okunusuna uyar: 1.2'yi, 1.3'ü, 1.6'yı, 1.10'u, 2.0'ı */
  var sayi = +s.name.split('.').pop(), bir = sayi % 10, ek = sayi === 0 ? '’ı' : bir ? ['', '’i', '’yi', '’ü', '’ü', '’i', '’yı', '’yi', '’i', '’u'][bir] : { 10: '’u', 20: '’yi', 30: '’u', 40: '’ı', 50: '’yi', 60: '’ı', 70: '’i', 80: '’i', 90: '’ı' }[sayi] || '’ü';
  document.querySelectorAll('[data-surum]').forEach(function (e) { e.textContent = 'Ufuk ' + s.name + ek; });
  document.querySelectorAll('[data-boyut]').forEach(function (e) { e.textContent = (s.size / 1048576).toLocaleString('tr-TR', { maximumFractionDigits: 1 }); });
  $('#ozet').textContent = s.sha256;
  if (Array.isArray(s.notes) && s.notes.length) { var u = $('#notlar'); u.textContent = ''; s.notes.forEach(function (t) { u.append(el('li', '', t)); }); }
}).catch(function () {});
})();
