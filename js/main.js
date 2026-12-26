/* =========================================================
   WORK — one list drives the hero reel, the gallery and the case sheets.
   art: noir | after | monsoon | form | objects | second (animated concept covers)
   video: add an .mp4 link to show real footage instead of the concept cover.
   concept: set to false once a project is real client work.
   ========================================================= */
const PROJECTS = [
  { id:'chow-momos', title:'Chow Momos', type:'Branding / Reels / Photoshoots', cat:'Food & beverage', image:'chow-momos-img.jpg', concept:false,
    services:['Brand identity','Social media & content','Brand films & video'],
    challenge:'How do you make Chow Momos as recognisable in a reel as it is on a takeaway bag?',
    idea:'Bold red lettering, a smiling momo and the line “Bite. Crave. Repeat.” set the tone for the branding. We also shot the food and made reels for Chow Momos.',
    make:['Branding','Reels','Photoshoots'] },
  { id:'drop9', title:'Drop9', type:'On-model product photography', cat:'Fashion', concept:false,
    services:['Social media & content'],
    challenge:'Show how the jackets sit on the body and what makes each piece worth a closer look.',
    idea:'We shot the pair from below to show the boxy cut and the way the jackets fall at the waist. Then we moved in close enough to see the quilted shoulders, raw edges and zip at the cuff.',
    make:['Paired model portraits','Individual fit shots','Fabric and hardware close-ups'] },
  { id:'noir', title:'Noir Objects', type:'Product film / Launch campaign', cat:'Fragrance', reel:'Product film', art:'noir', video:'', concept:true,
    services:['Brand films & video','Campaigns & AI ads'],
    challenge:'A premium fragrance launching online, competing with brands that spend ten times more.',
    idea:'Let light do the talking. Slow reveals and hard shadows, with one hero frame strong enough for print, reels and ads.',
    make:['30-second hero film and 6-second cutdowns','Key visual system','Launch ads for Meta'] },
  { id:'after', title:'After Hours', type:'Social campaign / Motion design', cat:'Hospitality', reel:'Social campaign', art:'after', video:'', concept:true, wide:true,
    services:['Social media & content','Campaigns & AI ads'],
    challenge:'A late-night venue whose posts looked like everyone else\'s and stopped filling tables midweek.',
    idea:'A type-led campaign: kinetic headlines in a strict black-and-white system the team can run every week.',
    make:['Campaign idea and tone','Motion type templates','Weekly content system'] },
  { id:'monsoon', title:'Monsoon Edit', type:'Seasonal campaign / AI ads', cat:'Fashion', reel:'AI ad campaign', art:'monsoon', video:'', concept:true,
    services:['Campaigns & AI ads','Performance marketing'],
    challenge:'A fashion label needing a fresh seasonal drop campaign on a short timeline and a tight budget.',
    idea:'Rain as the hero. AI-assisted sets let us test a dozen looks before one focused shoot day.',
    make:['Campaign key visuals','20+ ad variations for testing','Reels for launch week'] },
  { id:'form', title:'Form Study', type:'Brand identity / Art direction', cat:'Lifestyle', reel:'Brand identity', art:'form', video:'', concept:true,
    services:['Brand identity'],
    challenge:'A minimal lifestyle label that looked different on every channel and nowhere looked premium.',
    idea:'One shape becomes everything: the logo, the lookbook grid, the packaging and the social templates.',
    make:['Logo and identity system','Brand guidelines','Packaging and social templates'] },
  { id:'objects', title:'Objects of Desire', type:'Product visuals / Paid ads', cat:'Jewellery', reel:'Product visuals', art:'objects', video:'', concept:true, wide:true,
    services:['Performance marketing','Brand films & video'],
    challenge:'A jewellery brand whose catalogue photos weren\'t converting on paid social.',
    idea:'Product as sculpture. Studio visuals mixed with AI-assisted sets, made for thumb-stopping ads.',
    make:['Product visual series','Paid ad creative in every format','Landing page visuals'] },
  { id:'second', title:'Second Cup', type:'Brand launch / Content', cat:'Food & beverage', reel:'Brand launch', art:'second', video:'', concept:true,
    services:['Brand identity','Social media & content'],
    challenge:'A neighbourhood café opening its second outlet and needing a following before day one.',
    idea:'Make the opening a countdown. A month of content that turns regulars into a launch crowd.',
    make:['Launch identity refresh','30-day pre-launch content','Opening week reels'] }
];

(() => {
  'use strict';
  const doc = document.documentElement;
  doc.classList.add('js');
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const pad = n => String(n).padStart(2, '0');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const store = {
    get(k){ try { return localStorage.getItem(k); } catch(e){ return null; } },
    set(k, v){ try { localStorage.setItem(k, v); } catch(e){} },
    sget(k){ try { return sessionStorage.getItem(k); } catch(e){ return null; } },
    sset(k, v){ try { sessionStorage.setItem(k, v); } catch(e){} }
  };
  const safe = (name, fn) => { try { return fn(); } catch(err){ console.warn('[adraft] ' + name + ':', err); return null; } };
  const scrollFns = [], frameFns = [], resizeFns = [];

  /* ---------- Analytics hooks (works with Google Tag Manager / GA4 if you add them) ---------- */
  window.dataLayer = window.dataLayer || [];
  const track = (event, data = {}) => { try { window.dataLayer.push({ event, ...data }); if (typeof window.gtag === 'function') window.gtag('event', event, data); } catch(e){} };
  document.addEventListener('click', e => { const t = e.target.closest('[data-track]'); if (t) track('cta_click', { cta: t.dataset.track }); });

  /* ---------- Remember where the visitor came from (UTM / ad click IDs) ---------- */
  const attribution = safe('utm', () => {
    const q = new URLSearchParams(location.search), keys = ['utm_source','utm_medium','utm_campaign','utm_term','utm_content','gclid','fbclid'];
    const found = {}; keys.forEach(k => { if (q.get(k)) found[k] = q.get(k); });
    if (Object.keys(found).length) store.sset('adraft-utm', JSON.stringify(found));
    try { return JSON.parse(store.sget('adraft-utm') || '{}'); } catch(e){ return {}; }
  }) || {};

  /* ---------- Smooth scroll ---------- */
  let lenis = null;
  safe('lenis', () => { if (!reduced && window.Lenis) lenis = new window.Lenis({ lerp: 0.1, smoothWheel: true }); });
  const lockScroll = on => { if (lenis) on ? lenis.stop() : lenis.start(); document.body.style.overflow = on ? 'hidden' : ''; };
  const headerOffset = () => (parseFloat(getComputedStyle(doc).getPropertyValue('--header')) || 80) + 10;
  const scrollToY = y => { if (lenis) lenis.scrollTo(y, { duration: 1.3, force: true }); else window.scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' }); };
  const scrollToEl = el => scrollToY(el.getBoundingClientRect().top + window.scrollY - headerOffset());

  /* ---------- Theme ---------- */
  safe('theme', () => {
    const btn = $('#themeToggle'), meta = $('meta[name="theme-color"]');
    const apply = t => { doc.setAttribute('data-theme', t); btn.setAttribute('aria-label', t === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'); meta.setAttribute('content', t === 'dark' ? '#0f0f0e' : '#f5f5f2'); };
    apply(doc.getAttribute('data-theme') || 'light');
    btn.addEventListener('click', () => { const n = doc.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'; apply(n); store.set('adraft-theme', n); });
  });

  /* ---------- Contact details ---------- */
  const waLink = text => 'https://wa.me/' + (CONFIG.whatsapp || '').replace(/\D/g, '') + (text ? '?text=' + encodeURIComponent(text) : '');
  safe('config', () => {
    $$('[data-wa]').forEach(a => { a.href = waLink("Hi Adraft, I'd like to talk about a project."); a.target = '_blank'; a.rel = 'noopener'; a.addEventListener('click', () => track('whatsapp_click', { from: a.dataset.track || 'link' })); });
    $$('[data-email]').forEach(a => { a.href = 'mailto:' + CONFIG.email + '?subject=' + encodeURIComponent("Let's work together"); if (a.hasAttribute('data-email-text')) a.textContent = CONFIG.email; });
    $$('[data-phone]').forEach(a => { if (CONFIG.phone) { a.href = 'tel:' + CONFIG.phone.replace(/[^\d+]/g, ''); a.hidden = false; } });
    $$('[data-reply]').forEach(el => el.textContent = CONFIG.replyTime);
    const list = $('#socialList'), entries = Object.entries(CONFIG.socials).filter(([, u]) => u);
    if (!entries.length) { $('#socialCol').hidden = true; $('.footer-top').classList.add('no-social'); }
    entries.forEach(([name, url]) => { const li = document.createElement('li'), a = document.createElement('a'); a.href = url; a.target = '_blank'; a.rel = 'noopener'; a.textContent = name; li.appendChild(a); list.appendChild(li); });
    $('#year').textContent = new Date().getFullYear();
    if (!CONFIG.whatsapp) console.info('[adraft] Add your WhatsApp number in CONFIG.whatsapp so WhatsApp buttons open a chat with you.');
  });

  /* ---------- Animated concept covers ---------- */
  const rand = (a, b) => a + Math.random() * (b - a);
  const ART = {
    noir: () => '<div class="art a-noir"><span class="beam"></span><div class="bottle"><span class="sheen"></span><span class="tag">A / 01</span></div></div>',
    after: () => { const t = '<span>AFTER HOURS</span><span>AFTER HOURS</span>'; const r = c => '<div class="row ' + c + '">' + t + t + '</div>'; return '<div class="art a-after"><div class="rows">' + r('') + r('rev outline') + r('') + r('rev outline') + '</div></div>'; },
    monsoon: () => { let d = ''; for (let i = 0; i < 18; i++) d += '<i style="--x:' + rand(-10, 120).toFixed(1) + '%;--s:' + rand(.7, 1.3).toFixed(2) + 's;--d:-' + rand(0, 1.3).toFixed(2) + 's"></i>'; return '<div class="art a-monsoon">' + d + '<div class="m-type"><span>MONSOON</span><span class="outline">EDIT</span></div><span class="pool"></span><span class="pool b"></span></div>'; },
    form: () => '<div class="art a-form"><span class="cross"></span><span class="note">FORM / FUNCTION</span><div class="blob"></div></div>',
    objects: () => '<div class="art a-objects"><div class="ring3d"><span class="gem"></span></div><span class="shadow"></span></div>',
    second: () => '<div class="art a-second"><span class="steam" style="left:46%"></span><span class="steam" style="left:54%;animation-delay:1.4s"></span><div class="cup"><span class="ripple"></span><span class="ripple"></span><span class="ripple"></span></div><span class="note">SECOND CUP</span></div>'
  };
  const byId = Object.fromEntries(PROJECTS.map(p => [p.id, p]));
  const artHTML = (key) => {
    const p = byId[key];
    if (key === 'drop9') return `<div class="drop9-edit">
      <img src="drop9-shoulder.jpg" alt="Quilted shoulder on a light denim jacket">
      <img src="drop9-pair.jpg" alt="Two models wearing boxy black Drop9 jackets">
      <img src="drop9-cuff.jpg" alt="Zip and frayed hem on a denim cuff">
      <img class="drop9-mark" src="dopnine-logo.png" alt="Drop9">
    </div>`;
    if (p && p.image) return '<img class="project-photo" src="' + encodeURI(p.image) + '" alt="' + p.title + '" width="1920" height="1080">';
    if (p && p.video) return '<video class="art art-video" src="' + encodeURI(p.video) + '" muted loop playsinline preload="metadata"></video>';
    return (ART[key] || ART.noir)();
  };
  /* Covers only animate while on screen, to keep phones cool. */
  const artIO = 'IntersectionObserver' in window ? new IntersectionObserver(entries => entries.forEach(e => {
    const el = e.target; el.classList.toggle('play', e.isIntersecting && !reduced);
    if (el.tagName === 'VIDEO') { if (e.isIntersecting && !reduced) { const pr = el.play(); if (pr) pr.catch(() => {}); } else el.pause(); }
  }), { rootMargin: '120px' }) : null;
  const watchArt = root => $$('.art', root).forEach(a => { if (artIO) artIO.observe(a); else if (!reduced) a.classList.add('play'); });

  /* ---------- Build reel, gallery and service previews from PROJECTS ---------- */
  if ($('#workTrack')) safe('build', () => {
    const wt = $('#workTrack');
    PROJECTS.forEach((p, i) => {
      const card = document.createElement('article'); card.className = 'wcard';
      card.innerHTML = '<button class="wcard-btn" type="button" data-project="' + p.id + '" data-cursor="View" aria-label="Open ' + p.title + '">' +
        '<div class="media"><div class="par">' + artHTML(p.id) + '</div></div>' +
        '<div class="wcard-meta"><span class="wcard-idx">' + pad(i + 1) + '</span><div><h3>' + p.title + '</h3><p>' + p.type + '</p></div><span class="wcard-cat">' + p.cat + '</span></div></button>';
      wt.appendChild(card);
    });
    const end = document.createElement('div'); end.className = 'work-finale';
    end.innerHTML = '<div class="wcard-end"><div><h1>Your brand,<br>next.</h1><p>Tell us what you\'re building and we\'ll show you what it could look like.</p></div><a class="pill dark" href="#contact" data-track="gallery_cta"><span class="roll"><span data-text="Book a free call">Book a free call</span></span><span class="pill-icon"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 12 12 4M5.5 4H12v6.5"/></svg></span></a></div>';
    wt.after(end);
    $('#workTotal').textContent = pad(PROJECTS.length);

    const pv = $('#svcPreview');
    [...new Set($$('.svc').map(s => s.dataset.art))].forEach(k => {
      const d = document.createElement('div'); d.className = 'svc-pv'; d.dataset.k = k; d.innerHTML = '<div class="media" style="position:absolute;inset:0">' + artHTML(k) + '</div>'; pv.appendChild(d);
    });
    watchArt($('#workTrack'));
  });

  /* ---------- Loader + hero entrance ---------- */
  if ($('.hero-film')) safe('hero film', () => {
    const film = $('.hero-film'), slot = $('.film-slot'), stage = $('.film-stage');
    film.muted = true;
    if (reduced) { film.autoplay = false; film.pause(); film.controls = true; return; }
    const play = () => film.play().catch(() => { film.controls = true; });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) play(); else film.pause();
      }).observe(film);
    } else play();
    let start, x, top, width, height, travel, previous;
    function update(y) {
      const p = clamp((y - start) / travel, 0, 1);
      if (previous === p) return;
      previous = p;
      const remaining = 1 - p * p * (3 - 2 * p);
      film.style.left = x * remaining + 'px';
      film.style.top = top * remaining + 'px';
      film.style.width = 'calc(100% - ' + width * remaining + 'px)';
      film.style.height = 'calc(100% - ' + height * remaining + 'px)';
    }
    function measure() {
      const box = slot.getBoundingClientRect(), frame = stage.getBoundingClientRect();
      start = $('.story-hero > .wrap').getBoundingClientRect().bottom + window.scrollY - frame.height;
      travel = frame.height;
      x = box.left - frame.left;
      top = box.top + window.scrollY - start;
      width = frame.width - box.width;
      height = frame.height - box.height;
      previous = undefined;
      update(window.scrollY);
    }
    measure();
    scrollFns.push(update);
    resizeFns.push(measure);
    if ('ResizeObserver' in window) {
      const observer = new ResizeObserver(measure);
      observer.observe($('.story-hero > .wrap'));
      observer.observe(stage);
    }
  });

  if ($('#loader')) safe('intro', () => {
    const loader = $('#loader');
    const go = () => document.body.classList.add('hero-in');

    if (!reduced) {

      for (const el of document.querySelectorAll('.story-hero h1, .story-actions p')) {
        const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        const nodes = [];
        while (walker.nextNode()) nodes.push(walker.currentNode);
        let delay = 0;
        const letters = [...el.textContent].filter(ch => ch.trim()).length;
        const step = 720 / Math.max(1, letters - 1);
        for (const node of nodes) {
          const fragment = document.createDocumentFragment();
          for (const ch of node.data) {
            if (!ch.trim()) { fragment.append(ch); continue; }
            const letter = document.createElement('span');
            letter.className = 'type-letter';
            letter.style.setProperty('--delay', delay + 'ms');
            letter.textContent = ch;
            fragment.append(letter);
            delay += step;
          }
          node.replaceWith(fragment);
        }

      }
      const bloom = document.querySelector('.hero-bloom');
      if (bloom) {
        const lastLetter = bloom.previousElementSibling;
        if (lastLetter?.classList.contains('type-letter')) {
          lastLetter.addEventListener('animationend', function reveal(event) {
            if (event.animationName !== 'heroType') return;
            lastLetter.removeEventListener('animationend', reveal);
            bloom.classList.add('is-revealed');
          });
        } else bloom.classList.add('is-revealed');
      }
      document.body.classList.add('hero-prepared');
    }
    if (reduced) { loader.classList.add('is-gone'); requestAnimationFrame(() => requestAnimationFrame(go)); return; }

    lockScroll(true);
    const count = $('#loaderCount'), bar = $('#loaderBar'), dur = 1000, t0 = performance.now();
    const step = now => {
      const p = clamp((now - t0) / dur, 0, 1), e = p * p * (3 - 2 * p);
      count.textContent = Math.floor(e * 100); loader.style.setProperty('--reveal', (1 - e) * 100 + '%'); bar.style.transform = 'scaleX(' + e + ')';
      if (p < 1) return requestAnimationFrame(step);
      loader.classList.add('is-done'); setTimeout(go, 550);
      setTimeout(() => { loader.classList.add('is-gone'); lockScroll(false); }, 750);
    };
    requestAnimationFrame(step);
  });

  /* ---------- Hero word roller: MATTER → MOVE → SELL → STICK ---------- */
  if ($('#roller')) safe('roller', () => {
    if (reduced) return;
    const roller = $('#roller'), n = roller.children.length - 1; // last item repeats the first
    let i = 0, inView = true;
    new IntersectionObserver(es => { inView = es[0].isIntersecting; }).observe(roller);
    setInterval(() => {
      if (!inView || document.hidden || !document.body.classList.contains('hero-in')) return;
      i++; roller.style.transition = ''; roller.style.transform = 'translateY(' + (-0.94 * i) + 'em)';
      [...roller.children].forEach((w, k) => w.classList.toggle('on', k === i));
      if (i === n) setTimeout(() => {
        roller.style.transition = 'none'; [...roller.children].forEach(w => w.style.transition = 'none');
        roller.style.transform = 'translateY(0)'; [...roller.children].forEach((w, k) => w.classList.toggle('on', k === 0));
        i = 0; void roller.offsetWidth; roller.style.transition = ''; [...roller.children].forEach(w => w.style.transition = '');
      }, 750);
    }, 2300);
  });

  const story = $('.team-story');
  if (story && !reduced) {
    const lines = $$('h2 span', story);
    const total = lines.reduce((n,line) => n + line.textContent.length, 0);
    let order = 0;
    lines.forEach(line => {
      const text = line.textContent;
      line.textContent = '';
      for (const char of text) {
        const letter = document.createElement('i');
        letter.textContent = char;
        letter.style.setProperty('--n', String(order++ / total));
        line.append(letter);
      }
    });
    const paint = () => {
      const box = story.getBoundingClientRect();
      const distance = box.height - story.firstElementChild.offsetHeight;
      story.style.setProperty('--progress', clamp(-box.top / Math.max(1,distance * .84),0,1));
    };
    paint();
    scrollFns.push(paint);
    resizeFns.push(paint);
  }

  /* ---------- Reveals ---------- */
  safe('reveal', () => {
    $$('.lines').forEach(h => { h.innerHTML = h.innerHTML.split(/<br\s*\/?>/i).map(p => '<span class="ln"><span>' + p.trim() + '</span></span>').join(''); });
    const els = $$('.lines, .rv');
    if (reduced || !('IntersectionObserver' in window)) { els.forEach(h => h.classList.add('is-in')); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: 0.25 });
    els.forEach(h => io.observe(h));
  });

  /* ---------- Header, active link, floating CTAs ---------- */
  safe('header', () => {
    const home = $('.story-hero') || $('.credits') || $('.opening'), header = $('#header'), fab = $('#fab'), mbar = $('#mbar'), contact = $('#contact');
    const links = $$('.navlinks a[href^="#"]'), sections = links.map(a => $(a.getAttribute('href')));
    let acc = 0, last = null;
    scrollFns.push((y, dy) => {
      header.classList.toggle('is-scrolled', y > 20);
      if (!document.body.classList.contains('menu-open')) {
        acc = Math.sign(dy) === Math.sign(acc) ? acc + dy : dy;
        if (y < 160 || acc < -6) header.classList.remove('is-hidden'); else if (acc > 12) header.classList.add('is-hidden');
      }
      const max = doc.scrollHeight - innerHeight;

      const mid = innerHeight * 0.4; let active = null;
      sections.forEach((s, i) => { if (!s) return; const r = s.getBoundingClientRect(); if (r.top < mid && r.bottom > mid) active = links[i]; });
      if (active !== last) { links.forEach(l => l.classList.toggle('is-active', l === active)); last = active; }
      const cr = contact.getBoundingClientRect();
      const nearEnd = y > max - 140;
      const show = y > Math.max(innerHeight * 0.8, home.offsetHeight - innerHeight * 0.5) && !nearEnd && !(cr.top < innerHeight && cr.bottom > 0);
      fab.classList.toggle('is-on', show); mbar.classList.toggle('is-on', show);
    });
  });

  /* ---------- Menu ---------- */
  const menuApi = safe('menu', () => {
    const menu = $('#menu'), btn = $('#menuBtn'), close = $('#menuClose'); let open = false;
    const set = v => {
      if (v === open) return; open = v; btn.setAttribute('aria-expanded', String(v)); document.body.classList.toggle('menu-open', v);
      if (v) { menu.hidden = false; requestAnimationFrame(() => requestAnimationFrame(() => menu.classList.add('is-open'))); lockScroll(true); setTimeout(() => close.focus(), 50); }
      else { menu.classList.remove('is-open'); lockScroll(false); setTimeout(() => { if (!open) menu.hidden = true; }, reduced ? 0 : 800); btn.focus({ preventScroll: true }); }
    };
    btn.addEventListener('click', () => set(true)); close.addEventListener('click', () => set(false));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && open) set(false); });
    return { close: () => set(false), isOpen: () => open };
  });

  /* ---------- In-page links ---------- */
  safe('anchors', () => {
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href^="#"]'); if (!a) return;
      const id = a.getAttribute('href'); if (id === '#') return;
      const target = id === '#home' ? 0 : $(id); if (target === null) return;
      e.preventDefault();
      if (menuApi && menuApi.isOpen()) menuApi.close();
      typeof target === 'number' ? scrollToY(0) : scrollToEl(target);
      history.replaceState(null, '', id === '#home' ? location.pathname : id);
    });
    $('#toTop').addEventListener('click', () => scrollToY(0));
  });

  /* ---------- Cursor + magnetic buttons ---------- */
  if ($('#cursor')) safe('cursor', () => {
    if (!fine || reduced) return;
    doc.classList.add('has-cursor');
    const cur = $('#cursor'), label = $('.cursor-label', cur);
    let mx = -100, my = -100, cx = -100, cy = -100;
    addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; cur.classList.remove('is-hidden'); }, { passive: true });
    doc.addEventListener('mouseleave', () => cur.classList.add('is-hidden'));
    document.addEventListener('pointerover', e => {
      const lab = e.target.closest('[data-cursor]');
      if (lab) { label.textContent = lab.dataset.cursor; cur.classList.add('has-label'); } else cur.classList.remove('has-label');
      cur.classList.toggle('on-dark', !!e.target.closest('.on-dark'));
      cur.classList.toggle('is-link', !lab && !!e.target.closest('a, button, label.chip'));
    });
    frameFns.push(() => { cx = lerp(cx, mx, 0.28); cy = lerp(cy, my, 0.28); cur.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0)'; });
    document.addEventListener('pointermove', e => {
      const el = e.target.closest('[data-magnetic]'); if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * 0.2).toFixed(1) + 'px,' + ((e.clientY - r.top - r.height / 2) * 0.3).toFixed(1) + 'px)';
    });
    document.addEventListener('pointerout', e => { const el = e.target.closest('[data-magnetic]'); if (el && !el.contains(e.relatedTarget)) el.style.transform = ''; });
  });

  /* ---------- Loops: hero reel + industries (react to scroll speed) ---------- */
  const makeLoop = (track, base, dirFixed) => {
    const group = track.firstElementChild; let gw = 0, pos = 0, dir = -1, boost = 0, hover = false, lastT = performance.now();
    const build = () => { $$(':scope > *', track).slice(1).forEach(g => g.remove()); gw = group.getBoundingClientRect().width; const n = Math.max(2, Math.ceil(innerWidth / Math.max(gw, 1)) + 1); for (let i = 1; i < n; i++) { const c = group.cloneNode(true); c.setAttribute('aria-hidden', 'true'); $$('button, a', c).forEach(b => b.tabIndex = -1); track.appendChild(c); watchArt(c); } };
    build(); resizeFns.push(build); if (document.fonts) document.fonts.ready.then(build);
    if (reduced) return;
    if (fine) { track.addEventListener('pointerenter', () => hover = true); track.addEventListener('pointerleave', () => hover = false); }
    scrollFns.push((y, dy) => { if (dy) { if (!dirFixed) dir = dy > 0 ? -1 : 1; boost = Math.min(Math.abs(dy) * 0.8, 36); } });
    frameFns.push(t => {
      const dt = Math.min(64, t - lastT); lastT = t; boost *= 0.92;
      const speed = hover ? 0 : base * dt + boost * dt / 16;
      pos += dir * speed; if (pos <= -gw) pos += gw; if (pos > 0) pos -= gw;
      track.style.transform = 'translate3d(' + pos.toFixed(2) + 'px,0,0)';
    });
  };

  if ($('#marqueeTrack')) safe('marquee', () => makeLoop($('#marqueeTrack'), 0.06, false));

  /* ---------- What is Adraft: words light up as you read ---------- */
  if (!reduced && fine && $('.about-eye')) safe('about eye', () => {
    const scene = $('.about-scene'), eye = $('.about-eye'), pupil = $('.about-gaze');
    scene.addEventListener('pointermove', event => {
      const rect = eye.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      const distance = Math.max(rect.width * .42, Math.hypot(x,y));
      pupil.style.transform = 'translate(' + 46*x/distance + 'px,' + 13*y/distance + 'px)';
    });
    scene.addEventListener('pointerleave', () => { pupil.style.transform = ''; });
  });

  /* ---------- Work: vertical scroll drives a horizontal gallery ---------- */
  if ($('#work')) safe('work', () => {
    const sec = $('#work'), track = $('#workTrack'), bar = $('#workBar'), idx = $('#workIdx');
    const finale = $('.work-finale', sec), pars = $$('.par', track);
    let native = false, dist = 0, vh = 0, vw = 0, lastW = 0, lastH = 0;
    const setIndex = p => { idx.textContent = pad(Math.min(PROJECTS.length, Math.round(p * (PROJECTS.length - 1)) + 1)); bar.style.transform = 'scaleX(' + p.toFixed(4) + ')'; };
    const update = () => {
      if (native) return;
      const r = sec.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) return;
      const p = clamp(-r.top / Math.max(1, dist * 1.1), 0, 1);
      finale.style.transform = 'translate3d(' + Math.min(vw, dist * (1 - p)) + 'px,0,0)';
      track.style.transform = 'translate3d(' + (-dist * p).toFixed(1) + 'px,0,0)';
      setIndex(clamp(dist * p / Math.max(1, dist - vw), 0, 1));
      pars.forEach(el => { const cr = el.parentElement.getBoundingClientRect(); const off = (cr.left + cr.width / 2 - vw / 2) / vw; el.style.transform = 'translate3d(' + (-off * 50).toFixed(1) + 'px,0,0)'; });
    };
    const setup = () => {
      native = reduced; vw = sec.clientWidth; vh = innerHeight; lastW = innerWidth; lastH = vh;
      sec.classList.toggle('is-native', native);
      if (native) { sec.style.height = ''; finale.style.transform = ''; track.style.transform = ''; pars.forEach(el => el.style.transform = ''); return; }
      vh = track.parentElement.offsetHeight;
      dist = track.offsetWidth;
      sec.style.height = Math.round(vh * 1.22 + dist * 1.1) + 'px';
      update();
    };
    track.addEventListener('scroll', () => { if (native) setIndex(track.scrollLeft / Math.max(1, track.scrollWidth - track.clientWidth)); }, { passive: true });
    /* keyboard users: bring a focused card into view */
    finale.addEventListener('focusin', () => {
      if (!native && sec.getBoundingClientRect().top > -dist * 1.1)
        window.scrollTo(0, sec.getBoundingClientRect().top + window.scrollY + dist * 1.1);
    });
    track.addEventListener('focusin', e => {
      if (native) return; const card = e.target.closest('.wcard'); if (!card) return;
      const p = clamp((card.offsetLeft - vw * 0.25) / Math.max(1, dist), 0, 1);
      const top = sec.getBoundingClientRect().top + window.scrollY;
      window.scrollTo(0, top + p * dist * 1.1);
    });
    setup(); if (document.fonts) document.fonts.ready.then(setup);
    resizeFns.push(() => { if (innerWidth !== lastW || Math.abs(innerHeight - lastH) > 140) setup(); });
    scrollFns.push(update);
  });

  /* ---------- Services: animated preview follows the cursor ---------- */
  if ($('#svcPreview')) safe('svcPreview', () => {
    if (!fine) return;
    const pv = $('#svcPreview'), items = $$('.svc-pv', pv), list = $('#svcList');
    let tx = 0, ty = 0, x = 0, y = 0, on = false;
    $$('.svc', list).forEach(row => row.addEventListener('pointerenter', () => {
      items.forEach(it => { const act = it.dataset.k === row.dataset.art; it.classList.toggle('is-on', act); const a = $('.art', it); if (a) a.classList.toggle('play', act && !reduced); });
      if (!on) { x = tx; y = ty; } on = true; pv.classList.add('is-on');
    }));
    list.addEventListener('pointerleave', () => { on = false; pv.classList.remove('is-on'); });
    list.addEventListener('pointermove', e => { tx = e.clientX + 150; ty = e.clientY; });
    frameFns.push(() => { if (!on && !pv.classList.contains('is-on')) return; x = lerp(x, tx, reduced ? 1 : 0.14); y = lerp(y, ty, reduced ? 1 : 0.14); pv.style.left = x.toFixed(1) + 'px'; pv.style.top = y.toFixed(1) + 'px'; });
  });

  /* ---------- Manifesto: letters ride a standing wave ---------- */
  if ($('#manifesto')) safe('wave', () => {
    const sec = $('#manifesto'), line = $('#waveLine'), bar = $('#waveBar');
    if (reduced) { sec.classList.add('is-static'); return; }
    const words = line.dataset.text.split(' '), chars = []; line.textContent = '';
    words.forEach((w, wi) => {
      [...w].forEach(ch => { const s = document.createElement('span'); s.className = 'wch'; s.textContent = ch; line.appendChild(s); chars.push({ el: s, word: wi, space: false }); });
      if (wi < words.length - 1) { const s = document.createElement('span'); s.className = 'wch'; s.textContent = ' '; line.appendChild(s); chars.push({ el: s, word: -1, space: true }); }
    });
    let vw = 0, vh = 0, fs = 0, start = 0, end = 0, lastW = 0, lastH = 0; const SPEED = 1.35;
    const update = () => {
      const r = sec.getBoundingClientRect(); if (r.bottom < -40 || r.top > vh + 40) return;
      const p = clamp(-r.top / Math.max(1, sec.offsetHeight - vh), 0, 1), off = lerp(start, end, p);
      const A = Math.min(vh * 0.11, fs * 0.6), k = (Math.PI * 2) / Math.max(vw * 0.95, fs * 5), phase = p * Math.PI * 1.6, band = Math.max(vw * 0.34, fs * 2.2);
      for (const c of chars) {
        if (c.space) continue;
        const x = off + c.x, cx = x + c.w / 2;
        if (cx < -fs * 1.2 || cx > vw + fs * 1.2) { if (!c.off) { c.el.style.visibility = 'hidden'; c.off = true; } continue; }
        if (c.off) { c.el.style.visibility = ''; c.off = false; }
        const d = (cx - vw / 2) / band, f = Math.exp(-d * d * 1.7);
        const yy = A * Math.sin(k * cx + phase), ang = Math.atan(A * k * Math.cos(k * cx + phase)) * 57.2958;
        c.el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + yy.toFixed(1) + 'px,0) rotate(' + ang.toFixed(2) + 'deg)';
        c.el.style.fontVariationSettings = '"wght" ' + Math.round(200 + 660 * f) + ',"wdth" ' + (74 + 26 * f).toFixed(1);
        c.el.style.opacity = (0.12 + 0.88 * f).toFixed(3);
      }
      bar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
    };
    const measure = () => {
      vw = innerWidth; vh = innerHeight; line.classList.add('measuring');
      const base = line.getBoundingClientRect().left;
      chars.forEach(c => { const r = c.el.getBoundingClientRect(); c.x = r.left - base; c.w = r.width; });
      fs = parseFloat(getComputedStyle(line).fontSize); line.classList.remove('measuring');
      chars.forEach(c => { c.el.style.width = c.w + 'px'; });
      const centre = wi => { const g = chars.filter(c => c.word === wi); return (g[0].x + g[g.length - 1].x + g[g.length - 1].w) / 2; };
      start = vw / 2 - centre(0); end = vw / 2 - centre(words.length - 1);
      sec.style.height = Math.round(vh + (start - end) / SPEED) + 'px'; lastW = vw; lastH = vh; update();
    };
    measure(); if (document.fonts) document.fonts.ready.then(measure);
    resizeFns.push(() => { if (innerWidth !== lastW || Math.abs(innerHeight - lastH) > 140) measure(); });
    scrollFns.push(update);
  });

  /* ---------- Process cards sink back as the next one lands ---------- */
  if ($('.stack-card')) safe('stack', () => {
    if (reduced) return;
    const cards = $$('.stack-card');
    scrollFns.push(() => cards.forEach((card, i) => {
      const next = cards[i + 1]; if (!next) return;
      const t = clamp(1 - (next.getBoundingClientRect().top - (parseFloat(getComputedStyle(card).top) || 0)) / card.offsetHeight, 0, 1);
      card.style.transform = 'scale(' + (1 - t * 0.05).toFixed(4) + ')';
      card.style.filter = t > 0 ? 'brightness(' + (1 - t * 0.12).toFixed(3) + ')' : '';
    }));
  });

  /* ---------- FAQ accordion ---------- */
  safe('accordion', () => {
    $$('[data-accordion]').forEach(group => {
      const items = [...group.children];
      const setItem = (item, open) => { item.classList.toggle('is-open', open); $('[aria-expanded]', item).setAttribute('aria-expanded', String(open)); $('.acc-panel', item).inert = !open; };
      items.forEach(item => { setItem(item, item.classList.contains('is-open')); $('[aria-expanded]', item).addEventListener('click', () => { const w = !item.classList.contains('is-open'); items.forEach(o => setItem(o, o === item ? w : false)); }); });
    });
  });

  /* ---------- Lead form (3 steps) ---------- */
  const lead = safe('lead', () => {
    const form = $('#leadForm'), steps = $$('.step', form), count = $('#leadCount'), bar = $('#leadBar');
    const back = $('#leadBack'), next = $('#leadNext'), submit = $('#leadSubmit'), foot = $('#leadFoot'), done = $('#leadDone'), privacy = $('#leadPrivacy');
    let cur = 0, plan = '', brief = '', submitting = false;
    const show = (i, focus = true) => {
      cur = i; steps.forEach((s, k) => s.hidden = k !== i);
      count.textContent = 'Step ' + (i + 1) + ' of ' + steps.length; bar.style.width = ((i + 1) / steps.length * 100) + '%';
      back.hidden = i === 0; next.hidden = i === steps.length - 1; submit.hidden = i !== steps.length - 1;
      if (focus) { const f = $('input:not([type=hidden]):not([tabindex="-1"])', steps[i]); if (f) f.focus({ preventScroll: true }); track('lead_step', { step: i + 1 }); }
    };
    const val = n => (form.elements[n] && form.elements[n].value || '').trim();
    const checked = n => $$('input[name="' + n + '"]:checked', form).map(i => i.value);
    const setErr = (n, msg) => { const f = $('#f-' + n); if (!f) return; f.classList.toggle('has-error', !!msg); $('#e-' + n).textContent = msg || ''; form.elements[n].setAttribute('aria-invalid', msg ? 'true' : 'false'); };
    ['name', 'email', 'phone'].forEach(n => form.elements[n].addEventListener('input', () => setErr(n, '')));
    form.addEventListener('change', () => { const e = $('.step-err', steps[cur]); if (e && cur < 2) e.textContent = ''; });
    const validate = i => {
      const err = $('.step-err', steps[i]);
      if (i === 0 && !checked('services').length) { err.textContent = 'Pick at least one so we know where to start.'; return false; }
      if (i === 1 && !checked('budget').length) { err.textContent = 'Pick a rough budget. "Not sure" is fine too.'; return false; }
      if (i === 2) {
        let bad = null; const chk = (n, ok, m) => { setErr(n, ok ? '' : m); if (!ok && !bad) bad = n; };
        chk('name', val('name').length > 0, 'Enter your name.');
        chk('phone', val('phone').replace(/\D/g, '').length >= 10, 'Enter a phone number with at least 10 digits.');
        chk('email', /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val('email')), 'Enter an email like name@brand.com.');
        if (bad) { err.textContent = 'Fix the highlighted fields to send your request.'; form.elements[bad].focus(); return false; }
      }
      if (err) err.textContent = ''; return true;
    };
    next.addEventListener('click', () => { if (validate(cur)) show(cur + 1); });
    back.addEventListener('click', () => show(cur - 1));
    const setLabel = (b, t) => { const r = $('.roll > span', b); r.textContent = t; r.dataset.text = t; };
    const btn = (label, href, dark, trackName) => '<a class="pill ' + (dark ? 'dark' : 'light') + '" href="' + href + '" target="_blank" rel="noopener" data-track="' + trackName + '"><span class="roll"><span data-text="' + label + '">' + label + '</span></span><span class="pill-icon"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 12 12 4M5.5 4H12v6.5"/></svg></span></a>';
    const finish = (title, text, actions) => {
      steps.forEach(s => s.hidden = true); foot.hidden = true; privacy.hidden = true;
      count.textContent = 'Done'; bar.style.width = '100%';
      $('#doneTitle').textContent = title; $('#doneText').textContent = text; $('#doneActions').innerHTML = actions;
      done.hidden = false; done.focus({ preventScroll: true });
    };
    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (cur < steps.length - 1) { if (validate(cur)) show(cur + 1); return; }
      if (submitting || !validate(cur)) return;
      const data = { name: val('name'), phone: val('phone'), email: val('email'), brand: val('brand'), message: val('message'),
        services: checked('services').join(', '), budget: checked('budget').join(''), start: checked('start').join(''), plan,
        page: location.href.split('#')[0], referrer: document.referrer, ...attribution };
      const first = data.name.split(' ')[0];
      brief = ["Hi Adraft, I'd like a free strategy call.", '', 'Name: ' + data.name, 'Phone: ' + data.phone, 'Email: ' + data.email,
        data.brand ? 'Brand: ' + data.brand : null, 'Looking for: ' + data.services, plan ? 'Plan: ' + plan : null, 'Budget: ' + data.budget,
        data.start ? 'Start: ' + data.start : null].filter(x => x !== null).join('\n') + (data.message ? '\n\n' + data.message : '');
      if (val('company_site')) { finish('Request received.', 'Thanks, ' + first + '.', ''); return; } // spam trap
      const mail = 'mailto:' + CONFIG.email + '?subject=' + encodeURIComponent('Strategy call request from ' + data.name) + '&body=' + encodeURIComponent(brief);
      const after = (CONFIG.bookingUrl ? btn('Pick a time now', CONFIG.bookingUrl, true, 'booking_after_lead') : '') + btn('Message us on WhatsApp', waLink("Hi Adraft, I just sent a request from your website. I'm " + data.name + '.'), !CONFIG.bookingUrl, 'whatsapp_after_lead');
      if (CONFIG.formEndpoint) {
        submitting = true; submit.setAttribute('aria-busy', 'true'); setLabel(submit, 'Sending…');
        try {
          const res = await fetch(CONFIG.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
          if (!res.ok) throw new Error('HTTP ' + res.status);
          track('lead_submit', { method: 'form', services: data.services, budget: data.budget });
          finish('Request received, ' + first + '.', "We'll call or WhatsApp you " + CONFIG.replyTime + ' to fix a time for your free strategy call.', after);
          return;
        } catch (err) { console.warn('[adraft] form endpoint failed, offering WhatsApp/email instead', err); }
        finally { submitting = false; submit.removeAttribute('aria-busy'); setLabel(submit, 'Request my free call'); }
      }
      track('lead_submit', { method: 'handoff', services: data.services, budget: data.budget });
      finish('Almost there, ' + first + '.', 'Your request is written. Send it on WhatsApp or by email and we\'ll reply ' + CONFIG.replyTime + '.',
        btn('Send on WhatsApp', waLink(brief), true, 'lead_whatsapp') + btn('Send by email', mail, false, 'lead_email'));
    });
    show(0, false);
    return {
      preselect(services, planName) {
        if (!done.hidden) return scrollToEl($('#contact'));
        plan = planName || plan;
        if (services && services.length) $$('input[name="services"]', form).forEach(i => { i.checked = services.includes(i.value); });
        show(0, false); scrollToEl($('#contact'));
      }
    };
  });

  /* Buttons elsewhere that pre-fill the form */
  safe('prefill', () => {
    const planServices = { 'Project': [], 'Monthly growth': ['Social media & content', 'Performance marketing'], 'Launch sprint': ['Brand identity', 'Brand films & video', 'Performance marketing'] };
    $$('[data-ask]').forEach(b => b.addEventListener('click', () => lead && lead.preselect([b.dataset.ask])));
    $$('[data-plan]').forEach(b => b.addEventListener('click', () => lead && lead.preselect(planServices[b.dataset.plan], b.dataset.plan)));
  });

  /* ---------- Case sheets ---------- */
  if ($('#caseMedia')) safe('cases', () => {
    const dlg = $('#caseDialog'); let current = null;
    document.addEventListener('click', e => {
      const b = e.target.closest('[data-project]'); if (!b) return;
      const p = byId[b.dataset.project]; if (!p) return; current = p;
      $('#caseTitle').textContent = p.title; $('#caseType').textContent = p.type;
      $('#caseChallenge').textContent = p.challenge; $('#caseIdea').textContent = p.idea;
      const list = $('#caseList'); list.textContent = ''; p.make.forEach(m => { const li = document.createElement('li'); li.textContent = m; list.appendChild(li); });
      $('#caseNote').hidden = !p.concept;
      $('#caseList').previousElementSibling.textContent = p.concept ? "What we'd make" : 'What we delivered';
      $('#caseChallenge').previousElementSibling.textContent = p.concept ? 'The challenge' : 'The brief';
      const media = $('#caseMedia'); if (b.dataset.crop && !p.video) {
        const image = document.createElement('div');
        image.className = 'plate';
        image.style.setProperty('--crop', b.dataset.crop);
        media.replaceChildren(image);
      } else { media.innerHTML = artHTML(p.id); watchArt(media); }
      dlg.showModal(); lockScroll(true); track('case_open', { project: p.id });
    });
    $$('dialog [data-close]').forEach(b => b.addEventListener('click', () => b.closest('dialog').close()));
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', () => { lockScroll(false); $('#caseMedia').innerHTML = ''; });
    $('#caseCta').addEventListener('click', () => { dlg.close(); lockScroll(false); if (current && lead) lead.preselect(current.services); });
  });

  /* ---------- One loop drives everything ---------- */
  let lastY = -1, rt = 0;
  addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { resizeFns.forEach(fn => safe('resize', fn)); lastY = -1; }, 150); });
  const loop = t => {
    if (lenis) lenis.raf(t);
    const y = window.scrollY;
    if (y !== lastY) { const dy = lastY < 0 ? 0 : y - lastY; for (const fn of scrollFns) safe('scroll', () => fn(y, dy)); lastY = y; }
    for (const fn of frameFns) fn(t);
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
})();
