/* Portfolio Mano Lecocq. Basé sur The H Portfolio (Ameer Hamza, MIT), entièrement réécrit. Aucune dépendance. */
(() => {
  'use strict';
  const c = window.PORTFOLIO; if (!c) return;
  const $ = id => document.getElementById(id);
  const make = (tag, cls, text) => { const el = document.createElement(tag); if (cls) el.className = cls; if (text !== undefined) el.textContent = text; return el; };
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const safe = u => { if (!u) return ''; try { const x = new URL(u, location.href); return ['http:', 'https:', 'mailto:'].includes(x.protocol) || x.origin === location.origin ? u : ''; } catch { return ''; } };
  const byId = Object.fromEntries(c.projects.map(p => [p.id, p]));

  /* ---------- Affiches générées (SVG) ---------- */
  function rng(seed) { let s = 0; for (const ch of seed) s = (s * 31 + ch.charCodeAt(0)) >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
  function art(p, uid) {
    const col = p.art.color, r = rng(p.id), W = 640, H = 360, g = uid;
    let s = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>
      <radialGradient id="${g}a" cx="72%" cy="38%" r="75%"><stop offset="0" stop-color="${col}" stop-opacity=".55"/><stop offset=".55" stop-color="${col}" stop-opacity=".08"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
      <linearGradient id="${g}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#16161a"/><stop offset="1" stop-color="#060607"/></linearGradient>
      <filter id="${g}g"><feGaussianBlur stdDeviation="3"/></filter></defs>
      <rect width="${W}" height="${H}" fill="url(#${g}b)"/><rect width="${W}" height="${H}" fill="url(#${g}a)"/>`;
    const node = (x, y, rad = 4, o = 1) => `<circle cx="${x}" cy="${y}" r="${rad + 5}" fill="${col}" opacity="${.25 * o}" filter="url(#${g}g)"/><circle cx="${x}" cy="${y}" r="${rad}" fill="${col}" opacity="${o}"/>`;
    const line = (x1, y1, x2, y2, o = .5, w = 1.4, dash = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-opacity="${o}" stroke-width="${w}" ${dash ? `stroke-dasharray="${dash}"` : ''}/>`;
    const m = p.art.motif;
    if (m === 'rings') {
      const cx = 450, cy = 170;
      [150, 118, 88, 60, 34].forEach((rad, i) => { s += `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="none" stroke="${col}" stroke-opacity="${.18 + i * .14}" stroke-width="${i === 0 ? 10 : 2}" ${i % 2 ? 'stroke-dasharray="6 7"' : ''}/>`; });
      for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / 5, x = cx + Math.cos(a) * 118, y = cy + Math.sin(a) * 118; s += line(cx, cy, x, y, .35) + node(x, y, 5); }
      s += `<path d="M${cx} ${cy - 22}l18 7v12c0 11-8 18-18 22-10-4-18-11-18-22v-12z" fill="${col}"/>`;
    } else if (m === 'hub') {
      const cx = 440, cy = 170, n = 18;
      for (let i = 0; i < n; i++) { const a = i * 2 * Math.PI / n + r() * .2, d = 110 + r() * 90, x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d * .75; s += line(cx, cy, x, y, .3 + r() * .4, 1.2, i % 3 ? '' : '4 5') + node(x, y, 3, .9); }
      s += `<circle cx="${cx}" cy="${cy}" r="70" fill="none" stroke="${col}" stroke-opacity=".3"/>` + node(cx, cy, 12);
    } else if (m === 'mirror') {
      const pts = Array.from({ length: 9 }, () => [60 + r() * 200, 50 + r() * 260]);
      const draw = (dx, flip, o) => { let t = ''; pts.forEach(([x, y], i) => { const X = flip ? 640 - x - dx : x + dx; const j = pts[(i + 1 + (i % 3)) % pts.length]; const X2 = flip ? 640 - j[0] - dx : j[0] + dx; t += line(X, y, X2, j[1], .45 * o) + node(X, y, 4, o); }); return t; };
      s += draw(60, false, 1) + draw(-20, true, .45) + line(330, 20, 330, 340, .6, 1.5, '6 8');
    } else if (m === 'racks') {
      for (let k = 0; k < 4; k++) { const x = 300 + k * 82, y = 40 + (k % 2) * 16; s += `<rect x="${x}" y="${y}" width="66" height="280" rx="4" fill="#0d0d10" stroke="${col}" stroke-opacity=".35"/>`; for (let u = 0; u < 12; u++) { const yy = y + 12 + u * 22; s += `<rect x="${x + 8}" y="${yy}" width="50" height="14" rx="2" fill="#1a1a1f"/>` + `<circle cx="${x + 50}" cy="${yy + 7}" r="2.2" fill="${r() > .3 ? col : '#46d369'}" opacity="${.5 + r() * .5}"/>`; } }
    } else if (m === 'sites') {
      const site = (cx, cy) => { let t = `<rect x="${cx - 90}" y="${cy - 80}" width="180" height="160" rx="10" fill="none" stroke="${col}" stroke-opacity=".4" stroke-dasharray="5 6"/>`; [[-45, -35], [45, -35], [-45, 35], [45, 35]].forEach(([dx, dy]) => { t += `<rect x="${cx + dx - 26}" y="${cy + dy - 18}" width="52" height="36" rx="5" fill="${col}" fill-opacity=".12" stroke="${col}" stroke-opacity=".6"/>` + line(cx, cy, cx + dx, cy + dy, .4); }); return t + node(cx, cy, 8); };
      s += site(300, 180) + site(520, 180) + line(308, 180, 512, 180, .9, 2.5);
    } else if (m === 'phone') {
      s += `<rect x="300" y="60" width="120" height="230" rx="18" fill="#0d0d10" stroke="${col}" stroke-opacity=".7" stroke-width="2"/>`;
      for (let i = 0; i < 4; i++) s += `<rect x="318" y="${100 + i * 40}" width="84" height="26" rx="5" fill="${col}" fill-opacity="${.15 + i * .1}"/>`;
      s += `<rect x="500" y="110" width="90" height="140" rx="6" fill="#0d0d10" stroke="${col}" stroke-opacity=".6"/>`;
      for (let i = 0; i < 5; i++) s += line(420, 120 + i * 28, 500, 130 + i * 24, .5, 1.3, '3 6');
    }
    for (let i = 0; i < 40; i++) s += `<circle cx="${r() * W}" cy="${r() * H}" r="${r() * 1.2 + .3}" fill="#fff" opacity="${r() * .25}"/>`;
    return s + '</svg>';
  }

  /* ---------- Textes fixes ---------- */
  document.querySelectorAll('[data-name]').forEach(el => el.textContent = c.name.toUpperCase());
  document.title = c.name + ' | Portfolio';
  const setImg = (sel, src, alt = '') => document.querySelectorAll(sel).forEach(i => { i.src = src; i.alt = alt; });
  setImg('.opening-portrait', c.portrait); setImg('#hero-photo', c.portrait); setImg('#about-photo', c.portrait, 'Portrait de ' + c.name);
  setImg('.av-photo img', c.avatar); setImg('.top-avatar img', c.avatar);
  const meta = $('hero-meta');
  meta.append(make('span', 'match', 'Nouvelle saison'));
  c.meta.forEach((m, i) => { if (i) meta.append(make('span', 'dot')); meta.append(make('span', i === 1 ? 'pill' : '', m)); });
  $('hero-intro').textContent = c.intro;
  c.about.forEach(t => $('about-copy').append(make('p', '', t)));
  c.facts.forEach(([k, v]) => { const d = make('div'); d.append(make('dt', '', k), make('dd', '', v)); $('facts').append(d); });
  $('copyright').textContent = '© ' + new Date().getFullYear() + ' ' + c.name;

  /* ---------- Rangées projets ---------- */
  const visual = (p, uid, cls = 'art') => { const a = make('div', cls); if (p.image) { const im = make('img'); im.src = p.image; im.alt = ''; im.loading = 'lazy'; a.append(im); a.classList.add('has-img'); } else a.innerHTML = art(p, uid); return a; };
  c.rails.forEach((r, ri) => {
    const sec = make('section', 'row'); sec.id = r.id; sec.setAttribute('aria-labelledby', 'h-' + r.id);
    const head = make('div', 'row-head'); const h2 = make('h2', '', r.title); h2.id = 'h-' + r.id; head.append(h2, make('span', 'row-explore', r.hint));
    const wrap = make('div', 'rail-wrap'); const rail = make('div', 'rail');
    const prev = make('button', 'rail-btn prev', '‹'); prev.dataset.dir = '-1'; prev.setAttribute('aria-label', 'Précédent');
    const next = make('button', 'rail-btn next', '›'); next.dataset.dir = '1'; next.setAttribute('aria-label', 'Suivant');
    wrap.append(prev, rail, next); sec.append(head, wrap); $('project-rows').append(sec);
    c.projects.filter(p => p.rail === r.id).forEach((p, i) => {
      const b = make('button', 'card'); b.type = 'button'; b.setAttribute('aria-label', p.title + ', ' + p.kicker + '. Ouvrir la fiche');
      const face = make('div', 'card-face');
      face.append(visual(p, 'c' + ri + i), make('span', 'card-m', 'M'), make('span', 'card-title', p.title));
      const badge = { 'En cours': 'EN TOURNAGE', 'Entreprise': 'EN DIRECT' }[p.format]; if (badge) face.append(make('span', 'card-new', badge));
      const info = make('div', 'card-info');
      const m = make('div', 'ci-meta'); m.append(make('span', 'pill', p.year), make('span', '', p.kicker));
      const tags = make('div', 'ci-tags'); p.genres.forEach(gn => tags.append(make('span', '', gn)));
      info.append(make('div', 'ci-role', p.role), m, tags);
      b.append(face, info); b.onclick = () => openProject(p.id);
      rail.append(b);
    });
  });
  if (c.coming) $('coming-text').textContent = c.coming;

  /* ---------- Top 3 + outils ---------- */
  c.top3.forEach((t, i) => {
    const it = make('article', 'top-item'); const card = make('div', 'top-card');
    const chips = make('div', 'chips'); t.tools.forEach(x => chips.append(make('span', '', x)));
    card.append(make('h3', '', t.title), make('p', '', t.detail), chips);
    it.append(make('span', 'top-num', String(i + 1)), card); $('top3').append(it);
  });
  const track = () => { const tr = make('div', 'toolkit-track'); c.toolkit.forEach(x => tr.append(make('span', '', x))); return tr; };
  const t2 = track(); t2.setAttribute('aria-hidden', 'true'); $('toolkit').append(track(), t2);

  /* ---------- Certifications ---------- */
  c.certifications.forEach(ct => {
    const soon = ct.status !== 'Obtenue'; const el = make('article', 'cert' + (soon ? ' soon' : ''));
    el.append(make('span', 'c-org', ct.org), make('h3', '', ct.title), make('p', '', ct.detail));
    const st = make('div', 'c-status'); if (soon) st.append(make('span', 'badge-soon', 'PROCHAINEMENT')); else st.textContent = '✓ ' + ct.status;
    el.append(st); $('cert-rail').append(el);
  });

  /* ---------- Parcours (saisons) ---------- */
  function season(i) {
    const s = c.seasons[i];
    document.querySelectorAll('#season-tabs button').forEach((b, n) => { b.setAttribute('aria-selected', String(n === i)); b.tabIndex = n === i ? 0 : -1; });
    $('season-period').textContent = s.title + ' · ' + s.period;
    const list = $('episode-list'); list.replaceChildren();
    s.episodes.forEach((e, n) => {
      const li = make('li', 'ep'); const p = e.project && byId[e.project];
      const th = make('div', 'ep-thumb');
      if (p) { th.append(visual(p, 'e' + i + n)); const pl = make('div', 'play'); pl.append(make('span', '', '▶')); th.append(pl); }
      else { th.innerHTML = art({ id: e.title, art: { motif: 'hub', color: '#555' } }, 'e' + i + n); }
      const body = make('div'); const top = make('div', 'ep-top'); top.append(make('h3', '', e.title), make('span', 'ep-meta', e.meta));
      body.append(top, make('p', '', e.text));
      li.append(make('span', 'ep-num', String(n + 1)), th, body);
      if (p) { li.classList.add('clickable'); li.tabIndex = 0; li.setAttribute('role', 'button'); li.setAttribute('aria-label', 'Ouvrir ' + e.title); li.onclick = () => openProject(p.id); li.onkeydown = ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); openProject(p.id); } }; }
      list.append(li);
    });
  }
  c.seasons.forEach((s, i) => { const b = make('button', '', s.name); b.type = 'button'; b.setAttribute('role', 'tab'); b.onclick = () => season(i); $('season-tabs').append(b); });
  season(c.seasons.length - 1);

  /* ---------- Compétences BUT ---------- */
  const SEM = { S2: ['BUT 1', 'Semestre 2'], S3: ['BUT 2', 'Semestre 3'], S4: ['BUT 2', 'Semestre 4'], B3: ['BUT 3', 'Cette année'] };
  function butSkill(i) {
    const s = c.butSkills[i];
    document.querySelectorAll('#but-tabs button').forEach((b, n) => { b.setAttribute('aria-selected', String(n === i)); b.tabIndex = n === i ? 0 : -1; });
    const p = $('but-panel'); p.replaceChildren();
    const head = make('div', 'but-head');
    const nb = Object.values(s.steps).reduce((a, l) => a + l.length, 0);
    head.append(make('span', 'but-code', s.code), make('div', 'but-full', s.full), make('p', 'but-pitch', s.pitch), make('span', 'but-count', nb + ' épisodes, du BUT 1 à aujourd\'hui'));
    const grid = make('div', 'but-grid');
    Object.entries(SEM).forEach(([k, [yr, lab]]) => {
      const col = make('div', 'but-col' + (k === 'B3' ? ' now' : ''));
      const h = make('div', 'but-col-head'); h.append(make('b', '', yr), make('span', '', lab)); col.append(h);
      (s.steps[k] || []).forEach(([tag, text]) => {
        const proj = byId[tag];
        const it = make(proj ? 'button' : 'div', 'but-item' + (proj ? ' link' : ''));
        if (proj) { it.type = 'button'; it.onclick = () => openProject(proj.id); }
        it.append(make('span', 'but-tag', proj ? proj.title : tag), make('span', 'but-text', text));
        if (proj) it.append(make('span', 'but-go', 'Voir la fiche ›'));
        col.append(it);
      });
      grid.append(col);
    });
    p.append(head, grid);
  }
  if (c.butSkills) {
    c.butSkills.forEach((s, i) => { const b = make('button', ''); b.type = 'button'; b.setAttribute('role', 'tab'); b.append(make('b', '', s.code), document.createTextNode(' ' + s.name)); b.onclick = () => butSkill(i); $('but-tabs').append(b); });
    $('but-tabs').addEventListener('keydown', e => { const bs = [...$('but-tabs').children]; const i = bs.indexOf(document.activeElement); if (i < 0) return; if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const n = (i + (e.key === 'ArrowRight' ? 1 : -1) + bs.length) % bs.length; bs[n].click(); bs[n].focus(); } });
    butSkill(0);
  }

  /* ---------- CV ---------- */
  const cvItem = (b, s) => { const d = make('div', 'cv-item'); d.append(make('b', '', b), make('span', '', s)); return d; };
  c.education.forEach(e => $('cv-edu').append(cvItem(e.degree, e.school + ' · ' + e.period)));
  c.experience.forEach(e => $('cv-exp').append(cvItem(e.title, e.org + ' · ' + e.period)));
  c.certifications.forEach(e => $('cv-cert').append(cvItem(e.title + (e.status === 'Obtenue' ? '' : ' (en préparation)'), e.org)));
  c.toolkit.forEach(x => $('cv-tools').append(make('span', '', x)));
  if (safe(c.resume)) { const r = $('resume-link'); r.hidden = false; r.href = c.resume; r.target = '_blank'; r.rel = 'noopener'; }

  /* ---------- Contact (formulaire façon inscription Netflix) ---------- */
  const okMail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  $('signup-start').addEventListener('submit', e => {
    e.preventDefault(); const v = $('f-email-start').value.trim();
    if (!okMail(v)) { $('err-start').textContent = 'Entrez une adresse e-mail valide.'; $('f-email-start').focus(); return; }
    $('err-start').textContent = ''; $('f-email').value = v;
    $('signup-start').hidden = true; $('signup').hidden = false; $('f-prenom').focus();
  });
  $('signup').addEventListener('submit', async e => {
    e.preventDefault(); const f = e.target, err = $('err-form');
    const d = Object.fromEntries(new FormData(f));
    if (d._honey) return;
    const miss = [['prenom', 'votre prénom'], ['nom', 'votre nom'], ['message', 'un message']].find(([k]) => !String(d[k] || '').trim());
    if (miss) { err.textContent = 'Il manque ' + miss[1] + '.'; f.elements[miss[0]].focus(); return; }
    if (!okMail(d.email)) { err.textContent = 'Entrez une adresse e-mail valide.'; f.elements.email.focus(); return; }
    err.textContent = '';
    const btn = $('f-send'); btn.disabled = true; btn.textContent = 'Envoi…';
    const cf = c.contactForm || {};
    const finish = text => { f.hidden = true; const dn = $('signup-done'); if (text) $('done-text').textContent = text; dn.hidden = false; dn.focus(); };
    try {
      if (!cf.endpoint) throw new Error('no-endpoint');
      const body = { name: d.prenom + ' ' + d.nom, email: d.email, entreprise: d.entreprise || '-', objet: d.objet, message: d.message, _subject: 'Portfolio : ' + d.objet + ' de ' + d.prenom + ' ' + d.nom, _template: 'table', _captcha: 'false', _replyto: d.email };
      const r = await fetch(cf.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(body) });
      const res = await r.json().catch(() => ({}));
      if (!r.ok || res.success === false || res.success === 'false') throw new Error('send');
      finish('Merci ' + d.prenom + ', votre message est bien arrivé. Je vous réponds très vite.');
    } catch (x) {
      if (c.email && okMail(c.email)) {
        const sub = encodeURIComponent('Portfolio : ' + d.objet + ' de ' + d.prenom + ' ' + d.nom);
        const bd = encodeURIComponent(d.message + '\n\n' + d.prenom + ' ' + d.nom + (d.entreprise ? ' (' + d.entreprise + ')' : '') + '\n' + d.email);
        location.href = 'mailto:' + c.email + '?subject=' + sub + '&body=' + bd;
        finish("Votre logiciel de messagerie s'ouvre avec le message prêt à partir.");
      } else { err.textContent = cf.endpoint ? "Le message n'a pas pu partir. Réessayez dans un instant." : "Le formulaire n'est pas encore activé. En attendant, retrouvez-moi sur GitHub (lien en bas de page)."; btn.disabled = false; btn.textContent = 'Envoyer le message'; }
    }
  });

  /* ---------- Fiche projet ---------- */
  const pd = $('project-dialog');
  function openProject(id) {
    const p = byId[id]; if (!p) return;
    $('pd-art').replaceChildren(visual(p, 'pd'));
    const k = $('pd-kicker'); k.replaceChildren(make('span', 'm', 'M'), make('span', '', p.kicker.toUpperCase()));
    $('pd-title').textContent = p.title;
    const act = $('pd-actions'); act.replaceChildren();
    if (p.link && safe(p.link.url)) { const a = make('a', 'btn btn-white', ''); a.href = p.link.url; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg>'; a.append(p.link.label); act.append(a); }
    const ep = make('button', 'btn btn-grey', 'Voir les épisodes ↓'); ep.type = 'button'; ep.onclick = () => $('pd-episodes').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' }); act.append(ep);
    const m = $('pd-meta'); m.replaceChildren(make('span', 'match', 'Mon rôle : ' + p.role), make('span', '', p.year), make('span', 'pill', p.format), make('span', '', p.episodes.length + ' épisodes'));
    $('pd-logline').textContent = p.logline; $('pd-synopsis').textContent = p.synopsis;
    const side = $('pd-side'); side.replaceChildren();
    [['Distribution', p.cast.join(', ')], ['Genres', p.genres.join(', ')], ['Ce projet est', p.mood.join(', ')]].forEach(([l, v]) => { const q = make('p'); q.append(make('span', '', l + ' : '), v); side.append(q); });
    const list = $('pd-episodes'); list.replaceChildren();
    p.episodes.forEach((e, n) => { const li = make('li'); const d = make('div'); d.append(make('b', '', e.t), make('p', '', e.d)); li.append(make('span', 'n', String(n + 1)), d); list.append(li); });
    $('pd-take').textContent = p.takeaway;
    const gw = $('pd-gallery-wrap'), gl = $('pd-gallery'); gl.replaceChildren(); gw.hidden = !(p.gallery && p.gallery.length);
    (p.gallery || []).forEach(g => { const a = make('a', 'pd-shot'); a.href = g.src; a.target = '_blank'; a.rel = 'noopener'; const im = make('img'); im.src = g.src; im.alt = g.cap; im.loading = 'lazy'; a.append(im, make('span', '', g.cap)); gl.append(a); });
    const st = $('pd-stack'); st.replaceChildren(); p.stack.forEach(x => st.append(make('span', '', x)));
    pd.showModal(); pd.scrollTop = 0;
  }
  document.querySelectorAll('dialog').forEach(d => {
    d.querySelector('.close').onclick = () => d.close();
    d.addEventListener('click', e => { if (e.target === d && d.id === 'project-dialog') { const r = d.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close(); } });
  });

  /* ---------- Rails ---------- */
  document.querySelectorAll('.rail-btn').forEach(b => b.onclick = () => { const rail = b.parentElement.querySelector('.rail'); rail.scrollBy({ left: Number(b.dataset.dir) * rail.clientWidth * .8, behavior: reduced ? 'auto' : 'smooth' }); });
  document.querySelectorAll('.rail-wrap').forEach(w => {
    const rail = w.querySelector('.rail'), prev = w.querySelector('.rail-btn.prev'), next = w.querySelector('.rail-btn.next'); if (!rail || !prev) return;
    const upd = () => { const max = rail.scrollWidth - rail.clientWidth; prev.classList.toggle('off', rail.scrollLeft <= 4); next.classList.toggle('off', rail.scrollLeft >= max - 4); };
    rail.addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd(); setTimeout(upd, 600);
  });

  /* ---------- Générique et profils ---------- */
  const open = $('opening'), profiles = $('profiles');
  function stage(which) {
    document.querySelectorAll('header,main,footer').forEach(el => el.inert = which !== 'home');
    open.hidden = which !== 'opening'; profiles.hidden = which !== 'profiles';
    document.body.style.overflow = which === 'home' ? '' : 'hidden';
    if (which === 'profiles') setTimeout(() => profiles.querySelector('button').focus(), 50);
    if (which === 'opening') { open.querySelectorAll('*').forEach(el => { el.style.animation = 'none'; void el.offsetWidth; el.style.animation = ''; }); }
  }
  document.querySelector('.skip-intro').onclick = () => stage('profiles');
  document.querySelector('.play-start').onclick = () => stage('profiles');
  $('replay').onclick = () => { stage('opening'); window.scrollTo(0, 0); };
  $('switch-profile').onclick = () => stage('profiles');
  const targets = { main: 'top', projects: 'projets', journey: 'parcours', cv: 'cv' };
  document.querySelectorAll('[data-profile]').forEach(b => b.onclick = () => {
    stage('home'); const prof = b.dataset.profile;
    requestAnimationFrame(() => { $(targets[prof]).scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }); });
  });
  document.addEventListener('keydown', e => {
    if (!open.hidden && (e.key === 'Enter' || e.key === 'Escape')) { e.preventDefault(); stage('profiles'); }
    else if (!profiles.hidden && e.key === 'Escape') stage('home');
  });
  stage(sessionStorageGet() ? 'home' : 'opening');
  function sessionStorageGet() { try { return sessionStorage.getItem('seen') === '1' && location.hash; } catch { return false; } }
  try { sessionStorage.setItem('seen', '1'); } catch {}

  /* ---------- Menu mobile, barre du haut ---------- */
  $('menu-toggle').onclick = () => { const n = document.querySelector('nav'); $('menu-toggle').setAttribute('aria-expanded', String(n.classList.toggle('open'))); };
  document.querySelectorAll('nav a').forEach(a => a.addEventListener('click', () => { document.querySelector('nav').classList.remove('open'); $('menu-toggle').setAttribute('aria-expanded', 'false'); }));
  const bar = $('topbar'); const onScroll = () => bar.classList.toggle('solid', scrollY > 40); addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- Bande-annonce ---------- */
  const slides = [
    { k: 'DANS LE RÔLE PRINCIPAL', t: c.name, x: c.role + '. ' + c.location + '.', img: c.portrait },
    ...c.projects.map(p => ({ k: p.kicker.toUpperCase(), t: p.title, x: p.logline, p })),
    { k: 'ÉPISODE SUIVANT', t: 'À vous de jouer', x: 'Une alternance, un projet, une question ? Rendez-vous en bas de page.' }
  ];
  const reel = $('reel'), bars = $('reel-bars'); let si = 0, timer, paused = false;
  slides.forEach(() => { const i = make('i'); i.append(make('b')); bars.append(i); });
  function show(n) {
    si = (n + slides.length) % slides.length; const s = slides[si];
    const bg = $('reel-bg'); if (s.p) bg.replaceChildren(visual(s.p, 'rb' + si)); else if (s.img) { bg.replaceChildren(); const im = make('img'); im.src = s.img; im.alt = ''; bg.append(im); } else bg.replaceChildren();
    $('reel-kicker').textContent = s.k; $('reel-title').textContent = s.t; $('reel-text').textContent = s.x;
    const st = document.querySelector('.reel-stage'); st.classList.remove('swap'); void st.offsetWidth; st.classList.add('swap');
    [...bars.children].forEach((b, j) => { b.className = j < si ? 'done' : j === si ? 'on' : ''; const inner = b.firstChild; inner.style.animation = 'none'; void inner.offsetWidth; inner.style.animation = ''; });
    clearTimeout(timer); if (!paused && !reduced) timer = setTimeout(() => si === slides.length - 1 ? reel.close() : show(si + 1), 6000);
  }
  $('play-reel').onclick = () => { paused = false; reel.classList.remove('paused'); $('reel-pause').textContent = '❚❚'; reel.showModal(); show(0); };
  $('reel-next').onclick = () => show(si + 1); $('reel-prev').onclick = () => show(si - 1);
  $('reel-pause').onclick = () => { paused = !paused; reel.classList.toggle('paused', paused); $('reel-pause').textContent = paused ? '▶' : '❚❚'; $('reel-pause').setAttribute('aria-label', paused ? 'Lecture' : 'Pause'); if (paused) clearTimeout(timer); else show(si); };
  reel.addEventListener('close', () => clearTimeout(timer));
  reel.addEventListener('keydown', e => { if (e.key === 'ArrowRight') show(si + 1); if (e.key === 'ArrowLeft') show(si - 1); });

  /* ---------- Apparitions au scroll ---------- */
  if ('IntersectionObserver' in window && !reduced) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
    document.querySelectorAll('.row,.block,.contact').forEach(el => { el.classList.add('reveal'); io.observe(el); });
  }
})();
