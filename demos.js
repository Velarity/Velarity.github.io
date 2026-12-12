(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;
  const $ = (s) => document.querySelector(s);
  const css = (n) => getComputedStyle(root).getPropertyValue(n).trim();
  let A = css('--accent-rgb'), B = css('--accent-2-rgb');
  addEventListener('tema', () => { A = css('--accent-rgb'); B = css('--accent-2-rgb'); nnCizIstek && nnCizIstek(); });
  const el = (tag, cls, txt) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  };
  let nnCizIstek = null;

  /* ---------- sekmeler ---------- */
  const sekmeler = [...document.querySelectorAll('.tab')];
  const paneller = [...document.querySelectorAll('.demo .panel')];
  let aktif = 0, gorunur = false;
  function sec(i, odak) {
    aktif = i;
    sekmeler.forEach((t, n) => {
      t.setAttribute('aria-selected', String(n === i));
      t.tabIndex = n === i ? 0 : -1;
      paneller[n].hidden = n !== i;
    });
    if (odak) sekmeler[i].focus();
    dispatchEvent(new Event('demosec'));
  }
  sekmeler.forEach((t, i) => {
    t.tabIndex = i === 0 ? 0 : -1;
    t.addEventListener('click', () => sec(i));
    t.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { sec((i + 1) % sekmeler.length, true); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { sec((i + sekmeler.length - 1) % sekmeler.length, true); e.preventDefault(); }
    });
  });
  new IntersectionObserver((k) => { gorunur = k[0].isIntersecting; }).observe($('#demo'));

  /* =====================================================================
     ORTAK MODEL: çok terimli naive Bayes metin sınıflandırıcı
     ===================================================================== */
  const SINIF = { ariza: 'Arıza / onarım', gaz: 'Medikal gaz', bakim: 'Bakım / kalibrasyon', tasima: 'Taşıma / kurulum' };
  const VERI = {
    ariza: ['hasta başı monitörü spo2 ölçmüyor', 'hasta yatağının motoru arızalı yukarı kalkmıyor', 'cihaz açılmıyor güç kablosu arızalı', 'infüzyon pompası sürekli alarm veriyor', 'ventilatör ekranı dondu çalışmıyor', 'ekg kablosu parçalanmış ölçüm alınamıyor', 'defibrilatör şarj olmuyor', 'diyaliz cihazı hata kodu veriyor', 'monitör ekranı kapandı görüntü yok', 'yatak frenleri tutmuyor', 'tansiyon aleti yanlış ölçüyor', 'aspiratör çekmiyor arızalı', 'cihazdan yanık kokusu geliyor', 'termometre çalışmıyor pil değişti yine açılmıyor'],
    gaz: ['oksijen tüpü bitti değişim yapılması gerekiyor', 'boş oksijen tüpünün dolusu ile değiştirilmesi', '5 litrelik oksijen tüpü boş', 'flowmetre sızdırıyor oksijen kaçağı var', 'tüpün duvara sabitlenmesi gerekiyor', 'vakum çalışmıyor medikal gaz prizi', 'oksijen basıncı düşük', 'transfer için dolu oksijen tüpü lazım', 'medikal hava çıkışı çalışmıyor', 'tüp regülatörü bozuk', 'oksijen tüpü servise gönderilecek dolu tüp istiyoruz', 'azot protoksit tüpü bitti'],
    bakim: ['periyodik bakım zamanı geldi', 'cihazın kalibrasyonu yapılmalı', 'kalibrasyon etiketi süresi dolmuş', 'diyaliz su sistemi kontrol formu doldurulacak', 'yıllık bakım planına göre test yapılacak', 'elektriksel güvenlik testi yapılması', 'ventilatör önleyici bakım', 'filtre değişimi bakım zamanı', 'kalibrasyon sertifikası istiyoruz', 'cihazların genel kontrolü yapılsın', 'ro sistemi filtre kontrolü', 'tuz tankına tuz eklenmesi gerekiyor'],
    tasima: ['diyaliz cihazı başka odaya taşınacak', 'cihazın yeni servise kurulması', 'yatak başka kata götürülecek', 'yeni gelen monitörün kurulumu yapılsın', 'cihaz ve su sisteminin istenilen yere taşınması', 'demo cihaz teslim alınacak', 'ameliyathaneye cihaz transferi', 'yoğun bakıma ek yatak kurulumu', 'cihaz depoya kaldırılacak', 'servis değişikliği nedeniyle cihazların taşınması', 'hasta karyolası montajı yapılsın', 'yeni oda için cihaz yerleşimi'],
  };
  const DUR = new Set('ve ile bir bu şu da de mi mı mu mü için ama çok daha en gibi olarak ben biz siz o ne var yok merhaba lütfen rica teşekkürler iyi günler sayın acaba talep rica olunur gerekiyor gerekli yapılsın yapılması alanındaki alanında olan bulunan'.split(' '));
  const tokenle = (s) => s.toLocaleLowerCase('tr').replace(/[^a-zçğıöşü0-9\s]/g, ' ').split(/\s+/)
    .filter((w) => w.length > 1 && !DUR.has(w) && !/^\d+$/.test(w)).map((w) => (w.length > 5 ? w.slice(0, 5) : w));

  const model = {
    ornek: [],
    egit() {
      this.say = {}; this.top = {}; this.dok = {}; this.sozluk = new Set();
      for (const c in SINIF) { this.say[c] = {}; this.top[c] = 0; this.dok[c] = 0; }
      for (const [m, c] of this.ornek) {
        this.dok[c]++;
        for (const w of tokenle(m)) { this.say[c][w] = (this.say[c][w] || 0) + 1; this.top[c]++; this.sozluk.add(w); }
      }
    },
    sifirla() { this.ornek = []; for (const c in VERI) VERI[c].forEach((m) => this.ornek.push([m, c])); this.egit(); },
    ekle(m, c) { this.ornek.push([m, c]); this.egit(); },
    logp(w, c) { return Math.log(((this.say[c][w] || 0) + 1) / (this.top[c] + this.sozluk.size)); },
    tahmin(metin) {
      const t = tokenle(metin), bilinen = t.filter((w) => this.sozluk.has(w));
      const N = this.ornek.length, skor = {};
      for (const c in SINIF) skor[c] = Math.log(this.dok[c] / N) + bilinen.reduce((s, w) => s + this.logp(w, c), 0);
      // sıcaklık: kısa metinlerde aşırı emin olmasın
      const T = 1 + bilinen.length * .25, mx = Math.max(...Object.values(skor));
      let z = 0; const p = {};
      for (const c in skor) { p[c] = Math.exp((skor[c] - mx) / T); z += p[c]; }
      for (const c in p) p[c] /= z;
      const sirali = Object.keys(p).sort((a, b) => p[b] - p[a]);
      const en = sirali[0];
      const neden = [...new Set(bilinen)].map((w) => {
        const digerleri = Object.keys(SINIF).filter((c) => c !== en);
        return [w, this.logp(w, en) - digerleri.reduce((s, c) => s + this.logp(w, c), 0) / digerleri.length];
      }).filter((x) => x[1] > .3).sort((a, b) => b[1] - a[1]).slice(0, 4).map((x) => x[0]);
      return { p, en, sirali, kelime: t.length, bilinen: bilinen.length, neden };
    },
  };
  model.sifirla();

  /* =====================================================================
     1) OTOMASYON AKIŞI
     ===================================================================== */
  (() => {
    const ORNEK = [
      ['Arıza (acil)', 'Talep 1048213: K.02.Y1.105 yoğun bakım alanındaki hasta başı monitörü SpO2 ölçmüyor, alarm veriyor. Acil bakılması rica olunur.'],
      ['Medikal gaz', 'Talep 1048377: S.04.T3.210 servisinde 2 adet 5 litrelik oksijen tüpü boş, dolu tüp ile değişimi yapılsın.'],
      ['Bakım', 'Hemodiyaliz ünitesindeki cihazların kalibrasyon etiketi süresi dolmuş, periyodik bakım ve kalibrasyon yapılması gerekiyor.'],
      ['Taşıma', 'Talep 1048402: diyaliz cihazı ve su sisteminin D.01.T2.118 odasına taşınıp kurulması gerekiyor.'],
      ['Belirsiz', 'Merhaba, dün konuştuğumuz konu hakkında bilgi verebilir misiniz?'],
    ];
    const inp = $('#flowIn'), log = $('#flowLog'), stat = $('#flowStat'), kutu = $('#flowNodes'), btn = $('#flowRun');
    ORNEK.forEach(([ad, m], i) => {
      const b = el('button', null, ad); b.type = 'button';
      b.addEventListener('click', () => { inp.value = m; calistir(); });
      $('#flowSamples').append(b);
      if (i === 0) inp.value = m;
    });
    const DUGUM = [['Tetikleyici', 'talep geldi'], ['Ön işleme', ''], ['Sınıflandırma', ''], ['Bilgi çıkarımı', ''], ['Karar', ''], ['Aksiyon', '']];
    const dugumler = DUGUM.map(([b, s]) => { const d = el('div', 'node'); d.append(el('b', null, b), el('small', null, s)); kutu.append(d); return d; });

    const CIHAZ = ['monitör', 'ventilatör', 'defibrilatör', 'infüzyon pompası', 'diyaliz cihazı', 'yatak', 'karyola', 'aspiratör', 'flowmetre', 'oksijen tüpü', 'su sistemi'];
    const cikar = (m) => {
      const r = {}, k = m.toLocaleLowerCase('tr');
      const no = m.match(/\b(\d{7})\b/); if (no) r.talep_no = no[1];
      const mahal = m.match(/\b([A-Z]\.\d{2}\.[A-Z]\d\.\d{3})\b/); if (mahal) r.mahal = mahal[1];
      const cihaz = CIHAZ.filter((c) => k.includes(c)); if (cihaz.length) r.cihaz = cihaz;
      const adet = m.match(/(\d+)\s*adet/i); if (adet) r.adet = +adet[1];
      const litre = m.match(/(\d+)\s*(?:lt|litre)/i); if (litre) r.litre = +litre[1];
      if (/yoğun bakım|ameliyathane|acil|alarm/i.test(m)) r.oncelik = 'yüksek';
      return r;
    };
    const karar = (c, g, v) => {
      if (g < .45) return { k: 'Güven düşük → insan onayı', a: 'Sorumlu mühendise yönlendir', insan: true };
      if (c === 'ariza') return v.oncelik
        ? { k: 'Kritik alan / alarm → öncelik P1', a: 'Nöbetçi teknisyene ata + bildirim' }
        : { k: 'Normal öncelik', a: 'İş emri aç + teknisyene ata' };
      if (c === 'gaz') return { k: `${v.adet || 1} tüp değişimi`, a: 'Tüp değişim görevi + teslim formu' };
      if (c === 'bakim') return { k: 'Planlı iş', a: 'Bakım planına ekle + kalibrasyon formu' };
      return { k: v.mahal ? `Hedef mahal ${v.mahal}` : 'Hedef mahal eksik → talep sahibine sor', a: 'Taşıma görevi + teslim tutanağı' };
    };

    let calisiyor = false;
    const bekle = (ms) => new Promise((r) => setTimeout(r, reduce ? 0 : ms));
    const satir = (t, c) => { const s = el('span', c, t + '\n'); log.append(s); log.scrollTop = log.scrollHeight; };
    async function calistir() {
      if (calisiyor) return;
      const m = inp.value.trim();
      if (!m) { inp.focus(); return; }
      calisiyor = true; btn.disabled = true; log.textContent = '';
      dugumler.forEach((d, i) => { d.className = 'node'; d.querySelector('small').textContent = i === 0 ? 'talep geldi' : ''; });
      const t0 = performance.now();
      const adim = async (i, kucuk, ...loglar) => {
        dugumler[i].classList.add('run'); await bekle(450);
        dugumler[i].classList.remove('run'); dugumler[i].classList.add('done');
        dugumler[i].querySelector('small').textContent = kucuk;
        loglar.forEach(([t, c]) => satir(t, c));
      };
      await adim(0, 'talep geldi', [`[tetikleyici] yeni talep (${m.length} karakter)`]);
      const tk = tokenle(m);
      await adim(1, `${tk.length} token`, [`[ön işleme] küçük harf, noktalama, kök: ${tk.slice(0, 8).join(' ')}${tk.length > 8 ? ' …' : ''}`]);
      const r = model.tahmin(m), g = r.p[r.en];
      await adim(2, `${SINIF[r.en]} %${Math.round(g * 100)}`,
        [`[model] ${r.sirali.map((c) => `${c}=${r.p[c].toFixed(2)}`).join('  ')}`, 'a'],
        [`[model] belirleyici kelimeler: ${r.neden.join(', ') || '—'}`]);
      const v = cikar(m), alan = Object.keys(v);
      await adim(3, alan.length ? `${alan.length} alan` : 'alan yok', [`[çıkarım] ${JSON.stringify(v)}`, 'a']);
      const k = karar(r.en, g, v);
      await adim(4, k.insan ? 'insan onayı' : 'kural', [`[karar] ${k.k}`, k.insan ? 'w' : '']);
      if (k.insan) dugumler[4].classList.add('human');
      await adim(5, k.a, [`[aksiyon] → ${k.a}`, 'ok']);
      if (k.insan) dugumler[5].classList.add('human');
      const ms = Math.round(performance.now() - t0);
      satir(`✓ tamamlandı. Portalda elle ~3 dk süren atama, otomatik akışta ${(ms / 1000).toFixed(1)} sn (animasyon dahil).`, 'ok');
      stat.textContent = `${SINIF[r.en]} · güven %${Math.round(g * 100)}`;
      calisiyor = false; btn.disabled = false;
    }
    btn.addEventListener('click', calistir);
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) calistir(); });
    satir('Hazır. ▶ Akışı çalıştır\'a bas veya bir örnek seç.', 'a');
  })();

  /* =====================================================================
     2) METİN SINIFLANDIRICI (canlı öğrenme)
     ===================================================================== */
  (() => {
    const inp = $('#nbIn'), bars = $('#nbBars'), why = $('#nbWhy'), sel = $('#nbLabel'), info = $('#nbInfo');
    const satirlar = {};
    for (const c in SINIF) {
      const b = el('div', 'bar'), tr = el('div', 'track'), f = el('div', 'fill');
      tr.append(f); b.append(el('b', null, SINIF[c]), tr, el('span', null, '0%'));
      bars.append(b); satirlar[c] = { b, f, s: b.lastChild };
      const o = el('option', null, SINIF[c]); o.value = c; sel.append(o);
    }
    function guncelle() {
      const r = model.tahmin(inp.value);
      for (const c in SINIF) {
        const v = r.p[c];
        satirlar[c].f.style.width = (v * 100).toFixed(1) + '%';
        satirlar[c].s.textContent = Math.round(v * 100) + '%';
        satirlar[c].b.classList.toggle('top', c === r.en);
      }
      why.innerHTML = '';
      if (!r.bilinen) why.textContent = 'Model bu kelimeleri hiç görmedi: tahmin rastgele. Doğru sınıfı seçip öğret!';
      else {
        why.append('Karar için en etkili kelimeler (kök): ');
        (r.neden.length ? r.neden : ['—']).forEach((w) => why.append(el('code', null, w)));
      }
      sel.value = r.en;
      info.textContent = `${model.ornek.length} örnek · ${model.sozluk.size} kelime`;
    }
    inp.addEventListener('input', guncelle);
    $('#nbTeach').addEventListener('click', () => {
      if (!inp.value.trim()) return;
      model.ekle(inp.value, sel.value);
      const c = sel.value; guncelle(); sel.value = c;
      info.textContent = `✓ öğrenildi → ${SINIF[c]} · ${model.ornek.length} örnek`;
    });
    $('#nbReset').addEventListener('click', () => { model.sifirla(); guncelle(); });
    guncelle();
  })();

  /* =====================================================================
     3) SİNİR AĞI: 2 → h → h → 1, tanh + sigmoid, SGD
     ===================================================================== */
  (() => {
    const cv = $('#nnCv'), ctx = cv.getContext('2d');
    const lc = $('#nnLossCv'), lctx = lc.getContext('2d');
    const GW = 72, GH = 45;
    const izgara = document.createElement('canvas'); izgara.width = GW; izgara.height = GH;
    const gctx = izgara.getContext('2d'), img = gctx.createImageData(GW, GH);
    let W = 0, H = 0, LW = 0, LH = 0;
    let veri = [], ag, epoch = 0, kayiplar = [], durdu = false, ds = 'daire';
    let lr = +$('#nnLr').value, h = +$('#nnH').value;

    const rnd = () => Math.random() * 2 - 1;
    const gauss = () => { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
    const URET = {
      daire: () => Array.from({ length: 220 }, () => {
        const ic = Math.random() < .5, r = ic ? Math.random() * .45 : .65 + Math.random() * .3, a = Math.random() * 7;
        return [Math.cos(a) * r, Math.sin(a) * r * .95, ic ? 1 : 0];
      }),
      xor: () => Array.from({ length: 220 }, () => {
        const x = rnd(), y = rnd(), p = 0.1;
        const xx = x + Math.sign(x) * p, yy = y + Math.sign(y) * p;
        return [Math.max(-1, Math.min(1, xx)) * .9, Math.max(-1, Math.min(1, yy)) * .9, x * y > 0 ? 1 : 0];
      }),
      spiral: () => {
        const o = [];
        for (let k = 0; k < 2; k++) for (let i = 0; i < 110; i++) {
          const r = i / 110 * .9, t = 1.75 * i / 110 * 2 * Math.PI + k * Math.PI;
          o.push([r * Math.sin(t) + gauss() * .03, r * Math.cos(t) + gauss() * .03, k]);
        }
        return o;
      },
    };
    function agKur() {
      const kat = [2, h, h, 1];
      ag = kat.slice(1).map((n, i) => {
        const m = kat[i], s = Math.sqrt(1 / m);
        return { W: Array.from({ length: n }, () => Array.from({ length: m }, () => gauss() * s)), b: new Array(n).fill(0) };
      });
      epoch = 0; kayiplar = [];
    }
    function ileri(x) {
      const akt = [x];
      ag.forEach((L, li) => {
        const g = akt[akt.length - 1], son = li === ag.length - 1;
        akt.push(L.W.map((w, j) => {
          let z = L.b[j]; for (let k = 0; k < g.length; k++) z += w[k] * g[k];
          return son ? 1 / (1 + Math.exp(-z)) : Math.tanh(z);
        }));
      });
      return akt;
    }
    function ogren(x, y) {
      const akt = ileri(x);
      let d = [akt[akt.length - 1][0] - y]; // BCE + sigmoid türevi
      for (let li = ag.length - 1; li >= 0; li--) {
        const L = ag[li], g = akt[li], yeni = new Array(g.length).fill(0);
        for (let j = 0; j < L.W.length; j++) {
          for (let k = 0; k < g.length; k++) { yeni[k] += L.W[j][k] * d[j]; L.W[j][k] -= lr * d[j] * g[k]; }
          L.b[j] -= lr * d[j];
        }
        if (li > 0) d = yeni.map((v, k) => v * (1 - g[k] * g[k]));
      }
    }
    function adimEpoch() {
      for (let i = veri.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [veri[i], veri[j]] = [veri[j], veri[i]]; }
      for (const [x, y, c] of veri) ogren([x, y], c);
      epoch++;
      let L = 0, dogru = 0;
      for (const [x, y, c] of veri) {
        const p = Math.min(1 - 1e-7, Math.max(1e-7, ileri([x, y])[ag.length][0]));
        L -= c * Math.log(p) + (1 - c) * Math.log(1 - p);
        if ((p > .5) === (c === 1)) dogru++;
      }
      kayiplar.push(L / veri.length); if (kayiplar.length > 300) kayiplar.shift();
      $('#nnEp').textContent = epoch;
      $('#nnLoss').textContent = (L / veri.length).toFixed(3);
      $('#nnAcc').textContent = '%' + Math.round(dogru / veri.length * 100);
    }
    const oran = () => W / H;
    const ekran = (x, y) => [(x / oran() + 1) / 2 * W, (1 - (y + 1) / 2) * H];
    function ciz() {
      if (!W) return;
      const a = A.split(',').map(Number), b = B.split(',').map(Number);
      for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) {
        const x = ((i + .5) / GW * 2 - 1) * oran(), y = 1 - (j + .5) / GH * 2;
        const p = ileri([x, y])[ag.length][0], g = Math.abs(p - .5) * 2, o = (j * GW + i) * 4;
        const c = p > .5 ? b : a;
        img.data[o] = c[0]; img.data[o + 1] = c[1]; img.data[o + 2] = c[2]; img.data[o + 3] = 25 + g * 85;
      }
      gctx.putImageData(img, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.imageSmoothingEnabled = true; ctx.drawImage(izgara, 0, 0, W, H);
      for (const [x, y, c] of veri) {
        const [px, py] = ekran(x, y);
        ctx.beginPath(); ctx.arc(px, py, 3.6, 0, 7);
        ctx.fillStyle = `rgb(${c ? B : A})`; ctx.fill();
        ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.stroke();
      }
      // kayıp grafiği
      lctx.clearRect(0, 0, LW, LH);
      if (kayiplar.length > 1) {
        const mx = Math.max(...kayiplar, .01);
        lctx.beginPath();
        kayiplar.forEach((v, i) => { const x = i / (kayiplar.length - 1) * LW, y = LH - 6 - v / mx * (LH - 12); i ? lctx.lineTo(x, y) : lctx.moveTo(x, y); });
        lctx.strokeStyle = `rgb(${B})`; lctx.lineWidth = 2; lctx.stroke();
      }
    }
    nnCizIstek = ciz;
    function ayarla() {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      W = cv.clientWidth; H = cv.clientHeight; LW = lc.clientWidth; LH = lc.clientHeight;
      if (!W) return;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lc.width = LW * dpr; lc.height = LH * dpr; lctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ciz();
    }
    function yukle(ad) {
      ds = ad; veri = URET[ad]().map(([x, y, c]) => [x * 1.45, y, c]);
      agKur(); ciz();
      document.querySelectorAll('[data-ds]').forEach((b) => b.classList.toggle('on', b.dataset.ds === ad));
    }
    document.querySelectorAll('[data-ds]').forEach((b) => b.addEventListener('click', () => yukle(b.dataset.ds)));
    $('#nnLr').addEventListener('input', (e) => { lr = +e.target.value; });
    $('#nnH').addEventListener('input', (e) => { h = +e.target.value; agKur(); ciz(); });
    $('#nnReset').addEventListener('click', () => yukle(ds));
    $('#nnPause').addEventListener('click', (e) => { durdu = !durdu; e.target.textContent = durdu ? 'Devam' : 'Duraklat'; });
    cv.addEventListener('pointerdown', (e) => {
      const r = cv.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width * 2 - 1) * oran(), y = 1 - (e.clientY - r.top) / r.height * 2;
      veri.push([x, y, e.shiftKey ? 0 : 1]); ciz();
    });
    addEventListener('resize', ayarla);
    addEventListener('demosec', ayarla);
    yukle('daire'); ayarla();
    (function dongu() {
      if (!durdu && gorunur && aktif === 2 && !document.hidden) {
        const n = reduce ? 1 : Math.max(1, Math.round(240 / veri.length));
        for (let i = 0; i < n; i++) adimEpoch();
        ciz();
      }
      setTimeout(() => requestAnimationFrame(dongu), reduce ? 250 : 0);
    })();
  })();
})();
