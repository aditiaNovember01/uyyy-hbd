<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
<title>For Ipah — 7 Desember</title>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/birthday.css?v={{ filemtime(public_path('css/birthday.css')) }}">
</head>
<body>

@php
    $musicFiles = glob(public_path('assets/music/*.{mp3,m4a,ogg,wav,MP3,M4A,OGG,WAV}'), GLOB_BRACE) ?: [];
    sort($musicFiles);
    $playlist = array_map(function ($path) {
        $file = basename($path);
        $name = preg_replace('/\s*\((?:Lyric Video|Official Video|Official Audio|Audio)\)/i', '', pathinfo($file, PATHINFO_FILENAME));
        return [
            'title' => trim($name),
            'src'   => '/assets/music/' . rawurlencode($file),
        ];
    }, $musicFiles);
@endphp

<audio id="bg-audio" preload="auto"></audio>

<div class="music-player" id="music-player" style="display:none">
    <div class="music-pill" id="music-pill">
        <button type="button" class="mp-toggle-drawer" onclick="toggleMusicDrawer()" aria-label="Buka playlist">
            <span class="music-pill-dot"></span>
            <span class="mp-pill-title" id="music-pill-label">{{ $playlist[0]['title'] ?? 'Playlist' }}</span>
            <span class="mp-pill-chev" id="mp-chev">▾</span>
        </button>
        <button type="button" class="mp-pill-power" id="mp-pill-power" onclick="toggleMusic()" aria-label="Matikan atau nyalakan musik">⏸</button>
    </div>

    <div class="music-drawer" id="music-drawer">
        <div class="mp-head">
            <div class="mp-now">Sedang diputar</div>
            <button type="button" class="mp-speed" id="mp-speed" onclick="cycleMusicSpeed()">1x</button>
        </div>
        <div class="mp-title" id="mp-title">{{ $playlist[0]['title'] ?? 'Tidak ada lagu' }}</div>
        <div class="mp-progress-wrap">
            <input type="range" class="mp-seek" id="mp-seek" min="0" max="100" value="0" step="0.1" aria-label="Geser durasi lagu">
            <div class="mp-times">
                <span id="mp-cur">0:00</span>
                <span id="mp-dur">0:00</span>
            </div>
        </div>
        <div class="mp-controls">
            <button type="button" class="mp-btn" onclick="seekMusic(-10)" title="Mundur 10 detik">« 10s</button>
            <button type="button" class="mp-btn" onclick="prevTrack()" title="Lagu sebelumnya">‹</button>
            <button type="button" class="mp-btn main" id="mp-play-btn" onclick="toggleMusic()">Matikan</button>
            <button type="button" class="mp-btn" onclick="nextTrack()" title="Lagu berikutnya">›</button>
            <button type="button" class="mp-btn" onclick="seekMusic(10)" title="Percepat 10 detik">10s »</button>
        </div>
        <div class="mp-list" id="mp-list"></div>
    </div>
</div>

<!-- ══════════════════════════════════════════
     SCREEN 0 — GATE
══════════════════════════════════════════ -->
<div class="screen out gone" id="s-gate">
    <div class="blob blob-1"></div>
    <div class="blob blob-2"></div>
    <div class="petal-wrap" id="gate-petal-wrap"></div>

    <!-- scattered icon & photo cards -->
    <div class="screen-floats gate-floats" aria-hidden="true">
        <div class="sf-card sf-g1"><img src="/assets/icon/Untitled design (3).svg" alt=""></div>
        <div class="sf-card sf-g2"><img src="/assets/icon/Untitled design.svg" alt=""></div>
        <div class="sf-card sf-g3"><img src="/assets/icon/Untitled design (1).svg" alt=""></div>
        <div class="sf-card sf-g4"><img src="/assets/icon/Red Cream Simple Wedding Photo Collage1.svg" alt=""></div>
        <div class="sf-card sf-g5"><img src="/assets/icon/Untitled design (4).svg" alt=""></div>
        <svg class="sf-heart sf-h1" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
        <svg class="sf-heart sf-h2" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
        <svg class="sf-heart sf-h3" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
    </div>

    <div class="gate-card">
        <div class="gate-emoji" id="gate-main-content">🩷</div>
        <div class="gate-question" id="gate-main-content2">Ipah sayang<br>Adit, gak? 🥺</div>
        <div class="gate-sub">jawab jujur ya...</div>
        <div class="gate-buttons" id="gate-btns">
            <button class="gate-yes" onclick="gateYes()">🩷 iya sayang banget</button>
            <button class="gate-no" id="gate-no-btn">engga</button>
        </div>
    </div>

    <!-- locked -->
    <div class="gate-locked" id="gate-locked" style="display:none"></div>
</div>

<!-- ══════════════════════════════════════════
     SCREEN 1 — MUSIC
══════════════════════════════════════════ -->
<div class="screen" id="s-music">
    <div class="blob blob-1"></div>
    <div class="blob blob-2"></div>
    <div class="blob blob-3"></div>

    <!-- floral SVG top -->
    <svg class="floral-top" viewBox="0 0 240 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M120 10 C80 10 40 40 40 70 C40 100 80 110 120 110 C160 110 200 100 200 70 C200 40 160 10 120 10Z" stroke="#f06292" stroke-width="1" fill="none"/>
        <path d="M120 25 C95 25 65 45 65 70 C65 95 95 100 120 100 C145 100 175 95 175 70 C175 45 145 25 120 25Z" stroke="#f9a8c9" stroke-width="0.8" fill="none"/>
        <path d="M60 10 Q80 50 120 10 Q160 50 180 10" stroke="#f06292" stroke-width="1" fill="none"/>
        <circle cx="40"  cy="10" r="4" fill="#f9a8c9"/>
        <circle cx="200" cy="10" r="4" fill="#f9a8c9"/>
        <circle cx="120" cy="5"  r="5" fill="#f06292"/>
        <path d="M20 70 Q40 50 60 70 Q40 90 20 70Z" fill="#f9a8c920"/>
        <path d="M180 70 Q200 50 220 70 Q200 90 180 70Z" fill="#f9a8c920"/>
    </svg>

    <svg class="floral-bottom" viewBox="0 0 240 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M120 10 C80 10 40 40 40 70 C40 100 80 110 120 110 C160 110 200 100 200 70 C200 40 160 10 120 10Z" stroke="#f06292" stroke-width="1" fill="none"/>
        <path d="M60 10 Q80 50 120 10 Q160 50 180 10" stroke="#f9a8c9" stroke-width="0.8" fill="none"/>
        <circle cx="120" cy="5" r="5" fill="#f06292"/>
    </svg>

    <div class="petal-wrap" id="petal-wrap"></div>

    <!-- scattered icon & photo cards at start -->
    <div class="screen-floats music-floats" aria-hidden="true">
        <div class="sf-card sf-m1"><img src="/assets/icon/Untitled design.svg" alt=""></div>
        <div class="sf-card sf-m2"><img src="/assets/icon/Untitled design (2).svg" alt=""></div>
        <div class="sf-card sf-m3"><img src="/assets/icon/Untitled design (4).svg" alt=""></div>
        <div class="sf-card sf-m4"><img src="/assets/icon/Red Cream Simple Wedding Photo Collage1.svg" alt=""></div>
        <div class="sf-card sf-m5"><img src="/assets/icon/Untitled design (1).svg" alt=""></div>
        <div class="sf-card sf-m6"><img src="/assets/icon/Untitled design (3).svg" alt=""></div>
        <svg class="sf-heart sf-mh1" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
        <svg class="sf-heart sf-mh2" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
        <svg class="sf-heart sf-mh3" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
    </div>

    <div class="music-eyebrow">7 Desember 2002</div>

    <div class="vinyl-wrap" id="vinyl-wrap">
        <div class="vinyl" id="vinyl">
            <div class="vinyl-groove">
                <div class="vinyl-center"></div>
            </div>
        </div>
        <div class="vinyl-play" id="vinyl-play"></div>

        <!-- tonearm -->
        <div class="tonearm" id="tonearm">
            <svg viewBox="0 0 55 55" fill="none" xmlns="http://www.w3.org/2000/svg">
                <line x1="48" y1="10" x2="20" y2="44" stroke="#c2185b" stroke-width="2.5" stroke-linecap="round"/>
                <circle cx="48" cy="10" r="5" fill="#e91e8c" stroke="#fff" stroke-width="1.5"/>
                <circle cx="20" cy="44" r="3" fill="#c2185b"/>
            </svg>
        </div>
    </div>

    <div class="music-title">Hei, Ipah.</div>
    <div class="music-sub">Ada sesuatu yang disiapkan<br>spesial untukmu hari ini.</div>

    <div class="music-cta" id="music-cta">
        <div class="music-cta-hint">🎵 LANY — anything 4 u</div>
        <button class="music-btn" onclick="goToQuestions()">Buka &rarr;</button>
    </div>
</div>

<!-- ══════════════════════════════════════════
     SCREEN 2 — QUESTIONS
══════════════════════════════════════════ -->
<div class="screen out gone" id="s-questions">
    <!-- scattered icon & photo cards for questions gate -->
    <div class="screen-floats q-floats" aria-hidden="true">
        <div class="sf-card sf-q1"><img src="/assets/icon/Untitled design (2).svg" alt=""></div>
        <div class="sf-card sf-q2"><img src="/assets/icon/Untitled design.svg" alt=""></div>
        <div class="sf-card sf-q3"><img src="/assets/icon/Untitled design (3).svg" alt=""></div>
        <div class="sf-card sf-q4"><img src="/assets/icon/Untitled design (4).svg" alt=""></div>
        <div class="sf-card sf-q5"><img src="/assets/icon/Red Cream Simple Wedding Photo Collage1.svg" alt=""></div>
        <div class="sf-card sf-q6"><img src="/assets/icon/Untitled design (1).svg" alt=""></div>
        <svg class="sf-heart sf-qh1" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
        <svg class="sf-heart sf-qh2" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
    </div>

    <div class="q-inner">
        <div class="q-top">
            <div class="q-top-eyebrow">🩷 khusus buat kamu</div>
            <div class="q-top-title">Jawab santai aja ya,<br>ini cuma buat kamu 🥰</div>
        </div>

        <div class="q-pbar"><div class="q-pbar-fill" id="q-fill"></div></div>

        <div class="q-card">
            <div class="q-card-header">
                <span class="q-card-emoji">🌸</span>
                <span class="q-card-num">01 / 04</span>
            </div>
            <div class="q-card-q">Hari ini ngerasa gimana? spill dong 🩷</div>
            <input class="q-input" id="q1" type="text" placeholder="seneng? terharu? deg-degan?">
        </div>

        <div class="q-card">
            <div class="q-card-header">
                <span class="q-card-emoji">🙏</span>
                <span class="q-card-num">02 / 04</span>
            </div>
            <div class="q-card-q">Kalau boleh minta satu hal buat tahun ini, minta apa?</div>
            <textarea class="q-textarea" id="q2" placeholder="tulis doamu di sini..."></textarea>
        </div>

        <div class="q-card">
            <div class="q-card-header">
                <span class="q-card-emoji">✨</span>
                <span class="q-card-num">03 / 04</span>
            </div>
            <div class="q-card-q">Mimpi terbesar yang pengen kamu capai tahun ini apa?</div>
            <input class="q-input" id="q3" type="text" placeholder="ceritain...">
        </div>

        <div class="q-card">
            <div class="q-card-header">
                <span class="q-card-emoji">💌</span>
                <span class="q-card-num">04 / 04</span>
            </div>
            <div class="q-card-q">Kalau bisa balik ke setahun lalu, mau bilang apa ke diri sendiri?</div>
            <textarea class="q-textarea" id="q4" placeholder="cerita bebas..."></textarea>
        </div>

        <div class="q-submit-wrap">
            <button class="q-submit" onclick="goToMain()">
                <span>lihat Kejutannya</span> 🩷
            </button>
        </div>
    </div>
</div>

<!-- ══════════════════════════════════════════
     SCREEN 3 — FLASH SURPRISE (1, 2, 3 + FOTO)
══════════════════════════════════════════ -->
<div class="screen out gone" id="s-surprise">
    <div class="blob blob-1"></div>
    <div class="blob blob-2"></div>
    <div class="petal-wrap" id="surp-petal-wrap"></div>
    <div class="surp-flash" id="surp-flash"></div>

    <div class="surp-cd-wrap" id="surp-cd-wrap">
        <div class="surp-cd-eyebrow">siap-siap ya... ✨</div>
        <div class="surp-cd-num" id="surp-cd-num">1</div>
    </div>

    <div class="surp-stage" id="surp-stage">
        <div class="surp-eyebrow"> Makasih Udah Lahir dan Mekar Seperti Bunga Ya</div>
        <h2 class="surp-title">Selamat Ulang Tahun<br><span>Cantik Kuu</span> 🩷</h2>
        <p class="surp-sub">klik salah satu fotonya untuk buka ucapan ya...</p>

        <div class="surp-photos" id="surp-photos">
            <button type="button" class="surp-photo" onclick="enterGreeting(this)">
                <img src="/assets/images/imgforslider/WhatsApp Image 2026-12-03 at 12.26.03.jpeg" alt="Ipah 1">
            </button>
            <button type="button" class="surp-photo" onclick="enterGreeting(this)">
                <img src="/assets/images/imgforslider/WhatsApp Image 2026-12-03 at 12.26.25.jpeg" alt="Ipah 2">
            </button>
            <button type="button" class="surp-photo" onclick="enterGreeting(this)">
                <img src="/assets/images/imgforslider/WhatsApp Image 2026-12-03 at 12.26.48.jpeg" alt="Ipah 3">
            </button>
            <button type="button" class="surp-photo" onclick="enterGreeting(this)">
                <img src="/assets/images/imgforslider/WhatsApp Image 2026-12-03 at 12.27.17.jpeg" alt="Ipah 4">
            </button>
            <button type="button" class="surp-photo" onclick="enterGreeting(this)">
                <img src="/assets/images/imgforslider/WhatsApp Image 2026-12-03 at 12.27.46.jpeg" alt="Ipah 5">
            </button>
        </div>
    </div>
</div>

<!-- ══════════════════════════════════════════
     MAIN
══════════════════════════════════════════ -->
<div id="main">

    <!-- HERO -->
    <div class="hero">
        <div class="hero-mesh"></div>
        <div class="hero-ring hero-ring-1"></div>
        <div class="hero-ring hero-ring-2"></div>
        <div class="hero-ring hero-ring-3"></div>

        <!-- floating photos background -->
        <div class="hero-floats">
            <div class="hf-img hf-1"><img src="/assets/icon/Untitled design (1).svg" alt=""></div>
            <div class="hf-img hf-2"><img src="/assets/icon/Untitled design (2).svg" alt=""></div>
            <div class="hf-img hf-3"><img src="/assets/icon/Untitled design (3).svg" alt=""></div>
            <div class="hf-img hf-4"><img src="/assets/icon/Untitled design (4).svg" alt=""></div>
            <div class="hf-img hf-5"><img src="/assets/icon/Untitled design.svg" alt=""></div>
            <div class="hf-img hf-6"><img src="/assets/icon/Red Cream Simple Wedding Photo Collage1.svg" alt=""></div>
        </div>

        <svg class="hero-floral-tl" viewBox="0 0 160 160" fill="none">
            <path d="M10 80 Q40 10 80 10 Q40 80 10 80Z" fill="rgba(249,168,201,0.3)"/>
            <path d="M10 80 Q10 40 80 10" stroke="#f9a8c9" stroke-width="1" fill="none"/>
            <path d="M10 80 Q50 50 80 80 Q50 110 10 80Z" fill="rgba(240,98,146,0.1)"/>
            <circle cx="80" cy="10" r="5" fill="rgba(240,98,146,0.4)"/>
            <circle cx="10" cy="80" r="4" fill="rgba(249,168,201,0.5)"/>
        </svg>
        <svg class="hero-floral-br" viewBox="0 0 130 130" fill="none">
            <path d="M120 65 Q90 10 65 10 Q90 65 120 65Z" fill="rgba(249,168,201,0.25)"/>
            <circle cx="65" cy="10" r="4" fill="rgba(240,98,146,0.4)"/>
        </svg>

        <!-- photo portrait dengan border cantik -->
        <div class="hero-photo-frame">
            <div class="hero-photo-circle">
                <img src="/assets/images/imgforslider/WhatsApp Image 2026-12-03 at 12.27.17.jpeg" alt="Ipah">
            </div>
            <div class="hero-badge">🩷</div>
            <div class="hero-nametag">Ipah 🩷</div>
        </div>

        <div class="hero-content">
            <div class="hero-eyebrow">Selamat ulang tahun 🩷</div>

            <!-- tulisan utama dekoratif -->
            <div class="hero-hbd-wrap">
                <div class="hero-hbd-line">
                    <svg class="hero-love-svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                    <span class="hero-hbd-text">Selamat</span>
                    <svg class="hero-love-svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                </div>
                <div class="hero-hbd-big">Ulang Tahun</div>
                <div class="hero-hbd-name">
                    <span class="hbd-ipah">Ipah</span>
                    <span class="hbd-cantik">Cantik</span>
                    <svg class="hero-love-svg hero-love-sm" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                </div>
            </div>

            <div class="hero-tagline">
                <div class="hero-tagline-dot"></div>
                7 Desember 2002
                <div class="hero-tagline-dot"></div>
                24 tahun 🩷
            </div>
            <div class="answer-pill" id="answer-pill">
                <div class="answer-pill-dot"></div>
                <div class="answer-pill-text" id="answer-text">hari ini aku merasa...</div>
            </div>
        </div>

        <div class="scroll-cue">
            <div class="scroll-line"></div>
            <div class="scroll-txt">scroll</div>
        </div>
    </div>

    <!-- GALLERY -->
    <div class="gallery-wrap reveal" id="gallery-sec">
        <div class="gallery-header">
            <div class="gallery-label">Galeri Ipah 🩷</div>
            <div class="gal-sub-row">
                <span class="gal-step-text" id="gal-step-text">1 / 5</span>
                <div class="gal-dots" id="gal-dots"></div>
            </div>
        </div>

        <div class="gal-stage-wrap">
            <div class="gal-stage" id="gal-stage" onclick="galUnlockCurrent()">
                <img id="gal-img" src="/assets/images/imgforslider/WhatsApp Image 2026-12-03 at 12.27.17.jpeg" alt="Ipah">
                <div class="gal-veil" id="gal-veil">
                    <div class="gal-veil-teaser" id="gal-veil-teaser">tap dulu coba...</div>
                    <button type="button" class="gal-unlock-btn" id="gal-unlock-btn" onclick="event.stopPropagation();galUnlockCurrent()">
                        👀 liat deh
                    </button>
                </div>
            </div>

            <div class="gal-nav">
                <button type="button" class="gal-nav-btn" id="gal-prev" onclick="galMove(-1)">← balik</button>
                <button type="button" class="gal-nav-btn primary" id="gal-next" onclick="galNextAction()">liat deh 👀</button>
            </div>

            <div class="gal-thumbs" id="gal-thumbs"></div>
        </div>
    </div>

    <div class="hline"><div class="hline-inner"></div></div>

    <!-- 24 HAL (ROMANTIC SLIDES) -->
    <div class="wrap reveal">
        <div class="sec-label">Cerita Dikit Tentang Ipah 🩷</div>
        <div class="things-slider-shell">
            <div class="things-top-bar">
                <span class="things-swipe-hint">geser atau tekan panah →</span>
                <span class="things-counter" id="things-counter">01 / 08</span>
            </div>

            <div class="things-viewport">
                <div class="things-track" id="things-track">
                    <div class="thing-slide">
                        <div class="thing-slide-head">
                            <span class="thing-num">01</span>
                            <span class="thing-badge">My First Love 🩷</span>
                        </div>
                        <div class="thing-title">Senyummu selalu lekat di ginjal</div>
                        <div class="thing-text">Ga terasa 11 Tahun sejak pertama kali ku liat senyum mu yang menawan yang bikin hati melepuh gak karuan , selamat Ulang tahun yaa .</div>
                    </div>
                    <div class="thing-slide">
                        <div class="thing-slide-head">
                            <span class="thing-num">02</span>
                            <span class="thing-badge">the best day in december ✨</span>
                        </div>
                        <div class="thing-title">hari ulang tahun mu</div>
                        <div class="thing-text">Hari ini senin 07 December 2026 Genap bertambah nya usiamu yang ke 24 tahun , Selamat ulang tahun ya ipah.</div>
                    </div>
                    <div class="thing-slide">
                        <div class="thing-slide-head">
                            <span class="thing-num">03</span>
                            <span class="thing-badge">Cantik "hangat Dan menenangkan".</span>
                        </div>
                        <div class="thing-title">Hangat &amp; menenangkan</div>
                        <div class="thing-text">Ketawa mu yang riang bikin hati ingin selalu pulang tapi sayang jarak kita ribuan 1.008 KM Jauhnya jika butuh waktu 23 jam 49 menit untuk sampe kesana.</div>
                    </div>
                    <div class="thing-slide">
                        <div class="thing-slide-head">
                            <span class="thing-num">04</span>
                            <span class="thing-badge">Wanita Kuat Dan Tanggung 🌸</span>
                        </div>
                        <div class="thing-title">Badai Topan DIhantam nya aja ni</div>
                        <div class="thing-text">Di balik tawamu yang ceria, aku tahu ada banyak luka dan lelah yang pernah kamu simpan sendiri. Terima kasih sudah bertahan sehebat ini , Selamat Ulang Tahun Cantik.</div>
                    </div>
                    <div class="thing-slide">
                        <div class="thing-slide-head">
                            <span class="thing-num">05</span>
                            <span class="thing-badge">Special Women</span>
                        </div>
                        <div class="thing-title">Yapppp kamu orangnya</div>
                        <div class="thing-text">Dari sekian banyak tempat yang kujelajahi ga ada wanita seperti kamu yang pernah hadir di hidup adit.</div>
                    </div>
                    <div class="thing-slide">
                        <div class="thing-slide-head">
                            <span class="thing-num">06</span>
                            <span class="thing-badge">Hal Kecil Tentang Kita 🌷</span>
                        </div>
                        <div class="thing-title">Aku suka hal-hal kecil bersamamu</div>
                        <div class="thing-text">Entah kenapa, hal sesederhana ngobrol sama kamu, bercanda bareng, atau sekadar tahu kabarmu bisa bikin hariku jauh lebih baik. Mungkin memang sesederhana itu bahagiaku, ada kamu di dalamnya.</div>
                    </div>
                    <div class="thing-slide">
                        <div class="thing-slide-head">
                            <span class="thing-num">07</span>
                            <span class="thing-badge">Satu Harapan Dariku 🤍</span>
                        </div>
                        <div class="thing-title">Jangan pernah merasa sendirian</div>
                        <div class="thing-text">Aku memang nggak selalu bisa ada di sampingmu setiap waktu, tapi aku harap kamu tahu kalau ada seseorang yang selalu ingin melihatmu baik-baik saja. Kalau dunia lagi terasa berat, jangan dipendam sendiri ya. Aku mau jadi tempat kamu bercerita, tanpa harus takut dihakimi.</div>
                    </div>
                    <div class="thing-slide">
                        <div class="thing-slide-head">
                            <span class="thing-num">08</span>
                            <span class="thing-badge">Tentang Kamu &amp; Aku 🩷</span>
                        </div>
                        <div class="thing-title">Kalau boleh, aku mau terus sama kamu</div>
                        <div class="thing-text">Aku nggak bisa janji kalau semuanya akan selalu mudah. Kita mungkin bakal punya hari yang menyebalkan, salah paham, atau bahkan saling diam. Tapi satu hal yang aku mau, jangan gampang menyerah sama kita. Aku masih ingin banyak cerita, banyak tertawa, dan menciptakan kenangan bareng kamu, Ipah. Semoga kali ini dan seterusnya, kita tetap saling memilih.</div>
                    </div>
                </div>
            </div>
            <div class="things-controls">
                <button type="button" class="things-arrow" id="things-prev" onclick="slideThing(-1)" aria-label="Slide sebelumnya">‹</button>
                <div class="things-dots" id="things-dots"></div>
                <button type="button" class="things-arrow" id="things-next" onclick="slideThing(1)" aria-label="Slide berikutnya">›</button>
            </div>
        </div>
    </div>

    <div class="hline"><div class="hline-inner"></div></div>

    <!-- LETTER -->
    <div class="wrap reveal">
        <div class="sec-label">Pesan untukmu 🩷</div>
        <div class="letter-outer">
            <div class="letter-card">
                <div class="letter-text" id="letter-text">Ipah Cantik,

Hari ini bukan cuma tentang bertambahnya angka usiamu — tapi tentang merayakan betapa berartinya kehadiranmu di dunia ini, terutama di hidupku. Kamu sudah melewati banyak hal yang tidak selalu mudah, dan aku selalu bangga melihatmu tetap melangkah dengan hati yang sehangat itu.

Semoga setiap doa yang baru saja kamu bisikkan dalam hati satu per satu menemukan jalannya. Semoga langkahmu di usia 24 dipeluk banyak bahagia, dan semoga kamu tidak pernah lupa: di mana pun kamu berada, ada seseorang yang selalu mendoakanmu diam-diam dan bersyukur karena pernah mengenalmu sedekat ini.</div>
                <div class="letter-from">
                    <div class="letter-from-line"></div>
                    <div class="letter-from-text">dari Adit, For <span>My first Love</span></div>
                </div>
            </div>
        </div>
    </div>

    <div class="hline"><div class="hline-inner"></div></div>

    <!-- FACTS -->
    <div class="wrap reveal">
        <div class="sec-label">7 · 12 · 2002 🩷</div>
        <div class="fact-grid">
            <div class="fact-card">
                <div class="fc-key">Usia</div>
                <div class="fc-val" id="f-age">24</div>
                <div class="fc-sub">tahun</div>
            </div>
            <div class="fact-card">
                <div class="fc-key">Zodiak</div>
                <div class="fc-val">Sagittarius</div>
                <div class="fc-sub">9 Nov – 21 Des</div>
            </div>
            <div class="fact-card">
                <div class="fc-key">Hari lahir</div>
                <div class="fc-val">Sabtu</div>

            </div>
            <div class="fact-card">
                <div class="fc-key">Sudah hidup</div>
                <div class="fc-val" id="f-days">—</div>
                <div class="fc-sub">hari</div>
            </div>
            <div class="fact-card span2">
                <div class="fc-key">Doamu hari ini</div>
                <div class="fc-val" id="f-doa">—</div>
            </div>
        </div>
    </div>

    <div class="hline"><div class="hline-inner"></div></div>

    <!-- COUNTDOWN -->
    <div class="wrap reveal">
        <div class="sec-label" id="cd-sec-label">Ulang tahun berikutnya</div>
        <div class="countdown-bg">
            <div class="countdown-top">
                <div class="cd-top-icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="white" stroke-width="1.5"/><path d="M12 7v5l3 3" stroke="white" stroke-width="1.5" stroke-linecap="round"/></svg>
                </div>
                <div class="cd-top-title" id="cd-top-label">menghitung hari</div>
            </div>
            <div class="cd-boxes" id="cd-boxes">
                <div class="cd-box"><span class="cd-num" id="cd-d">00</span><span class="cd-unit">hari</span></div>
                <div class="cd-box"><span class="cd-num" id="cd-h">00</span><span class="cd-unit">jam</span></div>
                <div class="cd-box"><span class="cd-num" id="cd-m">00</span><span class="cd-unit">menit</span></div>
                <div class="cd-box"><span class="cd-num" id="cd-s">00</span><span class="cd-unit">detik</span></div>
            </div>
            <div class="cd-today" id="cd-today">Hari ini adalah harimu, Ipah. 🩷<br>Semesta merayakanmu.</div>
        </div>
    </div>

    <div class="hline"><div class="hline-inner"></div></div>

    <!-- PHOTO BOOTH (template-collage.svg) -->
    <div id="photobooth-root" class="reveal"></div>

    <div class="hline"><div class="hline-inner"></div></div>

    <!-- IG CARD -->
    <div class="wrap reveal">
        <div class="sec-label">Kartu Instagram 🩷</div>
        <div class="ig-card-shell">
            <div class="ig-preview-wrap"><canvas id="ig-canvas"></canvas></div>
            <div class="ig-photo-row" id="ig-photo-row">
                <button class="ig-photo-thumb active" onclick="setIgPhoto('/assets/images/WhatsApp Image 2026-12-02 at 21.58.15.jpeg',this)" aria-label="Foto 1"><img src="/assets/images/WhatsApp Image 2026-12-02 at 21.58.15.jpeg" alt=""></button>
                <button class="ig-photo-thumb" onclick="setIgPhoto('/assets/images/WhatsApp Image 2026-12-02 at 21.58.11.jpeg',this)" aria-label="Foto 2"><img src="/assets/images/WhatsApp Image 2026-12-02 at 21.58.11.jpeg" alt=""></button>
                <button class="ig-photo-thumb" onclick="setIgPhoto('/assets/images/WhatsApp Image 2026-12-02 at 21.58.11 (1).jpeg',this)" aria-label="Foto 3"><img src="/assets/images/WhatsApp Image 2026-12-02 at 21.58.11 (1).jpeg" alt=""></button>
                <button class="ig-photo-thumb" onclick="setIgPhoto('/assets/images/WhatsApp Image 2026-12-02 at 21.58.13.jpeg',this)" aria-label="Foto 4"><img src="/assets/images/WhatsApp Image 2026-12-02 at 21.58.13.jpeg" alt=""></button>
                <button class="ig-photo-thumb" onclick="setIgPhoto('/assets/images/WhatsApp Image 2026-12-02 at 21.58.14.jpeg',this)" aria-label="Foto 5"><img src="/assets/images/WhatsApp Image 2026-12-02 at 21.58.14.jpeg" alt=""></button>
            </div>
            <div class="ig-row">
                <button class="ig-s-btn active" onclick="setIgS('pink',this)"><span class="ig-dot ig-dot-pink"></span>Pink</button>
                <button class="ig-s-btn" onclick="setIgS('cream',this)"><span class="ig-dot ig-dot-cream"></span>Cream</button>
                <button class="ig-s-btn" onclick="setIgS('dark',this)"><span class="ig-dot ig-dot-dark"></span>Dark</button>
            </div>
            <button class="ig-dl-btn" onclick="downloadIG()">Simpan kartu IG 🩷</button>
        </div>
    </div>

    <!-- FOOTER -->
    <div class="footer-band reveal">
        <div class="footer-ornament">
            <div class="footer-orn-line"></div>
            <div class="footer-orn-dot"></div>
            <div class="footer-orn-line r"></div>
        </div>
        <div class="footer-name">Ipah 🩷</div>
        <div class="footer-date">7 · 12 · 2002</div>
        <div class="footer-made">made with 🩷 especially for you</div>
    </div>

</div><!-- /main -->

<!-- GALLERY MODAL (outside #main so position:fixed always anchors to viewport) -->
<div class="gal-modal-backdrop" id="gal-modal" onclick="if(event.target===this)closeGalModal()">
    <div class="gal-modal-card" role="dialog" aria-modal="true">
        <button type="button" class="gal-modal-close" onclick="closeGalModal()" aria-label="Tutup">×</button>
        <div class="gal-modal-pic">
            <img id="gal-modal-img" src="/assets/images/imgforslider/WhatsApp Image 2026-12-03 at 12.27.17.jpeg" alt="Ipah">
            <span class="gal-modal-heart">🩷</span>
        </div>
        <div class="gal-modal-title" id="gal-modal-title">yang ini cantik 🩷</div>
        <div class="gal-modal-text" id="gal-modal-text">liat aja sendiri, manis banget kan?</div>
        <div class="gal-modal-actions">
            <button type="button" class="gal-nav-btn" onclick="closeGalModal()">liat foto</button>
            <button type="button" class="gal-nav-btn primary" id="gal-modal-next" onclick="galModalNext()">lanjut lagi →</button>
        </div>
    </div>
</div>


<script>window.__PLAYLIST__ = @json($playlist);</script>
<script src="/assets/js/photobooth.js?v={{ filemtime(public_path('assets/js/photobooth.js')) }}"></script>
<script src="/js/birthday/app.js?v={{ filemtime(public_path('js/birthday/app.js')) }}"></script>
</body>
</html>
