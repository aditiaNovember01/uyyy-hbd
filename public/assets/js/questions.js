/* ============================================================
   questions.js — 4 pertanyaan sebelum halaman utama
============================================================ */
(function () {
    'use strict';

    /* Progress bar saat user mengetik */
    document.querySelectorAll('.q-input, .q-textarea').forEach(el => {
        el.addEventListener('input', () => {
            const ids    = ['q1', 'q2', 'q3', 'q4'];
            const filled = ids.filter(id => document.getElementById(id).value.trim()).length;
            document.getElementById('q-fill').style.width = (filled / ids.length * 100) + '%';
        });
    });

    /* Submit → simpan jawaban, tampilkan halaman utama */
    window.goToMain = function () {
        window.S = window.S || {};
        window.S.answers = {
            q1: document.getElementById('q1').value.trim() || 'bahagia',
            q2: document.getElementById('q2').value.trim() || 'semoga segalanya lebih baik.',
            q3: document.getElementById('q3').value.trim() || '',
            q4: document.getElementById('q4').value.trim() || '',
        };

        window.slideOut('s-questions', () => {
            document.getElementById('s-questions').style.display = 'none';
            document.getElementById('main').classList.add('show');
            if (window.initMain) window.initMain();
        });
    };
})();
