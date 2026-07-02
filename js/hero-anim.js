
document.addEventListener('DOMContentLoaded', () => {

  /* ---------- PARALLAX ---------- */
  const heroBg = document.getElementById('heroBg');
  const heroGrid = document.getElementById('heroGrid');
  function parallax(){
    const y = window.scrollY;
    if(y < window.innerHeight){
      if(heroBg) heroBg.style.transform = `translateY(${y*0.15}px)`;
      if(heroGrid) heroGrid.style.transform = `translateY(${y*0.3}px)`;
    }
  }
  window.addEventListener('scroll', parallax, { passive:true });

  /* ---------- HERO CHAR SPLIT ---------- */
  function splitHero(){
    document.querySelectorAll('#heroTitle .split-line').forEach((line, li) => {
      const text = line.textContent;
      line.innerHTML = '';
      [...text].forEach((ch, i) => {
        const span = document.createElement('span');
        span.className = 'char';
        span.style.animationDelay = (0.15 + li*0.35 + i*0.028) + 's';
        span.textContent = ch === ' ' ? '\u00A0' : ch;
        line.appendChild(span);
      });
    });
    const lines = document.querySelectorAll('#heroTitle .split-line');
    if(lines.length > 1) {
      lines[1].querySelectorAll('.char').forEach(c => c.style.color = 'var(--clr-orange, #ff6a00)');
    }
  }
  splitHero();

  /* ---------- CURSOR SPOTLIGHT (hero only) ---------- */
  const spotlight = document.getElementById('spotlight');
  const heroEl = document.querySelector('.hero');
  if(heroEl && spotlight) {
    heroEl.addEventListener('mousemove', (e) => {
      const r = heroEl.getBoundingClientRect();
      spotlight.style.setProperty('--sx', (e.clientX - r.left) + 'px');
      spotlight.style.setProperty('--sy', (e.clientY - r.top) + 'px');
    });
  }

  /* ---------- HERO CARD 3D TILT ---------- */
  const heroCardWrap = document.getElementById('heroCardWrap');
  const heroCard = document.getElementById('heroCard');
  if(matchMedia('(pointer:fine)').matches && heroCardWrap && heroCard){
    heroCardWrap.addEventListener('mousemove', (e) => {
      const r = heroCardWrap.getBoundingClientRect();
      const px = (e.clientX - r.left)/r.width - 0.5;
      const py = (e.clientY - r.top)/r.height - 0.5;
      heroCard.style.transform = `rotateY(${px*10}deg) rotateX(${-py*10}deg)`;
    });
    heroCardWrap.addEventListener('mouseleave', () => { heroCard.style.transform = 'rotateY(0) rotateX(0)'; });
  }

  /* ---------- FLOATING PARTICLES ---------- */
  function initParticles(){
    const container = document.getElementById('particles');
    if(!container) return;
    const count = window.innerWidth < 640 ? 10 : 22;
    for(let i=0;i<count;i++){
      const p = document.createElement('div');
      p.className='particle';
      const size = Math.random()*3+1.5;
      p.style.width=size+'px'; p.style.height=size+'px';
      p.style.left=Math.random()*100+'%'; p.style.bottom='-10px';
      p.style.animationDuration=(Math.random()*12+10)+'s';
      p.style.animationDelay=(Math.random()*10)+'s';
      container.appendChild(p);
    }
  }
  initParticles();

  /* ============================================================
     FUTURISTIC RETICLE CURSOR
     - Outer orange ring with slow spin tick marks
     - Inner glowing dot
     - Crosshair lines (top/right/bottom/left) that extend on hover
     - Smooth lag-follow for the ring
     ============================================================ */
  if(!matchMedia('(pointer:fine)').matches) return; // skip on touch

  // Activate CSS cursor override
  document.documentElement.classList.add('gb-cursor-active');

  // Inject cursor HTML
  const cursorHTML = `
    <div id="gb-cursor-ring">
      <svg class="gb-reticle-svg" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!-- Outer ring -->
        <circle cx="30" cy="30" r="26" stroke="rgba(255,106,0,0.65)" stroke-width="1" />
        <!-- Rotating tick ring -->
        <g class="gb-spin-group">
          <line x1="30" y1="2"  x2="30" y2="7"  stroke="rgba(255,106,0,0.9)" stroke-width="1.5" />
          <line x1="58" y1="30" x2="53" y2="30" stroke="rgba(255,106,0,0.9)" stroke-width="1.5" />
          <line x1="30" y1="58" x2="30" y2="53" stroke="rgba(255,106,0,0.9)" stroke-width="1.5" />
          <line x1="2"  y1="30" x2="7"  y2="30" stroke="rgba(255,106,0,0.9)" stroke-width="1.5" />
        </g>
        <!-- Inner thin ring -->
        <circle cx="30" cy="30" r="14" stroke="rgba(255,106,0,0.25)" stroke-width="0.7" />
      </svg>
      <!-- Crosshair arms -->
      <div class="gb-ch gb-ch-t"></div>
      <div class="gb-ch gb-ch-r"></div>
      <div class="gb-ch gb-ch-b"></div>
      <div class="gb-ch gb-ch-l"></div>
    </div>
    <div id="gb-cursor-dot"></div>
  `;
  document.body.insertAdjacentHTML('beforeend', cursorHTML);

  const ring = document.getElementById('gb-cursor-ring');
  const dot  = document.getElementById('gb-cursor-dot');

  // Hide native cursor sitewide
  document.documentElement.style.cursor = 'none';

  let mx = window.innerWidth/2, my = window.innerHeight/2;
  let rx = mx, ry = my;

  // Instant dot
  window.addEventListener('mousemove', (e) => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate(${mx}px, ${my}px)`;
  });

  // Lag ring
  (function loop(){
    rx += (mx - rx) * 0.14;
    ry += (my - ry) * 0.14;
    ring.style.transform = `translate(${rx}px, ${ry}px)`;
    requestAnimationFrame(loop);
  })();

  // Expand on interactive elements
  const interactables = 'a, button, input, textarea, select, [role="button"], .magnetic, .svc-card, .veh-card, .filter-pill';
  document.querySelectorAll(interactables).forEach(el => {
    el.addEventListener('mouseenter', () => {
      ring.classList.add('gb-cursor-expand');
      dot.classList.add('gb-dot-expand');
    });
    el.addEventListener('mouseleave', () => {
      ring.classList.remove('gb-cursor-expand');
      dot.classList.remove('gb-dot-expand');
    });
  });

  // Hide when pointer leaves window
  document.addEventListener('mouseleave', () => { ring.style.opacity='0'; dot.style.opacity='0'; });
  document.addEventListener('mouseenter', () => { ring.style.opacity='1'; dot.style.opacity='1'; });

  // Click ripple
  window.addEventListener('mousedown', () => ring.classList.add('gb-cursor-click'));
  window.addEventListener('mouseup',   () => ring.classList.remove('gb-cursor-click'));

  /* ============================================================
     GLOBAL SCAN LINE (top → bottom, looping)
     ============================================================ */
  const scanLine = document.createElement('div');
  scanLine.id = 'gb-scan-line';
  document.body.appendChild(scanLine);

});
