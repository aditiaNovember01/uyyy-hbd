/* ============================================================
   gate.js — Screen "Ipah sayang Adit, gak?"
   Tombol "engga" kabur saat didekati / diklik.
============================================================ */
(function () {
    'use strict';

    const noBtn        = document.getElementById('gate-no-btn');
    let   noEscapeCount = 0;

    /* ── Tombol "iya" → ke pertanyaan ── */
    window.gateYes = function () {
        if (noBtn) {
            noBtn.removeEventListener('mousemove',   _runAway);
            noBtn.removeEventListener('touchstart',  _runAwayTouch);
        }
        window.slideOut('s-gate', () => window.slideIn('s-questions'));
    };

    /* ── Posisikan "engga" di tengah bawah ── */
    function _initPos() {
        if (!noBtn) return;
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const bw = noBtn.offsetWidth || 110;
        noBtn.style.transition = 'none';
        noBtn.style.left = ((vw / 2) - (bw / 2)) + 'px';
        noBtn.style.top  = (vh * 0.72) + 'px';
    }

    function _runAway(e)       { _move(e.clientX, e.clientY); }
    function _runAwayTouch(e)  { e.preventDefault(); _move(e.touches[0].clientX, e.touches[0].clientY); }

    function _move(cx, cy) {
        if (!noBtn) return;
        noEscapeCount++;
        const vw = window.innerWidth,  vh = window.innerHeight;
        const bw = noBtn.offsetWidth  || 110;
        const bh = noBtn.offsetHeight || 44;
        const curX = parseFloat(noBtn.style.left) || vw / 2;
        const curY = parseFloat(noBtn.style.top)  || vh * 0.72;
        let dx = curX - cx, dy = curY - cy;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        const push = Math.min(200, 4000 / dist);
        dx = (dx / dist) * push + (Math.random() - 0.5) * 60;
        dy = (dy / dist) * push + (Math.random() - 0.5) * 60;
        const nx = Math.max(8, Math.min(vw - bw - 8, curX + dx));
        const ny = Math.max(8, Math.min(vh - bh - 8, curY + dy));
        noBtn.style.transition = 'left .18s ease, top .18s ease';
        noBtn.style.left = nx + 'px';
        noBtn.style.top  = ny + 'px';
        const labels = ['engga 🏃', 'mau lari~', 'aduh!', 'ga bisa!', 'hehe~', 'kabur dulu 🩷'];
        noBtn.textContent = labels[noEscapeCount % labels.length];
    }

    /* ── Event listeners ── */
    window.addEventListener('resize', () => {
        const g = document.getElementById('s-gate');
        if (g && !g.classList.contains('gone')) _initPos();
    });

    if (noBtn) {
        noBtn.addEventListener('mousemove',  _runAway);
        noBtn.addEventListener('touchstart', _runAwayTouch, { passive: false });
        noBtn.addEventListener('click', e => {
            e.preventDefault();
            const r = noBtn.getBoundingClientRect();
            _move(r.left + r.width / 2, r.top + r.height / 2);
        });
    }

    /* Dipanggil dari music.js setelah gate ditampilkan */
    window.gateInit = _initPos;
})();
