(() => {
  const P = window.PROFIL;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s) => document.querySelector(s);
  const root = document.documentElement;
  const el = (tag, cls, txt) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  };
  const tamAd = `${P.ad} ${P.soyad}`;
  const kullanici = (P.ad || 'ai').toLocaleLowerCase('tr').replace(/[^a-z0-9ğüşıöç]/g, '') || 'ai';

  /* ---------- içerik: config.js'ten ---------- */
  document.title = `${tamAd} | ${P.unvan}`;
  $('#brandName').textContent = tamAd;
  $('#eyebrow').textContent = P.unvan;
  $('#heroName').innerHTML = '';
  $('#heroName').append(P.ad, el('br'), P.soyad);
  $('#lead').textContent = P.ozet;
  P.istatistik.forEach((s) => {
    const d = el('div', 'stat');
    const b = el('b', null, '0'); b.dataset.count = s.sayi;
    d.append(b, el('span', null, s.etiket));
    $('#stats').append(d);
  });
  if (P.iletisim.cv) { const c = $('#cvBtn'); c.hidden = false; c.href = P.iletisim.cv; }

  // hakkimda: <strong> etiketine izin veren güvenli yazdırma
  P.hakkimda.forEach((t) => {
    const p = el('p');
    t.split(/(<strong>.*?<\/strong>)/).forEach((parca) => {
      const m = parca.match(/^<strong>(.*)<\/strong>$/);
      p.append(m ? el('strong', null, m[1]) : parca);
    });
    $('#aboutText').append(p);
  });
  P.etiketler.forEach((t) => $('#tags').append(el('span', 'tag', t)));
  $('#initials').textContent = (P.ad[0] || '') + (P.soyad[0] || '');
  $('#profName').textContent = tamAd;
  $('#profRole').textContent = P.unvan;
  $('#profStatus').textContent = P.durum;
  $('#profLoc').textContent = '📍 ' + P.konum;
  $('#quote').textContent = `"${P.alinti}"`;

  P.yetenekler.forEach((g) => {
    const c = el('div', 'card skill reveal');
    const ul = el('ul');
    g.ogeler.forEach((o) => ul.append(el('li', null, o)));
    c.append(el('h3', null, g.baslik), ul);
    $('#skillGrid').append(c);
  });

  P.projeler.forEach((p) => {
    const a = el('article', 'card project reveal');
    const st = el('div', 'stack');
    p.teknolojiler.forEach((t) => st.append(el('span', null, t)));
    a.append(el('span', 'kind', p.tur), el('h3', null, p.baslik), el('p', null, p.aciklama), st);
    if (p.video) {
      const v = el('button', 'vbtn', '▶ Tanıtım videosunu izle'); v.type = 'button';
      v.addEventListener('click', () => videoAc(p.baslik, p.video));
      if (/\.mp4$/i.test(p.video)) {
        const t = el('button', 'vthumb'); t.type = 'button';
        t.setAttribute('aria-label', `${p.baslik} tanıtım videosunu izle`);
        const im = el('img'); im.src = p.video.replace(/\.mp4$/i, '.jpg'); im.alt = ''; im.loading = 'lazy';
        t.append(im, el('span', null, '▶'));
        t.addEventListener('click', () => videoAc(p.baslik, p.video));
        a.prepend(t);
      }
      a.append(v);
    }
    if (p.kod || p.link) {
      const l = el('div', 'plinks');
      if (p.kod) { const x = el('a', null, 'Kod →'); x.href = p.kod; x.target = '_blank'; x.rel = 'noopener'; l.append(x); }
      if (p.link) { const x = el('a', null, 'Canlı →'); x.href = p.link; x.target = '_blank'; x.rel = 'noopener'; l.append(x); }
      a.append(l);
    }
    a.addEventListener('pointermove', (e) => {
      const r = a.getBoundingClientRect();
      a.style.setProperty('--mx', `${e.clientX - r.left}px`);
      a.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
    $('#projectGrid').append(a);
  });

  /* ---------- video penceresi (YouTube linki veya .mp4 dosyası) ---------- */
  let vidOnceki = null;
  function videoAc(baslik, kaynak) {
    const kutu = $('#vidFrame'); kutu.innerHTML = '';
    const yt = kaynak.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
    if (yt) {
      const f = el('iframe');
      f.src = `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0`;
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true;
      f.title = baslik; kutu.append(f);
    } else {
      const v = el('video'); v.src = kaynak; v.controls = true; v.autoplay = true; v.muted = true; v.playsInline = true; v.poster = kaynak.replace(/\.mp4$/i, '.jpg');
      kutu.append(v);
    }
    $('#vidTitle').textContent = baslik;
    vidOnceki = document.activeElement; $('#vid').hidden = false; $('#vidClose').focus();
  }
  function videoKapat() { $('#vid').hidden = true; $('#vidFrame').innerHTML = ''; if (vidOnceki) vidOnceki.focus({ preventScroll: true }); }
  $('#vidClose').addEventListener('click', videoKapat);
  $('#vid').addEventListener('click', (e) => { if (e.target.id === 'vid') videoKapat(); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('#vid').hidden) videoKapat(); });

  P.deneyim.forEach((d) => {
    const li = el('li', 'reveal');
    const h = el('h3', null, d.baslik + ' ');
    h.append(el('em', null, '· ' + d.yer));
    li.append(el('time', null, d.tarih), h, el('p', null, d.aciklama));
    $('#timeline').append(li);
  });

  const I = P.iletisim;
  const linkler = [
    ['E-POSTA', `mailto:${I.eposta}`, I.eposta],
    ['GITHUB', I.github, I.github.replace(/^https?:\/\/(www\.)?/, '')],
    ['LINKEDIN', I.linkedin, I.linkedin.replace(/^https?:\/\/(www\.)?/, '')],
  ];
  linkler.forEach(([k, href, txt]) => {
    if (!href) return;
    const li = el('li'); const a = el('a');
    a.href = href; if (!href.startsWith('mailto')) { a.target = '_blank'; a.rel = 'noopener'; }
    a.append(el('b', null, k), txt); li.append(a);
    $('#contactList').append(li);
  });
  $('#mailBtn').href = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(I.eposta)}&su=${encodeURIComponent('Merhaba ' + P.ad)}`;
  $('#copyBtn').addEventListener('click', async (e) => {
    const b = e.currentTarget;
    try { await navigator.clipboard.writeText(I.eposta); }
    catch (err) {
      const t = el('textarea'); t.value = I.eposta; document.body.append(t); t.select();
      document.execCommand('copy'); t.remove();
    }
    b.textContent = 'Kopyalandı ✓';
    setTimeout(() => { b.textContent = 'Adresi kopyala'; }, 1800);
  });
  $('#footer').textContent = `© ${new Date().getFullYear()} ${tamAd} · Ctrl+K ile komut paleti`;

  /* ---------- tema ---------- */
  const TEMALAR = {
    mor: ['#8b7cff', '139, 124, 255', '#38d9c8', '56, 217, 200'],
    yesil: ['#4ade80', '74, 222, 128', '#38bdf8', '56, 189, 248'],
    mavi: ['#5b9dff', '91, 157, 255', '#a78bfa', '167, 139, 250'],
    turuncu: ['#ffa94d', '255, 169, 77', '#ff6b8b', '255, 107, 139'],
  };
  let A = TEMALAR.mor[1], B = TEMALAR.mor[3];
  function temaUygula(ad, kaydet = true) {
    const t = TEMALAR[ad];
    if (!t) return false;
    root.style.setProperty('--accent', t[0]); root.style.setProperty('--accent-rgb', t[1]);
    root.style.setProperty('--accent-2', t[2]); root.style.setProperty('--accent-2-rgb', t[3]);
    A = t[1]; B = t[3];
    if (kaydet) { try { localStorage.setItem('tema', ad); } catch (e) { /* kapalı */ } }
    dispatchEvent(new Event('tema'));
    return true;
  }
  try { const k = localStorage.getItem('tema'); if (k) temaUygula(k, false); } catch (e) { /* yok */ }

  /* ---------- kaydırma, ışık ---------- */
  const bar = $('#progress');
  const yuzde = () => { const m = root.scrollHeight - root.clientHeight; return m > 0 ? root.scrollTop / m : 0; };
  addEventListener('scroll', () => { bar.style.transform = `scaleX(${yuzde()})`; }, { passive: true });
  const glow = $('#glow');
  const fare = { x: -9999, y: -9999 };
  addEventListener('pointermove', (e) => {
    fare.x = e.clientX; fare.y = e.clientY;
    if (!reduce) glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
  }, { passive: true });

  /* ---------- arka plan: sinir ağı ---------- */
  (() => {
    const cv = $('#net'), ctx = cv.getContext('2d');
    let W = 0, H = 0, dugum = [];
    const sinyal = [];
    function ayarla() {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      W = innerWidth; H = innerHeight;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.max(26, Math.min(90, Math.round(W * H / 18000)));
      dugum = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .3, vy: (Math.random() - .5) * .3 }));
    }
    ayarla();
    addEventListener('resize', () => { ayarla(); if (reduce) ciz(); });
    addEventListener('tema', () => { if (reduce) ciz(); });
    const MES = 140;
    function ciz() {
      ctx.clearRect(0, 0, W, H);
      if (!reduce) for (const d of dugum) {
        d.x += d.vx; d.y += d.vy;
        if (d.x < 0 || d.x > W) d.vx *= -1;
        if (d.y < 0 || d.y > H) d.vy *= -1;
        const dx = d.x - fare.x, dy = d.y - fare.y, m = Math.hypot(dx, dy);
        if (m < 120 && m > 0) { d.x += dx / m * .6; d.y += dy / m * .6; }
      }
      for (let i = 0; i < dugum.length; i++) for (let j = i + 1; j < dugum.length; j++) {
        const a = dugum[i], b = dugum[j], m = Math.hypot(a.x - b.x, a.y - b.y);
        if (m < MES) {
          ctx.strokeStyle = `rgba(${A}, ${(1 - m / MES) * .22})`; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          if (!reduce && sinyal.length < 12 && Math.random() < .0006) sinyal.push({ a, b, t: 0 });
        }
      }
      for (const d of dugum) { ctx.fillStyle = `rgba(${B}, .55)`; ctx.beginPath(); ctx.arc(d.x, d.y, 1.7, 0, 7); ctx.fill(); }
      for (let i = sinyal.length - 1; i >= 0; i--) {
        const s = sinyal[i]; s.t += .02;
        if (s.t >= 1) { sinyal.splice(i, 1); continue; }
        const x = s.a.x + (s.b.x - s.a.x) * s.t, y = s.a.y + (s.b.y - s.a.y) * s.t;
        ctx.fillStyle = `rgba(${B}, .9)`; ctx.shadowColor = `rgb(${B})`; ctx.shadowBlur = 10;
        ctx.beginPath(); ctx.arc(x, y, 2.4, 0, 7); ctx.fill(); ctx.shadowBlur = 0;
      }
    }
    if (reduce) ciz();
    else (function dongu() { if (!document.hidden) ciz(); requestAnimationFrame(dongu); })();
  })();

  /* ---------- yazan rol ---------- */
  (() => {
    const t = $('#typed');
    if (reduce) { t.textContent = P.roller[0]; return; }
    let i = 0, j = 0, sil = false;
    (function adim() {
      const s = P.roller[i];
      j += sil ? -1 : 1;
      t.textContent = s.slice(0, j);
      let bekle = sil ? 35 : 70;
      if (!sil && j === s.length) { sil = true; bekle = 1700; }
      else if (sil && j === 0) { sil = false; i = (i + 1) % P.roller.length; bekle = 300; }
      setTimeout(adim, bekle);
    })();
  })();

  /* ---------- görünme + sayaç ---------- */
  const io = new IntersectionObserver((ks) => ks.forEach((k) => {
    if (k.isIntersecting) { k.target.classList.add('show'); io.unobserve(k.target); }
  }), { threshold: .12 });
  document.querySelectorAll('.reveal').forEach((r) => io.observe(r));
  document.querySelectorAll('[data-count]').forEach((b) => {
    const hedef = +b.dataset.count;
    if (reduce) { b.textContent = hedef + '+'; return; }
    const t0 = performance.now() + 300;
    (function f(t) {
      const p = Math.min(1, Math.max(0, (t - t0) / 1400));
      b.textContent = Math.round(hedef * (1 - Math.pow(1 - p, 3))) + (p === 1 ? '+' : '');
      if (p < 1) requestAnimationFrame(f);
    })(t0);
  });

  /* ---------- hero: agent konsolu ---------- */
  (() => {
    const SENARYO = [
      { gorev: 'Gece nöbetindeki açık servis taleplerini ekibe ata',
        adim: [['araç', 'portal.list(durum="açık")', '14 talep'], ['model', 'sınıflandır: arıza / gaz / bakım / taşıma', '4 sınıf'], ['kural', 'yoğun bakım + alarm → P1', '2 acil'], ['araç', 'portal.assign(önizleme=True)', '14 kayıt'], ['kontrol', 'önizleme onaylandı, kayıtlar yazılıyor', 'ok'], ['sonuç', 'Atamalar tamam, nöbet teslim özeti hazır', '✓']] },
      { gorev: 'Servis kılavuzundan cihaz hata kodunu açıkla',
        adim: [['rag', 'embed(soru) → kılavuz arama', 'top-5'], ['rag', 'ilgili sayfaları sırala', '3 parça'], ['llm', 'adım adım çözüm yaz', '164 token'], ['eval', 'kaynağa sadakat kontrolü', '0.93'], ['sonuç', 'Çözüm + kılavuz sayfa no teknisyene gönderildi', '✓']] },
      { gorev: 'Deri lezyonu görüntüsünü sınıflandır ve kararı açıkla',
        adim: [['model', 'cnn.predict(görüntü)', 'olasılıklar'], ['xai', 'Grad-CAM ısı haritası', 'ok'], ['xai', 'LIME süper piksel açıklaması', 'ok'], ['araç', 'streamlit.render(rapor)', '1 sayfa'], ['sonuç', 'Tahmin + açıklama hekime sunuldu', '✓']] },
    ];
    const gorev = $('#agTask'), liste = $('#agSteps'), tok = $('#agTok'), sure = $('#agTime'), mal = $('#agCost');
    let s = 0;
    function oynat() {
      const sc = SENARYO[s]; s = (s + 1) % SENARYO.length;
      gorev.textContent = sc.gorev; liste.innerHTML = '';
      let toplamTok = 0, zaman = 0, i = 0;
      const sonraki = () => {
        if (i > 0) { const o = liste.lastChild; o.classList.remove('run'); o.classList.add('done'); o.querySelector('.s').textContent = '✓'; }
        if (i >= sc.adim.length) { setTimeout(oynat, 3200); return; }
        const [k, m, r] = sc.adim[i++];
        const li = el('li', k === 'sonuç' ? 'run final' : 'run');
        const ic = el('span'); ic.append(el('span', 'k', k + ' '), m);
        li.append(el('span', 's', '◌'), ic, el('span', 't', r));
        liste.append(li);
        const dt = 500 + Math.random() * 700; zaman += dt / 1000; toplamTok += Math.round(150 + Math.random() * 600);
        tok.textContent = toplamTok.toLocaleString('tr') + ' token';
        sure.textContent = zaman.toFixed(1) + ' sn';
        mal.textContent = '₺' + (toplamTok * 0.00012).toFixed(2).replace('.', ',');
        setTimeout(sonraki, reduce ? 50 : dt);
      };
      sonraki();
    }
    oynat();
  })();

  /* ---------- terminal ---------- */
  (() => {
    const out = $('#termOut'), inp = $('#termIn'), body = $('#termBody');
    const ps = `${kullanici}@portfolyo:~$`;
    $('#termPs').textContent = ps; $('#termTitle').textContent = `${kullanici}@portfolyo: ~`;
    const yaz = (t, c) => { out.append(el('div', c, t)); body.scrollTop = body.scrollHeight; };
    const gecmis = []; let gi = 0;
    const KOMUT = {
      help: () => 'Komutlar:\n  whoami      kısa tanıtım\n  hakkimda    detaylı bilgi\n  yetenekler  teknoloji listesi\n  projeler    proje listesi\n  deneyim     deneyim ve eğitim\n  iletisim    iletişim bilgileri\n  cv          CV bağlantısı\n  tema <ad>   mor | yesil | mavi | turuncu\n  git <bölüm> bölüme git (projects, demo, contact…)\n  date        tarih/saat\n  clear       ekranı temizle',
      whoami: () => `${tamAd} — ${P.unvan}\n${P.ozet}`,
      hakkimda: () => P.hakkimda.map((t) => t.replace(/<\/?strong>/g, '')).join('\n\n'),
      yetenekler: () => P.yetenekler.map((g) => `▸ ${g.baslik}\n    ${g.ogeler.join(' · ')}`).join('\n'),
      projeler: () => P.projeler.map((p, i) => `${String(i + 1).padStart(2, '0')}. [${p.tur}] ${p.baslik}\n    ${p.aciklama}`).join('\n'),
      deneyim: () => P.deneyim.map((d) => `${d.tarih}  ${d.baslik} @ ${d.yer}`).join('\n'),
      iletisim: () => `e-posta : ${I.eposta}\ngithub  : ${I.github}` + (I.linkedin ? `\nlinkedin: ${I.linkedin}` : ''),
      cv: () => I.cv ? `CV: ${new URL(I.cv, location.href).href}` : 'CV henüz eklenmedi. iletisim yaz.',
      date: () => new Date().toLocaleString('tr-TR'),
      tema: (a) => temaUygula(a) ? `Tema: ${a}` : 'Kullanım: tema mor | yesil | mavi | turuncu',
      git: (a) => { const h = document.getElementById(a); if (!h) return 'Bölümler: about, skills, projects, demo, experience, contact'; h.scrollIntoView(); return `→ #${a}`; },
      sudo: (a) => a === 'hire-me' ? 'İzin verildi ✓ — en kısa sürede görüşelim: ' + I.eposta : 'sudo: yetkiniz yok. (ipucu: sudo hire-me)',
      ls: () => 'hakkimda  yetenekler  projeler  deneyim  iletisim',
    };
    function calistir(satir) {
      yaz(`${ps} ${satir}`, 'c');
      const [k, ...arg] = satir.trim().split(/\s+/);
      if (!k) return;
      if (k === 'clear') { out.innerHTML = ''; return; }
      const f = KOMUT[k.toLocaleLowerCase('tr')];
      if (f) yaz(f(arg.join(' ')));
      else yaz(`komut bulunamadı: ${k}  (help yaz)`, 'e');
    }
    yaz(`${tamAd} portfolyosuna hoş geldin. Başlamak için help yaz.`, 'm');
    inp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { const v = inp.value; if (v.trim()) { gecmis.push(v); gi = gecmis.length; } calistir(v); inp.value = ''; }
      else if (e.key === 'ArrowUp') { if (gi > 0) inp.value = gecmis[--gi]; e.preventDefault(); }
      else if (e.key === 'ArrowDown') { inp.value = gi < gecmis.length - 1 ? gecmis[++gi] : ''; gi = Math.min(gi + 1, gecmis.length); e.preventDefault(); }
      else if (e.key === 'Tab') {
        const m = Object.keys(KOMUT).concat('clear').filter((x) => x.startsWith(inp.value));
        if (m.length === 1) inp.value = m[0] + ' ';
        e.preventDefault();
      }
    });
    body.addEventListener('click', () => inp.focus({ preventScroll: true }));
  })();

  /* ---------- komut paleti ---------- */
  (() => {
    const pal = $('#palette'), inp = $('#palIn'), ul = $('#palList');
    const git = (id) => () => document.getElementById(id).scrollIntoView();
    const ISLER = [
      ['Hakkımda', 'bölüm', git('about')], ['Yetenekler', 'bölüm', git('skills')], ['Projeler', 'bölüm', git('projects')],
      ['Canlı demolar', 'bölüm', git('demo')], ['Deneyim', 'bölüm', git('experience')], ['Terminal', 'bölüm', git('terminal')], ['İletişim', 'bölüm', git('contact')],
      ['E-posta adresini kopyala', 'eylem', () => navigator.clipboard && navigator.clipboard.writeText(I.eposta)],
      ['GitHub profilini aç', 'bağlantı', () => open(I.github, '_blank', 'noopener')],
      ...(I.linkedin ? [['LinkedIn profilini aç', 'bağlantı', () => open(I.linkedin, '_blank', 'noopener')]] : []),
      ...Object.keys(TEMALAR).map((t) => [`Tema: ${t}`, 'tema', () => temaUygula(t)]),
    ];
    let filtre = ISLER, sec = 0, onceki = null;
    function goster() {
      const q = inp.value.toLocaleLowerCase('tr');
      filtre = ISLER.filter((x) => x[0].toLocaleLowerCase('tr').includes(q));
      sec = Math.min(sec, Math.max(0, filtre.length - 1));
      ul.innerHTML = '';
      filtre.forEach((x, i) => {
        const li = el('li', null, x[0]); li.append(el('small', null, x[1]));
        li.setAttribute('role', 'option'); li.setAttribute('aria-selected', String(i === sec));
        li.addEventListener('click', () => { kapat(); x[2](); });
        ul.append(li);
      });
    }
    function ac() { onceki = document.activeElement; pal.hidden = false; inp.value = ''; sec = 0; goster(); inp.focus(); }
    function kapat() { pal.hidden = true; if (onceki) onceki.focus({ preventScroll: true }); }
    $('#palBtn').addEventListener('click', ac);
    addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); pal.hidden ? ac() : kapat(); }
      else if (!pal.hidden && e.key === 'Escape') kapat();
    });
    inp.addEventListener('input', () => { sec = 0; goster(); });
    inp.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { sec = (sec + 1) % Math.max(1, filtre.length); goster(); e.preventDefault(); }
      else if (e.key === 'ArrowUp') { sec = (sec - 1 + filtre.length) % Math.max(1, filtre.length); goster(); e.preventDefault(); }
      else if (e.key === 'Enter' && filtre[sec]) { kapat(); filtre[sec][2](); }
    });
    pal.addEventListener('click', (e) => { if (e.target === pal) kapat(); });
  })();
})();
