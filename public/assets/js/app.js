/* ============================================================
   app.js — Inisialisasi utama & helper bersama
============================================================ */
(function () {
    'use strict';

    /* ── State global ── */
    window.S = {
        answers:      { q1: '', q2: '', q3: '', q4: '' },
        _musicPlaying: false,
    };
    window._musicPlaying = false; // alias untuk music.js

    /* ── Petals ── */
    function spawnPetals(id) {
        const wrap = document.getElementById(id);
        if (!wrap) return;
        const colors = ['#f9a8c9','#f8d7e3','#f06292','#fce4ec','#e91e8c','#f48fb1'];
        for (let i = 0; i < 22; i++) {
            const p = document.createElement('div');
            p.className = 'petal';
            p.style.cssText = [
                `left:${Math.random() * 100}vw`,
                `background:${colors[i % colors.length]}`,
                `animation-duration:${13 + Math.random() * 10}s`,
                `animation-delay:${Math.random() * 14}s`,
                `width:${7 + Math.random() * 7}px`,
                `height:${9 + Math.random() * 9}px`,
                `transform:rotate(${Math.random() * 360}deg)`,
            ].join(';');
            wrap.appendChild(p);
        }
    }
    spawnPetals('gate-petal-wrap');
    spawnPetals('petal-wrap');

    /* ── Screen transitions ── */
    window.slideOut = function (id, cb) {
        const el = document.getElementById(id);
        if (!el) return cb && cb();
        el.classList.add('out');
        setTimeout(() => { if (cb) cb(); }, 620);
    };

    window.slideIn = function (id) {
        const el = document.getElementById(id);
        if (!el) return;
        el.classList.remove('gone');
        requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('out')));
    };

    /* ── Init halaman utama (dipanggil oleh questions.js) ── */
    window.initMain = function () {
        const ans = window.S.answers;

        // hero answer pill
        const at = document.getElementById('answer-text');
        if (at) at.textContent = '"' + ans.q1 + '"';

        // doa di facts
        const fd = document.getElementById('f-doa');
        if (fd) fd.textContent = ans.q2 || '—';

        _calcAge();
        _updateCountdown();
        setInterval(_updateCountdown, 1000);
        _initReveal();

        // IG card
        if (window.renderIG) window.renderIG();

        // Photo booth
        if (window.PhotoBooth) window.PhotoBooth.init();
    };

    /* ── Hitung usia ── */
    function _calcAge() {
        const bday = new Date(2002, 11, 7);
        const now  = new Date();
        let age = now.getFullYear() - bday.getFullYear();
        if (now.getMonth() < 11 || (now.getMonth() === 11 && now.getDate() < 7)) age--;
        const el = document.getElementById('f-age');
        const dl = document.getElementById('f-days');
        if (el) el.textContent = age;
        if (dl) dl.textContent = Math.floor((now - bday) / 86400000).toLocaleString('id');
    }

    /* ── Countdown ── */
    function _updateCountdown() {
        const now   = new Date();
        const isBday = now.getMonth() === 11 && now.getDate() === 7;

        if (isBday) {
            const boxes = document.getElementById('cd-boxes');
            const today = document.getElementById('cd-today');
            const label = document.getElementById('cd-sec-label');
            const top   = document.getElementById('cd-top-label');
            if (boxes) boxes.style.display = 'none';
            if (today) today.style.display = 'block';
            if (label) label.textContent = 'Hari ini';
            if (top)   top.textContent   = 'hari ini adalah harimu';
            return;
        }

        let next = new Date(now.getFullYear(), 11, 7, 0, 0, 0);
        if (now > next) next = new Date(now.getFullYear() + 1, 11, 7, 0, 0, 0);
        const diff = next - now;

        const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = String(val).padStart(2, '0'); };
        set('cd-d', Math.floor(diff / 86400000));
        set('cd-h', Math.floor((diff % 86400000) / 3600000));
        set('cd-m', Math.floor((diff % 3600000)  / 60000));
        set('cd-s', Math.floor((diff % 60000)    / 1000));
    }

    /* ── Scroll reveal ── */
    function _initReveal() {
        const io = new IntersectionObserver(entries => {
            entries.forEach(e => {
                if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); }
            });
        }, { threshold: 0.1 });
        document.querySelectorAll('.reveal').forEach(el => io.observe(el));
    }
})();
