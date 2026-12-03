/* ============================================================
   music.js — Screen pertama: putar musik, lanjut ke gate
============================================================ */
(function () {
    'use strict';

    function _click() {
        if (window._musicPlaying) return;
        window._musicPlaying = true;

        const audio = document.getElementById('bg-audio');
        if (audio && audio.src) audio.play().catch(() => {});

        document.getElementById('vinyl').classList.add('spin');
        document.getElementById('tonearm').classList.add('play');
        document.getElementById('vinyl-play').classList.add('hide');
        document.getElementById('music-cta').classList.add('show');
    }

    /* musik → gate */
    window.goToQuestions = function () {
        window.slideOut('s-music', () => {
            window.slideIn('s-gate');
            setTimeout(() => { if (window.gateInit) window.gateInit(); }, 100);
        });
    };

    /* Attach ke vinyl — lebih reliable via JS */
    const wrap = document.getElementById('vinyl-wrap');
    if (wrap) {
        wrap.addEventListener('click', _click);
        wrap.addEventListener('touchend', e => { e.preventDefault(); _click(); }, { passive: false });
    }
})();
