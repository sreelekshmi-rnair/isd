/* Movement for the dark design. Everything still works if this file does not load,
   if the visitor prefers reduced motion, or if "Pause motion" is switched on. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const still = () => calm || root.classList.contains('still');
  const wide = matchMedia('(min-width:901px)');
  const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));
  if (!calm) root.classList.add('mv');

  /* swap the active item in a set and wipe the new one in */
  const swap = (all, next) => {
    if (next.classList.contains('on')) return false;
    all.forEach(x => { x.classList.toggle('was', x.classList.contains('on')); x.classList.remove('on', 'go1'); });
    next.classList.add('on', 'go1');
    return true;
  };

  /* opening slides */
  const stage = $('.stage');
  if (stage) {
    const slides = $$('.s', stage), tabs = $$('.dial>div button', stage), hold = $('.hold', stage);
    const LENGTH = 7000;
    let n = 0, spent = 0, last = 0, held = false, visible = true;
    const show = i => {
      n = (i + slides.length) % slides.length;
      spent = 0;
      if (!swap(slides, slides[n])) return;
      slides.forEach((s, k) => { s.inert = k !== n; });
      tabs.forEach((t, k) => { t.toggleAttribute('aria-current', false); if (k === n) t.setAttribute('aria-current', 'true'); t.style.setProperty('--p', 0); });
    };
    tabs.forEach((t, i) => { t.onclick = () => show(i); });
    const setHold = on => {
      held = on;
      hold.setAttribute('aria-pressed', on);
      $('i', hold).className = 'fa-solid fa-' + (on ? 'play' : 'pause');
    };
    hold.onclick = () => setHold(!held);
    if (calm) setHold(true);
    let x0 = null;
    stage.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener('touchend', e => {
      const d = e.changedTouches[0].clientX - x0;
      if (Math.abs(d) > 50) show(n + (d < 0 ? 1 : -1));
    }, { passive: true });
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(stage);
    const tick = t => {
      const dt = Math.min(100, t - last);
      last = t;
      if (!held && visible && !still() && !document.hidden) {
        spent += dt;
        tabs[n].style.setProperty('--p', clamp(spent / LENGTH));
        if (spent > LENGTH) show(n + 1);
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* nine areas: point at or tab to a name to change the picture */
  const areas = $$('.areas li');
  areas.forEach(li => {
    let wait;
    const pick = () => { if (wide.matches) swap(areas, li); };
    li.addEventListener('mouseenter', () => { wait = setTimeout(pick, 90); });
    li.addEventListener('mouseleave', () => clearTimeout(wait));
    li.addEventListener('focusin', pick);
  });

  /* ink film inside the letters: loaded only when needed, not on phones */
  const film = $('.art video');
  const runFilm = on => { if (film && film.src) on && !still() ? film.play().catch(() => {}) : film.pause(); };
  if (film) new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !film.src && wide.matches && !still()) {
      film.src = film.dataset.src;
      film.onplaying = () => film.classList.add('ready');
    }
    runFilm(e.isIntersecting);
  }, { rootMargin: '300px' }).observe(film.parentElement);

  /* scroll scenes */
  const win = $('.win'), art = $('.art'), path = $('.path'), rail = $('.rail'), drifts = $$('[data-drift]');
  let slack = 0;
  const layout = () => {
    const on = wide.matches && innerHeight > 560 && !still();
    if (win) { win.classList.toggle('live', on); if (!on) { art.style.removeProperty('--w'); art.style.removeProperty('--y'); win.style.removeProperty('--f'); } }
    if (path) {
      path.classList.toggle('live', on);
      rail.style.transform = '';
      slack = on ? rail.scrollWidth - innerWidth : 0;
      path.style.height = on ? innerHeight + slack + 'px' : '';
    }
    draw();
  };
  const part = el => {
    const r = el.getBoundingClientRect();
    return clamp(-r.top / (r.height - innerHeight));
  };
  function draw() {
    const head = $('.header');
    head.classList.toggle('solid', scrollY > 40);
    document.body.classList.toggle('past', scrollY > innerHeight * .7);
    if (win && win.classList.contains('live')) {
      const p = part(win), k = 1 - Math.pow(1 - clamp(p / .68), 3);
      /* the letters end up centred in the room left above the closing text, never over it */
      const top = 96, room = Math.max(160, $('.tell', win).offsetTop - top - 28);
      const end = Math.min(innerWidth * .47, 680, room * 1.8), start = innerWidth * 3;
      const w = start + (end - start) * k;
      art.style.setProperty('--w', w + 'px');
      art.style.setProperty('--y', top + room / 2 - w / 1.8 / 2 + 'px');
      win.style.setProperty('--f', clamp((p - .5) / .22));
    }
    else if (win && !still() && !wide.matches) {
      const k = clamp(1 - art.getBoundingClientRect().top / (innerHeight * .8));
      art.style.setProperty('--w', 84 + 190 * Math.pow(1 - k, 2) + 'vw');
    }
    if (path && path.classList.contains('live')) {
      const p = part(path);
      rail.style.transform = `translate3d(${-p * slack}px,0,0)`;
      path.style.setProperty('--g', p);
    }
    if (!still()) drifts.forEach(d => {
      const r = d.getBoundingClientRect();
      if (r.bottom > 0 && r.top < innerHeight) d.style.setProperty('--d', ((r.top + r.height / 2) / innerHeight - .5) * -14 + '%');
    });
  }
  let queued = false;
  addEventListener('scroll', () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; draw(); });
  }, { passive: true });
  addEventListener('resize', layout);
  addEventListener('load', layout);
  new MutationObserver(layout).observe(root, { attributeFilter: ['class'] });
  layout();
  if (rail) rail.addEventListener('focusin', e => {
    if (path.classList.contains('live') && e.target.closest('.end')) scrollTo({ top: path.offsetTop + slack, behavior: 'instant' });
  });

  /* pictures open along the logo's diagonal the first time they are seen */
  if (!still()) {
    const seen = new IntersectionObserver(list => list.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.firstElementChild.classList.add('in');
      seen.unobserve(e.target);
    }), { threshold: .15 });
    $$('.inner .area>img,.inner .card>img,.prose>img,.projs a>img').forEach(im => {
      if (im.getBoundingClientRect().top < innerHeight) return;
      const box = document.createElement('div');
      box.className = 'wipebox';
      im.replaceWith(box);
      const inner = document.createElement('div');
      inner.className = 'wp';
      inner.append(im);
      box.append(inner);
      seen.observe(box);
    });
  }
})();

/* More movement in the spirit of the reference: blocks rise into place, headings open
   upwards, numbers count up, a line shows reading progress, the header steps aside while
   reading and pages change with a diagonal sweep. All of it is skipped when motion is off. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const still = () => calm || root.classList.contains('still');

  /* 1. blocks rise and grow into place, one after another */
  const BLOCKS = 'h2,h3,p,li,details,dl>div,table,figure,blockquote,form,.btn,.go,.card,.gal>button,.track>a,.aside,.steps>li';
  const SKIP = '.stage,.win,.path,.roll,.phead,.nav,.dial,form *';
  const settle = el => el.classList.remove('rv', 'rv-h', 'rv-in');
  const show = new IntersectionObserver(list => {
    list.filter(e => e.isIntersecting).forEach((e, i) => {
      const el = e.target, wait = Math.min(i, 6) * 80;
      show.unobserve(el);
      el.style.transitionDelay = wait + 'ms';
      el.classList.add('rv-in');
      setTimeout(() => { el.style.transitionDelay = ''; settle(el); }, 1400 + wait);
    });
  }, { rootMargin: '0px 0px -6% 0px' });
  if (!still()) {
    $$('main ' + BLOCKS.split(',').join(',main ') + ',.footer .cols>div,.footer .copy').forEach(el => {
      if (el.closest(SKIP) || el.parentElement.closest('.rv')) return;
      const r = el.getBoundingClientRect();
      if (r.top < innerHeight) return;                            /* already on screen: leave it */
      if (r.left >= innerWidth || r.right <= 0) return;           /* waiting off to the side in a sliding row */
      el.classList.add('rv');
      if (/^H[23]$/.test(el.tagName) || el.classList.contains('mega')) el.classList.add('rv-h');
      show.observe(el);
    });
  }
  /* safety net: a fast fling or a jump to a #part never leaves a block hidden above the view */
  let net = 0;
  addEventListener('scroll', () => {
    if (net) return;
    net = setTimeout(() => {
      net = 0;
      $$('.rv:not(.rv-in)').forEach(el => { if (el.getBoundingClientRect().top < innerHeight * .9) { show.unobserve(el); el.classList.add('rv-in'); setTimeout(() => settle(el), 1300); } });
    }, 200);
  }, { passive: true });
  /* switching "Pause motion" on shows everything at once */
  new MutationObserver(() => { if (still()) $$('.rv').forEach(settle); }).observe(root, { attributeFilter: ['class'] });

  /* 2. numbers count up the first time they are seen */
  const win = $('.win'), nums = $$('.fact dd');
  const count = dd => {
    if (dd.dataset.counted) return;
    dd.dataset.counted = 1;
    const m = dd.textContent.match(/^(\d+)(.*)$/);
    if (!m || still()) return;
    const end = +m[1], rest = m[2], t0 = performance.now(), LEN = 1300;
    const step = t => {
      const k = Math.min(1, (t - t0) / LEN);
      dd.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))) + rest;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const live = () => win && win.classList.contains('live');
  const shown = () => parseFloat(win.style.getPropertyValue('--f') || 0) > .15;
  const seenNums = new IntersectionObserver(list => list.forEach(e => {
    /* on wide screens the facts fade in late inside the pinned scene: wait for them */
    if (e.isIntersecting && (!live() || shown())) count(e.target);
  }), { threshold: .6 });
  nums.forEach(d => seenNums.observe(d));
  if (win) addEventListener('scroll', () => { if (live() && shown()) nums.forEach(count); }, { passive: true });

  /* 3. reading-progress line, and a header that steps aside while reading down */
  const head = $('.header');
  const bar = document.createElement('i');
  bar.className = 'prog';
  bar.setAttribute('aria-hidden', 'true');
  head.append(bar);
  let lastY = scrollY, busy = false;
  const onScroll = () => {
    busy = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    const open = $('.nav.open') || head.contains(document.activeElement);
    const down = scrollY > lastY + 4, up = scrollY < lastY - 4;
    if (still() || open || scrollY < innerHeight * .6 || up) head.classList.toggle('away', false);
    else if (down) head.classList.add('away');
    if (down || up) lastY = scrollY;
  };
  addEventListener('scroll', () => { if (!busy) { busy = true; requestAnimationFrame(onScroll); } }, { passive: true });
  head.addEventListener('focusin', () => head.classList.toggle('away', false));
  onScroll();

  /* 4. diagonal sweep between pages */
  const veil = $('.veil');
  if (!veil) return;
  const clear = () => { root.classList.toggle('veiled', false); veil.classList.toggle('cover', false); veil.classList.toggle('leave', false); };
  if (root.classList.contains('veiled')) {
    requestAnimationFrame(() => requestAnimationFrame(() => {
      veil.classList.add('leave');
      setTimeout(clear, 900);
    }));
  }
  addEventListener('pageshow', e => { if (e.persisted) clear(); });
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || still() || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if ((a.target && a.target !== '_self') || a.hasAttribute('download')) return;
    if (a.protocol !== location.protocol || a.host !== location.host || !/(\.html|\/)$/.test(a.pathname)) return;
    if (a.pathname === location.pathname && a.search === location.search) return;   /* same page, maybe a #part */
    e.preventDefault();
    try { sessionStorage.setItem('veil', '1'); } catch {}
    veil.classList.add('cover');
    setTimeout(() => { location.href = a.href; }, 560);
  });
})();


/* Depth: the page answers the pointer in 3D. A field of light drifts towards the viewer in
   the opening, slides and page heads lean with the pointer and sink away on scroll, cards
   tilt with a moving highlight, buttons pull towards the pointer, headings flip up word by
   word, sideways rows turn like a carousel, and a ring follows the pointer.
   Skipped for reduced motion, "Pause motion", and touch screens where it makes no sense. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (calm) return;
  const still = () => root.classList.contains('still');
  const fine = matchMedia('(hover:hover) and (pointer:fine)');
  const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));
  root.classList.add('mv3');

  /* shared pointer, eased each frame */
  const ptr = { x: innerWidth / 2, y: innerHeight / 2, nx: 0, ny: 0, sx: 0, sy: 0, on: false };
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    ptr.x = e.clientX; ptr.y = e.clientY; ptr.on = true;
    ptr.nx = e.clientX / innerWidth * 2 - 1;
    ptr.ny = e.clientY / innerHeight * 2 - 1;
  }, { passive: true });
  document.addEventListener('pointerleave', () => { ptr.nx = ptr.ny = 0; ptr.on = false; });

  /* 1. headings flip up word by word (they ride the reveal from the block above) */
  const split = h => {
    if (h.classList.contains('w3')) return;
    let i = 0;
    const walk = node => [...node.childNodes].forEach(c => {
      if (c.nodeType === 3) {
        const frag = document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(part); return; }
          const w = document.createElement('span'), s = document.createElement('span');
          w.className = 'w'; s.textContent = part; s.style.setProperty('--i', i++);
          w.append(s); frag.append(w);
        });
        c.replaceWith(frag);
      } else if (c.nodeType === 1 && !c.matches('i,svg,img')) walk(c);
    });
    walk(h);
    h.classList.add('w3');
  };
  $$('main .hd, main .mega, .tell h2, .rail h3, .made b').forEach(h => { if (!h.closest('.stage')) split(h); });
  const ph = $('.phead h1');
  if (ph && !still()) {
    split(ph);
    ph.classList.add('pre');
    requestAnimationFrame(() => requestAnimationFrame(() => ph.classList.remove('pre')));
  }

  /* 2. light drifting towards the viewer in the opening slides */
  const stage = $('.stage');
  let field = null;
  if (stage) {
    const cv = document.createElement('canvas');
    cv.className = 'field';
    cv.setAttribute('aria-hidden', 'true');
    stage.append(cv);
    const cx = cv.getContext('2d');
    let W = 0, H = 0, dpr = 1, pts = [], visible = true;
    const N = () => innerWidth > 900 ? 150 : 60;
    const seed = p => { p.x = (Math.random() * 2 - 1) * 1.6; p.y = (Math.random() * 2 - 1) * 1.1; p.z = p.z0 = .25 + Math.random() * 1.1; p.c = Math.random() < .22; return p; };
    const size = () => {
      dpr = Math.min(2, devicePixelRatio || 1);
      W = stage.clientWidth; H = stage.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      pts = Array.from({ length: N() }, () => seed({}));
    };
    size();
    addEventListener('resize', size);
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(stage);
    field = t => {
      if (!visible || document.hidden) return;
      cx.clearRect(0, 0, W, H);
      if (still()) return;
      const f = Math.min(W, H) * .9, camX = ptr.sx * .25, camY = ptr.sy * .18;
      const out = [];
      for (const p of pts) {
        p.z -= .0016;
        if (p.z < .08) { seed(p); p.z = 1.35; }
        const X = W / 2 + (p.x - camX) / p.z * f * .55, Y = H / 2 + (p.y - camY) / p.z * f * .55;
        if (X < -40 || X > W + 40 || Y < -40 || Y > H + 40) continue;
        const near = clamp(1 - p.z / 1.35), fade = clamp((1.35 - p.z) * 4) * clamp((p.z - .08) * 8);
        out.push([X, Y, near, fade, p.c]);
      }
      cx.lineWidth = 1;
      for (let i = 0; i < out.length; i++) for (let j = i + 1; j < out.length; j++) {
        const a = out[i], b = out[j], dx = a[0] - b[0], dy = a[1] - b[1], d = dx * dx + dy * dy;
        if (d > 15000) continue;
        cx.strokeStyle = `rgba(120,215,255,${(1 - d / 15000) * .16 * Math.min(a[3], b[3])})`;
        cx.beginPath(); cx.moveTo(a[0], a[1]); cx.lineTo(b[0], b[1]); cx.stroke();
      }
      for (const [X, Y, near, fade, c] of out) {
        const r = .6 + near * near * 3.2;
        cx.fillStyle = c ? `rgba(80,210,255,${.85 * fade})` : `rgba(255,255,255,${.55 * fade})`;
        cx.beginPath(); cx.arc(X, Y, r, 0, 6.2832); cx.fill();
      }
    };
  }

  /* 3. cards tilt towards the pointer, with a highlight that follows it */
  const TILT = '.made .track>a,.projs>a,.card,.gal>button,.plist>div,.ind .tile,.work .shot';
  $$(TILT).forEach(el => {
    el.classList.add('tilt');
    const glare = document.createElement('i');
    glare.className = 'glare';
    glare.setAttribute('aria-hidden', 'true');
    (el.querySelector('.frame') || el).append(glare);
    const deg = el.matches('.work .shot') ? 4 : 9;
    el.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse' || still()) return;
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.setProperty('--ry', (x - .5) * deg * 2 + 'deg');
      el.style.setProperty('--rx', (.5 - y) * deg * 2 + 'deg');
      el.style.setProperty('--mx', x * 100 + '%');
      el.style.setProperty('--my', y * 100 + '%');
      el.classList.add('tilting');
    });
    el.addEventListener('pointerleave', () => {
      el.classList.remove('tilting');
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    });
  });

  /* 4. buttons are pulled towards the pointer */
  $$('.btn,.nav a.cta,.arrows button,.dial .hold,.chat,.up,.go').forEach(el => {
    el.classList.add('mag');
    const pull = el.matches('.go') ? .18 : .32;
    el.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse' || still()) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--gx', (e.clientX - r.left - r.width / 2) * pull + 'px');
      el.style.setProperty('--gy', (e.clientY - r.top - r.height / 2) * pull + 'px');
    });
    el.addEventListener('pointerleave', () => { el.style.setProperty('--gx', '0px'); el.style.setProperty('--gy', '0px'); });
  });

  /* 5. a ring that follows the pointer and says what a click will do */
  let ring = null, label = null, rx = ptr.x, ry = ptr.y;
  if (fine.matches) {
    ring = document.createElement('div');
    ring.className = 'cur';
    ring.setAttribute('aria-hidden', 'true');
    ring.innerHTML = '<i></i><b></b>';
    label = ring.querySelector('b');
    document.body.append(ring);
    document.addEventListener('pointerover', e => {
      const t = e.target.closest('a,button,summary,label,select,input,textarea,[role=button]');
      const view = e.target.closest('.made .track>a,.projs>a,.gal>button,.rail li:not(.end)');
      ring.classList.toggle('big', !!t && !view);
      ring.classList.toggle('view', !!view);
      label.textContent = view ? (e.target.closest('.gal') ? 'Open' : 'View') : '';
      ring.classList.toggle('txt', !!e.target.closest('input,textarea,select'));
    });
    addEventListener('pointerdown', () => ring.classList.add('press'));
    addEventListener('pointerup', () => ring.classList.remove('press'));
  }

  /* 6. scroll-linked depth */
  const phead = $('.phead');
  const turn = $$('.rail li:not(.end), .made .track>a');
  const lean = $$('.made .track, .gal, .inner .area>.wipebox, .inner .area>img, .three, .topics');
  turn.forEach(el => el.classList.add('turn'));
  lean.forEach(el => el.classList.add('lean'));
  const scrolled = () => {
    const off = still();
    if (stage) stage.style.setProperty('--sp', off ? 0 : clamp(scrollY / stage.offsetHeight));
    if (phead) phead.style.setProperty('--sp', off ? 0 : clamp(scrollY / phead.offsetHeight));
    turn.forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const c = clamp((r.left + r.width / 2) / innerWidth * 2 - 1, -1.4, 1.4);
      el.style.setProperty('--cf', off ? '0deg' : c * -14 + 'deg');
    });
    lean.forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      el.style.setProperty('--e', off ? 0 : clamp((r.top - innerHeight * .35) / (innerHeight * .65)));
    });
  };
  let q = false;
  const kick = () => { if (!q) { q = true; requestAnimationFrame(() => { q = false; scrolled(); }); } };
  addEventListener('scroll', kick, { passive: true });
  addEventListener('resize', kick);
  $$('.track,.rail').forEach(t => t.addEventListener('scroll', kick, { passive: true }));
  new MutationObserver(kick).observe(root, { attributeFilter: ['class'] });
  scrolled();

  /* one loop for the pointer-driven parts */
  const loop = t => {
    const off = still();
    ptr.sx += ((off ? 0 : ptr.nx) - ptr.sx) * .06;
    ptr.sy += ((off ? 0 : ptr.ny) - ptr.sy) * .06;
    const px = ptr.sx.toFixed(4), py = ptr.sy.toFixed(4);
    if (stage) { stage.style.setProperty('--px', px); stage.style.setProperty('--py', py); }
    if (phead) { phead.style.setProperty('--px', px); phead.style.setProperty('--py', py); }
    if (field) field(t);
    if (ring) {
      rx += (ptr.x - rx) * .2; ry += (ptr.y - ry) * .2;
      ring.style.transform = `translate3d(${rx}px,${ry}px,0)`;
      ring.classList.toggle('on', ptr.on && !off);
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
})();
