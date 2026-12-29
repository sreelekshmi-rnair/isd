(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* navigation */
  const nav = $('.nav'), burger = $('.burger');
  burger.onclick = () => {
    const open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  const closeNav = () => {
    nav.classList.remove('open');
    burger.setAttribute('aria-expanded', false);
    document.body.style.overflow = '';
  };
  const closeDrops = except => $$('.nav li.open').forEach(li => {
    if (li === except) return;
    li.classList.remove('open');
    $('.drop', li).setAttribute('aria-expanded', false);
  });
  $$('.nav .drop').forEach(b => b.onclick = () => {
    const li = b.parentElement;
    closeDrops(li);
    b.setAttribute('aria-expanded', li.classList.toggle('open'));
  });
  $$('.nav a').forEach(a => a.addEventListener('click', closeNav));
  document.addEventListener('click', e => { if (!e.target.closest('.nav')) closeDrops(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeDrops(); closeNav(); } });

  /* hero video */
  const video = $('.hero video');
  if (video && calm) { video.removeAttribute('autoplay'); video.pause(); }

  /* news bar: changes every 5s, stops on hover, focus or pause */
  const bar = $('.news');
  let stopNews = () => {};
  if (bar) {
    const list = $$('li', bar), btn = $('button', bar);
    let n = 0, hold = false, off = false;
    stopNews = on => {
      off = on;
      btn.setAttribute('aria-pressed', on);
      $('i', btn).className = 'fa-solid fa-' + (on ? 'play' : 'pause');
    };
    stopNews(calm);
    btn.onclick = () => stopNews(!off);
    bar.onmouseenter = () => hold = true;
    bar.onmouseleave = () => hold = false;
    setInterval(() => {
      if (off || hold || $('ul', bar).contains(document.activeElement)) return;
      list[n].classList.remove('on');
      n = (n + 1) % list.length;
      list[n].classList.add('on');
    }, 5000);
  }

  /* career tabs (arrow keys move between them) */
  $$('[data-tabs]').forEach(box => {
    const tabs = $$('[role=tab]', box);
    const pick = t => tabs.forEach(x => {
      const on = x === t;
      x.setAttribute('aria-selected', on);
      x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
    });
    tabs.forEach((t, i) => {
      t.onclick = () => pick(t);
      t.onkeydown = e => {
        const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
        if (!d) return;
        e.preventDefault();
        const to = tabs[(i + d + tabs.length) % tabs.length];
        pick(to);
        to.focus();
      };
    });
  });

  /* sliders: native scroll-snap with arrows, dots and thumbnails */
  $$('[data-slider]').forEach(box => {
    const track = $('.track', box), items = [...track.children];
    const prev = $('.prev', box), next = $('.next', box);
    const marks = $$('.thumbs button', box);
    const step = () => items.length > 1 ? items[1].offsetLeft - items[0].offsetLeft : track.clientWidth;
    const index = () => Math.round(track.scrollLeft / step());
    const go = i => track.scrollTo({ left: i * step(), behavior: calm ? 'auto' : 'smooth' });
    const dots = $('.dots', box);
    if (dots) items.forEach((_, i) => {
      const b = document.createElement('button');
      b.setAttribute('aria-label', `Go to slide ${i + 1}`);
      dots.append(b);
      marks.push(b);
    });
    marks.forEach((b, i) => b.onclick = () => go(i));
    const sync = () => {
      const i = index(), end = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
      marks.forEach((b, k) => b.setAttribute('aria-current', k === i));
      if (prev) { prev.disabled = track.scrollLeft < 4; next.disabled = end; }
    };
    if (prev) { prev.onclick = () => go(index() - 1); next.onclick = () => go(index() + 1); }
    track.addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true });
    addEventListener('resize', sync);
    sync();
  });

  /* back to top */
  const up = $('.up');
  addEventListener('scroll', () => up.classList.toggle('on', scrollY > 700), { passive: true });
  up.onclick = () => scrollTo({ top: 0 });

  /* accessibility menu */
  const acc = $('.acc'), panel = $('div', acc), toggle = $('button', acc);
  toggle.onclick = () => { panel.hidden = !panel.hidden; toggle.setAttribute('aria-expanded', !panel.hidden); };
  const apply = {
    text: on => $('main').classList.toggle('big-text', on),
    contrast: on => document.documentElement.classList.toggle('contrast', on),
    motion: on => { document.documentElement.classList.toggle('still', on); stopNews(on || calm); if (video) on || calm ? video.pause() : video.play().catch(() => {}); }
  };
  $$('[data-acc]').forEach(b => {
    const key = b.dataset.acc, store = 'isd-' + key;
    const set = on => { b.setAttribute('aria-pressed', on); apply[key](on); };
    let saved = false;
    try { saved = localStorage.getItem(store) === '1'; } catch {}
    if (saved) set(true);
    b.onclick = () => {
      const on = b.getAttribute('aria-pressed') !== 'true';
      set(on);
      try { localStorage.setItem(store, on ? '1' : '0'); } catch {}
    };
  });

  /* gallery lightbox */
  const lb = $('dialog.lb');
  if (lb) {
    $$('.gal button').forEach(b => b.onclick = () => {
      const src = $('img', b);
      $('img', lb).src = src.srcset ? src.srcset.split(', ').pop().split(' ')[0] : src.src;
      $('img', lb).alt = src.alt;
      $('p', lb).textContent = $('span', b).textContent;
      lb.showModal();
    });
    $('button', lb).onclick = () => lb.close();
    lb.onclick = e => { if (e.target === lb) lb.close(); };
  }

  /* enquiry form: opens WhatsApp or the visitor's email app (set in site.config.js) */
  const form = $('form.form');
  if (form) form.onsubmit = e => {
    e.preventDefault();
    const { whatsapp, email, phone } = form.dataset, msg = $('.msg', form);
    const text = [...new FormData(form)].filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n');
    if (whatsapp) {
      open(`https://wa.me/${whatsapp}?text=${encodeURIComponent('Admission enquiry – ISD\n' + text)}`, '_blank', 'noopener');
      msg.textContent = 'WhatsApp has opened with your enquiry. Press send there to finish.';
    } else if (email) {
      location.href = `mailto:${email}?subject=${encodeURIComponent('Admission enquiry – ISD')}&body=${encodeURIComponent(text)}`;
      msg.textContent = 'Your email app has opened with your enquiry. Press send there to finish.';
    } else {
      msg.textContent = 'Online enquiries are not connected yet, so this message was not sent.' + (phone ? ` Please call us on ${phone}.` : '');
    }
  };
})();
