/* ========= Helpers ========= */
const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const fmtDate = (iso) => new Date(iso);

/* ========= DOM Ready ========= */
window.addEventListener('DOMContentLoaded', () => {
  requestAnimationFrame(() => document.body.classList.remove('preload'));

  mountHero();
  mountVideo();
  mountGallery();
  mountCalendar();
  mountStory();
  mountFamily();

  initCountdown();
  initRevealIO();
  initLightbox();
  if (WEDDING_CONFIG.confetti?.enabled) initConfetti();
});

/* ========= HERO ========= */
function mountHero(){
  const couple = `${WEDDING_CONFIG.groomName} & ${WEDDING_CONFIG.brideName}`;
  $('#couple-names').textContent = couple;

  const d = fmtDate(WEDDING_CONFIG.weddingDate);
  $('#wedding-date').textContent = d.toLocaleDateString('vi-VN', {weekday:'long', day:'2-digit', month:'2-digit', year:'numeric'});

  $('#event-location').textContent = WEDDING_CONFIG.location;
  $('#hero-bg').style.backgroundImage = `url(${WEDDING_CONFIG.heroImage})`;

  const wrap = $('#hero-photos');
  wrap.innerHTML = '';
  (WEDDING_CONFIG.heroPhotos || []).slice(0,2).forEach(src=>{
    const el = document.createElement('div');
    el.className = 'ph reveal';
    el.innerHTML = `<img src="${src}" alt="Hero photo">`;
    wrap.appendChild(el);
  });
}

/* ========= COUNTDOWN ========= */
function initCountdown(){
  const box = $('#countdown-box');
  if(!box) return;

  const target = fmtDate(WEDDING_CONFIG.weddingDate).getTime();
  const makeUnit = (num,lbl) => `<div class="unit"><div class="num">${num}</div><div class="lbl">${lbl}</div></div>`;

  const tick = () =>{
    const now = Date.now();
    let diff = target - now;
    if (diff <= 0){
      box.innerHTML = `<div class="unit"><div class="num">0</div><div class="lbl">Hạnh phúc 💍</div></div>`;
      clearInterval(tmr);
      return;
    }
    const d = Math.floor(diff/(1000*60*60*24));
    diff%=1000*60*60*24;
    const h = Math.floor(diff/(1000*60*60));
    diff%=1000*60*60;
    const m = Math.floor(diff/(1000*60));
    diff%=1000*60;
    const s = Math.floor(diff/1000);

    box.innerHTML = makeUnit(d,'Ngày')+makeUnit(h,'Giờ')+makeUnit(m,'Phút')+makeUnit(s,'Giây');
  };

  tick();
  const tmr = setInterval(tick,1000);
}

/* ========= VIDEO ========= */
function mountVideo(){
  $('#wedding-video').src = WEDDING_CONFIG.videoUrl || '';
}

/* ========= GALLERY ========= */
function mountGallery(){
  const grid = $('#gallery-grid');
  grid.innerHTML = '';
  (WEDDING_CONFIG.gallery||[]).forEach((item,i)=>{
    const pic = document.createElement('button');
    pic.className = 'pic reveal' + (item.tall?' tall':'');
    pic.innerHTML = `<img src="${item.src}" alt="Ảnh ${i+1}">`;
    pic.addEventListener('click', ()=>openLightbox(item.src));
    grid.appendChild(pic);
  });
}

/* ========= LIGHTBOX ========= */
function initLightbox(){
  const dlg = $('#lightbox');
  $('#lightbox-close').addEventListener('click', ()=>dlg.close());
  dlg.addEventListener('click', (e)=>{ if(e.target===dlg) dlg.close(); });
}
function openLightbox(src){
  $('#lightbox-img').src = src;
  $('#lightbox').showModal();
}

/* ========= CALENDAR ========= */
function mountCalendar(){
  const d = fmtDate(WEDDING_CONFIG.weddingDate);
  const yyyy = d.getFullYear(), mm = d.getMonth(), dd = d.getDate();
  const monthLabel = d.toLocaleDateString('vi-VN', {month:'long', year:'numeric'});
  const weekday = d.toLocaleDateString('vi-VN', {weekday:'long'});

  $('#cal-dayname').textContent = weekday;
  $('#cal-day').textContent = dd.toString().padStart(2,'0');
  $('#cal-month-year').textContent = monthLabel;
  $('#map-link').href = WEDDING_CONFIG.mapUrl;

  const first = new Date(yyyy, mm, 1);
  const last = new Date(yyyy, mm+1, 0);
  const startIdx = (first.getDay()+6)%7;
  const grid = $('#calendar-grid');
  grid.innerHTML = '';

  ["T2","T3","T4","T5","T6","T7","CN"].forEach(w=>{
    const wk = document.createElement('div');
    wk.className = 'wk';
    wk.textContent = w;
    grid.appendChild(wk);
  });

  for(let i=0;i<startIdx;i++){
    const c = document.createElement('div');
    c.className = 'cell';
    c.style.visibility='hidden';
    grid.appendChild(c);
  }

  for(let day=1; day<=last.getDate(); day++){
    const c = document.createElement('div');
    c.className = 'cell';
    c.textContent = day;
    if(day===dd) c.classList.add('is-today');
    grid.appendChild(c);
  }

  const tl = $('#timeline');
  tl.innerHTML = '';
  (WEDDING_CONFIG.timeline||[]).forEach(it=>{
    const b = document.createElement('span');
    b.className='badge-time';
    b.textContent = `${it.time} • ${it.label}`;
    tl.appendChild(b);
  });
}

/* ========= STORY ========= */
function mountStory(){
  const wrap = $('#story-content');
  wrap.innerHTML = '';
  (WEDDING_CONFIG.story||[]).forEach((s,idx)=>{
    const block = document.createElement('article');
    block.className = 'block reveal';
    block.innerHTML = `
      <div class="ph"><img src="${s.img}" alt="${s.title||'Story'}" loading="lazy"></div>
      <div class="txt">
        ${s.title?`<h3>${s.title}</h3>`:''}
        <p>${s.text||''}</p>
      </div>
    `;
    wrap.appendChild(block);
  });
}

/* ========= FAMILY ========= */
function mountFamily(){
  const list = $('#family-list');
  list.innerHTML = '';
  (WEDDING_CONFIG.family||[]).forEach(f=>{
    const card = document.createElement('div');
    card.className = 'family-card reveal';
    card.innerHTML = `
      <div class="avatar"><img src="${f.img}" alt="${f.name}" /></div>
      <div class="name">${f.name}</div>
      <div class="role">${f.role||''}</div>
    `;
    list.appendChild(card);
  });
}

/* ========= Reveal In/Out ========= */
function initRevealIO(){
  const els = $$('.reveal');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(ent=>{
      if(ent.isIntersecting){
        ent.target.classList.add('in');
        ent.target.classList.remove('out');
      }else{
        ent.target.classList.remove('in');
        ent.target.classList.add('out');
      }
    });
  }, {threshold:.15});
  els.forEach(el=>io.observe(el));
}

/* ========= Confetti ========= */
function initConfetti(){
  const layer = $('#confetti-layer');
  const sprites = WEDDING_CONFIG.confetti?.sprites || ["💖","✨","🎉","🌸"];

  const make = () => {
    const span = document.createElement('span');
    span.className = 'confetti';
    span.textContent = sprites[Math.floor(Math.random()*sprites.length)];
    const size = Math.random() * 16 + 18; // 18–34px
    span.style.fontSize = size + 'px';
    span.style.left = Math.random() * 100 + 'vw';
    span.style.animationDuration = (Math.random() * 4 + 6) + 's';
    span.style.animationDelay = (Math.random() * 2) + 's';
    span.style.transform = `rotate(${Math.random()*360}deg)`;
    layer.appendChild(span);
    setTimeout(()=> span.remove(), 12000);
  };

  setInterval(make, 500);
}
