/* ═══ STATE ═══ */
const S={answers:{q1:'',q2:'',q3:'',q4:''},igStyle:'pink',igPhoto:'/assets/images/imgforslider/WhatsApp Image 2026-12-03 at 12.27.17.jpeg',musicPlaying:false};

/* ═══ PETALS ═══ */
function spawnPetals(id){const w=document.getElementById(id);if(!w)return;const c=['#f9a8c9','#f8d7e3','#f06292','#fce4ec','#e91e8c','#f48fb1'];for(let i=0;i<22;i++){const p=document.createElement('div');p.className='petal';p.style.cssText=`left:${Math.random()*100}vw;background:${c[i%c.length]};animation-duration:${13+Math.random()*10}s;animation-delay:${Math.random()*14}s;width:${7+Math.random()*7}px;height:${9+Math.random()*9}px;transform:rotate(${Math.random()*360}deg)`;w.appendChild(p);}}
spawnPetals('gate-petal-wrap');
spawnPetals('petal-wrap');
spawnPetals('surp-petal-wrap');

/* ═══ GATE ═══ */
const noBtn=document.getElementById('gate-no-btn');
let noEscapeCount=0;

function gateYes(){
    if(noBtn){noBtn.removeEventListener('mousemove',runAway);noBtn.removeEventListener('touchstart',runAwayTouch);}
    slideOut('s-gate',()=>slideIn('s-questions'));
}
function initNoBtnPos(){if(!noBtn)return;const vw=window.innerWidth,vh=window.innerHeight,bw=noBtn.offsetWidth||110;const btns=document.getElementById('gate-btns');noBtn.style.transition='none';noBtn.style.left=((vw/2)-(bw/2))+'px';if(btns){const r=btns.getBoundingClientRect();noBtn.style.top=(r.bottom-48)+'px';}else{noBtn.style.top=(vh*.72)+'px';}}
function runAway(e){moveNoBtn(e.clientX,e.clientY);}
function runAwayTouch(e){e.preventDefault();moveNoBtn(e.touches[0].clientX,e.touches[0].clientY);}
function moveNoBtn(cx,cy){
    if(!noBtn)return;
    noEscapeCount++;
    const vw=window.innerWidth,vh=window.innerHeight,bw=noBtn.offsetWidth||110,bh=noBtn.offsetHeight||44;
    const curX=parseFloat(noBtn.style.left)||vw/2,curY=parseFloat(noBtn.style.top)||vh*.72;
    let dx=curX-cx,dy=curY-cy;const dist=Math.sqrt(dx*dx+dy*dy)||1,push=Math.min(200,4000/dist);
    dx=(dx/dist)*push+(Math.random()-.5)*60;dy=(dy/dist)*push+(Math.random()-.5)*60;
    let nx=Math.max(8,Math.min(vw-bw-8,curX+dx)),ny=Math.max(8,Math.min(vh-bh-8,curY+dy));
    noBtn.style.transition='left .18s ease,top .18s ease';noBtn.style.left=nx+'px';noBtn.style.top=ny+'px';
    const labels=['engga 🏃','mau lari~','aduh!','ga bisa!','hehe~','kabur dulu 🩷'];
    noBtn.textContent=labels[noEscapeCount%labels.length];
}
window.addEventListener('resize',()=>{const g=document.getElementById('s-gate');if(g&&!g.classList.contains('gone'))initNoBtnPos();});
if(noBtn){
    noBtn.addEventListener('mousemove',runAway);
    noBtn.addEventListener('touchstart',runAwayTouch,{passive:false});
    noBtn.addEventListener('click',e=>{e.preventDefault();const r=noBtn.getBoundingClientRect();moveNoBtn(r.left+r.width/2,r.top+r.height/2);});
}

/* ═══ MUSIC & PLAYLIST ═══ */
const MP={
    tracks:(Array.isArray(window.__PLAYLIST__)&&window.__PLAYLIST__.length)?window.__PLAYLIST__:[{title:'LANY - anything 4 u',src:'/assets/music/LANY%20-%20anything%204%20u%20(Lyric%20Video).mp3'}],
    idx:0,
    speeds:[1,1.25,1.5],
    speedIdx:0,
    seeking:false
};

function fmtTime(sec){
    if(!isFinite(sec)||sec<0)return '0:00';
    const m=Math.floor(sec/60),s=Math.floor(sec%60);
    return `${m}:${String(s).padStart(2,'0')}`;
}

function initPlaylist(){
    const audio=document.getElementById('bg-audio'),list=document.getElementById('mp-list'),seek=document.getElementById('mp-seek');
    if(!audio)return;
    if(MP.tracks.length&&!audio.src){audio.src=MP.tracks[0].src;}
    if(list){
        list.innerHTML='';
        MP.tracks.forEach((t,i)=>{
            const b=document.createElement('button');b.type='button';b.className='mp-track';
            b.innerHTML=`<span>🎵</span><span class="mp-track-name">${t.title}</span>`;
            b.addEventListener('click',()=>playTrack(i));
            list.appendChild(b);
        });
    }
    if(seek){
        seek.addEventListener('input',()=>{
            MP.seeking=true;
            if(audio.duration){
                const target=(parseFloat(seek.value)/100)*audio.duration;
                document.getElementById('mp-cur').textContent=fmtTime(target);
            }
        });
        seek.addEventListener('change',()=>{
            if(audio.duration){audio.currentTime=(parseFloat(seek.value)/100)*audio.duration;}
            MP.seeking=false;
        });
    }
    audio.addEventListener('timeupdate',()=>{
        if(MP.seeking||!audio.duration)return;
        const pct=(audio.currentTime/audio.duration)*100;
        if(seek)seek.value=pct;
        const cur=document.getElementById('mp-cur'),dur=document.getElementById('mp-dur');
        if(cur)cur.textContent=fmtTime(audio.currentTime);
        if(dur)dur.textContent=fmtTime(audio.duration);
    });
    audio.addEventListener('loadedmetadata',()=>{
        const dur=document.getElementById('mp-dur');
        if(dur)dur.textContent=fmtTime(audio.duration);
    });
    audio.addEventListener('ended',()=>{
        if(MP.tracks.length>1)nextTrack();
        else{audio.currentTime=0;audio.play().catch(()=>{});}
    });
    syncMusicUI();
}

function syncMusicUI(){
    const audio=document.getElementById('bg-audio'),player=document.getElementById('music-player');
    const lbl=document.getElementById('music-pill-label'),title=document.getElementById('mp-title');
    const pwr=document.getElementById('mp-pill-power'),playBtn=document.getElementById('mp-play-btn');
    const t=MP.tracks[MP.idx]||{title:'Playlist'};
    if(lbl)lbl.textContent=t.title;
    if(title)title.textContent=t.title;
    const paused=!audio||audio.paused;
    if(player)player.classList.toggle('paused',paused);
    if(pwr)pwr.textContent=paused?'▶':'⏸';
    if(playBtn)playBtn.textContent=paused?'Nyalakan':'Matikan';
    document.querySelectorAll('#mp-list .mp-track').forEach((el,i)=>el.classList.toggle('active',i===MP.idx));
}

function playTrack(i){
    const audio=document.getElementById('bg-audio');if(!audio||!MP.tracks.length)return;
    MP.idx=(i+MP.tracks.length)%MP.tracks.length;
    audio.src=MP.tracks[MP.idx].src;
    audio.playbackRate=MP.speeds[MP.speedIdx];
    audio.play().catch(()=>{});
    syncMusicUI();
}
function nextTrack(){playTrack(MP.idx+1);}
function prevTrack(){playTrack(MP.idx-1);}
function seekMusic(delta){
    const audio=document.getElementById('bg-audio');if(!audio||!audio.duration)return;
    audio.currentTime=Math.max(0,Math.min(audio.duration,audio.currentTime+delta));
}
function cycleMusicSpeed(){
    const audio=document.getElementById('bg-audio'),btn=document.getElementById('mp-speed');
    MP.speedIdx=(MP.speedIdx+1)%MP.speeds.length;
    const sp=MP.speeds[MP.speedIdx];
    if(audio)audio.playbackRate=sp;
    if(btn)btn.textContent=sp+'x';
}
function toggleMusicDrawer(){
    const player=document.getElementById('music-player');
    if(player)player.classList.toggle('drawer-open');
}

function onVinylClick(){
    if(S.musicPlaying)return;
    S.musicPlaying=true;
    const audio=document.getElementById('bg-audio');
    if(audio){
        if(!audio.src&&MP.tracks.length)audio.src=MP.tracks[0].src;
        audio.playbackRate=MP.speeds[MP.speedIdx];
        audio.play().catch(()=>{});
    }
    document.getElementById('vinyl').classList.add('spin');
    document.getElementById('tonearm').classList.add('play');
    document.getElementById('vinyl-play').classList.add('hide');
    document.getElementById('music-cta').classList.add('show');
    const player=document.getElementById('music-player');
    if(player){player.style.display='';player.classList.add('show');}
    syncMusicUI();
}
function toggleMusic(){
    const audio=document.getElementById('bg-audio');
    if(!audio)return;
    if(audio.paused){
        audio.play().then(syncMusicUI).catch(syncMusicUI);
    }else{
        audio.pause();
        syncMusicUI();
    }
}
initPlaylist();
(function(){const w=document.getElementById('vinyl-wrap');if(!w)return;w.addEventListener('click',onVinylClick);w.addEventListener('touchend',e=>{e.preventDefault();onVinylClick();},{passive:false});})();

function goToQuestions(){slideOut('s-music',()=>{slideIn('s-gate');setTimeout(initNoBtnPos,100);});}

/* ═══ QUESTIONS ═══ */
document.querySelectorAll('.q-input,.q-textarea').forEach(el=>el.addEventListener('input',()=>{
    const f=['q1','q2','q3','q4'],filled=f.filter(id=>document.getElementById(id).value.trim()).length;
    document.getElementById('q-fill').style.width=(filled/f.length*100)+'%';
}));

let surpStarted=false,surpPicked=false;
function goToMain(){
    S.answers.q1=document.getElementById('q1').value.trim()||'bahagia';
    S.answers.q2=document.getElementById('q2').value.trim()||'semoga segalanya lebih baik.';
    S.answers.q3=document.getElementById('q3').value.trim()||'';
    S.answers.q4=document.getElementById('q4').value.trim()||'';
    slideOut('s-questions',()=>{
        document.getElementById('s-questions').style.display='none';
        slideIn('s-surprise');
        startSurprise();
    });
}

function startSurprise(){
    if(surpStarted)return;
    surpStarted=true;
    const cdWrap=document.getElementById('surp-cd-wrap');
    const cdNum=document.getElementById('surp-cd-num');
    const flash=document.getElementById('surp-flash');
    const stage=document.getElementById('surp-stage');
    if(!cdWrap||!cdNum||!stage){enterGreeting();return;}

    let step=1;
    const tick=()=>{
        cdNum.textContent=step;
        cdNum.style.animation='none';
        void cdNum.offsetWidth;
        cdNum.style.animation='';
        if(step<3){
            step++;
            setTimeout(tick,680);
        }else{
            setTimeout(()=>{
                if(flash){flash.classList.add('on');setTimeout(()=>flash.classList.remove('on'),180);}
                cdWrap.classList.add('hide');
                stage.classList.add('show');
            },680);
        }
    };
    tick();
}

function enterGreeting(btn){
    if(surpPicked)return;
    surpPicked=true;
    if(btn)btn.classList.add('picked');
    setTimeout(()=>{
        slideOut('s-surprise',()=>{
            const s=document.getElementById('s-surprise');
            if(s)s.style.display='none';
            window.scrollTo(0,0);
            document.getElementById('main').classList.add('show');
            initMain();
        });
    },btn?220:0);
}

/* ═══ SCREEN HELPERS ═══ */
function slideOut(id,cb){const el=document.getElementById(id);el.classList.add('out');setTimeout(()=>{el.classList.add('gone');if(cb)cb();},620);}
function slideIn(id){const el=document.getElementById(id);el.classList.remove('gone');requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.remove('out')));}

/* ═══ INIT MAIN ═══ */
function initMain(){
    document.getElementById('answer-text').textContent='"'+S.answers.q1+'"';
    document.getElementById('f-doa').textContent=S.answers.q2||'—';
    calcAge();updateCountdown();setInterval(updateCountdown,1000);
    initGallery();initThingsSlider();
    initReveal();renderIG();
    if(window.PhotoBooth)window.PhotoBooth.init();
}

/* ═══ AGE ═══ */
function calcAge(){
    const bday=new Date(2002,11,7),now=new Date();
    let age=now.getFullYear()-bday.getFullYear();
    if(now.getMonth()<11||(now.getMonth()===11&&now.getDate()<7))age--;
    document.getElementById('f-age').textContent=age;
    document.getElementById('f-days').textContent=Math.floor((now-bday)/86400000).toLocaleString('id');
}

/* ═══ COUNTDOWN ═══ */
function updateCountdown(){
    const now=new Date(),isBday=now.getMonth()===11&&now.getDate()===7;
    if(isBday){document.getElementById('cd-boxes').style.display='none';document.getElementById('cd-today').style.display='block';document.getElementById('cd-sec-label').textContent='Hari ini';document.getElementById('cd-top-label').textContent='hari ini adalah harimu';return;}
    let next=new Date(now.getFullYear(),11,7,0,0,0);
    if(now>next)next=new Date(now.getFullYear()+1,11,7,0,0,0);
    const diff=next-now;
    document.getElementById('cd-d').textContent=String(Math.floor(diff/86400000)).padStart(2,'0');
    document.getElementById('cd-h').textContent=String(Math.floor((diff%86400000)/3600000)).padStart(2,'0');
    document.getElementById('cd-m').textContent=String(Math.floor((diff%3600000)/60000)).padStart(2,'0');
    document.getElementById('cd-s').textContent=String(Math.floor((diff%60000)/1000)).padStart(2,'0');
}

/* ═══ REVEAL ═══ */
function initReveal(){
    const io=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target);}});},{threshold:.1});
    document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
}

/* ═══ GALLERY STEP-BY-STEP ═══ */
const GAL_DATA=[
    {
        src:'/assets/images/imgforslider/WhatsApp Image 2026-12-03 at 12.27.17.jpeg',
        pos:'center 35%',
        teaser:'Klik Pahh coba...',
        btn:'👀 Cantik kan',
        title:'yapp Cantik Sekali 🩷',
        text:'liat aja sendiri, Cantik banget kan?',
        nextLabel:'lanjut Pahhh →'
    },
    {
        src:'/assets/images/imgforslider/WhatsApp Image 2026-12-03 at 12.26.48.jpeg',
        pos:'center 65%',
        teaser:'Sama Sih Sama Sama Cantik...',
        btn:'✨ buka Pahh',
        title:'Ahahaha cantik sekali anak mama salmi ni 😍',
        text:'serius, Cantik Sekali.',
        nextLabel:'masih Banyak Pahh, Lanjutt →'
    },
    {
        src:'/assets/images/imgforslider/WhatsApp Image 2026-12-03 at 12.26.03.jpeg',
        pos:'center 25%',
        teaser:'Waitt, yang Ini Full Damage nyaaa...',
        btn:'🩷 liat lagi lahh',
        title:'masya allah cantikk sangatt ✨',
        text:'adem kek Adem Sari, ga bohong.',
        nextLabel:'Lanjut lagi →'
    },
    {
        src:'/assets/images/imgforslider/WhatsApp Image 2026-12-03 at 12.26.14.jpeg',
        pos:'center 30%',
        teaser:'masih ada lagi ni Pahh...',
        btn:'🤭 klik lagi Pahhh',
        title:'aduhh makin cantik aja ni orang 🥺🩷',
        text:'beneran ga ada abisnya ini cantiknya.',
        nextLabel:'lanjut satu lagi →'
    },
    {
        src:'/assets/images/imgforslider/WhatsApp Image 2026-12-03 at 12.26.25.jpeg',
        pos:'center 40%',
        teaser:'Ini semuanya cantik ya?  ...',
        btn:'🤭 Lanjut klik Pahhh',
        title:'cantik semua oi 🥺🩷',
        text:'ga ada yang ga cantik ini mah.',
        nextLabel:'satu lagi nih →'
    },
    {
        src:'/assets/images/imgforslider/WhatsApp Image 2026-12-03 at 12.26.32.jpeg',
        pos:'center 35%',
        teaser:'satu lagi satu lagi...',
        btn:'🩷 klik lagi yuk',
        title:'ya ampun cantik terus sih 😭🩷',
        text:'literally tiap foto cantik semua.',
        nextLabel:'hampir selesai nih →'
    },
    {
        src:'/assets/images/imgforslider/WhatsApp Image 2026-12-03 at 12.26.35.jpeg',
        pos:'center 38%',
        teaser:'nih yang terakhir banget deh...',
        btn:'🩷 buka yang terakhir',
        title:'cantik yang terakhir juga 😍🩷',
        text:'oke itu tadi semua cantik, tapi kamu tetep yang tercantik.',
        nextLabel:'lanjut scroll ke bawah ↓'
    },
    {
        src:'/assets/images/imgforslider/WhatsApp Image 2026-12-03 at 12.27.46.jpeg',
        pos:'center 42%',
        teaser:'hehe terakhir dehh?',
        btn:'🩷 klik dong Pahhh',
        title:'aduhh cantik semua lagi 😭🩷',
        text:'yaudah lanjut scroll ke bawah deh cantik~',
        nextLabel:'lanjut scroll ke bawah ↓'
    }
];
const galState={idx:0,unlocked:[false,false,false,false,false]};

function initGallery(){
    const dots=document.getElementById('gal-dots'),thumbs=document.getElementById('gal-thumbs');
    if(!dots||!thumbs)return;
    dots.innerHTML='';thumbs.innerHTML='';
    GAL_DATA.forEach((item,i)=>{
        const d=document.createElement('div');d.className='gal-dot';dots.appendChild(d);
        const t=document.createElement('button');t.type='button';t.className='gal-thumb';
        t.innerHTML=`<img src="${item.src}" alt="Foto ${i+1}"><span class="gal-thumb-lock">🔒</span>`;
        t.addEventListener('click',()=>{if(galState.unlocked[i]||i===0||galState.unlocked[i-1]){galState.idx=i;renderGallery();}});
        thumbs.appendChild(t);
    });
    const stage=document.getElementById('gal-stage');
    if(stage){
        let sx=0;
        stage.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;},{passive:true});
        stage.addEventListener('touchend',e=>{
            const dx=e.changedTouches[0].clientX-sx;
            if(Math.abs(dx)>45){if(dx<0)galNextAction();else galMove(-1);}
        },{passive:true});
    }
    renderGallery();
}

function renderGallery(){
    const i=galState.idx,item=GAL_DATA[i],open=galState.unlocked[i];
    const stage=document.getElementById('gal-stage'),img=document.getElementById('gal-img');
    const stepText=document.getElementById('gal-step-text');
    const vTeaser=document.getElementById('gal-veil-teaser'),vBtn=document.getElementById('gal-unlock-btn');
    const prevBtn=document.getElementById('gal-prev'),nextBtn=document.getElementById('gal-next');
    if(!stage)return;

    img.src=item.src;
    img.style.objectPosition=item.pos||'center';
    stage.classList.toggle('unlocked',open);
    stepText.textContent=`${i+1} / ${GAL_DATA.length}`;
    vTeaser.textContent=item.teaser;
    if(vBtn)vBtn.textContent=item.btn;

    if(prevBtn)prevBtn.disabled=(i===0);
    if(nextBtn){
        nextBtn.disabled=false;
        nextBtn.textContent=open?item.nextLabel:item.btn;
    }

    document.querySelectorAll('#gal-dots .gal-dot').forEach((d,idx)=>{
        d.classList.toggle('unlocked',galState.unlocked[idx]);
        d.classList.toggle('active',idx===i);
    });
    document.querySelectorAll('#gal-thumbs .gal-thumb').forEach((t,idx)=>{
        t.classList.toggle('unlocked',galState.unlocked[idx]);
        t.classList.toggle('active',idx===i);
    });
}

function openGalModal(){
    const i=galState.idx,item=GAL_DATA[i];
    const modal=document.getElementById('gal-modal');
    if(!modal)return;
    const mImg=document.getElementById('gal-modal-img');
    mImg.src=item.src;
    mImg.style.objectPosition=item.pos||'center';
    document.getElementById('gal-modal-title').textContent=item.title;
    document.getElementById('gal-modal-text').textContent=item.text;
    const mNext=document.getElementById('gal-modal-next');
    if(mNext)mNext.textContent=item.nextLabel;
    modal.classList.add('open');
}
function closeGalModal(){
    const modal=document.getElementById('gal-modal');
    if(modal)modal.classList.remove('open');
}
function galModalNext(){
    closeGalModal();
    if(galState.idx<GAL_DATA.length-1){
        galState.idx++;
        renderGallery();
        return;
    }
    const nextSec=document.querySelector('.things-slider-shell');
    if(nextSec)nextSec.scrollIntoView({behavior:'smooth',block:'center'});
}

function galUnlockCurrent(){
    if(!galState.unlocked[galState.idx]){
        galState.unlocked[galState.idx]=true;
        renderGallery();
        setTimeout(openGalModal,320);
        return;
    }
    openGalModal();
}
function galMove(dir){
    const next=galState.idx+dir;
    if(next>=0&&next<GAL_DATA.length){galState.idx=next;renderGallery();}
}
function galNextAction(){
    if(!galState.unlocked[galState.idx]){galUnlockCurrent();return;}
    if(galState.idx<GAL_DATA.length-1){galState.idx++;renderGallery();return;}
    const nextSec=document.querySelector('.things-slider-shell');
    if(nextSec)nextSec.scrollIntoView({behavior:'smooth',block:'center'});
}

/* ═══ THINGS ROMANTIC SLIDER ═══ */
let thingsIdx=0,thingsTotal=0;
function initThingsSlider(){
    const track=document.getElementById('things-track'),dots=document.getElementById('things-dots');
    if(!track||!dots)return;
    const slides=track.querySelectorAll('.thing-slide');
    thingsTotal=slides.length;
    dots.innerHTML='';
    slides.forEach((_,i)=>{
        const b=document.createElement('button');b.type='button';b.className='things-dot';
        b.setAttribute('aria-label',`Slide ${i+1}`);
        b.addEventListener('click',()=>{thingsIdx=i;updateThingsSlider();});
        dots.appendChild(b);
    });
    let startX=0;
    track.addEventListener('touchstart',e=>{startX=e.touches[0].clientX;},{passive:true});
    track.addEventListener('touchend',e=>{
        const dx=e.changedTouches[0].clientX-startX;
        if(Math.abs(dx)>40)slideThing(dx<0?1:-1);
    },{passive:true});
    updateThingsSlider();
}
function slideThing(dir){
    if(!thingsTotal)return;
    thingsIdx=(thingsIdx+dir+thingsTotal)%thingsTotal;
    updateThingsSlider();
}
function updateThingsSlider(){
    const track=document.getElementById('things-track'),counter=document.getElementById('things-counter');
    if(!track)return;
    track.style.transform=`translateX(-${thingsIdx*100}%)`;
    if(counter)counter.textContent=`0${thingsIdx+1} / 0${thingsTotal}`;
    document.querySelectorAll('#things-dots .things-dot').forEach((d,i)=>d.classList.toggle('active',i===thingsIdx));
}

/* ═══ PHOTO BOOTH (handled by /assets/js/photobooth.js) ═══ */

/* ═══ IG CANVAS ═══ */
const IG={
    pink: {
        bgTop:'#fff3f7', bgBot:'#fbd7e5',
        card:'#ffffff', frameBorder:'rgba(240,98,146,0.32)',
        glow1:'rgba(249,168,201,0.45)', glow2:'rgba(240,98,146,0.18)',
        text:'#2d1020', sub:'#7a3b58',
        accent:'#e91e8c', pillBg:'rgba(240,98,146,0.1)', line:'rgba(240,98,146,0.25)'
    },
    cream:{
        bgTop:'#fffaf4', bgBot:'#f4e2cf',
        card:'#fffdf9', frameBorder:'rgba(196,126,90,0.34)',
        glow1:'rgba(232,196,168,0.5)', glow2:'rgba(212,149,106,0.2)',
        text:'#2d1810', sub:'#7b523d',
        accent:'#b86b46', pillBg:'rgba(196,126,90,0.12)', line:'rgba(196,126,90,0.26)'
    },
    dark: {
        bgTop:'#1d0713', bgBot:'#3b1025',
        card:'#2a0c1b', frameBorder:'rgba(249,168,201,0.3)',
        glow1:'rgba(233,30,140,0.22)', glow2:'rgba(249,168,201,0.14)',
        text:'#fff2f7', sub:'rgba(255,228,238,0.78)',
        accent:'#f9a8c9', pillBg:'rgba(249,168,201,0.14)', line:'rgba(249,168,201,0.24)'
    }
};

function setIgS(style,btn){S.igStyle=style;document.querySelectorAll('.ig-s-btn').forEach(b=>b.classList.remove('active'));btn.classList.add('active');renderIG();}
function setIgPhoto(src,btn){S.igPhoto=src;document.querySelectorAll('.ig-photo-thumb').forEach(b=>b.classList.remove('active'));if(btn)btn.classList.add('active');renderIG();}

function roundPath(ctx,x,y,w,h,r){
    ctx.beginPath();
    ctx.moveTo(x+r,y);
    ctx.arcTo(x+w,y,x+w,y+h,r);
    ctx.arcTo(x+w,y+h,x,y+h,r);
    ctx.arcTo(x,y+h,x,y,r);
    ctx.arcTo(x,y,x+w,y,r);
    ctx.closePath();
}

function renderIG(){
    const canvas=document.getElementById('ig-canvas');if(!canvas)return;
    const size=1080;
    canvas.width=size;canvas.height=size;
    const ctx=canvas.getContext('2d'),st=IG[S.igStyle]||IG.pink;
    const draw=()=>{
        const bgImg=new Image();bgImg.crossOrigin='anonymous';
        bgImg.onload=()=>drawIGCard(ctx,size,st,bgImg);
        bgImg.onerror=()=>drawIGCard(ctx,size,st,null);
        bgImg.src=S.igPhoto;
    };
    if(document.fonts&&document.fonts.ready)document.fonts.ready.then(draw);else draw();
}

function drawIGCard(ctx,size,st,img){
    // 1. Background gradient + glow bokeh
    const bg=ctx.createLinearGradient(0,0,size,size);
    bg.addColorStop(0,st.bgTop);bg.addColorStop(1,st.bgBot);
    ctx.fillStyle=bg;ctx.fillRect(0,0,size,size);

    const g1=ctx.createRadialGradient(size*.85,size*.12,10,size*.85,size*.12,size*.5);
    g1.addColorStop(0,st.glow1);g1.addColorStop(1,'transparent');
    ctx.fillStyle=g1;ctx.fillRect(0,0,size,size);

    const g2=ctx.createRadialGradient(size*.12,size*.88,10,size*.12,size*.88,size*.48);
    g2.addColorStop(0,st.glow2);g2.addColorStop(1,'transparent');
    ctx.fillStyle=g2;ctx.fillRect(0,0,size,size);

    // 2. Editorial outer frame
    ctx.save();
    roundPath(ctx,36,36,size-72,size-72,38);
    ctx.strokeStyle=st.frameBorder;ctx.lineWidth=2.5;ctx.stroke();
    ctx.restore();

    // 3. Top header: date + 24TH badge
    ctx.fillStyle=st.accent;
    ctx.fillRect(80,92,48,3);
    ctx.font=`500 24px 'DM Sans',sans-serif`;
    ctx.textAlign='left';ctx.textBaseline='middle';
    ctx.fillText('7 DESEMBER 2002',144,94);

    ctx.save();
    roundPath(ctx,size-260,72,180,44,22);
    ctx.fillStyle=st.pillBg;ctx.fill();
    ctx.strokeStyle=st.frameBorder;ctx.lineWidth=1.5;ctx.stroke();
    ctx.fillStyle=st.accent;
    ctx.font=`500 22px 'DM Sans',sans-serif`;
    ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText('24 TAHUN ♥',size-170,95);
    ctx.restore();

    // 4. Elevated Polaroid / Portrait Card (center-top, unobstructed face)
    const fx=110,fy=148,fw=size-220,fh=500,pad=18;
    ctx.save();
    ctx.shadowColor=S.igStyle==='dark'?'rgba(0,0,0,0.45)':'rgba(194,24,91,0.16)';
    ctx.shadowBlur=44;ctx.shadowOffsetY=18;
    roundPath(ctx,fx,fy,fw,fh,34);
    ctx.fillStyle=st.card;ctx.fill();
    ctx.restore();

    ctx.save();
    roundPath(ctx,fx,fy,fw,fh,34);
    ctx.strokeStyle=st.frameBorder;ctx.lineWidth=2;ctx.stroke();
    ctx.restore();

    if(img){
        const ix=fx+pad,iy=fy+pad,iw=fw-pad*2,ih=fh-pad*2;
        ctx.save();
        roundPath(ctx,ix,iy,iw,ih,24);
        ctx.clip();
        const ir=img.width/img.height,tr=iw/ih;
        let sx=0,sy=0,sw=img.width,sh=img.height;
        if(ir>tr){sw=img.height*tr;sx=(img.width-sw)/2;}
        else{sh=img.width/tr;sy=Math.max(0,(img.height-sh)*0.18);}
        ctx.drawImage(img,sx,sy,sw,sh,ix,iy,iw,ih);
        const vig=ctx.createLinearGradient(0,iy+ih*0.65,0,iy+ih);
        vig.addColorStop(0,'rgba(0,0,0,0)');vig.addColorStop(1,'rgba(28,8,18,0.18)');
        ctx.fillStyle=vig;ctx.fillRect(ix,iy,iw,ih);
        ctx.restore();
    }

    // 5. Typography below portrait
    ctx.textAlign='center';ctx.textBaseline='alphabetic';
    ctx.fillStyle=st.accent;
    ctx.font=`500 22px 'DM Sans',sans-serif`;
    ctx.fillText('HAPPY BIRTHDAY',size/2,718);

    ctx.fillStyle=st.text;
    ctx.font=`italic 400 84px 'Cormorant Garamond',Georgia,serif`;
    ctx.fillText('Ipah Cantik ♥',size/2,796);

    const cap=S.answers.q1?`“hari ini aku merasa ${S.answers.q1}”`:'“selamat ulang tahun, semoga selalu bahagia.”';
    ctx.fillStyle=st.sub;
    ctx.font=`italic 300 34px 'Cormorant Garamond',Georgia,serif`;
    wrapCenteredText(ctx,cap,size/2,862,size-200,44);

    // 6. Bottom divider & footer
    ctx.fillStyle=st.line;ctx.fillRect(96,956,size-192,1.5);
    ctx.fillStyle=st.sub;ctx.font=`400 22px 'DM Sans',sans-serif`;
    ctx.textAlign='left';ctx.fillText('FOR IPAH · 07 · 12 · 2002',96,1000);
    ctx.textAlign='right';ctx.fillStyle=st.accent;ctx.fillText('WITH LOVE ♥',size-96,1000);
}

function wrapCenteredText(ctx,text,cx,y,maxW,lh){
    const words=text.split(' ');let line='';let lines=0;
    words.forEach(w=>{
        const test=line+(line?' ':'')+w;
        if(ctx.measureText(test).width>maxW&&line){
            if(lines<2){ctx.fillText(line,cx,y);y+=lh;lines++;}
            line=w;
        }else line=test;
    });
    if(lines<2)ctx.fillText(line,cx,y);
}

function downloadIG(){const c=document.getElementById('ig-canvas'),l=document.createElement('a');l.download='ig-ipah.png';l.href=c.toDataURL('image/png');l.click();}

window.addEventListener('resize',()=>{if(document.getElementById('main')?.classList.contains('show'))renderIG();});
