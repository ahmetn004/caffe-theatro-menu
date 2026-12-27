import React from 'react';
import { menu, dr, txt, autor } from './podaci.js';

export default class Meni extends React.Component {
  menu = menu;
  dr = dr;
  txt = txt;
  state = { all: false, cat: 0, item: 0, game: 'bil', lang: 'bs', nBil: 1, nPik: 1, picks: ['kafa', 'kafa'], potted: 0, shot: false, darts: [], round: 0 };


  E = 'cubic-bezier(.23,1,.32,1)';

  setScroller = (el) => { this.sc = el; };
  setPhoto = (el) => { this.photo = el; };
  setNeon = (el) => { this.neon = el; };
  setLogo = (el) => { this.logo = el; };
  setNav = (el) => { this.nav = el; };
  setTabClip = (el) => { this.tabClip = el; };
  setPanel = (el) => { this.panel = el; };
  setList = (el) => { this.list = el; };
  setTrack = (el) => { this.track = el; };
  still() { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; }
  smooth() { return this.still() ? 'auto' : 'smooth'; }

  componentDidMount() {
    try { if (localStorage.getItem('theatro-jezik') === 'en') this.setState({ lang: 'en' }); } catch (e) {}
    this.syncTabs(); this.paintCards();
    this.onSize = () => { this.syncTabs(); this.paintCards(); this.sizePool(); };
    window.addEventListener('resize', this.onSize);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => this.syncTabs());
    this.later = setTimeout(this.onSize, 600);
  }
  componentWillUnmount() {
    window.removeEventListener('resize', this.onSize);
    clearTimeout(this.later); cancelAnimationFrame(this.raf); cancelAnimationFrame(this.praf);
  }
  lastCat = 0;
  componentDidUpdate() { this.afterCat(); }
  afterCat() {
    if (this.lastCat === this.state.cat) return;
    const dir = this.state.cat > this.lastCat ? 70 : -70;
    this.lastCat = this.state.cat;
    this.syncTabs();
    if (this.track) { this.track.scrollLeft = 0; this.paintCards(); }
    if (!this.panel) return;
    const dx = this.still() ? 0 : dir;
    if (this.track) this.track.animate([{ transform: 'translateX(' + dx + 'px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: this.E });
    if (!this.state.all) this.panel.querySelectorAll('[data-row]').forEach((r, i) => r.animate([{ transform: 'translateY(' + (dx ? 12 : 0) + 'px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 300, delay: i * 35, easing: this.E, fill: 'backwards' }));
  }

  // Oznaka kategorije klizi do izabranog dugmeta
  syncTabs() {
    const b = this.nav && this.nav.querySelector('[data-tab="' + this.state.cat + '"]');
    if (!b || !this.tabClip) return;
    const c = this.tabClip, L = b.offsetLeft, T = b.offsetTop;
    c.style.clipPath = 'inset(' + T + 'px ' + (c.offsetWidth - L - b.offsetWidth) + 'px ' + (c.offsetHeight - T - b.offsetHeight) + 'px ' + L + 'px round 18px)';
  }
  pickCat(i) {
    if (this.state.all) this.setState({ all: false });
    if (i !== this.state.cat) { this.setState({ cat: i, item: 0 }); requestAnimationFrame(() => requestAnimationFrame(() => this.afterCat())); }
    const top = this.sc.querySelector('#meni').offsetTop;
    if (this.sc.scrollTop > top) this.sc.scrollTo({ top, behavior: this.smooth() });
  }

  // Cijeli meni: sve kategorije jedna ispod druge, od početka liste
  toggleAll = () => this.setState((z) => ({ all: !z.all }), () => {
    this.sc.scrollTo({ top: this.sc.querySelector('#meni').offsetTop + this.list.offsetTop - 14, behavior: this.smooth() });
  });

  // Kartice se smanjuju i okreću prema položaju prsta
  onTrack = () => { cancelAnimationFrame(this.praf); this.praf = requestAnimationFrame(() => this.paintCards()); };
  paintCards() {
    const t = this.track;
    if (!t) return;
    const mid = t.scrollLeft + t.clientWidth / 2, base = t.offsetLeft, flat = this.still();
    let best = 0, bd = 1e9;
    t.querySelectorAll('[data-card]').forEach((c, i) => {
      const d = c.offsetLeft - base + 145 - mid, p = Math.max(-1, Math.min(1, d / 300)), a = Math.abs(p);
      if (Math.abs(d) < bd) { bd = Math.abs(d); best = i; }
      c.style.transform = flat ? 'none' : 'perspective(900px) rotateY(' + (-p * 16) + 'deg) scale(' + (1 - a * 0.09) + ')';
      c.style.opacity = 1 - a * 0.4;
      const im = c.querySelector('img'), it = this.menu[this.state.cat].items[i];
      if (im && it) im.style.transform = 'translateX(' + (flat ? 0 : -p * 34) + 'px) ' + this.zoom(it);
    });
    if (best !== this.state.item && !this.jumping) this.setState({ item: best });
  }
  toCard(i) {
    const c = this.track && this.track.querySelector('[data-card="' + i + '"]');
    if (!c) return;
    this.track.scrollTo({ left: c.offsetLeft - this.track.offsetLeft + 145 - this.track.clientWidth / 2, behavior: this.smooth() });
  }
  showItem(i, c = this.state.cat) {
    this.jumping = true; clearTimeout(this.jt); this.jt = setTimeout(() => { this.jumping = false; this.paintCards(); }, 700);
    this.setState({ cat: c, item: i }, () => this.toCard(i));
    const top = this.sc.querySelector('#meni').offsetTop;
    if (this.sc.scrollTop > top) this.sc.scrollTo({ top, behavior: this.smooth() });
  }
  // Prevlačenje mišem na računaru; na telefonu radi prirodno pomjeranje
  trackDown = (e) => { if (e.pointerType !== 'mouse') return; this.td = { x: e.clientX, s: this.track.scrollLeft, v: 0, lx: e.clientX, lt: e.timeStamp }; this.track.setPointerCapture(e.pointerId); this.track.style.scrollSnapType = 'none'; };
  trackMove = (e) => { const d = this.td; if (!d) return; this.track.scrollLeft = d.s - (e.clientX - d.x); const dt = e.timeStamp - d.lt; if (dt > 0) d.v = (e.clientX - d.lx) / dt; d.lx = e.clientX; d.lt = e.timeStamp; };
  trackUp = () => {
    const d = this.td; if (!d) return; this.td = null;
    const n = this.menu[this.state.cat].items.length;
    this.toCard(Math.max(0, Math.min(n - 1, Math.round((this.track.scrollLeft - d.v * 180) / 300))));
    setTimeout(() => { if (this.track && !this.td) this.track.style.scrollSnapType = 'x mandatory'; }, 450);
  };

  onScroll = () => {
    const y = this.sc.scrollTop;
    if (y < 460 && !this.still()) {
      if (this.photo) this.photo.style.transform = 'translateY(' + y * 0.12 + 'px)';
      if (this.logo) { this.logo.style.transform = 'translateY(' + y * 0.28 + 'px) scale(' + (1 - y / 1600) + ')'; this.logo.style.opacity = Math.max(0, 1 - y / 300); }
    }
    if (this.neon && !this.still()) {
      const b = this.neon.parentNode.getBoundingClientRect(), v = this.sc.getBoundingClientRect(), p = Math.max(-1, Math.min(1, (b.top + b.height / 2 - v.top - v.height / 2) / v.height));
      this.neon.style.transform = 'translateY(' + p * -26 + 'px) scale(1.14)';
    }
  };

  // Bilijar: sto je 360 x 180 jedinica
  R = 9;
  cols = ['#e0a91f', '#1f4fa8', '#b3202c', '#5a2f86', '#d9641e', '#15171a'];
  pockets = [[2, 2], [180, -3], [358, 2], [2, 178], [180, 183], [358, 178]];
  setCanvas = (el) => { if (el === this.cv) return; this.cv = el; if (el) { this.rack(); this.sizePool(); } else cancelAnimationFrame(this.raf); };
  setHandle = (el) => { this.hd = el; if (el) this.placeHandle(); };
  rack() {
    cancelAnimationFrame(this.raf); this.raf = 0; this.aim = null;
    this.balls = [{ x: 90, y: 90, vx: 0, vy: 0, c: '#f7f4ec', n: 0 }];
    let n = 1;
    for (let i = 0; i < 3; i++) for (let j = 0; j <= i; j++) this.balls.push({ x: 240 + i * 16.2, y: 90 + (j - i / 2) * 18.6, vx: 0, vy: 0, c: this.cols[n - 1], n: n++ });
  }
  sizePool() {
    const c = this.cv; if (!c || !c.clientWidth) return;
    const k = Math.min(3, window.devicePixelRatio || 1);
    c.width = c.clientWidth * k; c.height = (c.clientWidth / 2) * k; this.k = c.width / 360; this.css = c.clientWidth / 360;
    this.draw(); this.placeHandle();
  }
  placeHandle() { const b = this.balls && this.balls[0]; if (this.hd && b && this.css) { this.hd.style.transform = 'translate(' + b.x * this.css + 'px,' + b.y * this.css + 'px)'; this.hd.style.display = this.raf ? 'none' : 'block'; } }
  draw() {
    const c = this.cv; if (!c || !this.k) return;
    const g = c.getContext('2d'), R = this.R;
    g.setTransform(this.k, 0, 0, this.k, 0, 0); g.clearRect(0, 0, 360, 180);
    g.strokeStyle = 'rgba(243,241,236,.28)'; g.lineWidth = 1; g.beginPath(); g.moveTo(90, 0); g.lineTo(90, 180); g.stroke();
    g.fillStyle = '#0b0e0d'; for (const [x, y] of this.pockets) { g.beginPath(); g.arc(x, y, 13, 0, 7); g.fill(); }
    const q = this.balls[0], a = this.aim;
    if (a && a.p > 4) {
      let len = 210;
      for (const b of this.balls.slice(1)) { const dx = b.x - q.x, dy = b.y - q.y, t = dx * a.x + dy * a.y, s = Math.abs(dx * a.y - dy * a.x); if (t > 0 && s < 2 * R) len = Math.min(len, t - Math.sqrt(4 * R * R - s * s)); }
      g.strokeStyle = 'rgba(255,255,255,.75)'; g.setLineDash([3, 5]); g.lineWidth = 1.5; g.beginPath(); g.moveTo(q.x, q.y); g.lineTo(q.x + a.x * len, q.y + a.y * len); g.stroke(); g.setLineDash([]);
      g.beginPath(); g.arc(q.x + a.x * len, q.y + a.y * len, R, 0, 7); g.stroke();
      const s = R + 4 + a.p * 0.5; g.lineCap = 'round';
      g.strokeStyle = '#d8a467'; g.lineWidth = 5; g.beginPath(); g.moveTo(q.x - a.x * s, q.y - a.y * s); g.lineTo(q.x - a.x * (s + 170), q.y - a.y * (s + 170)); g.stroke();
      g.strokeStyle = '#8fc3e0'; g.beginPath(); g.moveTo(q.x - a.x * s, q.y - a.y * s); g.lineTo(q.x - a.x * (s + 3), q.y - a.y * (s + 3)); g.stroke();
    } else if (!this.raf) { g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 1.5; g.beginPath(); g.arc(q.x, q.y, R + 5, 0, 7); g.stroke(); }
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 7.5px sans-serif';
    for (const b of this.balls) {
      g.fillStyle = 'rgba(0,0,0,.28)'; g.beginPath(); g.arc(b.x + 2, b.y + 3.5, R, 0, 7); g.fill();
      g.fillStyle = b.c; g.beginPath(); g.arc(b.x, b.y, R, 0, 7); g.fill();
      if (b.n) { g.fillStyle = '#f7f4ec'; g.beginPath(); g.arc(b.x, b.y, 4.8, 0, 7); g.fill(); g.fillStyle = '#16191a'; g.fillText(b.n, b.x, b.y + 0.5); }
      g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.ellipse(b.x - 3.4, b.y - 4.6, 2.4, 1.5, -0.6, 0, 7); g.fill();
    }
  }
  shoot(x, y, power) {
    const q = this.balls[0]; q.vx = x * power * 8.5; q.vy = y * power * 8.5; this.aim = null;
    if (!this.state.shot) this.setState({ shot: true });
    let last = performance.now();
    const tick = (now) => { let dt = Math.min(0.034, (now - last) / 1000); last = now; for (let i = 0; i < 5; i++) this.step(dt / 5); const on = this.balls.some((b) => b.vx || b.vy); this.raf = on ? requestAnimationFrame(tick) : 0; this.draw(); if (!on) this.placeHandle(); };
    this.raf = requestAnimationFrame(tick); this.placeHandle();
  }
  step(dt) {
    const B = this.balls, R = this.R;
    for (const b of B) {
      const v = Math.hypot(b.vx, b.vy);
      if (v) { const w = Math.max(0, v * Math.exp(-0.95 * dt) - 16 * dt); b.vx *= w / v; b.vy *= w / v; if (w < 3) b.vx = b.vy = 0; }
      b.x += b.vx * dt; b.y += b.vy * dt;
      if (this.pockets.some(([x, y]) => Math.hypot(b.x - x, b.y - y) < 13.5)) { b.out = true; continue; }
      if (b.x < R || b.x > 360 - R) { b.x = b.x < R ? R : 360 - R; b.vx *= -0.8; }
      if (b.y < R || b.y > 180 - R) { b.y = b.y < R ? R : 180 - R; b.vy *= -0.8; }
    }
    for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
      const a = B[i], b = B[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
      if (a.out || b.out || !d || d >= 2 * R) continue;
      const nx = dx / d, ny = dy / d, o = (2 * R - d) / 2; a.x -= nx * o; a.y -= ny * o; b.x += nx * o; b.y += ny * o;
      const p = ((a.vx - b.vx) * nx + (a.vy - b.vy) * ny) * 0.97; if (p <= 0) continue;
      a.vx -= p * nx; a.vy -= p * ny; b.vx += p * nx; b.vy += p * ny;
    }
    if (!B.some((b) => b.out)) return;
    if (B[0].out) { Object.assign(B[0], { out: false, vx: 0, vy: 0, x: 90, y: 90 }); while (B.slice(1).some((b) => !b.out && Math.hypot(b.x - B[0].x, b.y - B[0].y) < 2 * R + 1)) B[0].y = B[0].y > 150 ? 20 : B[0].y + 9; }
    this.balls = B.filter((b) => !b.out);
    const potted = 7 - this.balls.length;
    if (potted !== this.state.potted) this.setState({ potted });
  }
  aimDown = (e) => { if (this.raf) return; e.preventDefault(); this.ad = { x: e.clientX, y: e.clientY }; e.currentTarget.setPointerCapture(e.pointerId); };
  aimMove = (e) => {
    if (!this.ad) return;
    const dx = (this.ad.x - e.clientX) / this.css, dy = (this.ad.y - e.clientY) / this.css, l = Math.hypot(dx, dy);
    this.aim = l > 4 ? { x: dx / l, y: dy / l, p: Math.min(85, l) } : null; this.draw();
  };
  aimUp = () => { const a = this.aim; this.ad = null; if (a && a.p > 6) this.shoot(a.x, a.y, a.p); else this.aimCancel(); };
  aimCancel = () => { this.ad = null; this.aim = null; this.draw(); };
  poolBtn = () => {
    if (this.state.shot) { this.rack(); this.setState({ shot: false, potted: 0 }); this.draw(); this.placeHandle(); }
    else { const y = (Math.random() - 0.5) * 0.05; this.shoot(Math.cos(y), Math.sin(y), 85); }
  };

  // Pikado
  ringN = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5];
  throwDart = (e) => {
    const r = e.currentTarget.getBoundingClientRect(), key = e.detail === 0, rnd = (n) => (Math.random() + Math.random() - 1) * n;
    const x = (key ? rnd(80) : ((e.clientX - r.left) / r.width) * 300 - 150) + rnd(17), y = (key ? rnd(80) : ((e.clientY - r.top) / r.height) * 300 - 150) + rnd(17);
    const d = Math.hypot(x, y), n = this.ringN[Math.round(((Math.atan2(x, -y) * 180) / Math.PI + 360) / 18) % 20];
    const [s, t, m] = d < 6.5 ? [50, 'bull', 0] : d < 13 ? [25, 'outer', 0] : d > 115 ? [0, 'miss', 0] : d > 105 ? [n * 2, 'dbl', n] : d > 64 && d < 71.5 ? [n * 3, 'trp', n] : [n, 'hit', n];
    this.setState((z) => { const fresh = z.darts.length >= 3, round = fresh ? z.round + 1 : z.round; return { round, darts: [...(fresh ? [] : z.darts), { x: 50 + x / 3 + '%', y: 50 + y / 3 + '%', s, t, m, a: (round % 2 ? 'hitB' : 'hit') + ' .28s ' + this.E }] }; });
  };

  zoom(it) { return 'scale(' + (it.z || 1) + ')'; }
  din(n) { return String(n).replace(/\B(?=(\d{3})+$)/g, '.') + ' din'; }
  word(n, o) { return n + ' ' + (n === 1 ? o.one : n < 5 ? o.few : o.many); }
  setLang(lang) { this.setState({ lang }); try { localStorage.setItem('theatro-jezik', lang); } catch (e) {} }
  plural(n, w) { return n + ' ' + (w.length === 2 ? (n === 1 ? w[0] : w[1]) : n === 1 ? w[0] : n < 5 ? w[1] : w[2]); }

  renderVals() {
    const s = this.state, p = this.props, t = this.txt[s.lang], en = s.lang === 'en', L = en ? 1 : 0;
    const cat = this.menu[s.cat], cur = cat.items[s.item] || cat.items[0];
    const isBil = s.game === 'bil', key = isBil ? 'nBil' : 'nPik', n = s[key], unit = isBil ? (p.satBilijara ?? 420) : (p.partijaPikada ?? 60);
    const total = unit * n + s.picks.reduce((a, k) => a + this.dr[k].reg, 0), full = s.picks.length >= 9;
    const sum = s.darts.reduce((a, x) => a + x.s, 0), last = s.darts[s.darts.length - 1], said = last ? t[last.t] + (last.m ? last.m + '.' : '') : '';
    const count = (k) => s.picks.filter((x) => x === k).length;
    const slot = (i, m, r) => 'inset(0 ' + ((m - 1 - i) * 100) / m + '% 0 ' + (i * 100) / m + '% round ' + r + 'px)';
    const nm = (c) => en ? c.en : c.n;
    const rows = (c, ci) => c.items.map((x, i) => { const on = ci === s.cat && i === s.item; return { name: en ? x.en[0] : x.n, sub: en ? x.en[1] : x.s, priceT: this.din(x.p), img: x.img, zoom: this.zoom(x), on, bg: on ? 'rgba(243,241,236,.13)' : 'rgba(243,241,236,0)', show: () => this.showItem(i, ci) }; });
    return {
      setScroller: this.setScroller, setPhoto: this.setPhoto, setLogo: this.setLogo, setNeon: this.setNeon, setNav: this.setNav, setTabClip: this.setTabClip, setPanel: this.setPanel, setTrack: this.setTrack, setCanvas: this.setCanvas, setHandle: this.setHandle,
      onScroll: this.onScroll, onTrack: this.onTrack, trackDown: this.trackDown, trackMove: this.trackMove, trackUp: this.trackUp,
      t, isBs: !en, isEn: en, setBs: () => this.setLang('bs'), setEn: () => this.setLang('en'), langClip: slot(L, 2, 23),
      tone: cur.c || '#303334',
      tabs: this.menu.map((c, i) => ({ label: en ? c.ken || c.en : c.k || c.n, icon: c.icon, on: i === s.cat, pick: () => this.pickCat(i) })),
      items: rows(cat, s.cat), all: s.all, toggleAll: this.toggleAll, setList: this.setList,
      lists: this.menu.map((c, i) => ({ i, c })).filter((x) => s.all || x.i === s.cat).map(({ i, c }) => ({ id: i, name: nm(c), note: c.note ? c.note[L] : '', items: rows(c, i) })),
      isBil, isPik: !isBil, segClip: slot(isBil ? 0 : 1, 2, 26), pickBil: () => this.setState({ game: 'bil', shot: isBil && s.shot, potted: isBil ? s.potted : 0 }), pickPik: () => this.setState({ game: 'pik' }),
      aimDown: this.aimDown, aimMove: this.aimMove, aimUp: this.aimUp, aimCancel: this.aimCancel, poolBtn: this.poolBtn, poolLabel: s.shot ? t.rack : t.brk,
      poolMsg: s.potted === 6 ? t.all : s.potted ? t.pot(s.potted) : t.drag,
      throwDart: this.throwDart, darts: s.darts, dartSum: sum + t.pts, dartMsg: !last ? t.tap : s.darts.length === 3 ? said + t.again : said,
      nums: this.ringN.map((v, i) => ({ n: v, x: 50 + Math.sin((i * Math.PI) / 10) * 44 + '%', y: 50 - Math.cos((i * Math.PI) / 10) * 44 + '%' })),
      gameName: isBil ? t.pool : t.darts, gameImg: isBil ? '/slike/bilijar.jpg' : '/slike/pikado.jpg', unitPrice: this.din(unit) + (isBil ? ' ' : ', ') + (isBil ? t.hour : t.leg),
      n, nMin: n <= 1, nMax: n >= 9, nDecO: n <= 1 ? 0.45 : 1, nIncO: n >= 9 ? 0.45 : 1, nDec: () => this.setState({ [key]: Math.max(1, n - 1) }), nInc: () => this.setState({ [key]: Math.min(9, n + 1) }),
      full, incO: full ? 0.45 : 1,
      drinks: Object.keys(this.dr).map((k) => { const o = this.dr[k], c = count(k); return { label: o.label[L], img: o.img, n: c, none: !c, decO: c ? 1 : 0.45, now: this.din(o.reg), incL: t.more + ': ' + o.label[L], decL: t.less + ': ' + o.label[L],
        inc: () => this.setState((z) => z.picks.length < 9 ? { picks: [...z.picks, k] } : null),
        dec: () => this.setState((z) => { const i = z.picks.lastIndexOf(k); return i < 0 ? null : { picks: z.picks.filter((_, j) => j !== i) }; }) }; }),
      dealPrice: this.din(total), dealText: [this.plural(n, isBil ? t.hw : t.lw), ...Object.keys(this.dr).filter(count).map((k) => this.plural(count(k), this.dr[k].w[L]))].join(', '),
      digits: [...this.din(total).replace(' din', '')].map((c) => c === '.' ? { s: '.', t: 'none' } : { s: '0\n1\n2\n3\n4\n5\n6\n7\n8\n9', t: 'translateY(-' + +c * 42 + 'px)' })
    };
  }

  render() {
    const v = this.renderVals();
    return (
      <div style={{ position: "relative", width: "100%", maxWidth: "480px", height: "100dvh", margin: "0 auto", overflow: "hidden", background: v.tone, transition: "background-color .5s ease", color: "#f3f1ec", fontFamily: "'Hanken Grotesk', system-ui, sans-serif", fontSize: "16px", lineHeight: "1.4" }}>
        <div className="x" ref={v.setScroller} onScroll={v.onScroll} style={{ position: "relative", height: "100%", overflowY: "auto", overflowX: "hidden" }}>
          <header style={{ position: "relative", height: "444px", marginTop: "10px" }}>
            <div style={{ position: "absolute", inset: "0 10px 14px", animation: "settle 1.3s cubic-bezier(.23,1,.32,1) 1.75s backwards" }}>
              <div aria-hidden="true" style={{ position: "absolute", inset: "0", background: "#d9b48f", WebkitMask: "radial-gradient(circle at 0px 0px, transparent 23.5px, #000 24.5px) 0 0 / 50.5% 50.5% no-repeat, radial-gradient(circle at calc(100% + 0px) 0px, transparent 23.5px, #000 24.5px) 100% 0 / 50.5% 50.5% no-repeat, radial-gradient(circle at 0px calc(100% + 0px), transparent 23.5px, #000 24.5px) 0 100% / 50.5% 50.5% no-repeat, radial-gradient(circle at calc(100% + 0px) calc(100% + 0px), transparent 23.5px, #000 24.5px) 100% 100% / 50.5% 50.5% no-repeat", mask: "radial-gradient(circle at 0px 0px, transparent 23.5px, #000 24.5px) 0 0 / 50.5% 50.5% no-repeat, radial-gradient(circle at calc(100% + 0px) 0px, transparent 23.5px, #000 24.5px) 100% 0 / 50.5% 50.5% no-repeat, radial-gradient(circle at 0px calc(100% + 0px), transparent 23.5px, #000 24.5px) 0 100% / 50.5% 50.5% no-repeat, radial-gradient(circle at calc(100% + 0px) calc(100% + 0px), transparent 23.5px, #000 24.5px) 100% 100% / 50.5% 50.5% no-repeat" }} />
              <div aria-hidden="true" style={{ position: "absolute", inset: "1.5px", background: v.tone, transition: "background-color .5s ease", WebkitMask: "radial-gradient(circle at -1.5px -1.5px, transparent 25.0px, #000 26.0px) 0 0 / 50.5% 50.5% no-repeat, radial-gradient(circle at calc(100% + 1.5px) -1.5px, transparent 25.0px, #000 26.0px) 100% 0 / 50.5% 50.5% no-repeat, radial-gradient(circle at -1.5px calc(100% + 1.5px), transparent 25.0px, #000 26.0px) 0 100% / 50.5% 50.5% no-repeat, radial-gradient(circle at calc(100% + 1.5px) calc(100% + 1.5px), transparent 25.0px, #000 26.0px) 100% 100% / 50.5% 50.5% no-repeat", mask: "radial-gradient(circle at -1.5px -1.5px, transparent 25.0px, #000 26.0px) 0 0 / 50.5% 50.5% no-repeat, radial-gradient(circle at calc(100% + 1.5px) -1.5px, transparent 25.0px, #000 26.0px) 100% 0 / 50.5% 50.5% no-repeat, radial-gradient(circle at -1.5px calc(100% + 1.5px), transparent 25.0px, #000 26.0px) 0 100% / 50.5% 50.5% no-repeat, radial-gradient(circle at calc(100% + 1.5px) calc(100% + 1.5px), transparent 25.0px, #000 26.0px) 100% 100% / 50.5% 50.5% no-repeat" }} />
              <div style={{ position: "absolute", inset: "8px", overflow: "hidden", background: "#16191a", WebkitMask: "radial-gradient(circle at -8px -8px, transparent 31.5px, #000 32.5px) 0 0 / 50.5% 50.5% no-repeat, radial-gradient(circle at calc(100% + 8px) -8px, transparent 31.5px, #000 32.5px) 100% 0 / 50.5% 50.5% no-repeat, radial-gradient(circle at -8px calc(100% + 8px), transparent 31.5px, #000 32.5px) 0 100% / 50.5% 50.5% no-repeat, radial-gradient(circle at calc(100% + 8px) calc(100% + 8px), transparent 31.5px, #000 32.5px) 100% 100% / 50.5% 50.5% no-repeat", mask: "radial-gradient(circle at -8px -8px, transparent 31.5px, #000 32.5px) 0 0 / 50.5% 50.5% no-repeat, radial-gradient(circle at calc(100% + 8px) -8px, transparent 31.5px, #000 32.5px) 100% 0 / 50.5% 50.5% no-repeat, radial-gradient(circle at -8px calc(100% + 8px), transparent 31.5px, #000 32.5px) 0 100% / 50.5% 50.5% no-repeat, radial-gradient(circle at calc(100% + 8px) calc(100% + 8px), transparent 31.5px, #000 32.5px) 100% 100% / 50.5% 50.5% no-repeat" }}>
                <div style={{ position: "absolute", inset: "0", animation: "breathe 14s ease-in-out infinite alternate" }}>
                  <img ref={v.setPhoto} src="/slike/hero.jpg" alt={v.t.heroAlt} style={{ display: "block", width: "100%", height: "460px", objectFit: "cover", objectPosition: "40% 70%" }} />
                </div>
                <div aria-hidden="true" style={{ position: "absolute", inset: "0", background: "linear-gradient(110deg, rgba(16,19,20,.8) 0, rgba(16,19,20,.45) 36%, rgba(16,19,20,0) 62%), linear-gradient(rgba(16,19,20,0) 45%, rgba(16,19,20,.84) 90%)" }} />
                <div aria-hidden="true" style={{ position: "absolute", top: "-20%", bottom: "-20%", left: "0", width: "34%", background: "linear-gradient(90deg, rgba(255,236,214,0), rgba(255,236,214,.2), rgba(255,236,214,0))", transform: "translateX(-140%) skewX(-16deg)", animation: "sheen 9s ease-in-out 2.6s infinite" }} />
              </div>
            </div>
            <div ref={v.setLogo} style={{ position: "absolute", left: "34px", top: "28px", width: "92px" }}>
              <h1 style={{ margin: "0" }}>
                <svg role="img" aria-label="Caffe Theatro" viewBox="42 30 980 1690" style={{ display: "block", width: "92px", height: "159px", overflow: "visible", animation: "show .01s linear 2.5s backwards" }}>
                  <g fill="#ffffff">
                    <path fillRule="evenodd" d="M318 437C380 462 455 478 528 480L528 893C508 890 497 869 482 869C464 869 455 895 455 921C455 948 465 975 482 975C498 975 508 956 528 955L528 1146C440 1140 318 985 318 690ZM385 664C385 641 400 628 417 628C434 628 450 641 450 664C440 689 395 689 385 664ZM375 561Q412 569 441 599Q403 591 375 561Z" />
                    <path fillRule="evenodd" d="M541 680C600 676 660 656 706 628L706 800C706 980 640 1140 541 1146L541 1011C575 1011 605 987 609 959C611 948 600 943 595 952C585 970 568 982 541 982ZM602 808A28 21 0 1 0 658 808A28 21 0 1 0 602 808ZM617 728Q643 728 661 744Q635 743 617 728Z" />
                    <path d="M696 722C722 680 787 674 787 752C787 845 735 920 664 980" fill="none" stroke="#ffffff" strokeWidth="31" />
                    <path d="M322 1108C262 1112 229 1131 229 1158C229 1215 370 1264 532 1264C694 1264 836 1215 836 1158C836 1131 803 1112 743 1108C784 1119 806 1133 806 1153C806 1193 690 1236 532 1236C374 1236 259 1193 259 1153C259 1133 281 1119 322 1108Z" />
                    <path d="M410 1109C352 1111 326 1122 326 1139C326 1176 420 1210 532 1210C644 1210 738 1176 738 1139C738 1122 712 1111 654 1109C694 1117 710 1127 710 1139C710 1158 630 1181 532 1181C434 1181 354 1158 354 1139C354 1127 370 1117 410 1109Z" />
                    <path fillRule="evenodd" d="M271.6 1680.1C262.4 1678.0 251.9 1666.0 245.6 1650.4C237.7 1630.7 235.0 1606.0 237.9 1581.1C239.3 1569.8 242.3 1552.4 244.3 1544.5C248.9 1526.5 249.5 1523.9 250.1 1516.9C251.0 1508.0 250.1 1487.3 248.1 1466.8C247.6 1461.8 246.9 1454.1 246.6 1449.7C245.1 1430.1 243.1 1427.5 229.3 1427.4C216.5 1427.4 210.9 1423.8 207.1 1413.3C200.6 1395.6 207.1 1372.9 222.3 1359.7C233.1 1350.3 246.6 1351.4 256.4 1362.5C265.8 1373.2 268.1 1373.4 284.0 1364.7C299.7 1356.2 337.6 1342.5 357.6 1338.0C390.1 1330.8 411.4 1333.2 424.9 1345.7C443.7 1362.9 442.8 1389.1 422.8 1410.9C412.5 1422.2 405.6 1421.2 401.6 1407.8C398.3 1396.8 394.3 1393.6 388.8 1397.3C385.4 1399.6 383.9 1402.1 377.8 1415.3C374.9 1421.6 374.1 1423.3 364.2 1443.6C349.6 1473.5 348.8 1475.5 349.5 1480.0C350.3 1485.4 355.5 1482.5 367.3 1470.0C370.4 1466.7 373.8 1463.3 374.8 1462.4C375.8 1461.5 376.8 1460.7 376.9 1460.5C380.1 1456.5 390.5 1452.5 398.7 1452.2C417.6 1451.3 427.1 1464.8 421.0 1483.6C419.9 1487.1 419.3 1488.5 416.7 1494.6C416.0 1496.1 415.5 1497.3 415.5 1497.4C415.5 1497.5 415.0 1498.7 414.4 1500.1C413.8 1501.5 413.2 1502.8 413.2 1502.9C413.2 1503.0 412.8 1504.1 412.3 1505.3C398.3 1538.4 393.5 1571.1 399.5 1592.7C401.6 1600.1 401.8 1601.1 401.8 1604.3C401.8 1622.0 369.3 1623.9 358.6 1606.8C351.4 1595.1 356.5 1556.7 370.4 1518.9C372.2 1513.9 372.9 1512.0 374.2 1509.0C379.9 1495.9 380.8 1491.5 378.4 1489.3C372.3 1483.7 357.8 1502.9 344.1 1535.0C343.5 1536.3 342.8 1537.9 342.5 1538.6C337.1 1551.0 332.6 1566.6 330.2 1581.5C327.6 1597.3 325.2 1603.0 320.1 1605.5C307.7 1611.7 294.4 1594.7 291.9 1569.6C290.2 1551.3 285.4 1550.0 282.3 1567.0C280.3 1578.0 281.2 1636.5 283.7 1653.3C286.5 1672.4 282.0 1682.5 271.6 1680.1zM799.4 1626.8C777.7 1623.2 769.7 1595.9 777.2 1550.4C779.0 1539.6 780.8 1531.9 783.0 1526.0C783.4 1524.9 784.4 1522.0 785.2 1519.6C791.6 1500.6 794.5 1493.1 798.5 1485.1C807.1 1467.9 811.1 1463.4 822.1 1458.1C824.7 1456.8 828.3 1454.7 830.2 1453.2C831.8 1452.0 832.2 1451.7 834.0 1450.0C834.3 1449.7 835.2 1449.0 835.9 1448.4C836.5 1447.8 837.5 1446.9 838.1 1446.4C841.5 1443.1 848.5 1440.4 853.2 1440.4C870.1 1440.7 880.8 1458.9 879.5 1485.0C878.3 1508.4 880.4 1511.7 893.2 1507.0C904.0 1503.0 906.5 1502.7 909.6 1505.2C915.4 1509.8 911.5 1521.0 901.5 1528.2C897.4 1531.2 894.5 1532.6 884.8 1536.5C874.5 1540.6 871.4 1544.3 867.2 1557.6C864.1 1567.3 857.4 1583.4 855.4 1586.1C855.2 1586.3 854.6 1587.4 854.0 1588.5C853.5 1589.6 852.4 1591.4 851.7 1592.6C850.9 1593.7 849.9 1595.3 849.4 1596.1C848.9 1596.9 848.4 1597.7 848.3 1597.8C848.2 1597.9 847.1 1599.3 845.9 1600.9C832.8 1618.3 813.4 1629.1 799.4 1626.8zM643.5 1623.0C632.3 1620.1 624.3 1609.3 621.0 1593.0C618.8 1581.8 619.8 1555.1 623.5 1530.7C624.0 1527.3 625.1 1519.8 625.9 1514.0C626.7 1508.3 628.0 1500.2 628.7 1496.0C629.4 1491.8 630.6 1484.3 631.3 1479.3C632.6 1470.4 633.9 1463.4 636.6 1450.7C637.3 1447.2 638.2 1443.0 638.5 1441.5C639.9 1434.2 641.7 1426.3 647.1 1405.4C650.4 1392.4 648.6 1387.5 640.9 1388.2C637.1 1388.5 634.9 1389.3 627.9 1393.1C626.6 1393.9 624.4 1395.0 623.1 1395.7C616.2 1399.4 604.9 1404.4 596.8 1407.4C561.8 1420.0 538.8 1405.1 540.5 1370.7C541.3 1354.0 548.6 1350.5 564.6 1359.1C579.9 1367.4 602.4 1368.3 636.8 1362.0C655.4 1358.6 658.5 1356.7 664.3 1345.4C671.8 1330.6 679.7 1325.2 692.3 1326.0C702.3 1326.7 707.4 1330.5 712.9 1341.4C717.1 1349.8 719.6 1351.6 728.8 1352.9C740.3 1354.5 745.0 1355.8 750.4 1358.7C765.4 1366.8 769.4 1385.3 758.9 1397.6C751.7 1406.0 744.2 1405.9 737.6 1397.4C730.1 1387.8 724.6 1383.6 716.4 1381.4C705.3 1378.4 698.2 1381.7 694.1 1391.8C692.8 1395.1 692.8 1395.2 690.2 1404.8C688.2 1412.5 686.8 1416.9 682.7 1429.8C673.4 1458.6 671.1 1466.3 669.0 1476.1C668.4 1479.1 667.6 1482.6 667.3 1483.9C663.6 1499.4 660.7 1513.5 659.5 1521.5C652.7 1564.1 652.2 1583.5 657.5 1599.2C661.3 1610.9 661.3 1616.0 657.5 1619.9C654.3 1623.2 648.7 1624.4 643.5 1623.0zM696.8 1618.4C673.2 1613.2 666.6 1599.0 669.8 1560.9C671.3 1541.9 671.8 1538.3 675.0 1522.4C677.9 1507.8 679.0 1503.1 682.7 1489.6C683.6 1486.3 685.3 1479.5 686.6 1474.5C688.7 1465.8 689.9 1461.7 691.2 1458.5C697.6 1443.3 716.1 1446.7 723.8 1464.5C728.5 1475.4 730.5 1475.1 743.0 1461.7C746.5 1457.9 750.1 1454.2 750.9 1453.5C751.8 1452.8 752.5 1452.2 752.6 1452.0C753.0 1451.5 757.7 1448.7 759.3 1448.0C771.0 1443.0 782.2 1449.6 783.6 1462.4C784.1 1467.1 782.9 1473.1 779.4 1483.5C770.8 1509.0 770.9 1508.3 771.1 1521.7C771.2 1534.5 769.8 1537.7 762.0 1542.2C752.2 1547.8 743.4 1546.8 734.4 1539.2C723.7 1530.2 720.8 1533.2 717.4 1556.7C714.5 1576.5 714.2 1582.5 715.7 1594.7C718.0 1614.0 711.8 1621.7 696.8 1618.4zM598.3 1622.5C588.6 1621.3 580.6 1615.4 576.1 1606.2C575.4 1604.9 574.1 1602.1 573.1 1600.0C568.3 1590.0 565.3 1590.1 555.6 1600.3C535.5 1621.6 514.4 1618.0 508.1 1592.1C505.7 1582.1 502.5 1579.0 497.4 1581.7C495.8 1582.5 493.9 1584.6 486.2 1593.1C456.0 1626.7 418.2 1618.5 414.4 1577.6C412.6 1558.0 417.7 1526.7 425.0 1512.0C425.4 1511.4 425.6 1510.7 425.6 1510.6C425.6 1510.3 429.4 1501.0 431.2 1497.1C432.2 1494.7 436.4 1486.0 437.8 1483.0C439.2 1480.3 444.4 1471.8 446.1 1469.7C446.3 1469.5 446.6 1469.0 446.8 1468.7C459.6 1451.1 469.9 1444.0 483.4 1443.5C504.4 1442.6 513.4 1459.2 506.4 1485.8C501.2 1505.7 490.8 1524.1 479.4 1533.7C478.8 1534.3 478.2 1534.8 478.1 1534.9C477.6 1535.7 469.6 1540.9 466.9 1542.4C454.3 1549.1 451.1 1552.4 451.1 1559.1C451.1 1572.6 467.7 1575.7 480.1 1564.4C480.4 1564.2 482.2 1562.7 484.1 1561.2C486.0 1559.7 488.0 1558.1 488.4 1557.7C507.2 1540.6 510.8 1535.5 517.1 1517.1C519.0 1511.8 522.5 1502.4 524.0 1498.8C524.5 1497.7 525.5 1495.3 526.3 1493.4C529.8 1485.1 536.8 1471.7 540.5 1466.5C544.7 1460.6 545.6 1459.4 549.2 1455.5C565.9 1437.2 589.4 1441.2 594.5 1463.2C597.7 1476.5 598.0 1477.2 605.6 1484.4C617.0 1495.2 618.1 1501.1 612.2 1522.5C610.2 1529.7 608.5 1537.4 606.4 1549.5C602.7 1570.4 603.1 1584.7 607.6 1597.2C608.6 1599.7 609.9 1603.5 610.6 1605.5C614.5 1616.1 608.8 1623.9 598.3 1622.5zM818.0 1572.2C821.4 1570.6 825.5 1566.4 829.0 1560.8C830.9 1557.9 834.0 1552.8 834.0 1552.6C834.0 1552.5 834.4 1551.7 834.9 1550.9C840.1 1542.2 840.1 1535.8 834.6 1524.9C831.2 1518.1 830.9 1517.4 829.0 1512.1C822.5 1493.9 816.7 1497.4 812.8 1522.1C812.1 1526.7 810.9 1534.0 810.2 1538.4C805.7 1566.7 808.0 1576.9 818.0 1572.2zM553.2 1558.7C563.6 1554.3 574.8 1536.8 576.7 1521.8C577.5 1516.3 576.5 1513.1 572.8 1508.2C568.0 1502.0 567.5 1499.3 569.2 1490.7C571.8 1477.4 566.2 1471.5 558.4 1479.2C556.2 1481.3 550.1 1492.1 550.1 1493.7C550.1 1493.9 549.9 1494.5 549.6 1495.2C546.1 1503.0 540.8 1520.1 538.9 1530.2C534.8 1550.8 541.4 1563.7 553.2 1558.7zM852.4 1490.2C856.9 1485.1 854.8 1474.2 849.4 1474.7C846.2 1474.9 844.3 1478.7 844.6 1483.9C845.0 1490.9 849.0 1494.1 852.4 1490.2zM459.6 1514.7C461.2 1513.6 462.7 1512.1 465.0 1509.1C470.6 1501.8 474.8 1487.2 472.4 1483.0C469.1 1477.2 462.6 1481.7 457.9 1493.1C457.2 1494.7 456.5 1496.5 456.2 1497.1C450.6 1510.3 452.4 1519.4 459.6 1514.7zM299.6 1502.5C302.2 1498.6 306.2 1488.2 310.1 1475.3C311.6 1470.5 315.4 1460.2 317.4 1455.5C319.4 1450.9 321.5 1444.8 323.6 1437.3C325.4 1431.0 327.0 1425.8 329.8 1417.5C335.8 1399.7 331.5 1399.8 324.8 1417.5C323.9 1419.7 323.1 1421.9 322.9 1422.4C317.4 1435.3 311.8 1451.0 308.8 1461.9C307.6 1466.0 305.6 1472.8 304.3 1477.0C298.4 1495.3 296.2 1507.6 299.6 1502.5zM274.4 1451.6C276.7 1450.0 280.3 1443.9 283.2 1436.8C283.8 1435.5 284.7 1433.3 285.3 1431.9C291.4 1418.2 292.6 1413.1 290.5 1410.1C287.6 1405.9 278.2 1408.0 272.6 1414.2C263.3 1424.2 265.0 1458.1 274.4 1451.6zM236.6 1388.0C240.8 1385.6 241.2 1379.5 237.5 1376.6C234.1 1373.8 229.5 1375.1 227.6 1379.4C224.7 1385.8 230.7 1391.6 236.6 1388.0z" />
                    <path d="M79.4 1554.4C66.2 1544.8 51.2 1567.9 52.5 1587.2C53.8 1605.8 71.2 1601.9 83.8 1584.7M110.0 1554.4C95.0 1545.0 81.9 1566.1 83.1 1583.5C84.4 1598.4 97.5 1593.5 105.0 1576.7L111.2 1553.7C105.0 1576.7 103.8 1599.3 117.5 1589.4L125.0 1580.1M113.1 1626.0C125.0 1602.6 138.8 1565.2 150.0 1533.1C156.2 1513.8 163.8 1499.5 180.0 1500.0M133.8 1623.1C146.2 1598.4 160.0 1559.8 170.6 1530.2C178.1 1508.9 189.4 1499.9 202.5 1511.4M123.8 1566.4L177.5 1553.4M177.5 1577.1C191.2 1572.3 206.9 1556.0 201.9 1547.0C195.6 1537.5 177.5 1557.7 177.5 1580.2C178.1 1608.3 201.2 1601.5 216.9 1575.8" fill="none" stroke="#ffffff" strokeWidth="8.6" strokeLinecap="round" strokeLinejoin="round" />
                    <g style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "steam 5s ease-in-out 2.7s infinite" }}>
                      <path d="M516 180C470 196 452 245 466 290C477 325 514 345 514 385C514 415 505 440 490 467C522 452 545 420 543 382C541 335 490 305 488 258C487 225 498 200 516 180ZM643 46C575 75 545 150 562 225C576 285 612 310 612 372C612 412 592 445 566 471C618 452 650 405 650 352C650 280 598 245 597 170C596 115 612 78 643 46Z" />
                    </g>
                  </g>
                </svg>
              </h1>
              <p style={{ margin: "5px 0 0", fontSize: "14px", fontWeight: "600", lineHeight: "1.2", textAlign: "center", whiteSpace: "nowrap", animation: "show .4s ease-out 2.5s backwards" }}>
                Since 2020
              </p>
            </div>
            <div role="group" aria-label="Jezik / Language" style={{ position: "absolute", right: "38px", top: "32px", borderRadius: "23px", background: "rgba(24,27,28,.8)", WebkitBackdropFilter: "blur(16px)", backdropFilter: "blur(16px)" }}>
              <div style={{ display: "flex" }}>
                <button type="button" onClick={v.setBs} aria-pressed={v.isBs} aria-label="Bosanski" style={{ width: "50px", height: "46px", fontWeight: "600" }}>
                  BS
                </button>
                <button type="button" onClick={v.setEn} aria-pressed={v.isEn} aria-label="English" style={{ width: "50px", height: "46px", fontWeight: "600" }}>
                  EN
                </button>
              </div>
              <div className="clip" aria-hidden="true" style={{ display: "flex", background: "#f3f1ec", color: "#16191a", fontWeight: "600", lineHeight: "46px", textAlign: "center", clipPath: v.langClip }}>
                <div style={{ width: "50px" }}>
                  BS
                </div>
                <div style={{ width: "50px" }}>
                  EN
                </div>
              </div>
            </div>
            <p style={{ position: "absolute", left: "38px", right: "38px", bottom: "48px", margin: "0", maxWidth: "310px", fontFamily: "Playfair, Georgia, serif", fontWeight: "500", fontSize: "31px", lineHeight: "1.14", textWrap: "balance", animation: "rise .7s cubic-bezier(.23,1,.32,1) 2.2s backwards" }}>
              {v.t.slogan}
            </p>
          </header>
          <section id="meni" aria-label={v.t.menu} style={{ position: "relative", paddingBottom: "40px" }}>
            <div style={{ padding: "10px 14px 4px" }}>
              <div ref={v.setNav} style={{ position: "relative" }}>
                <div role="group" aria-label={v.t.cats} style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "6px" }}>
                  {v.tabs.map((t, tIdx) => (
                    <button key={tIdx} type="button" data-tab={tIdx} onClick={t.pick} aria-pressed={t.on} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "7px", height: "82px", padding: "0 2px", fontSize: "14px", lineHeight: "1.15", fontWeight: "600", textAlign: "center", borderRadius: "18px", background: "rgba(243,241,236,.09)" }}>
                      <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                        <path d={t.icon} />
                      </svg>
                      {t.label}
                    </button>
                  ))}
                </div>
                <div className="clip" ref={v.setTabClip} aria-hidden="true" style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "6px", background: "#f3f1ec", color: "#16191a", clipPath: "inset(0 100% 100% 0 round 18px)" }}>
                  {v.tabs.map((t, tIdx) => (
                    <div key={tIdx} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "7px", height: "82px", padding: "0 2px", fontSize: "14px", lineHeight: "1.15", fontWeight: "600", textAlign: "center" }}>
                      <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                        <path d={t.icon} />
                      </svg>
                      {t.label}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div ref={v.setPanel}>
              <div className="x" ref={v.setTrack} onScroll={v.onTrack} onPointerDown={v.trackDown} onPointerMove={v.trackMove} onPointerUp={v.trackUp} onPointerCancel={v.trackUp} style={{ display: "flex", gap: "10px", overflowX: "auto", scrollSnapType: "x mandatory", padding: "18px calc(50% - 145px) 22px", cursor: "grab", animation: "deal .8s cubic-bezier(.23,1,.32,1) 1.95s backwards" }}>
                {v.items.map((i, iIdx) => (
                  <article key={iIdx} data-card={iIdx} style={{ flex: "0 0 290px", scrollSnapAlign: "center", borderRadius: "26px", overflow: "hidden", background: "#1d2122", boxShadow: "0 18px 34px rgba(0,0,0,.34)" }}>
                    <div style={{ height: "278px", overflow: "hidden" }}>
                      <img src={i.img} alt="" draggable="false" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", transformOrigin: "48% 56%", transform: i.zoom }} />
                    </div>
                    <div style={{ padding: "15px 20px 18px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
                      <div style={{ minWidth: "0" }}>
                        <h3 style={{ margin: "0", fontVariantNumeric: "lining-nums", fontFamily: "Playfair, Georgia, serif", fontSize: "23px", fontWeight: "500", lineHeight: "1.2" }}>
                          {i.name}
                        </h3>
                        {i.sub && <p style={{ margin: "3px 0 0", fontSize: "15px", lineHeight: "1.3", color: "#b9c0bc" }}>
                          {i.sub}
                        </p>}
                      </div>
                      <div style={{ flex: "none", fontSize: "21px", fontWeight: "600", color: "#f0cda9", whiteSpace: "nowrap" }}>
                        {i.priceT}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
              <div ref={v.setList} style={{ padding: "0 16px" }}>
                {v.lists.map((c, cIdx) => (
                  <div key={c.id} style={{ marginTop: cIdx ? "34px" : "0", animation: v.all ? "rise .45s cubic-bezier(.23,1,.32,1) backwards" : "none" }}>
                    <h2 style={{ margin: "4px 8px 10px", fontFamily: "Playfair, Georgia, serif", fontSize: "33px", fontWeight: "500", lineHeight: "1.1" }}>
                      {c.name}
                    </h2>
                    <p style={{ margin: "-4px 8px 12px", color: "#c3c9c5" }}>
                      {c.note}
                    </p>
                    {c.items.map((i, iIdx) => (
                      <button key={iIdx} type="button" data-row="1" onClick={i.show} aria-pressed={i.on} style={{ width: "100%", minHeight: "54px", padding: "7px 14px 7px 8px", borderRadius: "16px", display: "flex", alignItems: "center", gap: "12px", textAlign: "left", background: i.bg }}>
                        <span style={{ flex: "none", width: "42px", height: "42px", borderRadius: "12px", overflow: "hidden" }}>
                          <img src={i.img} alt="" loading="lazy" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", transformOrigin: "48% 56%", transform: i.zoom }} />
                        </span>
                        <span style={{ flex: "1 1 0", minWidth: "0", lineHeight: "1.25" }}>
                          <span style={{ display: "block", fontSize: "17px", fontWeight: "500" }}>
                            {i.name}
                          </span>
                          {i.sub && <span style={{ display: "block", fontSize: "14px", color: "#c3c9c5" }}>
                            {i.sub}
                          </span>}
                        </span>
                        <span style={{ fontWeight: "600", whiteSpace: "nowrap", color: "#f0cda9" }}>
                          {i.priceT}
                        </span>
                      </button>
                    ))}
                  </div>
                ))}
                <button type="button" onClick={v.toggleAll} aria-expanded={v.all} style={{ marginTop: "14px", width: "100%", minHeight: "54px", borderRadius: "27px", background: "rgba(243,241,236,.12)", fontWeight: "600" }}>
                  {v.all ? v.t.hideAll : v.t.showAll}
                </button>
              </div>
            </div>
          </section>
          <section id="igre" style={{ position: "relative", borderRadius: "30px 30px 0 0", background: "#0f3d33", padding: "38px 20px 44px" }}>
            <h2 style={{ margin: "0", fontFamily: "Playfair, Georgia, serif", fontSize: "42px", fontWeight: "500", lineHeight: "1.04" }}>
              {v.t.play}
            </h2>
            <div role="group" aria-label={v.t.game} style={{ position: "relative", marginTop: "20px", borderRadius: "26px", background: "#0a2922" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}>
                <button type="button" onClick={v.pickBil} aria-pressed={v.isBil} style={{ minHeight: "52px", fontWeight: "600" }}>
                  {v.t.pool}
                </button>
                <button type="button" onClick={v.pickPik} aria-pressed={v.isPik} style={{ minHeight: "52px", fontWeight: "600" }}>
                  {v.t.darts}
                </button>
              </div>
              <div className="clip" aria-hidden="true" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", background: "#f3f1ec", color: "#16191a", fontWeight: "600", textAlign: "center", lineHeight: "52px", clipPath: v.segClip }}>
                <div>
                  {v.t.pool}
                </div>
                <div>
                  {v.t.darts}
                </div>
              </div>
            </div>
            {v.isBil && (
              <div>
                <div style={{ position: "relative", marginTop: "16px", border: "13px solid #2b2f31", borderRadius: "22px", background: "#1a7560", boxShadow: "0 16px 30px rgba(0,0,0,.28)" }}>
                  <canvas ref={v.setCanvas} role="img" aria-label={v.t.tableAlt} style={{ display: "block", width: "100%", aspectRatio: "2 / 1" }} />
                  <div ref={v.setHandle} onPointerDown={v.aimDown} onPointerMove={v.aimMove} onPointerUp={v.aimUp} onPointerCancel={v.aimCancel} style={{ position: "absolute", left: "0", top: "0", width: "64px", height: "64px", margin: "-32px 0 0 -32px", borderRadius: "50%", touchAction: "none", cursor: "grab" }} />
                </div>
                <div style={{ marginTop: "14px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
                  <p aria-live="polite" style={{ margin: "0", lineHeight: "1.35", color: "#cfded8" }}>
                    {v.poolMsg}
                  </p>
                  <button type="button" onClick={v.poolBtn} style={{ flex: "none", minHeight: "46px", padding: "0 18px", borderRadius: "23px", background: "#0a2922", fontWeight: "600" }}>
                    {v.poolLabel}
                  </button>
                </div>
              </div>
            )}
            {v.isPik && (
              <div>
                <button type="button" onClick={v.throwDart} aria-label={v.t.throwAlt} style={{ position: "relative", display: "block", width: "300px", height: "300px", margin: "18px auto 0", borderRadius: "50%", background: "#0b0e0d", boxShadow: "0 16px 30px rgba(0,0,0,.28)", transform: "none" }}>
                  <span className="board" style={{ position: "absolute", inset: "35px" }}>
                    <span className="ring" style={{ inset: "0" }} />
                    <span className="ring" style={{ inset: "44px" }} />
                  </span>
                  {v.nums.map((m, mIdx) => (
                    <span key={mIdx} aria-hidden="true" style={{ position: "absolute", left: m.x, top: m.y, width: "24px", margin: "-9px 0 0 -12px", fontSize: "13px", lineHeight: "18px", fontWeight: "600", textAlign: "center", color: "#d9cdb8" }}>
                      {m.n}
                    </span>
                  ))}
                  {v.darts.map((p, pIdx) => (
                    <svg key={pIdx} aria-hidden="true" viewBox="0 0 40 40" style={{ position: "absolute", left: p.x, top: p.y, width: "46px", height: "46px", margin: "-23px 0 0 -23px", overflow: "visible", pointerEvents: "none", animation: p.a }}>
                      <g transform="rotate(-32 20 20)">
                        <path d="M20 20v10" stroke="#dfe7ec" strokeWidth="2" />
                        <rect x="17" y="29" width="6" height="16" rx="2" fill="#aab4b0" stroke="#16191a" strokeWidth="1" />
                        <path d="M20 45v7" stroke="#dfe7ec" strokeWidth="2.5" />
                        <path d="M20 49l9 7v13l-9-6-9 6V56z" fill="#e2ba94" stroke="#16191a" strokeWidth="1.6" strokeLinejoin="round" />
                        <path d="M20 50v13" stroke="#16191a" strokeWidth="1.5" />
                      </g>
                    </svg>
                  ))}
                </button>
                <div aria-live="polite" style={{ marginTop: "16px", display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "12px" }}>
                  <p style={{ margin: "0", color: "#cfded8" }}>
                    {v.dartMsg}
                  </p>
                  <div style={{ fontSize: "28px", fontWeight: "600", lineHeight: "1", whiteSpace: "nowrap" }}>
                    {v.dartSum}
                  </div>
                </div>
              </div>
            )}
            <h3 id="racun" style={{ margin: "40px 0 0", fontFamily: "Playfair, Georgia, serif", fontSize: "31px", fontWeight: "500", lineHeight: "1.1" }}>
              {v.t.cost}
            </h3>
            <div style={{ marginTop: "20px", display: "flex", alignItems: "center", gap: "12px" }}>
              <span style={{ flex: "none", width: "52px", height: "52px", borderRadius: "16px", overflow: "hidden" }}>
                <img src={v.gameImg} alt="" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} />
              </span>
              <div style={{ flex: "1 1 0", minWidth: "0" }}>
                <div style={{ fontWeight: "600", fontSize: "17px", lineHeight: "1.25" }}>
                  {v.gameName}
                </div>
                <div style={{ fontSize: "15px", color: "#cfded8" }}>
                  {v.unitPrice}
                </div>
              </div>
              <button type="button" onClick={v.nDec} disabled={v.nMin} aria-label={v.t.less} style={{ flex: "none", width: "46px", height: "46px", borderRadius: "50%", background: "#0a2922", fontSize: "22px", lineHeight: "1", opacity: v.nDecO }}>
                −
              </button>
              <div aria-live="polite" style={{ flex: "none", width: "18px", textAlign: "center", fontWeight: "600", fontSize: "18px" }}>
                {v.n}
              </div>
              <button type="button" onClick={v.nInc} disabled={v.nMax} aria-label={v.t.more} style={{ flex: "none", width: "46px", height: "46px", borderRadius: "50%", background: "#0a2922", fontSize: "22px", lineHeight: "1", opacity: v.nIncO }}>
                +
              </button>
            </div>
            {v.drinks.map((d, dIdx) => (
              <div key={dIdx} style={{ marginTop: "14px", display: "flex", alignItems: "center", gap: "12px" }}>
                <span style={{ flex: "none", width: "52px", height: "52px", borderRadius: "16px", overflow: "hidden" }}>
                  <img src={d.img} alt="" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", transform: "scale(1.25)" }} />
                </span>
                <div style={{ flex: "1 1 0", minWidth: "0" }}>
                  <div style={{ fontWeight: "600", fontSize: "17px", lineHeight: "1.25" }}>
                    {d.label}
                  </div>
                  <div style={{ fontSize: "15px", color: "#cfded8" }}>
                    {d.now}
                  </div>
                </div>
                <button type="button" onClick={d.dec} disabled={d.none} aria-label={d.decL} style={{ flex: "none", width: "46px", height: "46px", borderRadius: "50%", background: "#0a2922", fontSize: "22px", lineHeight: "1", opacity: d.decO }}>
                  −
                </button>
                <div aria-live="polite" style={{ flex: "none", width: "18px", textAlign: "center", fontWeight: "600", fontSize: "18px" }}>
                  {d.n}
                </div>
                <button type="button" onClick={d.inc} disabled={v.full} aria-label={d.incL} style={{ flex: "none", width: "46px", height: "46px", borderRadius: "50%", background: "#0a2922", fontSize: "22px", lineHeight: "1", opacity: v.incO }}>
                  +
                </button>
              </div>
            ))}
            <div style={{ marginTop: "26px", padding: "20px", borderRadius: "24px", background: "#0a2922", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
              <div>
                <div style={{ fontWeight: "600", fontSize: "17px" }}>
                  {v.t.total}
                </div>
                <div style={{ fontSize: "15px", color: "#cfded8" }}>
                  {v.dealText}
                </div>
              </div>
              <div role="img" aria-label={v.dealPrice} style={{ display: "flex", alignItems: "flex-end", fontSize: "42px", fontWeight: "600", lineHeight: "1", letterSpacing: "-.03em", color: "#f7d9ba", fontVariantNumeric: "tabular-nums" }}>
                {v.digits.map((g, gIdx) => (
                  <span key={gIdx} aria-hidden="true" style={{ display: "block", height: "42px", overflow: "hidden" }}>
                    <span style={{ display: "block", whiteSpace: "pre-line", textAlign: "center", transform: g.t, transition: "transform .5s cubic-bezier(.23,1,.32,1)" }}>
                      {g.s}
                    </span>
                  </span>
                ))}
                <span aria-hidden="true" style={{ marginLeft: "8px", fontSize: "20px", lineHeight: "27px", letterSpacing: "0" }}>
                  din
                </span>
              </div>
            </div>
          </section>
          <footer style={{ position: "relative", background: "#16191a", paddingBottom: "44px", overflow: "hidden" }}>
            <div style={{ position: "relative", margin: "0 30px", paddingTop: "48px" }}>
              <div style={{ position: "relative", aspectRatio: "4 / 5" }}>
                <div aria-hidden="true" style={{ position: "absolute", inset: "-6px", borderRadius: "220px 220px 30px 30px", background: "linear-gradient(#1d8f78 0, #b52a93 42%, #3a1838 100%)", filter: "blur(30px)", opacity: ".8", animation: "aura 6s ease-in-out infinite" }} />
                <div aria-hidden="true" style={{ position: "absolute", inset: "-9px", borderRadius: "229px 229px 38px 38px", background: "#16191a", border: "1.5px solid #d9b48f", boxSizing: "border-box" }} />
                <div style={{ position: "absolute", inset: "0", borderRadius: "220px 220px 30px 30px", overflow: "hidden", isolation: "isolate" }}>
                  <img ref={v.setNeon} src="/slike/neon.jpg" alt={v.t.neonAlt} style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", transform: "scale(1.14)" }} />
                  <div aria-hidden="true" style={{ position: "absolute", left: "12%", top: "22%", width: "86%", height: "38%", background: "radial-gradient(closest-side, rgba(255,70,190,.62), rgba(255,70,190,.2) 55%, transparent)", mixBlendMode: "screen", animation: "neon 5.5s linear infinite" }} />
                  <div style={{ position: "absolute", left: "0", right: "0", bottom: "0", padding: "72px 22px 24px", background: "linear-gradient(rgba(16,19,20,0), rgba(16,19,20,.78) 55%, rgba(16,19,20,.9))", textAlign: "center" }}>
                    <h2 style={{ margin: "0", fontFamily: "Playfair, Georgia, serif", fontWeight: "500", fontSize: "28px", lineHeight: "1.12", textWrap: "balance" }}>
                      {v.t.home}
                    </h2>
                  </div>
                  <div aria-hidden="true" style={{ position: "absolute", inset: "0", borderRadius: "220px 220px 30px 30px", boxShadow: "inset 0 0 46px rgba(10,12,13,.6)" }} />
                </div>
              </div>
            </div>
            <p style={{ margin: "32px 20px 0", textAlign: "center", fontSize: "15px", color: "#b9c0bc" }}>
              {v.t.note}
            </p>
            <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", margin: "24px 20px 0", paddingTop: "18px", borderTop: "1px solid rgba(243,241,236,.14)", fontSize: "14px" }}>
              <div>
                <p style={{ margin: "0", fontWeight: "600" }}>
                  © 2026 Caffe Theatro
                </p>
                <p style={{ margin: "0", lineHeight: "32px", color: "#b9c0bc" }}>
                  Sjenica
                </p>
              </div>
              <div style={{ textAlign: "right" }}>
                <p style={{ margin: "0", fontWeight: "600" }}>
                  {v.t.made}
                </p>
                <a href={"tel:" + autor.telefon} style={{ display: "inline-block", lineHeight: "32px", whiteSpace: "nowrap" }}>
                  {autor.prikaz}
                </a>
              </div>
            </div>
          </footer>
        </div>
        <div aria-hidden="true" style={{ position: "absolute", inset: "0", zIndex: "20", overflow: "hidden", visibility: "hidden", animation: "block 2.65s linear" }}>
          <div style={{ position: "absolute", top: "0", bottom: "0", left: "0", width: "50.2%", background: "#16191a", transform: "translateX(-102%)", animation: "left .95s cubic-bezier(.7,0,.2,1) 1.55s backwards" }} />
          <div style={{ position: "absolute", top: "0", bottom: "0", right: "0", width: "50%", background: "#16191a", transform: "translateX(102%)", animation: "right .95s cubic-bezier(.7,0,.2,1) 1.55s backwards" }} />
          <div style={{ position: "absolute", left: "0", right: "0", top: "0", height: "200px", transformOrigin: "80px 117.5px", opacity: "0", animation: "fly .95s cubic-bezier(.7,0,.2,1) 1.55s backwards, gone .12s linear 2.52s backwards" }}>
            <svg viewBox="42 30 980 1690" style={{ position: "absolute", left: "34px", top: "38px", width: "92px", height: "159px", overflow: "visible" }}>
              <g fill="#ffffff">
                <g style={{ transformBox: "fill-box", transformOrigin: "50% 50%", animation: "inL .9s cubic-bezier(.23,1,.32,1) .05s backwards" }}>
                  <path fillRule="evenodd" d="M318 437C380 462 455 478 528 480L528 893C508 890 497 869 482 869C464 869 455 895 455 921C455 948 465 975 482 975C498 975 508 956 528 955L528 1146C440 1140 318 985 318 690ZM385 664C385 641 400 628 417 628C434 628 450 641 450 664C440 689 395 689 385 664ZM375 561Q412 569 441 599Q403 591 375 561Z" />
                </g>
                <g style={{ transformBox: "fill-box", transformOrigin: "50% 50%", animation: "inR .9s cubic-bezier(.23,1,.32,1) .05s backwards" }}>
                  <path fillRule="evenodd" d="M541 680C600 676 660 656 706 628L706 800C706 980 640 1140 541 1146L541 1011C575 1011 605 987 609 959C611 948 600 943 595 952C585 970 568 982 541 982ZM602 808A28 21 0 1 0 658 808A28 21 0 1 0 602 808ZM617 728Q643 728 661 744Q635 743 617 728Z" />
                  <path d="M696 722C722 680 787 674 787 752C787 845 735 920 664 980" fill="none" stroke="#ffffff" strokeWidth="31" />
                </g>
                <g style={{ transformBox: "fill-box", transformOrigin: "50% 50%", animation: "ring .7s cubic-bezier(.23,1,.32,1) .45s backwards" }}>
                  <path d="M410 1109C352 1111 326 1122 326 1139C326 1176 420 1210 532 1210C644 1210 738 1176 738 1139C738 1122 712 1111 654 1109C694 1117 710 1127 710 1139C710 1158 630 1181 532 1181C434 1181 354 1158 354 1139C354 1127 370 1117 410 1109Z" />
                </g>
                <g style={{ transformBox: "fill-box", transformOrigin: "50% 50%", animation: "ring .7s cubic-bezier(.23,1,.32,1) .55s backwards" }}>
                  <path d="M322 1108C262 1112 229 1131 229 1158C229 1215 370 1264 532 1264C694 1264 836 1215 836 1158C836 1131 803 1112 743 1108C784 1119 806 1133 806 1153C806 1193 690 1236 532 1236C374 1236 259 1193 259 1153C259 1133 281 1119 322 1108Z" />
                </g>
              </g>
            </svg>
            <svg viewBox="42 30 980 1690" style={{ position: "absolute", left: "34px", top: "38px", width: "92px", height: "159px", overflow: "visible", animation: "write .7s cubic-bezier(.65,0,.35,1) .6s backwards" }}>
              <g fill="#ffffff">
                <path fillRule="evenodd" d="M271.6 1680.1C262.4 1678.0 251.9 1666.0 245.6 1650.4C237.7 1630.7 235.0 1606.0 237.9 1581.1C239.3 1569.8 242.3 1552.4 244.3 1544.5C248.9 1526.5 249.5 1523.9 250.1 1516.9C251.0 1508.0 250.1 1487.3 248.1 1466.8C247.6 1461.8 246.9 1454.1 246.6 1449.7C245.1 1430.1 243.1 1427.5 229.3 1427.4C216.5 1427.4 210.9 1423.8 207.1 1413.3C200.6 1395.6 207.1 1372.9 222.3 1359.7C233.1 1350.3 246.6 1351.4 256.4 1362.5C265.8 1373.2 268.1 1373.4 284.0 1364.7C299.7 1356.2 337.6 1342.5 357.6 1338.0C390.1 1330.8 411.4 1333.2 424.9 1345.7C443.7 1362.9 442.8 1389.1 422.8 1410.9C412.5 1422.2 405.6 1421.2 401.6 1407.8C398.3 1396.8 394.3 1393.6 388.8 1397.3C385.4 1399.6 383.9 1402.1 377.8 1415.3C374.9 1421.6 374.1 1423.3 364.2 1443.6C349.6 1473.5 348.8 1475.5 349.5 1480.0C350.3 1485.4 355.5 1482.5 367.3 1470.0C370.4 1466.7 373.8 1463.3 374.8 1462.4C375.8 1461.5 376.8 1460.7 376.9 1460.5C380.1 1456.5 390.5 1452.5 398.7 1452.2C417.6 1451.3 427.1 1464.8 421.0 1483.6C419.9 1487.1 419.3 1488.5 416.7 1494.6C416.0 1496.1 415.5 1497.3 415.5 1497.4C415.5 1497.5 415.0 1498.7 414.4 1500.1C413.8 1501.5 413.2 1502.8 413.2 1502.9C413.2 1503.0 412.8 1504.1 412.3 1505.3C398.3 1538.4 393.5 1571.1 399.5 1592.7C401.6 1600.1 401.8 1601.1 401.8 1604.3C401.8 1622.0 369.3 1623.9 358.6 1606.8C351.4 1595.1 356.5 1556.7 370.4 1518.9C372.2 1513.9 372.9 1512.0 374.2 1509.0C379.9 1495.9 380.8 1491.5 378.4 1489.3C372.3 1483.7 357.8 1502.9 344.1 1535.0C343.5 1536.3 342.8 1537.9 342.5 1538.6C337.1 1551.0 332.6 1566.6 330.2 1581.5C327.6 1597.3 325.2 1603.0 320.1 1605.5C307.7 1611.7 294.4 1594.7 291.9 1569.6C290.2 1551.3 285.4 1550.0 282.3 1567.0C280.3 1578.0 281.2 1636.5 283.7 1653.3C286.5 1672.4 282.0 1682.5 271.6 1680.1zM799.4 1626.8C777.7 1623.2 769.7 1595.9 777.2 1550.4C779.0 1539.6 780.8 1531.9 783.0 1526.0C783.4 1524.9 784.4 1522.0 785.2 1519.6C791.6 1500.6 794.5 1493.1 798.5 1485.1C807.1 1467.9 811.1 1463.4 822.1 1458.1C824.7 1456.8 828.3 1454.7 830.2 1453.2C831.8 1452.0 832.2 1451.7 834.0 1450.0C834.3 1449.7 835.2 1449.0 835.9 1448.4C836.5 1447.8 837.5 1446.9 838.1 1446.4C841.5 1443.1 848.5 1440.4 853.2 1440.4C870.1 1440.7 880.8 1458.9 879.5 1485.0C878.3 1508.4 880.4 1511.7 893.2 1507.0C904.0 1503.0 906.5 1502.7 909.6 1505.2C915.4 1509.8 911.5 1521.0 901.5 1528.2C897.4 1531.2 894.5 1532.6 884.8 1536.5C874.5 1540.6 871.4 1544.3 867.2 1557.6C864.1 1567.3 857.4 1583.4 855.4 1586.1C855.2 1586.3 854.6 1587.4 854.0 1588.5C853.5 1589.6 852.4 1591.4 851.7 1592.6C850.9 1593.7 849.9 1595.3 849.4 1596.1C848.9 1596.9 848.4 1597.7 848.3 1597.8C848.2 1597.9 847.1 1599.3 845.9 1600.9C832.8 1618.3 813.4 1629.1 799.4 1626.8zM643.5 1623.0C632.3 1620.1 624.3 1609.3 621.0 1593.0C618.8 1581.8 619.8 1555.1 623.5 1530.7C624.0 1527.3 625.1 1519.8 625.9 1514.0C626.7 1508.3 628.0 1500.2 628.7 1496.0C629.4 1491.8 630.6 1484.3 631.3 1479.3C632.6 1470.4 633.9 1463.4 636.6 1450.7C637.3 1447.2 638.2 1443.0 638.5 1441.5C639.9 1434.2 641.7 1426.3 647.1 1405.4C650.4 1392.4 648.6 1387.5 640.9 1388.2C637.1 1388.5 634.9 1389.3 627.9 1393.1C626.6 1393.9 624.4 1395.0 623.1 1395.7C616.2 1399.4 604.9 1404.4 596.8 1407.4C561.8 1420.0 538.8 1405.1 540.5 1370.7C541.3 1354.0 548.6 1350.5 564.6 1359.1C579.9 1367.4 602.4 1368.3 636.8 1362.0C655.4 1358.6 658.5 1356.7 664.3 1345.4C671.8 1330.6 679.7 1325.2 692.3 1326.0C702.3 1326.7 707.4 1330.5 712.9 1341.4C717.1 1349.8 719.6 1351.6 728.8 1352.9C740.3 1354.5 745.0 1355.8 750.4 1358.7C765.4 1366.8 769.4 1385.3 758.9 1397.6C751.7 1406.0 744.2 1405.9 737.6 1397.4C730.1 1387.8 724.6 1383.6 716.4 1381.4C705.3 1378.4 698.2 1381.7 694.1 1391.8C692.8 1395.1 692.8 1395.2 690.2 1404.8C688.2 1412.5 686.8 1416.9 682.7 1429.8C673.4 1458.6 671.1 1466.3 669.0 1476.1C668.4 1479.1 667.6 1482.6 667.3 1483.9C663.6 1499.4 660.7 1513.5 659.5 1521.5C652.7 1564.1 652.2 1583.5 657.5 1599.2C661.3 1610.9 661.3 1616.0 657.5 1619.9C654.3 1623.2 648.7 1624.4 643.5 1623.0zM696.8 1618.4C673.2 1613.2 666.6 1599.0 669.8 1560.9C671.3 1541.9 671.8 1538.3 675.0 1522.4C677.9 1507.8 679.0 1503.1 682.7 1489.6C683.6 1486.3 685.3 1479.5 686.6 1474.5C688.7 1465.8 689.9 1461.7 691.2 1458.5C697.6 1443.3 716.1 1446.7 723.8 1464.5C728.5 1475.4 730.5 1475.1 743.0 1461.7C746.5 1457.9 750.1 1454.2 750.9 1453.5C751.8 1452.8 752.5 1452.2 752.6 1452.0C753.0 1451.5 757.7 1448.7 759.3 1448.0C771.0 1443.0 782.2 1449.6 783.6 1462.4C784.1 1467.1 782.9 1473.1 779.4 1483.5C770.8 1509.0 770.9 1508.3 771.1 1521.7C771.2 1534.5 769.8 1537.7 762.0 1542.2C752.2 1547.8 743.4 1546.8 734.4 1539.2C723.7 1530.2 720.8 1533.2 717.4 1556.7C714.5 1576.5 714.2 1582.5 715.7 1594.7C718.0 1614.0 711.8 1621.7 696.8 1618.4zM598.3 1622.5C588.6 1621.3 580.6 1615.4 576.1 1606.2C575.4 1604.9 574.1 1602.1 573.1 1600.0C568.3 1590.0 565.3 1590.1 555.6 1600.3C535.5 1621.6 514.4 1618.0 508.1 1592.1C505.7 1582.1 502.5 1579.0 497.4 1581.7C495.8 1582.5 493.9 1584.6 486.2 1593.1C456.0 1626.7 418.2 1618.5 414.4 1577.6C412.6 1558.0 417.7 1526.7 425.0 1512.0C425.4 1511.4 425.6 1510.7 425.6 1510.6C425.6 1510.3 429.4 1501.0 431.2 1497.1C432.2 1494.7 436.4 1486.0 437.8 1483.0C439.2 1480.3 444.4 1471.8 446.1 1469.7C446.3 1469.5 446.6 1469.0 446.8 1468.7C459.6 1451.1 469.9 1444.0 483.4 1443.5C504.4 1442.6 513.4 1459.2 506.4 1485.8C501.2 1505.7 490.8 1524.1 479.4 1533.7C478.8 1534.3 478.2 1534.8 478.1 1534.9C477.6 1535.7 469.6 1540.9 466.9 1542.4C454.3 1549.1 451.1 1552.4 451.1 1559.1C451.1 1572.6 467.7 1575.7 480.1 1564.4C480.4 1564.2 482.2 1562.7 484.1 1561.2C486.0 1559.7 488.0 1558.1 488.4 1557.7C507.2 1540.6 510.8 1535.5 517.1 1517.1C519.0 1511.8 522.5 1502.4 524.0 1498.8C524.5 1497.7 525.5 1495.3 526.3 1493.4C529.8 1485.1 536.8 1471.7 540.5 1466.5C544.7 1460.6 545.6 1459.4 549.2 1455.5C565.9 1437.2 589.4 1441.2 594.5 1463.2C597.7 1476.5 598.0 1477.2 605.6 1484.4C617.0 1495.2 618.1 1501.1 612.2 1522.5C610.2 1529.7 608.5 1537.4 606.4 1549.5C602.7 1570.4 603.1 1584.7 607.6 1597.2C608.6 1599.7 609.9 1603.5 610.6 1605.5C614.5 1616.1 608.8 1623.9 598.3 1622.5zM818.0 1572.2C821.4 1570.6 825.5 1566.4 829.0 1560.8C830.9 1557.9 834.0 1552.8 834.0 1552.6C834.0 1552.5 834.4 1551.7 834.9 1550.9C840.1 1542.2 840.1 1535.8 834.6 1524.9C831.2 1518.1 830.9 1517.4 829.0 1512.1C822.5 1493.9 816.7 1497.4 812.8 1522.1C812.1 1526.7 810.9 1534.0 810.2 1538.4C805.7 1566.7 808.0 1576.9 818.0 1572.2zM553.2 1558.7C563.6 1554.3 574.8 1536.8 576.7 1521.8C577.5 1516.3 576.5 1513.1 572.8 1508.2C568.0 1502.0 567.5 1499.3 569.2 1490.7C571.8 1477.4 566.2 1471.5 558.4 1479.2C556.2 1481.3 550.1 1492.1 550.1 1493.7C550.1 1493.9 549.9 1494.5 549.6 1495.2C546.1 1503.0 540.8 1520.1 538.9 1530.2C534.8 1550.8 541.4 1563.7 553.2 1558.7zM852.4 1490.2C856.9 1485.1 854.8 1474.2 849.4 1474.7C846.2 1474.9 844.3 1478.7 844.6 1483.9C845.0 1490.9 849.0 1494.1 852.4 1490.2zM459.6 1514.7C461.2 1513.6 462.7 1512.1 465.0 1509.1C470.6 1501.8 474.8 1487.2 472.4 1483.0C469.1 1477.2 462.6 1481.7 457.9 1493.1C457.2 1494.7 456.5 1496.5 456.2 1497.1C450.6 1510.3 452.4 1519.4 459.6 1514.7zM299.6 1502.5C302.2 1498.6 306.2 1488.2 310.1 1475.3C311.6 1470.5 315.4 1460.2 317.4 1455.5C319.4 1450.9 321.5 1444.8 323.6 1437.3C325.4 1431.0 327.0 1425.8 329.8 1417.5C335.8 1399.7 331.5 1399.8 324.8 1417.5C323.9 1419.7 323.1 1421.9 322.9 1422.4C317.4 1435.3 311.8 1451.0 308.8 1461.9C307.6 1466.0 305.6 1472.8 304.3 1477.0C298.4 1495.3 296.2 1507.6 299.6 1502.5zM274.4 1451.6C276.7 1450.0 280.3 1443.9 283.2 1436.8C283.8 1435.5 284.7 1433.3 285.3 1431.9C291.4 1418.2 292.6 1413.1 290.5 1410.1C287.6 1405.9 278.2 1408.0 272.6 1414.2C263.3 1424.2 265.0 1458.1 274.4 1451.6zM236.6 1388.0C240.8 1385.6 241.2 1379.5 237.5 1376.6C234.1 1373.8 229.5 1375.1 227.6 1379.4C224.7 1385.8 230.7 1391.6 236.6 1388.0z" />
                <path d="M79.4 1554.4C66.2 1544.8 51.2 1567.9 52.5 1587.2C53.8 1605.8 71.2 1601.9 83.8 1584.7M110.0 1554.4C95.0 1545.0 81.9 1566.1 83.1 1583.5C84.4 1598.4 97.5 1593.5 105.0 1576.7L111.2 1553.7C105.0 1576.7 103.8 1599.3 117.5 1589.4L125.0 1580.1M113.1 1626.0C125.0 1602.6 138.8 1565.2 150.0 1533.1C156.2 1513.8 163.8 1499.5 180.0 1500.0M133.8 1623.1C146.2 1598.4 160.0 1559.8 170.6 1530.2C178.1 1508.9 189.4 1499.9 202.5 1511.4M123.8 1566.4L177.5 1553.4M177.5 1577.1C191.2 1572.3 206.9 1556.0 201.9 1547.0C195.6 1537.5 177.5 1557.7 177.5 1580.2C178.1 1608.3 201.2 1601.5 216.9 1575.8" fill="none" stroke="#ffffff" strokeWidth="8.6" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            </svg>
            <svg viewBox="42 30 980 1690" style={{ position: "absolute", left: "34px", top: "38px", width: "92px", height: "159px", overflow: "visible", animation: "puff .7s cubic-bezier(.23,1,.32,1) 1s backwards" }}>
              <g fill="#ffffff">
                <path d="M516 180C470 196 452 245 466 290C477 325 514 345 514 385C514 415 505 440 490 467C522 452 545 420 543 382C541 335 490 305 488 258C487 225 498 200 516 180ZM643 46C575 75 545 150 562 225C576 285 612 310 612 372C612 412 592 445 566 471C618 452 650 405 650 352C650 280 598 245 597 170C596 115 612 78 643 46Z" />
              </g>
            </svg>
          </div>
        </div>
      </div>
    );
  }
}
