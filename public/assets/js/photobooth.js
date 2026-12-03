/* ============================================================
   photobooth.js — Photo booth live cam yang memakai template SVG
   Template: kolase 567 x 850.5, 6 frame polaroid miring

   Cara kerja:
   1. SVG template di-fetch lalu dimasukkan inline ke halaman.
   2. 6 <image> placeholder di SVG diganti foto hasil kamera.
   3. Tombol simpan mengubah SVG yang sudah terisi menjadi PNG.
   ============================================================ */
(function () {
  'use strict';

  const TEMPLATE_URL = '/assets/template/template-collage.svg';
  const EXPORT_W = 1134, EXPORT_H = 1701;          // rasio 567 : 850.5

  const XLINK = 'http://www.w3.org/1999/xlink';
  // Tiap <image> di SVG berukuran 1438x560 lalu di-crop (clip) oleh template,
  // hanya bagian x=414..1006 yang terlihat (sudah diukur dari file kamu).
  // JANGAN ubah x/y/width/height <image>, biar rotasi & crop template tetap utuh.
  const IMG_W = 1438, IMG_H = 560;
  const WIN = { x: 414, w: 592 };                 // jendela yang terlihat
  const WIN_RATIO = WIN.w / IMG_H;
  // 6 <image> di SVG, urutan di file TIDAK sama dengan urutan di layar.
  // Urutan foto di bawah ini dari atas -> bawah di kolase (sudah diukur).
  const VISIBLE_ORDER = [3, 0, 4, 1, 5, 2];

  const FILTERS = {
    none: 'none',
    warm: 'sepia(0.3) saturate(1.3) brightness(1.05)',
    fade: 'contrast(0.85) brightness(1.1) saturate(0.8)',
    noir: 'grayscale(1) contrast(1.1)',
    pink: 'saturate(1.5) hue-rotate(-15deg) brightness(1.08)'
  };

  const PLACEHOLDER = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="4" height="4"><rect width="4" height="4" fill="#e9dcd6"/></svg>'
  );

  const CSS = `
  .pb{max-width:480px;margin:0 auto;padding:2.75rem 0}
  .pb-head{padding:0 1.5rem;margin-bottom:1.2rem}
  .pb-eyebrow{font-size:.63rem;letter-spacing:.22em;text-transform:uppercase;color:var(--p2,#f06292);margin-bottom:.5rem;display:flex;align-items:center;gap:.8rem}
  .pb-eyebrow::after{content:'';flex:1;height:1px;background:linear-gradient(90deg,var(--border,rgba(240,98,146,.15)),transparent)}
  .pb-heading{font-family:'Cormorant Garamond',serif;font-size:1.8rem;font-weight:300;font-style:italic;color:var(--text,#2d1020);line-height:1.3}
  .pb-cam{position:relative;margin:0 1.5rem;border-radius:18px;overflow:hidden;background:#111;aspect-ratio:579/560;border:3px solid #c9a86c;box-shadow:0 10px 30px rgba(108,22,32,.25)}
  .pb-cam video{width:100%;height:100%;object-fit:cover;transform:scaleX(-1);display:block}
  .pb-overlay{position:absolute;inset:0;display:none;align-items:center;justify-content:center;background:rgba(108,22,32,.25)}
  .pb-overlay.show{display:flex}
  .pb-count span{display:inline-block;font-family:'Cormorant Garamond',serif;font-size:7rem;font-weight:300;color:#fff;text-shadow:0 0 40px rgba(240,98,146,.9);animation:pbPop .55s ease-out}
  @keyframes pbPop{0%{transform:scale(1.5);opacity:0}100%{transform:scale(1);opacity:1}}
  .pb-flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;transition:opacity .07s}
  .pb-flash.on{opacity:1}
  .pb-controls{padding:1.2rem 1.5rem 0;display:flex;flex-direction:column;gap:.8rem}
  .pb-filters{display:flex;gap:.5rem;overflow-x:auto;scrollbar-width:none}
  .pb-filters::-webkit-scrollbar{display:none}
  .pb-filter{flex-shrink:0;background:var(--surface,#fff);border:1.5px solid var(--border,rgba(240,98,146,.15));border-radius:100px;color:var(--text-m,#a06080);font-family:'DM Sans',sans-serif;font-size:.68rem;letter-spacing:.08em;text-transform:uppercase;padding:.45rem .9rem;cursor:pointer}
  .pb-filter.active{border-color:var(--p2,#f06292);color:var(--p2,#f06292);background:rgba(240,98,146,.06)}
  .pb-status{background:#fff;border:1.5px solid var(--border,rgba(240,98,146,.15));border-radius:12px;padding:.7rem 1rem;text-align:center;font-size:.78rem;color:var(--text-m,#a06080);min-height:2.6rem;display:flex;align-items:center;justify-content:center}
  .pb-shutter-row{display:flex;justify-content:center}
  .pb-shutter{width:72px;height:72px;border-radius:50%;border:none;cursor:pointer;background:linear-gradient(135deg,#f9a8c9,#f06292,#e91e8c);box-shadow:0 0 0 6px rgba(249,168,201,.2),0 0 0 12px rgba(249,168,201,.1),0 8px 24px rgba(233,30,140,.35);display:flex;align-items:center;justify-content:center;transition:transform .15s}
  .pb-shutter i{width:56px;height:56px;border-radius:50%;background:linear-gradient(135deg,#f8b4c8,#f06292);border:2.5px solid rgba(255,255,255,.45)}
  .pb-shutter:active{transform:scale(.91)}
  .pb-shutter:disabled{opacity:.4}
  .pb-actions{display:none;gap:.6rem}
  .pb-actions.show{display:flex}
  .pb-retake{flex:1;background:transparent;border:1.5px solid var(--border,rgba(240,98,146,.15));border-radius:100px;color:var(--text-m,#a06080);font-family:'DM Sans',sans-serif;font-size:.73rem;letter-spacing:.1em;text-transform:uppercase;padding:.85rem 1rem;cursor:pointer}
  .pb-save{flex:2;background:linear-gradient(135deg,#f9a8c9,#f06292,#e91e8c);border:none;border-radius:100px;color:#fff;font-family:'DM Sans',sans-serif;font-size:.73rem;font-weight:500;letter-spacing:.1em;text-transform:uppercase;padding:.85rem 1rem;cursor:pointer;box-shadow:0 6px 20px rgba(233,30,140,.3)}
  .pb-collage{margin:1.5rem 1.5rem 0;border-radius:6px;overflow:hidden;line-height:0;background:#6c1620;box-shadow:0 12px 40px rgba(108,22,32,.35);min-height:200px}
  .pb-collage svg{width:100%;height:auto;display:block}
  `;

  const HTML = `
    <div class="pb-head">
      <div class="pb-eyebrow">Photo Booth 🩷</div>
      <div class="pb-heading">Ambil 6 foto,<br>jadi kolase birthday cantik.</div>
    </div>
    <div class="pb-cam">
      <video id="pb-video" playsinline autoplay muted></video>
      <div class="pb-overlay" id="pb-overlay"><div class="pb-count" id="pb-count"></div></div>
      <div class="pb-flash" id="pb-flash"></div>
    </div>
    <div class="pb-controls">
      <div class="pb-filters" id="pb-filters">
        <button class="pb-filter active" data-filter="none">Original</button>
        <button class="pb-filter" data-filter="warm">Warm</button>
        <button class="pb-filter" data-filter="fade">Fade</button>
        <button class="pb-filter" data-filter="noir">Noir</button>
        <button class="pb-filter" data-filter="pink">Pink</button>
      </div>
      <div class="pb-status" id="pb-status">Menyiapkan kamera & template...</div>
      <div class="pb-shutter-row"><button class="pb-shutter" id="pb-shutter" disabled><i></i></button></div>
      <div class="pb-actions" id="pb-actions">
        <button class="pb-retake" id="pb-retake">Ulangi</button>
        <button class="pb-save" id="pb-save">Simpan kolase 🩷</button>
      </div>
    </div>
    <div class="pb-collage" id="pb-collage"></div>
  `;

  let root, video, overlay, count, flashEl, statusEl, shutter, actions, collage;
  let stream = null, svgEl = null, slots = [], hidden = [], filter = 'none', shooting = false;

  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const status = t => { statusEl.textContent = t; };

  function setHref(img, url) {
    img.setAttributeNS(XLINK, 'xlink:href', url);
    img.setAttribute('href', url);
  }

  /* ---------- template ---------- */
  async function loadTemplate() {
    const res = await fetch(encodeURI(TEMPLATE_URL));
    if (!res.ok) throw new Error('Template tidak ditemukan: ' + TEMPLATE_URL);
    const doc = new DOMParser().parseFromString(await res.text(), 'image/svg+xml');
    const svg = doc.documentElement;
    svg.removeAttribute('width');
    svg.removeAttribute('height');

    // kosongkan foto contoh (pemandangan) -> placeholder polos
    const all = Array.from(svg.querySelectorAll('image'));
    all.forEach(img => {
      img.setAttribute('preserveAspectRatio', 'none');
      setHref(img, PLACEHOLDER);
    });

    collage.innerHTML = '';
    svgEl = document.importNode(svg, true);
    collage.appendChild(svgEl);

    const imgs = Array.from(svgEl.querySelectorAll('image'));
    if (imgs.length < 6) console.warn('Jumlah <image> di SVG bukan 6, cek VISIBLE_ORDER');
    slots = VISIBLE_ORDER.map(i => imgs[i]).filter(Boolean);
    hidden = imgs.filter(x => !slots.includes(x));   // slot di luar kanvas
  }

  /* ---------- kamera ---------- */
  async function startCamera() {
    stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 960 } },
      audio: false
    });
    video.srcObject = stream;
    await video.play().catch(() => {});
  }

  function capture() {
    const vw = video.videoWidth, vh = video.videoHeight;
    let sw = vw, sh = vw / WIN_RATIO;                  // crop tengah sesuai rasio jendela
    if (sh > vh) { sh = vh; sw = vh * WIN_RATIO; }
    const sx = (vw - sw) / 2, sy = (vh - sh) / 2;

    // Kanvas 1438x560 = ukuran <image> asli di SVG. Foto ditaruh persis di
    // jendela yang terlihat (x 414..1006); sisanya disembunyikan oleh clip SVG.
    const c = document.createElement('canvas');
    c.width = IMG_W; c.height = IMG_H;
    const ctx = c.getContext('2d');
    if (filter !== 'none' && 'filter' in ctx) ctx.filter = FILTERS[filter];
    const PAD = 4;                                     // lebihkan sedikit biar tak ada celah di tepi
    ctx.save();
    ctx.translate(WIN.x + WIN.w + PAD, 0); ctx.scale(-1, 1);   // mirror seperti preview
    ctx.drawImage(video, sx, sy, sw, sh, 0, 0, WIN.w + PAD * 2, IMG_H);
    ctx.restore();
    return c.toDataURL('image/jpeg', 0.9);
  }

  async function countdown(n) {
    overlay.classList.add('show');
    for (let i = n; i > 0; i--) { count.innerHTML = '<span>' + i + '</span>'; await sleep(900); }
    overlay.classList.remove('show');
  }

  function doFlash() {
    flashEl.classList.add('on');
    setTimeout(() => flashEl.classList.remove('on'), 160);
  }

  function resetSlots() { slots.concat(hidden).forEach(s => setHref(s, PLACEHOLDER)); }

  async function startBooth() {
    if (shooting || !slots.length) return;
    if (!video.videoWidth) { status('Kamera belum siap, tunggu sebentar...'); return; }
    shooting = true;
    shutter.disabled = true;
    actions.classList.remove('show');
    resetSlots();

    for (let i = 0; i < slots.length; i++) {
      status('Foto ' + (i + 1) + ' dari ' + slots.length + ' — siap-siap 🩷');
      await countdown(3);
      doFlash();
      setHref(slots[i], capture());
      await sleep(700);
    }

    shooting = false;
    shutter.disabled = false;
    status('Kolase jadi! 🩷');
    actions.classList.add('show');
    collage.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  /* ---------- simpan PNG ---------- */
  function save() {
    if (!svgEl) return;
    const clone = svgEl.cloneNode(true);
    clone.setAttribute('width', EXPORT_W);
    clone.setAttribute('height', EXPORT_H);
    const xml = new XMLSerializer().serializeToString(clone);
    const url = URL.createObjectURL(new Blob([xml], { type: 'image/svg+xml;charset=utf-8' }));
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = EXPORT_W; c.height = EXPORT_H;
      c.getContext('2d').drawImage(img, 0, 0, EXPORT_W, EXPORT_H);
      URL.revokeObjectURL(url);
      const a = document.createElement('a');
      a.download = 'photobooth-ipah.png';
      a.href = c.toDataURL('image/png');
      a.click();
    };
    img.onerror = () => status('Gagal membuat gambar, coba lagi.');
    img.src = url;
  }

  /* ---------- init ---------- */
  async function init() {
    root = document.getElementById('photobooth-root');
    if (!root || root.dataset.ready) return;
    root.dataset.ready = '1';

    const st = document.createElement('style');
    st.textContent = CSS;
    document.head.appendChild(st);
    root.classList.add('pb');
    root.innerHTML = HTML;

    video = root.querySelector('#pb-video');
    overlay = root.querySelector('#pb-overlay');
    count = root.querySelector('#pb-count');
    flashEl = root.querySelector('#pb-flash');
    statusEl = root.querySelector('#pb-status');
    shutter = root.querySelector('#pb-shutter');
    actions = root.querySelector('#pb-actions');
    collage = root.querySelector('#pb-collage');

    root.querySelector('#pb-filters').addEventListener('click', e => {
      const b = e.target.closest('.pb-filter'); if (!b) return;
      filter = b.dataset.filter;
      video.style.filter = FILTERS[filter];
      root.querySelectorAll('.pb-filter').forEach(x => x.classList.toggle('active', x === b));
    });
    shutter.addEventListener('click', startBooth);
    root.querySelector('#pb-retake').addEventListener('click', () => {
      resetSlots(); actions.classList.remove('show'); status('Tekan tombol untuk mulai 🩷');
    });
    root.querySelector('#pb-save').addEventListener('click', save);

    try { await loadTemplate(); }
    catch (e) { status('Template gagal dimuat. Pastikan SVG ada di ' + TEMPLATE_URL + ' dan web dijalankan lewat server.'); console.error(e); return; }

    try { await startCamera(); }
    catch (e) { status('Izinkan akses kamera (harus HTTPS atau localhost).'); console.error(e); return; }

    shutter.disabled = false;
    status('Tekan tombol untuk mulai (' + slots.length + ' foto) 🩷');
  }

  window.PhotoBooth = { init };
})();
