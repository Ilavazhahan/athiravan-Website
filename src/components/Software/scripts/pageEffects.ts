// @ts-nocheck  (imperative DOM code carried over as-is; see README)
/* =====================================================================
   PAGE BEHAVIOUR  (original script.js, logic unchanged)
   Sections inside, in order: icons/screens, live scale simulation, steps,
   split headings + reveal, nav + progress, toast, poster lightbox,
   magnetic / cursor label / spotlights.
   It is ONE function on purpose: the parts share variables.
   Called once from src/hooks/usePageEffects.ts after the page has mounted.
   ===================================================================== */
export function initPage(): void {
  var d = document, root = d.documentElement, $ = function (s, c) { return (c || d).querySelector(s); }, $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, fine = matchMedia('(pointer: fine)').matches;

  /* ───────── icons ───────── */
  var I = {
    back: '<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
    gear: '<svg width="1.1em" height="1.1em" viewBox="0 0 24 24" fill="currentColor"><path d="M19.4 13a7.6 7.6 0 0 0 0-2l2.1-1.6-2-3.5-2.5 1a7.4 7.4 0 0 0-1.7-1L15 3h-4l-.4 2.9a7.4 7.4 0 0 0-1.7 1l-2.5-1-2 3.5L6.6 11a7.6 7.6 0 0 0 0 2l-2.1 1.6 2 3.5 2.5-1a7.4 7.4 0 0 0 1.7 1L11 21h4l.4-2.9a7.4 7.4 0 0 0 1.7-1l2.5 1 2-3.5zM13 15.5A3.5 3.5 0 1 1 13 8.5a3.5 3.5 0 0 1 0 7z"/></svg>',
    scale: '<svg width="1.1em" height="1.1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M5 21h14M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/></svg>',
    user: '<svg width="1.1em" height="1.1em" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0z"/></svg>',
    basket: '<svg width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor"><path d="M5 9h14l-1.5 10a2 2 0 0 1-2 1.7h-7a2 2 0 0 1-2-1.7zM8 9l4-6 4 6"/></svg>',
    box: '<svg width="1.1em" height="1.1em" viewBox="0 0 24 24" fill="currentColor"><path d="M3 4h18v5H3zM4 10h16v10H4zm5 3v2h6v-2z"/></svg>',
    truck: '<svg width="1.2em" height="1.2em" viewBox="0 0 24 24" fill="currentColor"><path d="M2 6h12v9H2zM14 9h4l3 3v3h-7zM6 18.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm11 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z"/></svg>',
    arrow: '<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    dl: '<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
    share: '<svg width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4" stroke="currentColor" stroke-width="2"/></svg>',
    key: '<svg width="1.1em" height="1.1em" viewBox="0 0 24 24" fill="currentColor"><path d="M7 15a4 4 0 1 1 3.9-5H22v3h-2v2h-3v-2h-6.1A4 4 0 0 1 7 15zm0-2.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z"/></svg>',
    cloud: '<svg width="1.1em" height="1.1em" viewBox="0 0 24 24" fill="currentColor"><path d="M7 19a5 5 0 0 1-.6-9.96A6 6 0 0 1 18 9.5 4.5 4.5 0 0 1 17.5 19zm5-8l-3 3h2v3h2v-3h2z"/></svg>',
    bars: '<svg width="1.1em" height="1.1em" viewBox="0 0 24 24" fill="currentColor"><path d="M6 13h3v6H6zM11 8h3v11h-3zM16 11h3v8h-3z"/></svg>'
  };
  var SB = '<div class="sb"><span>10:56</span><span>••• <i class="bat"></i></span></div>';
  function head(t, s, back, gear) { return SB + '<div class="shead"><div class="t">' + (back ? '<span class="bk">' + I.back + '</span>' : '') + '<span><b>' + t + '</b><small>' + s + '</small></span>' + (gear ? '<span class="gear">' + I.gear + '</span>' : '') + '</div></div>'; }
  function live(cls) { return '<div class="live"><span class="k">LIVE SCALE</span><span class="c"><i></i>Connected · HC-05</span><div class="v"><span class="liveV">0.425</span><small>kg</small></div><div class="st liveS ok">stable</div></div>'; }

  var DATA = [
    { t: 'Kevin', g: 'Rice', l: 13.49, e: 7.615, at: '10:56 pm' },
    { t: 'David', g: 'Wheat', l: 29.435, e: 21.34, at: '10:55 pm' },
    { t: 'John', g: 'Ragi', l: 22.25, e: 8.34, at: '10:55 pm' },
    { t: 'David', g: 'Rice', l: 31.87, e: 14.9, at: '10:55 pm' },
    { t: 'Kevin', g: 'Jowar', l: 9.5, e: 6.335, at: '10:54 pm' }
  ];
  function f3(n) { return (Math.round(n * 1000) / 1000).toString(); }
  function li(r, isNew) { return '<div class="li' + (isNew ? ' new' : '') + '"><span class="gi">' + I.basket + '</span><span class="tx"><b>' + r.t + ' · ' + r.g + '</b><small>Load ' + f3(r.l) + ' · Empty ' + f3(r.e) + ' kg</small></span><span class="w">' + f3(r.l - r.e) + ' kg<small>' + r.at + '</small></span></div>'; }
  function totals() { var n = 0; DATA.forEach(function (r) { n += r.l - r.e; }); return { c: DATA.length, n: (Math.round(n * 1000) / 1000).toFixed(3) }; }

  function scrHome() {
    var t = totals();
    return SB + '<div class="shead" style="padding-bottom:11%"><div class="t"><span><small style="letter-spacing:.14em;font-weight:700;opacity:.8">ATHIRAVAN SCALE</small><b style="font-size:1.55em">AgriWeigh</b></span><span class="gear">' + I.gear + '</span></div></div>' +
      '<div class="sbody" style="margin-top:-9%;position:relative">' +
      '<div class="card" style="box-shadow:0 10px 20px -14px rgba(0,0,0,.4)"><div class="row" style="justify-content:space-between"><span class="row" style="gap:.5em;font-weight:700;font-size:.84em"><span class="gi">' + I.scale + '</span>Today’s weighings</span><span class="pill"><i></i>Connected</span></div>' +
      '<div class="stat2"><span><small>ENTRIES</small><b class="hC">' + t.c + '</b></span><span><small>NET WEIGHT (KG)</small><b class="hN">' + t.n + '</b></span></div></div>' +
      '<div class="big"><span class="ic">' + I.scale + '</span><span style="flex:1"><b>Log Weighing</b><small>Select trader, grain, load &amp; empty weight</small></span>' + I.arrow + '</div>' +
      '<div class="tiles"><div class="tile"><i style="background:#D98A3A">' + I.user + '</i>Add Trader</div><div class="tile"><i style="background:#A83B3B">' + I.bars + '</i>Reports</div></div>' +
      '<div class="sec-t">Recent weighings</div><div class="lst hList">' + DATA.slice(0, 4).map(function (r) { return li(r); }).join('') + '</div></div>';
  }
  function scrLog(interactive) {
    var opts = '<option value="">Select Trader</option><option>Kevin</option><option>David</option><option>John</option>';
    return head('Log Weighing', 'Load &amp; empty in one entry', true, true) + '<div class="sbody">' + live() +
      '<div class="card" style="display:flex;flex-direction:column;gap:.55em">' +
      '<div class="row"><span class="fld">' + I.user + (interactive ? '<select class="lgT" aria-label="Trader">' + opts + '</select>' : '<b style="font-weight:500;color:#5E6A5B">Select Trader</b>') + '</span><button class="newb" tabindex="-1">+ New</button></div>' +
      '<div class="row"><span class="fld">' + I.basket + (interactive ? '<input class="lgG" placeholder="Grain Name" aria-label="Grain name" maxlength="14">' : 'Grain Name') + '</span></div>' +
      '<div class="row"><span class="fld">' + I.box + '<b class="lgL" style="font-weight:500;color:#5E6A5B">Load Weight</b></span><button class="cap lgCL"' + (interactive ? '' : ' tabindex="-1"') + '>' + I.scale + 'Capture</button></div>' +
      '<div class="row"><span class="fld">' + I.truck + '<b class="lgE" style="font-weight:500;color:#5E6A5B">Empty Weight</b></span><button class="cap lgCE"' + (interactive ? '' : ' tabindex="-1"') + '>' + I.scale + 'Capture</button></div>' +
      '<div class="net lgN"><span>Net Weight</span><b>- -</b></div></div>' +
      (interactive ? '<button class="save lgS" disabled>Save Weighing</button>' : '<button class="save" tabindex="-1">Save Weighing</button>') + '</div>';
  }
  function scrRep() {
    return head('Reports', 'Day, week &amp; month summaries', true, false) + '<div class="sbody">' +
      '<div class="tabs3"><span>Day</span><span>Week</span><span>Month</span></div>' +
      '<div class="rep"><div class="hd"><span class="ar">' + I.back + '</span><span>Daily Report<b>Tue, 13 Oct, 2026</b></span><span class="ar off">' + I.arrow + '</span></div><div class="kp"><div><small>Entries</small><b>5</b></div><div><small>Total net weight</small><b>48.015 kg</b></div></div></div>' +
      '<div class="sec-t">Grain-wise total</div><div class="gw"><div><span>Rice</span><small>2 entries</small>22.845 kg</div><div><span>Ragi</span><small>1 entry</small>13.91 kg</div><div><span>Wheat</span><small>1 entry</small>8.095 kg</div><div><span>Jowar</span><small>1 entry</small>3.165 kg</div></div>' +
      '<div class="expbar"><span>' + I.dl + 'Export PDF</span><span>' + I.share + 'Share PDF</span></div></div>';
  }
  function scrSet() {
    return head('Scale Settings', 'Connect your weighing indicator', true, false) + '<div class="sbody">' +
      '<div class="live"><span class="c" style="position:static"><i></i>Connected · HC-05</span><div class="v"><span class="liveV">0.380</span><small>kg</small></div><div class="st liveS ok">stable</div></div>' +
      '<div class="card"><div class="lbl">Connection Type</div><div class="seg3"><button class="on" tabindex="-1">Bluetooth</button><button tabindex="-1">USB</button><button tabindex="-1">Serial</button></div><div class="lbl" style="margin-top:.9em">Scale Device</div><div class="dev">' + I.scale + '<span><b>HC-05</b><small>08:23:AC:0C:8C:09</small></span></div><div class="disc">Disconnect</div></div>' +
      '<div class="lnk"><i style="background:#2D4A2C">' + I.key + '</i>Manage license<em>' + I.arrow + '</em></div>' +
      '<div class="lnk"><i style="background:#3D6386">' + I.cloud + '</i>Google Drive backup<em>' + I.arrow + '</em></div></div>';
  }
  $('#scrHome').innerHTML = scrHome();
  $('#scrLog').innerHTML = scrLog(true);
  $('#scrRep').innerHTML = scrRep();
  $('#stS').innerHTML = scrSet();
  $('#stL').innerHTML = scrLog(false);
  $('#stR').innerHTML = scrRep();
  $('#baLog').innerHTML = scrLog(false);

  /* ───────── live scale simulation ───────── */
  var target = 0.425, x = 0.425, v = 0, stable = true, lastShown = '';
  var PRESETS = [[13.49, 7.615], [29.435, 21.34], [22.25, 8.34], [31.87, 14.9], [18.62, 6.48]], pi = 0, phase = 'load';
  function setTarget(t) { target = t; }
  function tickScale() {
    v = (v + (target - x) * 0.08) * 0.8; x += v;
    var noise = Math.abs(target - x) < 0.01 ? 0 : (Math.random() - 0.5) * 0.02;
    stable = Math.abs(target - x) < 0.0008 && Math.abs(v) < 0.0008; if (stable) x = target;
    var s = Math.max(0, x + noise).toFixed(3);
    if (s !== lastShown) { lastShown = s; $$('.liveV').forEach(function (e) { if (!e.closest('#stS')) e.textContent = s; }); }
    $$('.liveS').forEach(function (e) { if (e.closest('#stS')) return; e.textContent = stable ? 'stable' : 'weighing…'; e.classList.toggle('ok', stable); });
  }
  setInterval(tickScale, 50);
  // idle demo: put a load on the scale after a moment
  setTimeout(function () { setTarget(PRESETS[0][0]); }, 2600);

  var log = $('#scrLog'), cap = { l: null, e: null };
  function lgUpd() {
    var tr = $('.lgT', log).value, gr = $('.lgG', log).value.trim();
    $('.lgS', log).disabled = !(tr && gr && cap.l != null && cap.e != null);
  }
  $('.lgCL', log).addEventListener('click', function () {
    cap.l = Math.max(0, x); var b = $('.lgL', log); b.textContent = cap.l.toFixed(3) + ' kg'; b.style.color = '#1B2A19'; b.style.fontWeight = '700'; this.classList.add('done');
    setTarget(PRESETS[pi][1]); phase = 'empty'; calcNet(); lgUpd();
  });
  $('.lgCE', log).addEventListener('click', function () {
    cap.e = Math.max(0, x); var b = $('.lgE', log); b.textContent = cap.e.toFixed(3) + ' kg'; b.style.color = '#1B2A19'; b.style.fontWeight = '700'; this.classList.add('done');
    calcNet(); lgUpd();
  });
  function calcNet() {
    var n = $('.lgN', log), b = n.querySelector('b');
    if (cap.l != null && cap.e != null) { b.textContent = Math.max(0, cap.l - cap.e).toFixed(3) + ' kg'; n.classList.remove('pop'); void n.offsetWidth; n.classList.add('pop'); }
  }
  log.addEventListener('change', lgUpd); log.addEventListener('input', lgUpd);
  $('.lgS', log).addEventListener('click', function () {
    var tr = $('.lgT', log).value, gr = $('.lgG', log).value.trim(); gr = gr.charAt(0).toUpperCase() + gr.slice(1);
    var now = new Date(), at = ((now.getHours() % 12) || 12) + ':' + ('0' + now.getMinutes()).slice(-2) + (now.getHours() < 12 ? ' am' : ' pm');
    var r = { t: tr, g: gr, l: cap.l, e: cap.e, at: at }; DATA.unshift(r);
    var hl = $('#scrHome .hList'); hl.insertAdjacentHTML('afterbegin', li(r, true)); var items = $$('.li', hl); if (items.length > 4) items[items.length - 1].remove();
    var t = totals(); $('#scrHome .hC').textContent = t.c; $('#scrHome .hN').textContent = t.n;
    // reset
    cap = { l: null, e: null }; $('.lgG', log).value = ''; $('.lgT', log).value = '';
    [['.lgL', 'Load Weight'], ['.lgE', 'Empty Weight']].forEach(function (p) { var b = $(p[0], log); b.textContent = p[1]; b.style.color = '#5E6A5B'; b.style.fontWeight = '500'; });
    $$('.cap', log).forEach(function (c) { c.classList.remove('done'); }); $('.lgN b', log).textContent = '- -'; lgUpd();
    pi = (pi + 1) % PRESETS.length; setTarget(0); setTimeout(function () { setTarget(PRESETS[pi][0]); }, 1400);
    say('Saved — ' + tr + ' · ' + gr + ' added to today’s weighings');
  });

  /* CluckScale crates fill in turn */
  (function () {
    var cr = [6.35, 5.9, 6.12, 6.48, 5.76], k = 0, lv = $('.liveV2'), ct = $('.ctot');
    setInterval(function () {
      if (k < cr.length) { $('.crate' + (k + 1)).textContent = cr[k].toFixed(3) + ' kg'; k++; lv.textContent = (cr[k] || 0).toFixed(3); ct.textContent = cr.slice(0, k).reduce(function (a, b) { return a + b; }, 0).toFixed(3) + ' kg'; }
      else { k = 0; [1, 2, 3, 4, 5].forEach(function (i) { $('.crate' + i).textContent = '— kg'; }); lv.textContent = cr[0].toFixed(3); ct.textContent = '0.000 kg'; }
    }, 1800);
  })();

  /* ───────── steps ───────── */
  var steps = $$('.step'), scrs = [$('#stS'), $('#stL'), $('#stR')], cur = 0, stT, DUR = 5200;
  function go(i, user) {
    cur = i; steps.forEach(function (s, j) { s.classList.toggle('on', j === i); s.setAttribute('aria-selected', j === i); s.style.setProperty('--dur', DUR + 'ms'); });
    scrs.forEach(function (s, j) { s.classList.toggle('on', j === i); });
    clearTimeout(stT); if (!reduce) stT = setTimeout(function () { go((cur + 1) % 3); }, user ? DUR * 2 : DUR);
  }
  steps.forEach(function (s, i) { s.addEventListener('click', function () { go(i, true); }); });
  var stepIO = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { go(cur); } else clearTimeout(stT); }); }, { threshold: .3 });
  stepIO.observe($('.stepwrap'));

  /* ───────── split headings + reveal ───────── */
  $$('.split').forEach(function (h) {
    var i = 0;
    (function walk(n) {
      Array.prototype.slice.call(n.childNodes).forEach(function (c) {
        if (c.nodeType === 3) {
          var f = d.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach(function (w) {
            if (!w) return;
            if (/^\s+$/.test(w)) { f.appendChild(d.createTextNode(w)); return; }
            var o = d.createElement('span'), s = d.createElement('span'); o.className = 'wd'; s.style.setProperty('--i', i++); s.textContent = w; o.appendChild(s); f.appendChild(o);
          });
          c.parentNode.replaceChild(f, c);
        } else if (c.nodeType === 1) walk(c);
      });
    })(h);
  });
  root.classList.add('js');
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -6% 0px', threshold: .05 });
  $$('.split, .eyebrow, [data-rv], [data-io], .ag-stage').forEach(function (el) { if (reduce) el.classList.add('is-in'); else io.observe(el); });

  /* nav + progress */
  var nav = $('#nav'), bar = $('.progress'), hero = $('#top'), tk = false;
  function onScroll() { if (tk) return; tk = true; requestAnimationFrame(function () { tk = false; var y = scrollY, h = root.scrollHeight - innerHeight; nav.classList.toggle('light', y > hero.offsetHeight - 80); bar.style.transform = 'scaleX(' + (h > 0 ? y / h : 0).toFixed(4) + ')'; }); }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* toast */
  var toast = d.createElement('div'); toast.setAttribute('role', 'status'); toast.style.cssText = 'position:fixed;left:50%;bottom:28px;z-index:230;transform:translate(-50%,calc(100% + 48px));visibility:hidden;padding:14px 20px;border-radius:999px;background:#1B2A19;color:#fff;font:600 14px Plus Jakarta Sans,Inter,sans-serif;box-shadow:0 20px 40px -16px rgba(0,0,0,.6);transition:transform .6s cubic-bezier(.3,1.4,.5,1),visibility 0s .6s'; d.body.appendChild(toast);
  var tt; function say(t) { toast.textContent = t; toast.style.visibility = 'visible'; toast.style.transition = 'transform .6s cubic-bezier(.3,1.4,.5,1)'; toast.style.transform = 'translate(-50%,0)'; clearTimeout(tt); tt = setTimeout(function () { toast.style.transition = 'transform .6s cubic-bezier(.3,1.4,.5,1),visibility 0s .6s'; toast.style.transform = 'translate(-50%,calc(100% + 48px))'; toast.style.visibility = 'hidden'; }, 2600); }

  /* poster lightbox */
  var posters = $$('.poster'), lb = $('#lb'), lbImg = $('#lbImg'), lbD = $('#lbD'), li0 = 0, lastFocus;
  var NAMES = ['agriweigh-overview.webp', 'agriweigh-3-steps.webp', 'agriweigh-before-after.webp'];
  function lbShow(i) { li0 = (i + posters.length) % posters.length; var im = posters[li0].querySelector('img'); lbImg.src = im.src; lbImg.alt = im.alt; lbD.href = im.src; lbD.setAttribute('download', NAMES[li0]); }
  posters.forEach(function (p, i) { p.addEventListener('click', function () { lastFocus = p; lbShow(i); lb.classList.add('on'); $('#lbX').focus(); }); });
  function lbClose() { lb.classList.remove('on'); if (lastFocus) lastFocus.focus(); }
  $('#lbX').addEventListener('click', lbClose); $('#lbP').addEventListener('click', function () { lbShow(li0 - 1); }); $('#lbN').addEventListener('click', function () { lbShow(li0 + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) lbClose(); });
  d.addEventListener('keydown', function (e) { if (!lb.classList.contains('on')) return; if (e.key === 'Escape') lbClose(); if (e.key === 'ArrowLeft') lbShow(li0 - 1); if (e.key === 'ArrowRight') lbShow(li0 + 1); });

  if (reduce || !fine) return;
  /* magnetic, cursor label, spotlights */
  var cr = $('.cursor'), mag = null, tx = -200, ty = -200, cx = -200, cy = -200;
  d.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse') return; tx = e.clientX; ty = e.clientY;
    var t = e.target.closest ? e.target : null, m = t && t.closest('.btn');
    if (mag && mag !== m) { mag.style.translate = ''; mag = null; }
    if (m) { var r = m.getBoundingClientRect(); m.style.translate = ((e.clientX - r.left - r.width / 2) * .22).toFixed(1) + 'px ' + ((e.clientY - r.top - r.height / 2) * .3).toFixed(1) + 'px'; mag = m; }
    var lb2 = t && !m && t.closest('[data-label]'), lab = lb2 ? lb2.getAttribute('data-label') : '';
    if (lab) cr.setAttribute('data-label', lab); cr.classList.toggle('big', !!lab && !lb.classList.contains('on'));
    var ac = t && t.closest('.appc'); if (ac) { var ar = ac.getBoundingClientRect(); ac.style.setProperty('--mx', (e.clientX - ar.left) + 'px'); ac.style.setProperty('--my', (e.clientY - ar.top) + 'px'); }
    if (t && hero.contains(t)) { var hr = hero.getBoundingClientRect(); hero.style.setProperty('--hx', ((e.clientX - hr.left) / hr.width * 100).toFixed(1) + '%'); hero.style.setProperty('--hy', ((e.clientY - hr.top) / hr.height * 100).toFixed(1) + '%'); }
  }, { passive: true });
  d.addEventListener('pointerleave', function () { cr.classList.remove('big'); });
  (function loop() { cx += (tx - cx) * .2; cy += (ty - cy) * .2; cr.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0)'; requestAnimationFrame(loop); })();
}
