/* ============================================================
   ig-card.js — Kartu Instagram 1:1 (1080x1080 editorial card)
   Mendukung ganti foto & tema Pink / Cream / Dark.
============================================================ */
(function () {
    'use strict';

    let _style = 'pink';
    let _photo = '/assets/images/WhatsApp Image 2026-12-02 at 21.58.15.jpeg';

    const STYLES = {
        pink: {
            bgTop: '#fff3f7', bgBot: '#fbd7e5',
            card: '#ffffff', frameBorder: 'rgba(240,98,146,0.32)',
            glow1: 'rgba(249,168,201,0.45)', glow2: 'rgba(240,98,146,0.18)',
            text: '#2d1020', sub: '#7a3b58',
            accent: '#e91e8c', pillBg: 'rgba(240,98,146,0.1)', line: 'rgba(240,98,146,0.25)',
        },
        cream: {
            bgTop: '#fffaf4', bgBot: '#f4e2cf',
            card: '#fffdf9', frameBorder: 'rgba(196,126,90,0.34)',
            glow1: 'rgba(232,196,168,0.5)', glow2: 'rgba(212,149,106,0.2)',
            text: '#2d1810', sub: '#7b523d',
            accent: '#b86b46', pillBg: 'rgba(196,126,90,0.12)', line: 'rgba(196,126,90,0.26)',
        },
        dark: {
            bgTop: '#1d0713', bgBot: '#3b1025',
            card: '#2a0c1b', frameBorder: 'rgba(249,168,201,0.3)',
            glow1: 'rgba(233,30,140,0.22)', glow2: 'rgba(249,168,201,0.14)',
            text: '#fff2f7', sub: 'rgba(255,228,238,0.78)',
            accent: '#f9a8c9', pillBg: 'rgba(249,168,201,0.14)', line: 'rgba(249,168,201,0.24)',
        },
    };

    window.setIgS = function (style, btn) {
        _style = style;
        document.querySelectorAll('.ig-s-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderIG();
    };

    window.setIgPhoto = function (src, btn) {
        _photo = src;
        document.querySelectorAll('.ig-photo-thumb').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderIG();
    };

    window.downloadIG = function () {
        const c = document.getElementById('ig-canvas');
        if (!c) return;
        const a = document.createElement('a');
        a.download = 'ig-ipah.png';
        a.href = c.toDataURL('image/png');
        a.click();
    };

    function _roundPath(ctx, x, y, w, h, r) {
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.arcTo(x + w, y, x + w, y + h, r);
        ctx.arcTo(x + w, y + h, x, y + h, r);
        ctx.arcTo(x, y + h, x, y, r);
        ctx.arcTo(x, y, x + w, y, r);
        ctx.closePath();
    }

    function renderIG() {
        const canvas = document.getElementById('ig-canvas');
        if (!canvas) return;
        const size = 1080;
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        const st = STYLES[_style] || STYLES.pink;

        const draw = () => {
            const bg = new Image();
            bg.crossOrigin = 'anonymous';
            bg.onload = () => _drawCard(ctx, size, st, bg);
            bg.onerror = () => _drawCard(ctx, size, st, null);
            bg.src = _photo;
        };
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);
        else draw();
    }

    function _drawCard(ctx, size, st, img) {
        const bg = ctx.createLinearGradient(0, 0, size, size);
        bg.addColorStop(0, st.bgTop);
        bg.addColorStop(1, st.bgBot);
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, size, size);

        const g1 = ctx.createRadialGradient(size * .85, size * .12, 10, size * .85, size * .12, size * .5);
        g1.addColorStop(0, st.glow1); g1.addColorStop(1, 'transparent');
        ctx.fillStyle = g1; ctx.fillRect(0, 0, size, size);

        const g2 = ctx.createRadialGradient(size * .12, size * .88, 10, size * .12, size * .88, size * .48);
        g2.addColorStop(0, st.glow2); g2.addColorStop(1, 'transparent');
        ctx.fillStyle = g2; ctx.fillRect(0, 0, size, size);

        ctx.save();
        _roundPath(ctx, 36, 36, size - 72, size - 72, 38);
        ctx.strokeStyle = st.frameBorder;
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.restore();

        ctx.fillStyle = st.accent;
        ctx.fillRect(80, 92, 48, 3);
        ctx.font = `500 24px 'DM Sans',sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('7 DESEMBER 2002', 144, 94);

        ctx.save();
        _roundPath(ctx, size - 260, 72, 180, 44, 22);
        ctx.fillStyle = st.pillBg; ctx.fill();
        ctx.strokeStyle = st.frameBorder; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.fillStyle = st.accent;
        ctx.font = `500 22px 'DM Sans',sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('24 TAHUN ♥', size - 170, 95);
        ctx.restore();

        const fx = 110, fy = 148, fw = size - 220, fh = 500, pad = 18;
        ctx.save();
        ctx.shadowColor = _style === 'dark' ? 'rgba(0,0,0,0.45)' : 'rgba(194,24,91,0.16)';
        ctx.shadowBlur = 44; ctx.shadowOffsetY = 18;
        _roundPath(ctx, fx, fy, fw, fh, 34);
        ctx.fillStyle = st.card; ctx.fill();
        ctx.restore();

        ctx.save();
        _roundPath(ctx, fx, fy, fw, fh, 34);
        ctx.strokeStyle = st.frameBorder; ctx.lineWidth = 2; ctx.stroke();
        ctx.restore();

        if (img) {
            const ix = fx + pad, iy = fy + pad, iw = fw - pad * 2, ih = fh - pad * 2;
            ctx.save();
            _roundPath(ctx, ix, iy, iw, ih, 24);
            ctx.clip();
            const ir = img.width / img.height, tr = iw / ih;
            let sx = 0, sy = 0, sw = img.width, sh = img.height;
            if (ir > tr) { sw = img.height * tr; sx = (img.width - sw) / 2; }
            else { sh = img.width / tr; sy = Math.max(0, (img.height - sh) * 0.18); }
            ctx.drawImage(img, sx, sy, sw, sh, ix, iy, iw, ih);
            const vig = ctx.createLinearGradient(0, iy + ih * 0.65, 0, iy + ih);
            vig.addColorStop(0, 'rgba(0,0,0,0)');
            vig.addColorStop(1, 'rgba(28,8,18,0.18)');
            ctx.fillStyle = vig; ctx.fillRect(ix, iy, iw, ih);
            ctx.restore();
        }

        ctx.textAlign = 'center';
        ctx.textBaseline = 'alphabetic';
        ctx.fillStyle = st.accent;
        ctx.font = `500 22px 'DM Sans',sans-serif`;
        ctx.fillText('HAPPY BIRTHDAY', size / 2, 718);

        ctx.fillStyle = st.text;
        ctx.font = `italic 400 84px 'Cormorant Garamond',Georgia,serif`;
        ctx.fillText('Ipah Cantik ♥', size / 2, 796);

        const ans = (window.S && window.S.answers && window.S.answers.q1) || '';
        const cap = ans ? `“hari ini aku merasa ${ans}”` : '“selamat ulang tahun, semoga selalu bahagia.”';
        ctx.fillStyle = st.sub;
        ctx.font = `italic 300 34px 'Cormorant Garamond',Georgia,serif`;
        _wrapCentered(ctx, cap, size / 2, 862, size - 200, 44);

        ctx.fillStyle = st.line;
        ctx.fillRect(96, 956, size - 192, 1.5);
        ctx.fillStyle = st.sub;
        ctx.font = `400 22px 'DM Sans',sans-serif`;
        ctx.textAlign = 'left';
        ctx.fillText('FOR IPAH · 07 · 12 · 2002', 96, 1000);
        ctx.textAlign = 'right';
        ctx.fillStyle = st.accent;
        ctx.fillText('WITH LOVE ♥', size - 96, 1000);
    }

    function _wrapCentered(ctx, text, cx, y, maxW, lh) {
        const words = text.split(' ');
        let line = '', lines = 0;
        words.forEach(w => {
            const test = line + (line ? ' ' : '') + w;
            if (ctx.measureText(test).width > maxW && line) {
                if (lines < 2) { ctx.fillText(line, cx, y); y += lh; lines++; }
                line = w;
            } else line = test;
        });
        if (lines < 2) ctx.fillText(line, cx, y);
    }

    window.renderIG = renderIG;
    window.addEventListener('resize', () => {
        if (document.getElementById('main')?.classList.contains('show')) renderIG();
    });
})();
