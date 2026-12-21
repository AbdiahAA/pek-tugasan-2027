/* Pek Tugasan 2027 — SMK Bandar Putra Segamat */
(function () {
  'use strict';
  const D = window.PEK_DATA, P = window.PEK_PIN || { salt: '', map: {} };
  const TAHAP = D.rar;                          // Common..Mythic
  const WARNA = ['#aab3c2', '#3fd18f', '#4f95ff', '#b46cff', '#ffc83d', '#ff3d5a'];
  const $ = s => document.querySelector(s);
  const html = (s, ...v) => s.reduce((a, b, i) => a + b + (i < v.length ? v[i] : ''), '');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const tunggu = ms => new Promise(r => setTimeout(r, ms));

  /* ================= SHA-256 ================= */
  function sha256Js(str) { // sandaran jika crypto.subtle tiada
    const m = new TextEncoder().encode(str), K = [], H = [];
    let n = 2, c = 0;
    const isP = x => { for (let i = 2; i * i <= x; i++) if (x % i === 0) return false; return true; };
    while (c < 64) { if (isP(n)) { if (c < 8) H[c] = (Math.pow(n, 1 / 2) * 2 ** 32) | 0; K[c] = (Math.pow(n, 1 / 3) * 2 ** 32) | 0; c++; } n++; }
    const l = m.length, bl = ((l + 9 + 63) >> 6) << 6, b = new Uint8Array(bl); b.set(m); b[l] = 0x80;
    const dv = new DataView(b.buffer); dv.setUint32(bl - 4, l * 8);
    const w = new Int32Array(64), r = (x, y) => (x >>> y) | (x << (32 - y));
    for (let o = 0; o < bl; o += 64) {
      for (let i = 0; i < 16; i++) w[i] = dv.getInt32(o + i * 4);
      for (let i = 16; i < 64; i++) { const a = w[i - 15], d = w[i - 2]; w[i] = (w[i - 16] + (r(a, 7) ^ r(a, 18) ^ (a >>> 3)) + w[i - 7] + (r(d, 17) ^ r(d, 19) ^ (d >>> 10))) | 0; }
      let [A, B, C, E, F, G, Hh, I] = H;
      for (let i = 0; i < 64; i++) {
        const t1 = (I + (r(F, 6) ^ r(F, 11) ^ r(F, 25)) + ((F & G) ^ (~F & Hh)) + K[i] + w[i]) | 0;
        const t2 = ((r(A, 2) ^ r(A, 13) ^ r(A, 22)) + ((A & B) ^ (A & C) ^ (B & C))) | 0;
        I = Hh; Hh = G; G = F; F = (E + t1) | 0; E = C; C = B; B = A; A = (t1 + t2) | 0;
      }
      [A, B, C, E, F, G, Hh, I].forEach((x, i) => H[i] = (H[i] + x) | 0);
    }
    return H.map(x => (x >>> 0).toString(16).padStart(8, '0')).join('');
  }
  async function sha256(str) {
    try {
      const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
      return [...new Uint8Array(d)].map(x => x.toString(16).padStart(2, '0')).join('');
    } catch (e) { return sha256Js(str); }
  }

  /* ================= BUNYI (Web Audio, disintesis) ================= */
  const Bunyi = {
    ctx: null, hidup: localStorage.getItem('pek-bunyi') !== '0',
    mula() { if (!this.ctx) { try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { } } if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume(); },
    ok() { return this.hidup && this.ctx; },
    nota(f, t, dur, jenis, g, det) {
      const c = this.ctx, o = c.createOscillator(), v = c.createGain();
      o.type = jenis || 'sine'; o.frequency.value = f; if (det) o.detune.value = det;
      v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g || .15, t + .015); v.gain.exponentialRampToValueAtTime(.0008, t + dur);
      o.connect(v).connect(this.keluar()); o.start(t); o.stop(t + dur + .05);
    },
    keluar() {
      if (!this._m) { const c = this.ctx; this._m = c.createDynamicsCompressor(); this._m.connect(c.destination); }
      return this._m;
    },
    bising(dur, f1, f2, g, jenis, t0) {
      const c = this.ctx, t = t0 || c.currentTime, n = Math.floor(c.sampleRate * dur);
      const buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1);
      const s = c.createBufferSource(); s.buffer = buf;
      const fl = c.createBiquadFilter(); fl.type = jenis || 'bandpass'; fl.Q.value = 1.2;
      fl.frequency.setValueAtTime(f1, t); fl.frequency.exponentialRampToValueAtTime(f2, t + dur);
      const v = c.createGain(); v.gain.setValueAtTime(g, t); v.gain.exponentialRampToValueAtTime(.001, t + dur);
      s.connect(fl).connect(v).connect(this.keluar()); s.start(t); s.stop(t + dur);
    },
    klik() { if (!this.ok()) return; const t = this.ctx.currentTime; this.nota(1400, t, .06, 'triangle', .08); },
    cebis() { if (!this.ok()) return; this.bising(.05 + Math.random() * .04, 2200 + Math.random() * 2500, 1500, .22); },
    koyak() { if (!this.ok()) return; const t = this.ctx.currentTime; this.bising(.45, 4500, 900, .45, 'bandpass', t); this.bising(.25, 300, 120, .35, 'lowpass', t + .02); },
    flip() { if (!this.ok()) return; this.bising(.22, 800, 5000, .18, 'highpass'); },
    terbang() { if (!this.ok()) return; this.bising(.7, 400, 6000, .2, 'bandpass'); },
    salah() { if (!this.ok()) return; const t = this.ctx.currentTime; this.nota(220, t, .18, 'square', .06); this.nota(165, t + .12, .25, 'square', .06); },
    kilauan(t, n, lo, hi, g) { for (let i = 0; i < n; i++) this.nota(lo + Math.random() * (hi - lo), t + i * .045 + Math.random() * .03, .35, 'sine', g); },
    dedah(tier) {
      if (!this.ok()) return;
      const t = this.ctx.currentTime + .02, N = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1568, 2093];
      if (tier === 0) { this.nota(783.99, t, .5, 'triangle', .14); return; }
      if (tier === 1) { this.nota(659.25, t, .4, 'triangle', .14); this.nota(987.77, t + .1, .6, 'triangle', .14); return; }
      if (tier === 2) { [0, 2, 3].forEach((k, i) => this.nota(N[k], t + i * .09, .7, 'triangle', .14)); this.kilauan(t + .25, 6, 2500, 4500, .03); return; }
      if (tier === 3) { [0, 1, 2, 3].forEach((k, i) => this.nota(N[k], t + i * .08, .8, 'triangle', .14)); this.nota(N[3], t + .32, 1.2, 'sine', .12, 7); this.kilauan(t + .3, 10, 2500, 5500, .035); return; }
      if (tier === 4) {
        this.nota(130.8, t, 1.6, 'sine', .3);
        [0, 1, 2, 3, 4, 5].forEach((k, i) => this.nota(N[k], t + i * .07, .9, 'triangle', .13));
        [N[0], N[1], N[2], N[3]].forEach(f => { this.nota(f, t + .45, 2.2, 'sawtooth', .025, -6); this.nota(f, t + .45, 2.2, 'triangle', .07, 6); });
        this.kilauan(t + .45, 18, 2500, 6500, .03); return;
      }
      // Mythic
      const c = this.ctx, o = c.createOscillator(), v = c.createGain();
      o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(38, t + 1.1);
      v.gain.setValueAtTime(.6, t); v.gain.exponentialRampToValueAtTime(.001, t + 1.4); o.connect(v).connect(this.keluar()); o.start(t); o.stop(t + 1.5);
      this.bising(1.2, 200, 60, .35, 'lowpass', t);
      [440, 523.25, 659.25].forEach(f => this.nota(f, t + .15, .9, 'sawtooth', .04));
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach(f => { this.nota(f, t + .75, 2.8, 'sawtooth', .03, -8); this.nota(f, t + .75, 2.8, 'triangle', .07, 8); });
      [0, 2, 3, 4, 5, 6].forEach((k, i) => this.nota(N[k], t + .75 + i * .06, .8, 'triangle', .1));
      this.kilauan(t + .8, 28, 2500, 7500, .03);
    }
  };

  /* ================= LATAR BINTANG ================= */
  const lb = $('#bintang'), lbx = lb.getContext('2d');
  let bintang = [];
  function saizLatar() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    [lb, $('#zarah')].forEach(cv => { cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; cv.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0); });
    const n = Math.round(innerWidth * innerHeight / 5200);
    bintang = Array.from({ length: n }, () => ({ x: Math.random() * innerWidth, y: Math.random() * innerHeight * .85, r: Math.random() * 1.3 + .3, p: Math.random() * 6.28, s: .5 + Math.random() * 1.5, k: Math.random() < .07 }));
  }
  function lukisBintang(ts) {
    lbx.clearRect(0, 0, innerWidth, innerHeight);
    const t = ts / 1000;
    for (const b of bintang) {
      const a = .35 + .65 * Math.abs(Math.sin(b.p + t * b.s * .8));
      lbx.globalAlpha = a; lbx.fillStyle = '#fff';
      if (b.k) {
        const r = b.r * 4 * a;
        lbx.beginPath(); lbx.moveTo(b.x, b.y - r); lbx.lineTo(b.x + r * .22, b.y - r * .22); lbx.lineTo(b.x + r, b.y); lbx.lineTo(b.x + r * .22, b.y + r * .22);
        lbx.lineTo(b.x, b.y + r); lbx.lineTo(b.x - r * .22, b.y + r * .22); lbx.lineTo(b.x - r, b.y); lbx.lineTo(b.x - r * .22, b.y - r * .22); lbx.fill();
      } else { lbx.beginPath(); lbx.arc(b.x, b.y, b.r, 0, 6.283); lbx.fill(); }
    }
    lbx.globalAlpha = 1;
    setTimeout(() => requestAnimationFrame(lukisBintang), 40);
  }

  /* ================= ZARAH ================= */
  const zc = $('#zarah'), zx = zc.getContext('2d');
  let zarah = [], zJalan = false;
  function letup(x, y, warna, n, kuasa, opsyen) {
    opsyen = opsyen || {};
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.283, v = (Math.random() * .8 + .3) * kuasa;
      zarah.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - (opsyen.naik || 0), g: opsyen.g ?? .12, h: 1, d: .008 + Math.random() * .014,
        c: Array.isArray(warna) ? warna[i % warna.length] : warna, r: Math.random() * 3 + 1.5, bintang: Math.random() < .45, rot: Math.random() * 6 });
    }
    if (!zJalan) { zJalan = true; requestAnimationFrame(lukisZarah); }
  }
  function hujan(warna, n) {
    for (let i = 0; i < n; i++) zarah.push({ x: Math.random() * innerWidth, y: -20 - Math.random() * innerHeight * .6, vx: (Math.random() - .5) * .6, vy: 1.2 + Math.random() * 2,
      g: .01, h: 1, d: .004 + Math.random() * .004, c: warna[i % warna.length], r: Math.random() * 2.5 + 1.2, bintang: Math.random() < .5, rot: 0 });
    if (!zJalan) { zJalan = true; requestAnimationFrame(lukisZarah); }
  }
  function lukisZarah() {
    zx.clearRect(0, 0, innerWidth, innerHeight);
    zarah = zarah.filter(p => p.h > 0 && p.y < innerHeight + 40);
    for (const p of zarah) {
      p.x += p.vx; p.y += p.vy; p.vy += p.g; p.vx *= .985; p.h -= p.d; p.rot += .1;
      zx.globalAlpha = Math.max(0, p.h); zx.fillStyle = p.c; zx.shadowColor = p.c; zx.shadowBlur = 8;
      if (p.bintang) {
        const r = p.r * 1.8; zx.save(); zx.translate(p.x, p.y); zx.rotate(p.rot); zx.beginPath();
        for (let k = 0; k < 4; k++) { zx.lineTo(0, -r); zx.lineTo(r * .25, -r * .25); zx.rotate(Math.PI / 2); } zx.fill(); zx.restore();
      } else { zx.beginPath(); zx.arc(p.x, p.y, p.r, 0, 6.283); zx.fill(); }
    }
    zx.globalAlpha = 1; zx.shadowBlur = 0;
    if (zarah.length) requestAnimationFrame(lukisZarah); else zJalan = false;
  }

  /* ================= PEK ================= */
  const BANGUNAN = `<svg class="pek-bangunan" viewBox="0 0 200 50" fill="#e7bd5c"><path d="M10 48h180v2H10z"/>
    <path d="M30 48V30h40v18zM36 34h6v6h-6zm10 0h6v6h-6zm10 0h6v6h-6z" fill-rule="evenodd"/><path d="M26 30l24-10 24 10z"/>
    <path d="M78 48V22h44v26zm6-20h6v7h-6zm10 0h6v7h-6zm10 0h6v7h-6zm-20 11h6v7h-6zm20 0h6v7h-6zM96 39h8v9h-8z" fill-rule="evenodd"/>
    <path d="M74 22l26-14 26 14z"/><path d="M99 8V2h2v6zM101 2l7 2-7 2z"/>
    <path d="M130 48V30h40v18zm6-14h6v6h-6zm10 0h6v6h-6zm10 0h6v6h-6z" fill-rule="evenodd"/><path d="M126 30l24-10 24 10z"/>
    <path d="M6 48c0-8 4-12 6-12s6 4 6 12zM182 48c0-10 4-14 6-14s6 4 6 14z"/><path d="M11 48V40h2v8zM187 48V40h2v8z"/></svg>`;
  const isiPek = () => html`
    <div class="pek-gerigi atas"></div><div class="pek-gerigi bawah"></div>
    <div class="pek-isi">
      <div class="pek-sekolah">SMK BANDAR PUTRA</div>
      <div class="pek-logo"><img src="img/logo.png" alt=""></div>
      <div class="pek-buku">BUKU PENGURUSAN</div>
      <div class="pek-garis"></div>
      <div class="pek-tajuk">PEK<br>TUGASAN</div>
      <div class="pek-tahun">2027</div>
      ${BANGUNAN}
      <div class="pek-kaki">KOLEKSI KAD TUGASAN GURU</div>
    </div><div class="pek-kilat"></div>`;

  // garis koyak bergerigi
  const ZIG = (() => { const p = []; for (let x = 0; x <= 100; x += 3.125) p.push([x, (Math.round(x / 3.125) % 2 ? 15.6 : 17.4)]); return p; })();
  function binaPek(el, bolehKoyak) {
    if (!bolehKoyak) { el.innerHTML = `<div class="pek-bahagian">${isiPek()}</div>`; return; }
    const z = ZIG.map(([x, y]) => `${x}% ${y}%`).join(',');
    const zr = ZIG.slice().reverse().map(([x, y]) => `${x}% ${y}%`).join(',');
    el.style.setProperty('--klip-badan', `polygon(${z},100% 100%,0 100%)`);
    el.style.setProperty('--klip-atas', `polygon(0 0,100% 0,${zr})`);
    const garis = ZIG.map(([x, y], i) => (i ? 'L' : 'M') + x + ' ' + y).join(' ');
    el.innerHTML = html`
      <div class="pek-cahaya"></div>
      <div class="pek-intai"></div>
      <div class="pek-bahagian pek-badan">${isiPek()}</div>
      <div class="pek-bahagian pek-atas">${isiPek()}</div>
      <svg class="garis-koyak" viewBox="0 0 100 100" preserveAspectRatio="none" style="clip-path:inset(0 100% 0 0)"><path d="${garis}" fill="none" stroke="#fff7d6" vector-effect="non-scaling-stroke" style="stroke-width:3px;filter:drop-shadow(0 0 3px #ffe9a0)"/></svg>`;
  }

  /* ================= KAD ================= */
  const BINTANG_K = n => '★'.repeat(n);
  function kadHTML(c, buka) {
    const [tajuk, unit, t, b, ayat, ikon] = c;
    return html`<div class="kad t${t}${buka ? ' terbuka' : ''}">
      <div class="sinar"></div>
      <div class="kad-dalam">
        <div class="kad-muka kad-belakang"><div class="pek-logo"><img src="img/logo.png" alt=""></div><b>PEK TUGASAN</b><span>✦ 2027 ✦</span></div>
        <div class="kad-muka kad-depan">
          <div class="kad-bingkai"></div>
          <div class="k-atas"><span class="k-tahap">✦ ${TAHAP[t].toUpperCase()}</span><span class="k-cip">${esc(unit)}</span><span class="k-bintang">${BINTANG_K(t + 1)}</span></div>
          <div class="k-tajuk">${esc(tajuk)}</div>
          <div class="k-seni">${window.ilustrasi(ikon)}</div>
          <div class="k-jalur">${esc(D.bid[b])}</div>
          <div class="k-ayat">${esc(ayat)}</div>
          <div class="k-kaki"><img src="img/logo.png" alt="">SMK Bandar Putra<span>Edisi 2027</span></div>
          <div class="k-holo"></div><div class="k-kilat"></div>
        </div>
      </div></div>`;
  }

  /* ================= KEADAAN & SKRIN ================= */
  let guru = null, urutan = [], idx = 0, sedangGerak = false;
  function tukarSkrin(id) {
    document.querySelectorAll('.skrin').forEach(s => s.classList.toggle('aktif', s.id === id));
    $('#btnKeluar').hidden = id === 'skrinPin';
  }

  /* ---------- PIN ---------- */
  const kotak = [...document.querySelectorAll('.kotak-pin input')];
  kotak.forEach((k, i) => {
    k.placeholder = '–';
    k.addEventListener('input', () => {
      k.value = k.value.replace(/\D/g, '').slice(-1);
      if (k.value && i < 3) kotak[i + 1].focus();
      if (kotak.every(x => x.value)) $('#borangPin').requestSubmit ? $('#borangPin').requestSubmit() : hantarPin(new Event('submit'));
    });
    k.addEventListener('keydown', e => { if (e.key === 'Backspace' && !k.value && i > 0) { kotak[i - 1].focus(); kotak[i - 1].value = ''; } });
    k.addEventListener('paste', e => {
      const d = (e.clipboardData.getData('text') || '').replace(/\D/g, '').slice(-4);
      if (d.length === 4) { e.preventDefault(); d.split('').forEach((c, j) => kotak[j].value = c); kotak[3].focus(); $('#borangPin').requestSubmit(); }
    });
  });
  async function hantarPin(e) {
    e.preventDefault(); Bunyi.mula();
    const pin = kotak.map(k => k.value).join('');
    const ralat = $('#ralatPin');
    if (!/^\d{4}$/.test(pin)) { ralat.textContent = 'Sila isi keempat-empat digit.'; return; }
    const h = await sha256(P.salt + ':' + pin);
    const jumpa = (P.map[h] || []).filter(b => D.t[b]);
    if (!jumpa.length) {
      ralat.textContent = 'PIN tidak ditemui. Semak 4 digit terakhir IC cikgu.';
      Bunyi.salah(); const kp = $('.kotak-pin'); kp.classList.remove('goncang'); void kp.offsetWidth; kp.classList.add('goncang');
      kotak.forEach(k => k.value = ''); kotak[0].focus(); return;
    }
    ralat.textContent = ''; Bunyi.klik();
    kotak.forEach(k => k.value = ''); document.activeElement.blur();
    if (jumpa.length === 1) return pilihGuru(jumpa[0]);
    const sp = $('#senaraiPilih'); sp.innerHTML = '';
    jumpa.forEach(b => { const bt = document.createElement('button'); bt.textContent = D.t[b].n; bt.onclick = () => pilihGuru(b); sp.appendChild(bt); });
    tukarSkrin('skrinPilih');
  }
  $('#borangPin').addEventListener('submit', hantarPin);
  document.querySelector('[data-kembali]').onclick = () => tukarSkrin('skrinPin');

  /* ---------- PEK & KOYAK ---------- */
  let kemajuan = 0, siapKoyak = false;
  function pilihGuru(b) {
    guru = D.t[b]; urutan = guru.c.slice(); idx = 0; siapKoyak = false; kemajuan = 0;
    $('#namaGuru').textContent = guru.n.startsWith('Cikgu') ? guru.n : 'Cikgu ' + guru.n;
    $('#jawatanGuru').textContent = `${guru.j} · ${urutan.length} kad tugasan`;
    const pek = $('#pekBesar'); pek.className = 'pek pek-besar'; pek.style.transform = '';
    binaPek(pek, true);
    const terbaik = Math.max(...urutan.map(c => c[2]));
    pek.style.setProperty('--cahaya', WARNA[terbaik]);
    $('#btnKoyak').disabled = false;
    tukarSkrin('skrinPek');
  }
  function setKemajuan(p, arah) {
    kemajuan = Math.max(0, Math.min(1, p));
    const pek = $('#pekBesar'), atas = pek.querySelector('.pek-atas');
    if (!atas) return;
    const kiri = arah >= 0; // leret ke kanan: koyak bermula dari kiri
    atas.style.transformOrigin = kiri ? '100% 17%' : '0% 17%';
    atas.style.transform = `translateY(${-kemajuan * 6}px) rotate(${(kiri ? 1 : -1) * kemajuan * 13}deg)`;
    const g = pek.querySelector('.garis-koyak'), baki = ((1 - kemajuan) * 100).toFixed(1) + '%';
    g.style.clipPath = kiri ? `inset(0 ${baki} 0 0)` : `inset(0 0 0 ${baki})`;
    pek.querySelector('.pek-cahaya').style.opacity = kemajuan * 1.1;
    pek.querySelector('.pek-intai').style.transform = `translateY(${40 - kemajuan * 25}%)`;
  }
  async function habisKoyak(arah) {
    if (siapKoyak) return; siapKoyak = true;
    $('#btnKoyak').disabled = true;
    const pek = $('#pekBesar'), atas = pek.querySelector('.pek-atas');
    setKemajuan(1, arah);
    Bunyi.koyak(); navigator.vibrate && navigator.vibrate(30);
    pek.classList.add('koyak');
    const kiri = arah >= 0;
    atas.style.transform = `translate(${kiri ? 160 : -160}px,-240px) rotate(${kiri ? 50 : -50}deg)`; atas.style.opacity = 0;
    const r = pek.getBoundingClientRect();
    const terbaik = Math.max(...urutan.map(c => c[2]));
    letup(r.left + r.width / 2, r.top + r.height * .17, ['#fff4c4', WARNA[terbaik], '#ffffff'], 40 + terbaik * 12, 6, { naik: 2 });
    pek.querySelector('.pek-intai').style.transform = 'translateY(-35%)';
    await tunggu(650);
    pek.classList.add('jatuh');
    await tunggu(450);
    mulaKad();
  }
  (function gerakKoyak() {
    const w = $('#pekWrap'); let x0 = null, jauh = 0, arah = 1, xAkhir = 0, cebisan = 0;
    w.addEventListener('pointerdown', e => { if (siapKoyak) return; Bunyi.mula(); x0 = e.clientX; xAkhir = e.clientX; jauh = 0; w.setPointerCapture(e.pointerId); });
    w.addEventListener('pointermove', e => {
      if (x0 === null || siapKoyak) return;
      const dx = e.clientX - xAkhir; xAkhir = e.clientX;
      if (jauh === 0 && Math.abs(e.clientX - x0) > 6) arah = Math.sign(e.clientX - x0) || 1;
      jauh += Math.abs(dx) + Math.abs(e.movementY || 0) * .3;
      const lebar = $('#pekBesar').offsetWidth;
      setKemajuan(jauh / (lebar * 1.05), arah);
      const c = Math.floor(kemajuan * 14); if (c > cebisan) { cebisan = c; Bunyi.cebis(); navigator.vibrate && navigator.vibrate(4); }
      if (kemajuan >= 1) { x0 = null; habisKoyak(arah); }
    });
    const lepas = () => {
      if (x0 === null) return; x0 = null; cebisan = 0;
      if (kemajuan > .55) habisKoyak(arah);
      else { const mula = kemajuan, t0 = performance.now(); const balik = ts => { const p = Math.min(1, (ts - t0) / 250); setKemajuan(mula * (1 - p), arah); if (p < 1 && !siapKoyak) requestAnimationFrame(balik); }; requestAnimationFrame(balik); }
    };
    w.addEventListener('pointerup', lepas); w.addEventListener('pointercancel', lepas);
  })();
  $('#btnKoyak').onclick = () => {
    if (siapKoyak) return; Bunyi.mula();
    const t0 = performance.now(); let c = 0;
    const jalan = ts => { const p = Math.min(1, (ts - t0) / 700); setKemajuan(p, 1); const k = Math.floor(p * 10); if (k > c) { c = k; Bunyi.cebis(); } if (p < 1) requestAnimationFrame(jalan); else habisKoyak(1); };
    requestAnimationFrame(jalan);
  };

  /* ---------- PENDEDAHAN KAD ---------- */
  function mulaKad() { idx = 0; tukarSkrin('skrinKad'); tunjukKad(); }
  async function tunjukKad() {
    const c = urutan[idx], t = c[2];
    const pentas = $('#pentas'), label = $('#labelTahap');
    $('#kiraan').textContent = `Kad ${idx + 1} / ${urutan.length}`;
    label.classList.remove('tunjuk');
    $('#btnSeterusnya').innerHTML = (idx === urutan.length - 1 ? 'Lihat koleksi' : 'Kad seterusnya') + ' <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
    pentas.innerHTML = kadHTML(c, false);
    const kad = pentas.firstElementChild; kad.classList.add('masuk');
    sedangGerak = true;
    Bunyi.terbang();
    await tunggu(t >= 4 ? 900 : 620);
    if (t >= 4) { kad.classList.add('goyang'); await tunggu(450); }
    kad.classList.remove('masuk');
    kad.classList.add('terbuka'); Bunyi.flip();
    await tunggu(330);
    label.textContent = TAHAP[t].toUpperCase(); label.style.color = WARNA[t]; label.classList.add('tunjuk');
    Bunyi.dedah(t);
    const r = kad.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const n = [8, 18, 36, 60, 110, 170][t], kuasa = [3, 4, 6, 8, 10, 12][t];
    letup(cx, cy, [WARNA[t], '#ffffff', t >= 4 ? '#fff1a8' : WARNA[t]], n, kuasa);
    if (t >= 3) kad.classList.add('goyang');
    if (t >= 4) {
      kilauSkrin(t === 5 ? 'rgba(255,40,70,.55)' : 'rgba(255,210,90,.55)');
      navigator.vibrate && navigator.vibrate(t === 5 ? [60, 40, 120] : [40, 30, 60]);
      setTimeout(() => letup(cx, cy, [WARNA[t], '#fff'], n / 2, kuasa * .8), 380);
      if (t === 5) hujan(['#ff3d5a', '#ffd34d', '#ff8a5c', '#ffffff'], 140);
      else hujan(['#ffd34d', '#fff1a8', '#ffffff'], 60);
    }
    await tunggu(250);
    sedangGerak = false;
  }
  function kilauSkrin(w) {
    let k = $('.skrin-kilau'); if (!k) { k = document.createElement('div'); k.className = 'skrin-kilau'; document.body.appendChild(k); }
    k.style.background = `radial-gradient(circle at 50% 50%, ${w}, transparent 70%)`;
    k.classList.remove('go'); void k.offsetWidth; k.classList.add('go');
  }
  async function kadSeterusnya(dx) {
    if (sedangGerak) return;
    sedangGerak = true;
    const kad = $('#pentas .kad');
    if (kad) {
      kad.classList.add('keluar');
      kad.style.transform = `translateX(${dx || -window.innerWidth * 1.1}px) rotate(-22deg)`;
      Bunyi.flip();
      await tunggu(380);
    }
    idx++;
    sedangGerak = false;
    if (idx >= urutan.length) return tunjukKoleksi();
    tunjukKad();
  }
  $('#btnSeterusnya').onclick = () => { Bunyi.klik(); kadSeterusnya(); };
  $('#btnLangkau').onclick = () => { Bunyi.klik(); tunjukKoleksi(); };
  (function leretKad() {
    const p = $('#pentas'); let x0 = null, dx = 0;
    p.addEventListener('pointerdown', e => { if (sedangGerak) return; x0 = e.clientX; dx = 0; });
    p.addEventListener('pointermove', e => {
      if (x0 === null) return; dx = e.clientX - x0;
      const kad = $('#pentas .kad'); if (kad && Math.abs(dx) > 4) { kad.style.transition = 'none'; kad.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`; }
    });
    const lepas = () => {
      if (x0 === null) return; x0 = null;
      const kad = $('#pentas .kad'); if (!kad) return;
      kad.style.transition = '';
      if (Math.abs(dx) < 8) return kadSeterusnya();
      if (dx < -70) return kadSeterusnya(-window.innerWidth * 1.1);
      kad.style.transition = 'transform .3s'; kad.style.transform = '';
    };
    p.addEventListener('pointerup', lepas); p.addEventListener('pointercancel', lepas);
  })();

  /* ---------- KOLEKSI ---------- */
  async function tunjukKoleksi() {
    tukarSkrin('skrinKoleksi');
    $('#skrinKoleksi').scrollTop = 0;
    $('#namaKoleksi').textContent = (guru.n.startsWith('Cikgu') ? guru.n : 'Cikgu ' + guru.n);
    const susun = urutan.slice().sort((a, b) => b[2] - a[2] || a[0].localeCompare(b[0]));
    const kira = [0, 0, 0, 0, 0, 0]; susun.forEach(c => kira[c[2]]++);
    $('#ringkasan').innerHTML = kira.map((n, t) => n ? `<span style="color:${WARNA[t]}">${n} ${TAHAP[t]}</span>` : '').reverse().join('');
    const g = $('#gridKoleksi');
    g.innerHTML = susun.map(c => kadHTML(c, true)).join('');
    const kad = [...g.children];
    const cx = innerWidth / 2, cy = innerHeight / 2;
    kad.forEach((k, i) => {
      const r = k.getBoundingClientRect();
      k.style.opacity = 0;
      k.style.transform = `translate(${cx - (r.left + r.width / 2)}px,${cy - (r.top + r.height / 2)}px) scale(1.5) rotate(${(Math.random() - .5) * 30}deg)`;
      k.onclick = () => bukaModal(susun[i]);
    });
    Bunyi.terbang();
    await tunggu(60);
    const jeda = Math.min(70, 1400 / kad.length);
    kad.forEach((k, i) => setTimeout(() => {
      k.classList.add('terbang'); k.style.opacity = 1; k.style.transform = '';
      if (i % 3 === 0) Bunyi.cebis();
      if (susun[i][2] >= 4) setTimeout(() => { const r = k.getBoundingClientRect(); if (r.top < innerHeight) letup(r.left + r.width / 2, r.top + r.height / 2, [WARNA[susun[i][2]], '#fff'], 30, 5); }, 750);
    }, i * jeda));
    setTimeout(() => { kad.forEach(k => { k.classList.remove('terbang'); k.style.transform = ''; }); Bunyi.dedah(Math.max(...susun.map(c => c[2])) >= 4 ? 3 : 2); }, kad.length * jeda + 850);
  }
  function bukaModal(c) {
    Bunyi.klik();
    $('#modalKadIsi').innerHTML = kadHTML(c, true);
    $('#modalKad').hidden = false;
  }
  $('#modalKad').onclick = () => { $('#modalKad').hidden = true; };
  $('#btnUlang').onclick = () => { Bunyi.klik(); const b = Object.keys(D.t).find(k => D.t[k] === guru); pilihGuru(b); };
  const keluar = () => { Bunyi.klik(); guru = null; zarah = []; tukarSkrin('skrinPin'); setTimeout(() => kotak[0].focus(), 300); };
  $('#btnKeluar').onclick = keluar; $('#btnKeluar2').onclick = keluar;

  /* ---------- header ---------- */
  function setBunyi() { document.body.classList.toggle('senyap', !Bunyi.hidup); }
  $('#btnBunyi').onclick = () => { Bunyi.hidup = !Bunyi.hidup; localStorage.setItem('pek-bunyi', Bunyi.hidup ? '1' : '0'); setBunyi(); Bunyi.mula(); Bunyi.klik(); };
  $('#btnBantuan').onclick = () => { Bunyi.mula(); Bunyi.klik(); $('#modalBantuan').hidden = false; };
  $('#modalBantuan').onclick = e => { if (e.target.id === 'modalBantuan' || e.target.dataset.tutup !== undefined) $('#modalBantuan').hidden = true; };

  /* ---------- legenda ---------- */
  $('#legenda').innerHTML = TAHAP.map((n, t) => `<div style="color:${t === 5 ? WARNA[5] : t === 4 ? WARNA[4] : '#e6e2ff'}">
    <svg class="permata" viewBox="0 0 16 18"><path d="M8 1l6.5 5L8 17 1.5 6z" fill="${WARNA[t]}" stroke="rgba(255,255,255,.6)" stroke-width=".8"/><path d="M1.5 6h13M8 1L5 6l3 11 3-11z" fill="none" stroke="rgba(255,255,255,.45)" stroke-width=".7"/></svg>${n}</div>`).join('');

  /* ---------- mula ---------- */
  binaPek(document.querySelector('.pek-kecil'), false);
  setBunyi(); saizLatar(); requestAnimationFrame(lukisBintang);
  addEventListener('resize', saizLatar);
  window.__pek = { pilihGuru, D }; // untuk ujian
})();
