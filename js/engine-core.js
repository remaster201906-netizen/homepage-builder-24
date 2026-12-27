/* =====================================================================
 *  SITEGEN Engine — Core (helpers · data adapter · sections · CSS · runtime)
 *  100% 데이터 바인딩(특정 회사 하드코딩 없음).
 * ===================================================================== */
(function () {
  'use strict';

  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var SANS = "'Pretendard Variable',Pretendard,-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif";
  var SERIF = "'Noto Serif KR','Nanum Myeongjo','Batang',Georgia,serif";
  var MONO = "ui-monospace,'SFMono-Regular',Menlo,Consolas,'Liberation Mono',monospace";
  var FONTS =
    '<link rel="preconnect" href="https://fonts.googleapis.com">' +
    '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>' +
    '<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">' +
    '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@300;400;600;900&family=Noto+Sans+KR:wght@400;500;700;900&family=IBM+Plex+Mono:wght@400;500;700&display=swap">';

  /* ---------------------------------------------------------------- color */
  function hex2rgb(h) {
    h = String(h || '#f97316').replace('#', '');
    if (h.length === 3) h = h.split('').map(function (c) { return c + c; }).join('');
    var n = parseInt(h, 16);
    if (isNaN(n)) n = 0;
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function rgb2hex(r, g, b) {
    return '#' + [r, g, b].map(function (v) { return Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0'); }).join('');
  }
  function mix(a, b, t) {
    var A = hex2rgb(a), B = hex2rgb(b);
    return rgb2hex(A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t);
  }
  function lum(h) {
    var v = hex2rgb(h).map(function (x) { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); });
    return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
  }
  function onColor(h) { return lum(h) > 0.42 ? '#111111' : '#ffffff'; }
  function hue(h, deg) {
    var rgb = hex2rgb(h).map(function (v) { return v / 255; });
    var r = rgb[0], g = rgb[1], b = rgb[2];
    var mx = Math.max(r, g, b), mn = Math.min(r, g, b), H = 0, S = 0, L = (mx + mn) / 2;
    if (mx !== mn) {
      var dd = mx - mn;
      S = L > 0.5 ? dd / (2 - mx - mn) : dd / (mx + mn);
      H = mx === r ? (g - b) / dd + (g < b ? 6 : 0) : mx === g ? (b - r) / dd + 2 : (r - g) / dd + 4;
      H /= 6;
    }
    H = (H + deg / 360) % 1; if (H < 0) H += 1;
    var ff = function (p, q, t) { if (t < 0) t += 1; if (t > 1) t -= 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < 1 / 2 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; };
    if (!S) return rgb2hex(L * 255, L * 255, L * 255);
    var q = L < 0.5 ? L * (1 + S) : L + S - L * S, p = 2 * L - q;
    return rgb2hex(ff(p, q, H + 1 / 3) * 255, ff(p, q, H) * 255, ff(p, q, H - 1 / 3) * 255);
  }
  function isHex(s) { return /^#[0-9a-fA-F]{6}$/.test(String(s || '').trim()); }

  /* ---------------------------------------------------------------- text */
  var hasJong = function (ch) {
    var c = ch.charCodeAt(0);
    if (c < 0xac00 || c > 0xd7a3) return null;
    return (c - 0xac00) % 28 > 0;
  };
  // josa('다지건설','을/를') -> '을'  (한글이 아니면 '')
  function josa(word, pair) {
    var w = String(word || '').trim();
    if (!w) return '';
    var j = hasJong(w.charAt(w.length - 1));
    if (j === null) return '';
    var parts = pair.split('/');
    return j ? parts[0] : parts[1] || parts[0];
  }
  function withJosa(word, pair) { return String(word || '') + josa(word, pair); }
  function clip(s, n) {
    s = String(s == null ? '' : s).replace(/\s+/g, ' ').trim();
    if (s.length <= n) return s;
    var cut = s.slice(0, n - 1);
    var sp = cut.lastIndexOf(' ');
    if (sp > n * 0.55) cut = cut.slice(0, sp);
    return cut.replace(/[.,·\-–—:;]+$/, '') + '…';
  }
  function firstSent(s) {
    s = String(s || '').trim();
    var m = s.match(/^.+?[.!?。](?=\s|$)/);
    return m ? m[0].trim() : s;
  }
  function pad2(n) { return String(n).padStart(2, '0'); }
  function words(s) { return String(s || '').trim().split(/\s+/).filter(Boolean); }
  // "좁은 현장도, 아파트 공용부 보수도 한 번에." -> {a:'좁은 현장도,', b:'아파트 공용부 보수도 한 번에.'}
  function headParts(text) {
    var t = String(text || '').trim();
    var m = t.match(/^(.+?[,·])\s*(.+)$/);
    if (m && m[2]) return { a: m[1], b: m[2] };
    var w = words(t);
    if (w.length >= 4) {
      var k = Math.ceil(w.length / 2);
      return { a: w.slice(0, k).join(' '), b: w.slice(k).join(' ') };
    }
    return { a: t, b: '' };
  }
  function isLatin(s) { return /^[A-Za-z0-9 .\-_&]+$/.test(String(s || '').trim()); }

  /* ---------------------------------------------------------------- normalize (company.schema.json 호환 + 확장) */
  var CH_DEF = [
    ['website_domain', '웹사이트'], ['instagram', '인스타그램'], ['naver_blog', '네이버 블로그'],
    ['google_blogger', '블로그'], ['youtube', '유튜브'], ['kakao_channel', '카카오톡 채널'], ['aptville_or_directory', '기업 프로필']
  ];
  function splitPipe(s) {
    var i = String(s).indexOf('|');
    return i < 0 ? { title: String(s).trim(), desc: '' } : { title: String(s).slice(0, i).trim(), desc: String(s).slice(i + 1).trim() };
  }
  function normalize(p) {
    p = p || {};
    var meta = p.meta || {}, brand = p.brand || {}, contact = p.contact || {}, assets = p.assets || {},
      tp = p.theme_preference || {}, ch = p.channels || {}, labs = p.labels || {};

    var gallery = (assets.gallery || []).map(function (x) {
      if (typeof x === 'string') return { src: x, caption: '', region: '' };
      return { src: x.path || x.src || '', caption: x.caption || '', region: x.region || '' };
    }).filter(function (x) { return !!x.src; });

    var services = (p.services || []).map(function (s, i) {
      return {
        id: s.id || ('s' + i),
        title: String(s.title || '').trim(),
        desc: String(s.short_desc != null ? s.short_desc : (s.desc || '')).trim(),
        bullets: Array.isArray(s.bullets) ? s.bullets.map(String).map(function (b) { return b.trim(); }).filter(Boolean) : [],
        hi: !!s.highlight
      };
    }).filter(function (s) { return !!s.title; });

    var trust = (p.trust_points || []).map(function (t) {
      if (typeof t === 'string') return { label: '', value: t };
      return { label: String(t.label || '').trim(), value: String(t.value || '').trim() };
    }).filter(function (t) { return t.value || t.label; });

    var faq = (p.faq || []).map(function (f) { return { q: String(f.q || '').trim(), a: String(f.a || '').trim() }; }).filter(function (f) { return !!f.q; });

    var process = (p.process || []).map(function (x) {
      if (typeof x === 'string') { var o = splitPipe(x); return { title: o.title, desc: o.desc }; }
      return { title: String(x.title || x.t || '').trim(), desc: String(x.desc || x.d || '').trim() };
    }).filter(function (x) { return !!x.title; });

    var regions = (p.regions || []).map(function (x) { return String(x).trim(); }).filter(Boolean);
    var cta = brand.cta_primary || {};
    var phone = String(contact.phone_main || '').trim();
    var ctaVal = String(cta.value || '').trim();
    var ctaLabel = String(cta.label || '').trim() || (phone ? '전화 문의' : '문의하기');
    var ctaHref = '#contact';
    var type = cta.action_type || '';
    if (type === 'tel' || (!type && /^[\d\s\-+()]{7,}$/.test(ctaVal || phone))) ctaHref = 'tel:' + String(ctaVal || phone).replace(/[^0-9+]/g, '');
    else if (/^[^@\s]+@[^@\s]+$/.test(ctaVal)) ctaHref = 'mailto:' + ctaVal;
    else if (/^(https?:\/\/|mailto:|tel:)/.test(ctaVal)) ctaHref = ctaVal;

    var channels = CH_DEF.filter(function (d) { return ch[d[0]]; }).map(function (d) {
      var u = String(ch[d[0]]).trim();
      return { label: d[1], url: /^(https?:|mailto:|tel:)/.test(u) ? u : 'https://' + u };
    });

    var heroSrc = String(assets.hero_image_path || assets.hero || '').trim();
    var photoSeen = {}, photoList = [];
    var addPhoto = function (src, extra) {
      if (!src || photoSeen[src]) return; photoSeen[src] = 1;
      photoList.push(Object.assign({ src: src, caption: '', region: '' }, extra || {}));
    };
    addPhoto(heroSrc, { hero: true, caption: (gallery[0] && gallery[0].caption) || '', region: (gallery[0] && gallery[0].region) || '' });
    gallery.forEach(function (g) { addPhoto(g.src, { caption: g.caption, region: g.region }); });

    var works = gallery.length ? gallery.slice() : (heroSrc ? [{ src: heroSrc, caption: '', region: '' }] : []);
    var heroPhoto = heroSrc || (gallery[0] && gallery[0].src) || '';

    var name = String(meta.name || '').trim() || '우리 회사';
    var short = String(meta.brand_short || '').trim();
    var initial = (short && /^[a-z0-9]/i.test(short)) ? short.charAt(0).toUpperCase() : name.charAt(0);

    var aboutTitleOf = function (nm) {
      var j = josa(nm, '을/를');
      if (j) return nm + j + ' 소개합니다';
      return nm + ' 소개';
    };

    var ui = {
      about: labs.about || '회사 소개', aboutEy: labs.aboutEy || 'About',
      services: labs.services || '주요 서비스', servicesEy: labs.servicesEy || 'Services',
      works: labs.works || '갤러리', worksEy: labs.worksEy || 'Gallery',
      process: labs.process || '진행 과정', processEy: labs.processEy || 'Process',
      faq: labs.faq || '자주 묻는 질문', faqEy: labs.faqEy || 'FAQ',
      contact: labs.contact || '연락처', contactEy: labs.contactEy || 'Contact',
      ctaTitle: labs.ctaTitle || brand.cta_title || '궁금한 점이 있으신가요?',
      aboutTitle: labs.aboutTitle || aboutTitleOf(name)
    };

    var D = {
      companyId: p.company_id || '', name: name, short: short, ceo: String(meta.ceo || '').trim(),
      bizno: meta.show_business_number === false ? '' : String(meta.business_number || '').trim(),
      founded: String(meta.founded_date || '').trim(), category: meta.primary_category || '',
      bt: Array.isArray(meta.business_type) ? meta.business_type.map(String).filter(Boolean) : [],
      headline: String(brand.headline || '').trim(), sub: String(brand.subheadline || '').trim(),
      summary: String(brand.summary || '').trim(), tone: brand.tone || '',
      ctaLabel: ctaLabel, ctaHref: ctaHref, ctaType: type, ctaValue: ctaVal,
      phone: phone, phoneHref: phone ? 'tel:' + phone.replace(/[^0-9+]/g, '') : '',
      email: String(contact.email || '').trim(), addr: String(contact.address_display || '').trim(),
      hours: String(contact.business_hours || '').trim(),
      regions: regions, services: services, trust: trust, faq: faq, process: process, channels: channels,
      gallery: gallery, heroPhoto: heroPhoto, works: works, photoList: photoList,
      logo: String(assets.logo_path || '').trim(), logoOnly: !!assets.logo_only,
      accent: isHex(tp.accent_color) ? tp.accent_color : '',
      initial: initial, ui: ui
    };
    D.title = name + (D.headline ? ' — ' + clip(D.headline, 40) : '');
    D.desc = D.sub || D.summary || '';
    return D;
  }

  /* ---------------------------------------------------------------- theme */
  function stackOf(k) { return k === 'serif' ? SERIF : k === 'mono' ? MONO : SANS; }
  function themeOf(style, D, opts) {
    opts = opts || {};
    var c = Object.assign({}, style.c);
    var ac = style.sig || c.sig || '#f97316';
    if (opts.brand && D && D.accent && isHex(D.accent)) ac = D.accent;
    var acfg = onColor(ac);
    var ty = style.type || {};
    var fam = ty.f || 'sans';
    var T = {
      s: style, c: c, ac: ac, acfg: acfg, ac2: hue(ac, -28), ac3: hue(ac, -56),
      font: stackOf(fam), head: stackOf(ty.h || fam),
      w1: ty.w1 || 700, w2: ty.w2 || ty.w1 || 700, track: ty.track || '-.03em', up: ty.up || 'none',
      rad: style.rad == null ? 10 : style.rad,
      sp: style.sp || 110, maxw: style.maxw || 1180, h2s: style.h2s || 'clamp(28px,4.2vw,52px)',
      grade: (opts.grading !== false && style.grade) ? style.grade : '',
      dark: lum(c.bg) < 0.4, style: style
    };
    // 사진 아트 디렉션 — 스타일별 색보정·스크림·초점을 CSS 변수로 내보낸다 (모든 사진 슬롯 공용)
    var ai = style.img || {};
    var grading = opts.grading !== false;
    T.img = {
      fx: grading ? (ai.fx || style.grade || '') : '',
      scrim: grading ? (ai.scrim || 'none') : 'none',
      blend: grading ? (ai.blend || 'normal') : 'normal',
      pos: ai.pos || '50% 50%',
      // Studio Freight 콜라주 타일처럼 슬롯별 추가 보정이 있는 히어로용(보정 OFF면 빈 값 → 원본)
      alt: grading ? ['saturate(1.06)', 'grayscale(1) contrast(1.12)', 'sepia(.24) saturate(1.18)', 'saturate(.82) contrast(1.06)'] : ['', '', '', '']
    };
    T.grade = T.img.fx;
    var r0 = style.rad == null ? 10 : style.rad;
    T.rad2 = r0 >= 100 ? 22 : (r0 === 0 ? 0 : Math.min(28, Math.round(r0 * 1.6)));
    return T;
  }

  /* ---------------------------------------------------------------- shared partials */
  function photoListOf(D) { return D.photoList; }
  function photoAt(D, i) { var a = D.photoList; return a.length ? a[((i % a.length) + a.length) % a.length] : null; }
  function imgTag(D, i, cls, alt, eager) {
    var p = photoAt(D, i);
    if (!p) return '<div class="' + (cls || '') + ' noimg" role="img" aria-label="' + esc(D.name) + '"></div>';
    return '<img class="gd ' + (cls || '') + '" src="' + esc(p.src) + '" alt="' + esc(alt || p.caption || D.name) + '"' + (eager ? '' : ' loading="lazy"') + ' decoding="async">';
  }
  function hasPhoto(D) { return D.photoList.length > 0; }

  function brandHTML(D, T) {
    if (D.logo) return '<a class="brand" href="#top"><img src="' + esc(D.logo) + '" alt="' + esc(D.name) + '">' + (D.logoOnly ? '' : '<span>' + esc(D.name) + '</span>') + '</a>';
    return '<a class="brand auto" href="#top"><i class="mk">' + esc(D.initial) + '</i><span>' + esc(D.short || D.name) + '</span></a>';
  }
  function annText(D) {
    var a = [];
    if (D.regions.length >= 2) a.push(D.regions.slice(0, 2).join(' · '));
    else if (D.regions[0]) a.push(D.regions[0]);
    var m = D.headline || D.sub || D.summary || '';
    a.push(m ? clip(m, 44) : (D.phone || D.ui.contact));
    return a.join(' — ') + ' →';
  }
  function annHTML(D, T, kind) {
    if (!kind) return '';
    return '<div class="ann ann-' + kind + '"><div class="ann-in"><span>' + esc(annText(D)) + '</span></div></div>';
  }
  function navHTML(D, T, mode, has) {
    var ann = '';
    if (mode && typeof mode === 'object') { if (mode.ann) ann = annHTML(D, T, mode.ann); mode = mode.k; }
    var cta = '<a class="nav-cta" href="' + esc(D.ctaHref) + '">' + esc(clip(D.ctaLabel, 18)) + '</a>';
    if (!mode || mode === 'none') return ann;
    var la = '<a href="#about">' + esc(D.ui.about) + '</a>' + (has.services ? '<a href="#services">' + esc(D.ui.services) + '</a>' : '');
    var lb = (has.works ? '<a href="#works">' + esc(D.ui.works) + '</a>' : '') + '<a href="#contact">' + esc(D.ui.contact) + '</a>';
    var links = la + lb;
    if (mode === 'pill') {
      return ann + '<header class="nav pill">' + brandHTML(D, T) + '<nav class="nav-l" aria-label="main">' + links + '</nav>' +
        '<div class="nav-r"><a class="nav-txt" href="#contact">' + esc(D.ui.contact) + '</a>' + cta + '</div></header>';
    }
    if (mode === 'center') {
      return ann + '<header class="nav center"><nav class="nav-l nav-l-left" aria-label="main">' + la + '</nav>' + brandHTML(D, T) +
        '<div class="nav-r"><nav class="nav-l nav-l-right">' + lb + '</nav>' + cta + '</div></header>';
    }
    if (mode === 'search') {
      return ann + '<header class="nav search"><span class="nav-txt">⌕ 검색</span>' + brandHTML(D, T) +
        '<a class="nav-txt" href="#contact">메뉴 ☰</a></header>';
    }
    if (mode === 'minimal') {
      return ann + '<header class="nav minimal">' + brandHTML(D, T) + '<div class="nav-r"><nav class="nav-l" aria-label="main">' + links + '</nav>' + cta + '</div></header>';
    }
    return ann + '<header class="nav ' + (mode === 'ov' ? 'ov' : 'solid') + '">' + brandHTML(D, T) +
      '<nav class="nav-l" aria-label="main">' + links + '</nav>' + cta + '</header>';
  }
  function ctaBtn(D, ghost) {
    return '<a class="btn' + (ghost ? ' ghost' : '') + '" href="' + esc(D.ctaHref) + '">' + esc(clip(D.ctaLabel, 22)) + '</a>';
  }
  function ghostBtn(D, href, label, extra) {
    return '<a class="btn ghost' + (extra ? ' ' + extra : '') + '" href="' + href + '">' + esc(label) + '</a>';
  }
  function regionsHTML(D, cls) {
    if (!D.regions.length) return '';
    return '<div class="chips ' + (cls || '') + '">' + D.regions.map(function (r) { return '<span class="chip">' + esc(r) + '</span>'; }).join('') + '</div>';
  }
  function haloHead(D, cls) {
    // headline with accent tail
    var hp = headParts(D.headline || D.name);
    return '<h1 class="' + (cls || '') + '">' + esc(hp.a) + (hp.b ? ' <em>' + esc(hp.b) + '</em>' : '') + '</h1>';
  }
  function telDigits(s) { return String(s || '').replace(/[^0-9+]/g, ''); }
  function channelsHTML(D, cls) {
    if (!D.channels.length) return '';
    return '<div class="chlinks ' + (cls || '') + '">' + D.channels.map(function (c) {
      return '<a href="' + esc(c.url) + '" target="_blank" rel="noopener">' + esc(c.label) + '<span aria-hidden="true"> ↗</span></a>';
    }).join('') + '</div>';
  }
  function splitHeadHTML(D, emFirst) {
    var hp = headParts(D.headline || D.name);
    if (emFirst) return '<em>' + esc(hp.b || hp.a) + '</em>';
    return esc(hp.a) + (hp.b ? ' <em>' + esc(hp.b) + '</em>' : '');
  }

  /* ---------------------------------------------------------------- section renderers */
  var SEC = { about: {}, trust: {}, services: {}, works: {}, process: {}, faq: {}, cta: {}, contact: {}, footer: {}, band: {} };
  var sec = function (kind, alt, inner, cls) {
    return '<section class="sec sec-' + kind + (alt ? ' alt' : '') + (cls ? ' ' + cls : '') + '" id="' + kind + '"><div class="wrap">' + inner + '</div></section>';
  };
  var headBlock = function (ey, title, lead) {
    return '<div class="sh" data-rv><span class="eyebrow">' + esc(ey) + '</span><h2 class="h2">' + esc(title) + '</h2>' + (lead ? '<p class="lead sh-lead">' + esc(lead) + '</p>' : '') + '</div>';
  };

  /* ===== about ===== */
  SEC.about.split = function (D, T) {
    var m = D.heroPhoto || (D.gallery[0] && D.gallery[0].src) || '';
    var media = m
      ? '<figure class="ab-m" data-rv style="--i:1"><img class="gd" src="' + esc(m) + '" alt="' + esc(D.name) + '" loading="lazy" decoding="async">' + (D.gallery[0] && D.gallery[0].caption ? '<figcaption>' + esc(D.gallery[0].caption) + '</figcaption>' : '') + '</figure>'
      : '<div class="ab-m noph" data-rv style="--i:1" aria-hidden="true"><b>' + esc(D.initial) + '</b></div>';
    return '<div class="ab-split"><div class="ab-split-t" data-rv><span class="eyebrow">' + esc(D.ui.aboutEy) + '</span><h2 class="h2">' + esc(D.ui.aboutTitle) + '</h2>' +
      (D.summary ? '<p class="lead">' + esc(D.summary) + '</p>' : '') + regionsHTML(D, 'ab-chips') + '</div>' + media + '</div>';
  };
  SEC.about.statement = function (D, T) {
    return '<div class="ab-st"><div class="ab-st-h" data-rv><span class="eyebrow">' + esc(D.ui.aboutEy) + '</span><h2 class="ab-st-t">' + esc(D.ui.aboutTitle) + '</h2></div>' +
      '<div class="ab-st-b" data-rv style="--i:1">' + (D.summary ? '<p class="lead">' + esc(D.summary) + '</p>' : '') + regionsHTML(D, 'ab-chips') + '</div></div>';
  };
  SEC.about.editorial = function (D, T) {
    return '<div class="ab-ed"><div class="ab-ed-l" data-rv><span class="ab-ed-n">01</span><span class="eyebrow">' + esc(D.ui.aboutEy) + '</span><h2 class="h2">' + esc(D.ui.aboutTitle) + '</h2></div>' +
      '<div class="ab-ed-r" data-rv style="--i:1">' + (D.summary ? '<p class="lead">' + esc(D.summary) + '</p>' : '') + regionsHTML(D, 'ab-chips') + '</div></div>';
  };
  SEC.about.bento = function (D, T) {
    var m = D.heroPhoto || (D.gallery[0] && D.gallery[0].src) || '';
    var cells = [];
    cells.push('<div class="abb abb-main" data-rv><span class="eyebrow">' + esc(D.ui.aboutEy) + '</span><h2 class="h2">' + esc(D.ui.aboutTitle) + '</h2>' + (D.summary ? '<p class="lead">' + esc(D.summary) + '</p>' : '') + '</div>');
    cells.push(m ? '<div class="abb abb-ph" data-rv style="--i:1"><img class="gd" src="' + esc(m) + '" alt="' + esc(D.name) + '" loading="lazy"></div>' : '<div class="abb abb-mark" data-rv style="--i:1" aria-hidden="true"><b>' + esc(D.initial) + '</b></div>');
    D.trust.slice(0, 2).forEach(function (t, i) {
      cells.push('<div class="abb abb-stat" data-rv style="--i:' + (i + 2) + '"><b>' + esc(t.value) + '</b><span>' + esc(t.label) + '</span></div>');
    });
    if (D.regions.length) cells.push('<div class="abb abb-reg" data-rv><span class="abb-lb">' + esc(D.ui.contact) + '</span><div class="chips">' + D.regions.slice(0, 6).map(function (r) { return '<span class="chip">' + esc(r) + '</span>'; }).join('') + '</div></div>');
    return '<div class="ab-bento">' + cells.join('') + '</div>';
  };
  SEC.about.plate = function (D, T) {
    return '<div class="ab-pl" data-rv style="background:var(--ac);color:var(--acfg)"><span class="eyebrow" style="color:inherit">' + esc(D.ui.aboutEy) + '</span>' +
      '<h2 class="ab-pl-t">' + esc(D.ui.aboutTitle) + '</h2>' + (D.summary ? '<p class="ab-pl-p">' + esc(D.summary) + '</p>' : '') +
      (D.regions.length ? '<div class="ab-pl-r">' + D.regions.map(function (r) { return '<span>' + esc(r) + '</span>'; }).join('') + '</div>' : '') + '</div>';
  };
  SEC.about.side = function (D, T) {
    var rows = [];
    if (D.regions.length) rows.push('<div><dt>지역</dt><dd>' + esc(D.regions.join(' · ')) + '</dd></div>');
    if (D.hours) rows.push('<div><dt>영업시간</dt><dd>' + esc(D.hours) + '</dd></div>');
    if (D.addr) rows.push('<div><dt>주소</dt><dd>' + esc(D.addr) + '</dd></div>');
    if (D.founded) rows.push('<div><dt>설립</dt><dd>' + esc(D.founded) + '</dd></div>');
    return '<div class="ab-side"><div class="ab-side-l" data-rv><span class="eyebrow">' + esc(D.ui.aboutEy) + '</span><h2 class="h2">' + esc(D.ui.aboutTitle) + '</h2></div>' +
      '<div class="ab-side-r" data-rv style="--i:1">' + (D.summary ? '<p class="lead">' + esc(D.summary) + '</p>' : '') +
      (rows.length ? '<dl class="ab-meta">' + rows.join('') + '</dl>' : '') + '</div></div>';
  };

  /* ===== trust ===== */
  SEC.trust.stats = function (D, T) {
    if (!D.trust.length) return '';
    return '<div class="tr-stats" data-rv>' + D.trust.map(function (t, i) {
      return '<div class="tr-st" style="--i:' + i + '"><b data-count="' + esc(t.value) + '">' + esc(t.value) + '</b><span>' + esc(t.label) + '</span></div>';
    }).join('') + '</div>';
  };
  SEC.trust.cards = function (D, T) {
    if (!D.trust.length) return '';
    return '<div class="tr-cards">' + D.trust.map(function (t, i) {
      return '<div class="tr-c" data-rv style="--i:' + i + '"><i>' + pad2(i + 1) + '</i><b data-count="' + esc(t.value) + '">' + esc(t.value) + '</b><span>' + esc(t.label) + '</span></div>';
    }).join('') + '</div>';
  };
  SEC.trust.rows = function (D, T) {
    if (!D.trust.length) return '';
    return '<div class="tr-rows">' + D.trust.map(function (t, i) {
      return '<div class="tr-w" data-rv style="--i:' + i + '"><span class="tr-l">' + esc(t.label || pad2(i + 1)) + '</span><b class="tr-v" data-count="' + esc(t.value) + '">' + esc(t.value) + '</b></div>';
    }).join('') + '</div>';
  };
  SEC.trust.ticker = function (D, T) {
    if (!D.trust.length) return '';
    var items = D.trust.map(function (t) { return '<span>' + esc(t.value) + '</span><i>' + esc(t.label) + '</i>'; }).join('');
    return '<div class="tr-ticker" aria-hidden="false"><div class="tr-tk">' + items + items + items + '</div></div>';
  };
  SEC.trust.inline = function (D, T) {
    if (!D.trust.length) return '';
    return '<div class="tr-inline" data-rv>' + D.trust.map(function (t, i) {
      return '<div class="tr-i" style="--i:' + i + '"><b>' + esc(t.value) + '</b><span>' + esc(t.label) + '</span></div>';
    }).join('') + '</div>';
  };
  // hero 안에 들어가는 신뢰 바 (유닛하우스·Polestar 등)
  function trustBar(D, T, cls) {
    if (!D.trust.length) return '';
    return '<div class="tr-bar ' + (cls || '') + '">' + D.trust.slice(0, 4).map(function (t, i) {
      return '<div><small>' + pad2(i + 1) + '</small><b>' + esc(t.value) + '</b><span>' + esc(t.label) + '</span></div>';
    }).join('') + '</div>';
  }

  /* ===== services ===== */
  function svcCols(n) { return n <= 1 ? 'n1' : n === 2 ? 'n2' : n === 3 ? 'n3' : n === 4 ? 'n4' : 'n5'; }
  function bulletList(s, max) {
    if (!s.bullets.length) return '';
    return '<ul class="sv-b">' + s.bullets.slice(0, max || 3).map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul>';
  }
  SEC.services.cards = function (D, T) {
    return headBlock(D.ui.servicesEy, D.ui.services) +
      '<div class="sv-cards ' + svcCols(D.services.length) + '">' + D.services.map(function (s, i) {
        return '<article class="sv-c' + (s.hi ? ' hi' : '') + '" data-rv style="--i:' + i + '"><span class="sv-n">' + pad2(i + 1) + '</span><h3>' + esc(s.title) + '</h3>' + (s.desc ? '<p>' + esc(s.desc) + '</p>' : '') + bulletList(s, 3) + '</article>';
      }).join('') + '</div>';
  };
  SEC.services.bento = function (D, T) {
    var list = D.services.slice();
    var mainIdx = 0;
    for (var i = 0; i < list.length; i++) { if (list[i].hi) { mainIdx = i; break; } }
    var main = list[mainIdx];
    var rest = list.filter(function (_, k) { return k !== mainIdx; });
    var m = D.heroPhoto || (D.gallery[0] && D.gallery[0].src) || '';
    var mainHTML = '<article class="svb svb-main" data-rv><span class="sv-n">' + pad2(mainIdx + 1) + '</span><h3>' + esc(main.title) + '</h3>' + (main.desc ? '<p>' + esc(main.desc) + '</p>' : '') + bulletList(main, 3) +
      (m ? '<div class="svb-ph"><img class="gd" src="' + esc(m) + '" alt="' + esc(main.title) + '" loading="lazy"></div>' : '') + '</article>';
    var restHTML = rest.map(function (s, i) {
      return '<article class="svb' + (s.hi ? ' hi' : '') + '" data-rv style="--i:' + (i + 1) + '"><span class="sv-n">' + pad2(list.indexOf(s) + 1) + '</span><h3>' + esc(s.title) + '</h3>' + (s.desc ? '<p>' + esc(s.desc) + '</p>' : '') + '</article>';
    }).join('');
    return headBlock(D.ui.servicesEy, D.ui.services) + '<div class="sv-bento n' + Math.min(list.length, 5) + '">' + mainHTML + restHTML + '</div>';
  };
  SEC.services.rows = function (D, T) {
    return headBlock(D.ui.servicesEy, D.ui.services) +
      '<div class="sv-rows">' + D.services.map(function (s, i) {
        return '<article class="svr' + (s.hi ? ' hi' : '') + '" data-rv style="--i:' + i + '"><span class="svr-n">' + pad2(i + 1) + '</span><h3>' + esc(s.title) + '</h3><div class="svr-d">' + (s.desc ? '<p>' + esc(s.desc) + '</p>' : '') + bulletList(s, 3) + '</div><span class="svr-a" aria-hidden="true">↗</span></article>';
      }).join('') + '</div>';
  };
  SEC.services.table = function (D, T) {
    return headBlock(D.ui.servicesEy, D.ui.services) +
      '<div class="sv-tbl">' + D.services.map(function (s, i) {
        return '<article class="svt' + (s.hi ? ' hi' : '') + '" data-rv style="--i:' + i + '"><b>' + pad2(i + 1) + '</b><h3>' + esc(s.title) + '</h3><div>' + (s.desc ? '<p>' + esc(s.desc) + '</p>' : '') + bulletList(s, 3) + '</div></article>';
      }).join('') + '</div>';
  };
  SEC.services.tabs = function (D, T) {
    var list = D.services.map(function (s, i) {
      return '<button type="button" role="tab" data-tab="' + i + '" aria-selected="' + (i === 0 ? 'true' : 'false') + '" class="' + (i === 0 ? 'on' : '') + '"><span>' + pad2(i + 1) + '</span>' + esc(s.title) + '</button>';
    }).join('');
    var panels = D.services.map(function (s, i) {
      return '<div class="svt-p" role="tabpanel" data-panel="' + i + '"' + (i === 0 ? '' : ' hidden') + '><h3>' + esc(s.title) + '</h3>' + (s.desc ? '<p>' + esc(s.desc) + '</p>' : '') + bulletList(s, 4) + '</div>';
    }).join('');
    return headBlock(D.ui.servicesEy, D.ui.services) + '<div class="sv-tabs" data-tabs><div class="svt-list" role="tablist">' + list + '</div><div class="svt-panels">' + panels + '</div></div>';
  };
  SEC.services.accordion = function (D, T, alt) {
    return headBlock(D.ui.servicesEy, D.ui.services) +
      '<div class="sv-acc">' + D.services.map(function (s, i) {
        return '<details class="sva"' + (i === 0 ? ' open' : '') + ' data-rv style="--i:' + i + '"><summary><span class="sva-n">' + pad2(i + 1) + '</span><span class="sva-t">' + esc(s.title) + '</span><i></i></summary><div class="sva-b">' + (s.desc ? '<p>' + esc(s.desc) + '</p>' : '') + bulletList(s, 4) + '</div></details>';
      }).join('') + '</div>';
  };
  SEC.services.tiles = function (D, T) {
    return '<p class="sv-tiles-lead" data-rv>' + esc(D.sub || D.summary) + '</p>' +
      '<div class="sv-tiles">' + D.services.map(function (s, i) {
        return '<article class="svtl' + (s.hi ? ' hi' : '') + '" data-rv style="--i:' + i + '"><b>' + pad2(i + 1) + '</b><h3>' + esc(s.title) + '</h3>' + (s.desc ? '<p>' + esc(clip(s.desc, 70)) + '</p>' : '') + '</article>';
      }).join('') + '</div>' + headBlock(D.ui.servicesEy, D.ui.services);
  };
  SEC.services.sticky = function (D, T) {
    return '<div class="sv-sticky"><div class="sv-st-l" data-rv><span class="eyebrow">' + esc(D.ui.servicesEy) + '</span><h2 class="h2">' + esc(D.ui.services) + '</h2>' + regionsHTML(D, 'sv-st-r') + '</div>' +
      '<div class="sv-st-r2">' + D.services.map(function (s, i) {
        return '<article class="svs' + (s.hi ? ' hi' : '') + '" data-rv style="--i:' + i + '"><span class="sv-n">' + pad2(i + 1) + '</span><h3>' + esc(s.title) + '</h3>' + (s.desc ? '<p>' + esc(s.desc) + '</p>' : '') + bulletList(s, 2) + '</article>';
      }).join('') + '</div></div>';
  };

  /* ===== works (photos) ===== */
  function figCaption(p, i) {
    return (p.caption || p.region) ? '<figcaption><b>' + pad2(i + 1) + '</b>' + esc(p.caption || p.region) + '</figcaption>' : '';
  }
  SEC.works.grid = function (D, T) {
    var w = D.works;
    var n = Math.min(w.length, 8);
    var cls = 'g' + Math.min(n, 7);
    return headBlock(D.ui.worksEy, D.ui.works) + '<div class="wk-grid ' + cls + '">' + w.slice(0, n).map(function (p, i) {
      return '<figure data-rv style="--i:' + Math.min(i, 5) + '"><img class="gd" src="' + esc(p.src) + '" alt="' + esc(p.caption || (D.name + ' ' + (i + 1))) + '" loading="lazy" decoding="async">' + figCaption(p, i) + '</figure>';
    }).join('') + '</div>';
  };
  SEC.works.masonry = function (D, T) {
    var w = D.works.slice(0, 9);
    return headBlock(D.ui.worksEy, D.ui.works) + '<div class="wk-mas">' + w.map(function (p, i) {
      return '<figure data-rv style="--i:' + Math.min(i, 4) + '"><img class="gd" src="' + esc(p.src) + '" alt="' + esc(p.caption || (D.name + ' ' + (i + 1))) + '" loading="lazy" decoding="async">' + figCaption(p, i) + '</figure>';
    }).join('') + '</div>';
  };
  SEC.works.film = function (D, T) {
    var w = D.works.slice(0, 10);
    return headBlock(D.ui.worksEy, D.ui.works) + '<div class="wk-film">' + w.map(function (p, i) {
      return '<figure data-rv style="--i:' + Math.min(i, 4) + '"><img class="gd" src="' + esc(p.src) + '" alt="' + esc(p.caption || (D.name + ' ' + (i + 1))) + '" loading="lazy" decoding="async"><figcaption><b>' + pad2(i + 1) + '</b>' + esc(p.caption || p.region || '') + '</figcaption></figure>';
    }).join('') + '</div>';
  };
  SEC.works.stack = function (D, T) {
    var w = D.works.slice(0, 6);
    return '<div class="wk-stack">' + w.map(function (p, i) {
      return '<figure class="wks" style="--i:' + i + '" data-rv><img class="gd" src="' + esc(p.src) + '" alt="' + esc(p.caption || (D.name + ' ' + (i + 1))) + '" loading="lazy" decoding="async"><figcaption><span>' + pad2(i + 1) + ' / ' + pad2(w.length) + '</span><b>' + esc(p.caption || p.region || D.name) + '</b></figcaption></figure>';
    }).join('') + '</div>';
  };
  SEC.works.collage = function (D, T) {
    var w = D.works.slice(0, 8);
    return headBlock(D.ui.worksEy, D.ui.works) + '<div class="wk-collage">' + w.map(function (p, i) {
      return '<figure class="wkc" data-rv style="--i:' + Math.min(i, 6) + '"><img class="gd" src="' + esc(p.src) + '" alt="' + esc(p.caption || (D.name + ' ' + (i + 1))) + '" loading="lazy" decoding="async">' + figCaption(p, i) + '</figure>';
    }).join('') + '</div>';
  };
  SEC.works.slides = function (D, T) {
    var w = D.works.slice(0, 8);
    var stage = w.map(function (p, i) {
      return '<figure class="wksl' + (i === 0 ? ' on' : '') + '" data-slide="' + i + '"><img class="gd" src="' + esc(p.src) + '" alt="' + esc(p.caption || (D.name + ' ' + (i + 1))) + '" loading="lazy" decoding="async"><figcaption>' + esc(p.caption || p.region || '') + '</figcaption></figure>';
    }).join('');
    var list = w.map(function (p, i) {
      return '<button type="button" data-slide-to="' + i + '" class="' + (i === 0 ? 'on' : '') + '"><i>' + pad2(i + 1) + '</i><span>' + esc(p.caption || p.region || (D.name + ' ' + (i + 1))) + '</span></button>';
    }).join('');
    return '<div class="wk-slides" data-slides><div class="wksl-stage" data-rv>' + stage + '</div><div class="wksl-list" data-rv style="--i:1"><span class="eyebrow">' + esc(D.ui.worksEy) + '</span><h2 class="h2">' + esc(D.ui.works) + '</h2>' + list + '</div></div>';
  };
  SEC.works.plates = function (D, T) {
    var w = D.works.slice(0, 8);
    return headBlock(D.ui.worksEy, D.ui.works) + '<div class="wk-plates">' + w.map(function (p, i) {
      return '<figure data-rv style="--i:' + Math.min(i, 4) + '"><div class="wkp-im"><img class="gd" src="' + esc(p.src) + '" alt="' + esc(p.caption || (D.name + ' ' + (i + 1))) + '" loading="lazy" decoding="async"></div><figcaption><b>' + pad2(i + 1) + '</b><span>' + esc(p.caption || p.region || D.name) + '</span></figcaption></figure>';
    }).join('') + '</div>';
  };

  /* ===== process ===== */
  SEC.process.steps = function (D, T) {
    return headBlock(D.ui.processEy, D.ui.process) + '<div class="pr-steps">' + D.process.map(function (p, i) {
      return '<div class="pr-s" data-rv style="--i:' + i + '"><b>STEP ' + pad2(i + 1) + '</b><h3>' + esc(p.title) + '</h3>' + (p.desc ? '<p>' + esc(p.desc) + '</p>' : '') + '</div>';
    }).join('') + '</div>';
  };
  SEC.process.rail = function (D, T) {
    return headBlock(D.ui.processEy, D.ui.process) + '<div class="pr-rail">' + D.process.map(function (p, i) {
      return '<div class="pr-r" data-rv style="--i:' + i + '"><b>' + pad2(i + 1) + '</b><div><h3>' + esc(p.title) + '</h3>' + (p.desc ? '<p>' + esc(p.desc) + '</p>' : '') + '</div></div>';
    }).join('') + '</div>';
  };
  SEC.process.cards = function (D, T) {
    return headBlock(D.ui.processEy, D.ui.process) + '<div class="pr-cards">' + D.process.map(function (p, i) {
      return '<div class="pr-c" data-rv style="--i:' + i + '"><b>' + pad2(i + 1) + '</b><h3>' + esc(p.title) + '</h3>' + (p.desc ? '<p>' + esc(p.desc) + '</p>' : '') + '</div>';
    }).join('') + '</div>';
  };
  SEC.process.bignum = function (D, T) {
    return headBlock(D.ui.processEy, D.ui.process) + '<div class="pr-big">' + D.process.map(function (p, i) {
      return '<div class="pr-b" data-rv style="--i:' + i + '"><i aria-hidden="true">' + pad2(i + 1) + '</i><h3>' + esc(p.title) + '</h3>' + (p.desc ? '<p>' + esc(p.desc) + '</p>' : '') + '</div>';
    }).join('') + '</div>';
  };

  /* ===== faq ===== */
  SEC.faq.accordion = function (D, T) {
    return headBlock(D.ui.faqEy, D.ui.faq) + '<div class="pq-acc">' + D.faq.map(function (f, i) {
      return '<details class="pqa" data-rv style="--i:' + i + '"><summary><span class="pqa-q">' + esc(f.q) + '</span><i></i></summary><div class="pqa-a"><p>' + esc(f.a) + '</p></div></details>';
    }).join('') + '</div>';
  };
  SEC.faq.twocol = function (D, T) {
    return headBlock(D.ui.faqEy, D.ui.faq) + '<div class="pq-two">' + D.faq.map(function (f, i) {
      return '<details class="pqa" data-rv style="--i:' + i + '"><summary><span class="pqa-q">' + esc(f.q) + '</span><i></i></summary><div class="pqa-a"><p>' + esc(f.a) + '</p></div></details>';
    }).join('') + '</div>';
  };
  SEC.faq.numbered = function (D, T) {
    return headBlock(D.ui.faqEy, D.ui.faq) + '<div class="pq-num">' + D.faq.map(function (f, i) {
      return '<details class="pqn" data-rv style="--i:' + i + '"><summary><b>' + pad2(i + 1) + '</b><span class="pqa-q">' + esc(f.q) + '</span><i></i></summary><div class="pqa-a"><p>' + esc(f.a) + '</p></div></details>';
    }).join('') + '</div>';
  };

  /* ===== cta ===== */
  SEC.cta.band = function (D, T) {
    return '<section class="ct-band" id="cta"><div class="wrap" data-rv><h2>' + esc(D.ui.ctaTitle) + '</h2>' +
      (D.phone ? '<a class="ct-ph" href="' + esc(D.phoneHref) + '">' + esc(D.phone) + '</a>' : '') +
      (D.hours ? '<p>' + esc(D.hours) + '</p>' : '') +
      (!D.phone ? '<div class="btns" style="justify-content:center">' + ctaBtn(D) + '</div>' : '') + '</div></section>';
  };
  SEC.cta.glow = function (D, T) {
    return '<section class="ct-glow" id="cta"><div class="wrap"><div class="ctg" data-rv><h2>' + esc(D.ui.ctaTitle) + '</h2>' + (D.sub ? '<p>' + esc(clip(D.sub, 110)) + '</p>' : '') +
      '<div class="btns" style="justify-content:center">' + ctaBtn(D) + (D.phone ? ghostBtn(D, D.phoneHref, D.phone) : '') + '</div></div></div></section>';
  };
  SEC.cta.inverse = function (D, T) {
    return '<section class="ct-inv" id="cta"><div class="wrap"><div class="cti" data-rv><div><h2>' + esc(D.ui.ctaTitle) + '</h2>' + (D.hours ? '<p>' + esc(D.hours) + '</p>' : '') + '</div><div class="btns">' + ctaBtn(D) + (D.phone ? ghostBtn(D, D.phoneHref, '☎ ' + D.phone) : '') + '</div></div></div></section>';
  };
  SEC.cta.type = function (D, T) {
    return '<section class="ct-type" id="cta"><div class="wrap" data-rv><span class="eyebrow">' + esc(D.ui.contact) + '</span><h2>' + esc(D.ui.ctaTitle) + '</h2>' +
      (D.phone ? '<a class="ctt-ph" href="' + esc(D.phoneHref) + '">' + esc(D.phone) + '</a>' : '') +
      '<div class="btns">' + ctaBtn(D) + (D.hours ? '<span class="ctt-h">' + esc(D.hours) + '</span>' : '') + '</div></div></section>';
  };
  SEC.cta.split = function (D, T) {
    return '<section class="ct-split" id="cta"><div class="wrap"><div class="cts" data-rv><div><h2>' + esc(D.ui.ctaTitle) + '</h2>' + (D.sub ? '<p class="lead">' + esc(clip(D.sub, 100)) + '</p>' : '') + '</div><div class="btns">' + ctaBtn(D) + (D.phone ? ghostBtn(D, D.phoneHref, D.phone) : '') + '</div></div></div></section>';
  };

  /* ===== contact ===== */
  function contactItems(D) {
    var it = [];
    if (D.phone) it.push({ l: '대표 전화', v: D.phone, h: D.phoneHref });
    if (D.email) it.push({ l: '이메일', v: D.email, h: 'mailto:' + D.email });
    if (D.addr) it.push({ l: '주소', v: D.addr, h: '' });
    if (D.hours) it.push({ l: '상담 시간', v: D.hours, h: '' });
    return it;
  }
  SEC.contact.columns = function (D, T) {
    var it = contactItems(D);
    return headBlock(D.ui.contactEy, D.ui.contact) + '<div class="co-cols">' + it.map(function (x, i) {
      return '<div data-rv style="--i:' + i + '"><small>' + esc(x.l) + '</small><b>' + (x.h ? '<a href="' + esc(x.h) + '">' + esc(x.v) + '</a>' : esc(x.v)) + '</b></div>';
    }).join('') + '</div>' + channelsHTML(D, 'co-ch');
  };
  SEC.contact.rows = function (D, T) {
    var it = contactItems(D);
    return headBlock(D.ui.contactEy, D.ui.contact) + '<dl class="co-rows">' + it.map(function (x, i) {
      return '<div data-rv style="--i:' + i + '"><dt>' + esc(x.l) + '</dt><dd>' + (x.h ? '<a href="' + esc(x.h) + '">' + esc(x.v) + '</a>' : esc(x.v)) + '</dd></div>';
    }).join('') + '</dl>' + channelsHTML(D, 'co-ch');
  };
  SEC.contact.cards = function (D, T) {
    var it = contactItems(D);
    return headBlock(D.ui.contactEy, D.ui.contact) + '<div class="co-cards">' + it.map(function (x, i) {
      return '<div class="co-c" data-rv style="--i:' + i + '"><i>' + pad2(i + 1) + '</i><small>' + esc(x.l) + '</small><b>' + (x.h ? '<a href="' + esc(x.h) + '">' + esc(x.v) + '</a>' : esc(x.v)) + '</b></div>';
    }).join('') + '</div>' + channelsHTML(D, 'co-ch');
  };

  /* ===== footer ===== */
  function legalLine(D) {
    var a = [D.name];
    if (D.ceo) a.push('대표 ' + D.ceo);
    if (D.bizno) a.push('사업자등록번호 ' + D.bizno);
    return a.join(' · ');
  }
  SEC.footer.simple = function (D, T) {
    return '<footer class="ft ft-simple"><div class="wrap"><div><b>' + esc(legalLine(D)) + '</b>' + (D.addr ? '<br>' + esc(D.addr) : '') + '</div><div>© ' + new Date().getFullYear() + ' ' + esc(D.name) + '</div></div></footer>';
  };
  SEC.footer.mega = function (D, T) {
    return '<footer class="ft ft-mega"><div class="wrap"><div class="ftm-wm" aria-hidden="true">' + esc(D.short || D.name) + '</div><div class="ftm-row"><span>' + esc(legalLine(D)) + '</span><span>© ' + new Date().getFullYear() + ' ' + esc(D.name) + '</span></div>' + channelsHTML(D, 'ftm-ch') + '</div></footer>';
  };
  SEC.footer.line = function (D, T) {
    return '<footer class="ft ft-line"><div class="wrap"><span>' + esc(legalLine(D)) + '</span><span>' + (D.addr ? esc(D.addr) + ' · ' : '') + '© ' + new Date().getFullYear() + ' ' + esc(D.name) + '</span></div></footer>';
  };

  /* ===== band (moving words) ===== */
  SEC.band.words = function (D, T) {
    var w = D.services.map(function (s) { return s.title; }).concat(D.regions.slice(0, 3));
    if (w.length < 3) w = w.concat([D.short || D.name, D.ui.services, D.ui.about]);
    var row = w.map(function (t) { return '<span>' + esc(t) + '</span><i>✦</i>'; }).join('');
    return '<div class="bd-words" aria-hidden="true"><div class="bd-w">' + row + row + '</div></div>';
  };

  /* ===== v2: 로고/지표 스트립 ===== */
  function logoStrip(D, T) {
    var cells = [];
    D.trust.forEach(function (t) { cells.push('<div class="lgc"><b>' + esc(t.value) + '</b>' + (t.label ? '<span>' + esc(t.label) + '</span>' : '') + '</div>'); });
    D.regions.forEach(function (r) { if (cells.length < 8) cells.push('<div class="lgc"><b>' + esc(r) + '</b></div>'); });
    if (cells.length < 4) D.services.forEach(function (s) { if (cells.length < 8) cells.push('<div class="lgc"><b>' + esc(s.title) + '</b></div>'); });
    if (!cells.length) return '';
    cells = cells.slice(0, 8);
    return '<div class="lgstrip n' + Math.min(cells.length, 6) + '" data-rv>' + cells.join('') + '</div>';
  }
  SEC.trust.logos = function (D, T) { return logoStrip(D, T); };
  SEC.metrics = SEC.trust;

  /* ===== v2: 기능 교차 쇼케이스 (Stripe/Notion 풍) ===== */  SEC.services.showcase = function (D, T) {
    return headBlock(D.ui.servicesEy, D.ui.services) + '<div class="sv-show">' + D.services.map(function (s, i) {
      var p = photoAt(D, i + 1) || photoAt(D, 0);
      var media = p ? '<figure class="sv-show-m" data-rv style="--i:1"><img class="gd" src="' + esc(p.src) + '" alt="' + esc(s.title) + '" loading="lazy" decoding="async">' + (p.caption ? '<figcaption>' + esc(p.caption) + '</figcaption>' : '') + '</figure>'
        : '<div class="sv-show-m noimg" data-rv style="--i:1" aria-hidden="true"></div>';
      return '<article class="sv-show-r' + (i % 2 ? ' rev' : '') + '"><div class="sv-show-t" data-rv><span class="sv-n">' + pad2(i + 1) + '</span><h3>' + esc(s.title) + '</h3>' + (s.desc ? '<p>' + esc(s.desc) + '</p>' : '') + bulletList(s, 4) + '<a class="sv-show-a" href="#contact">' + esc(clip(D.ctaLabel, 18)) + ' →</a></div>' + media + '</article>';
    }).join('') + '</div>';
  };

  /* ===== v2: 아카이브 인덱스 리스트 (Pentagram/Obys/Olson 풍) ===== */  SEC.works.archive = function (D, T) {
    var w = D.works.slice(0, 8);
    return headBlock(D.ui.worksEy, D.ui.works) + '<div class="wk-arc">' + w.map(function (p, i) {
      return '<a class="wka" href="#works" data-rv style="--i:' + Math.min(i, 5) + '"><i>' + pad2(i + 1) + '</i><span class="wka-th"><img class="gd" src="' + esc(p.src) + '" alt="" loading="lazy" decoding="async"></span><b>' + esc(p.caption || (D.name + ' ' + (i + 1))) + '</b><span class="wka-r">' + esc(p.region || D.regions[i % Math.max(1, D.regions.length)] || '') + '</span><em>↗</em></a>';
    }).join('') + '</div>';
  };

  /* ===== v2: 스펙 시트 (하드웨어/프리미엄 풍) ===== */
  SEC.process.specs = function (D, T) {
    return '<div class="pr-specs"><div class="pr-sp-h" data-rv><span class="eyebrow">' + esc(D.ui.processEy) + '</span><h2 class="h2">' + esc(D.ui.process) + '</h2></div><dl class="pr-sp-list" data-rv style="--i:1">' + D.process.map(function (p, i) {
      return '<div class="pr-sp"><dt><i>' + pad2(i + 1) + '</i><b>' + esc(p.title) + '</b></dt><dd>' + esc(p.desc || '') + '</dd></div>';
    }).join('') + '</dl></div>';
  };

  /* ===== v2: FAQ 스플릿 ===== */
  SEC.faq.split = function (D, T) {
    return '<div class="pq-split"><div class="pq-split-l" data-rv><span class="eyebrow">' + esc(D.ui.faqEy) + '</span><h2 class="h2">' + esc(D.ui.faq) + '</h2></div><div class="pq-acc pq-split-r">' + D.faq.map(function (f, i) {
      return '<details class="pqa" data-rv style="--i:' + i + '"><summary><span class="pqa-q">' + esc(f.q) + '</span><i></i></summary><div class="pqa-a"><p>' + esc(f.a) + '</p></div></details>';
    }).join('') + '</div></div>';
  };

  /* ===== v2: 멀티컬럼 푸터 ===== */
  SEC.footer.cols = function (D, T) {
    var nav = [['#about', D.ui.about], ['#services', D.ui.services], ['#works', D.ui.works], ['#process', D.ui.process], ['#faq', D.ui.faq], ['#contact', D.ui.contact]]
      .filter(function (x) { return x[1]; }).map(function (x) { return '<a href="' + x[0] + '">' + esc(x[1]) + '</a>'; }).join('');
    var ct = [];
    if (D.phone) ct.push('<a href="' + esc(D.phoneHref) + '">' + esc(D.phone) + '</a>');
    if (D.email) ct.push('<a href="mailto:' + esc(D.email) + '">' + esc(D.email) + '</a>');
    if (D.addr) ct.push('<span>' + esc(D.addr) + '</span>');
    if (D.hours) ct.push('<span>' + esc(D.hours) + '</span>');
    return '<footer class="ft ft-cols"><div class="wrap"><div class="ftc-top">' +
      '<div class="ftc-brand">' + brandHTML(D, T) + (D.sub ? '<p>' + esc(clip(D.sub, 90)) + '</p>' : '') + '</div>' +
      '<div class="ftc-col"><b>' + esc(D.ui.about) + '</b>' + nav + '</div>' +
      '<div class="ftc-col"><b>' + esc(D.ui.contact) + '</b>' + ct.join('') + '</div>' +
      '<div class="ftc-col"><b>' + esc(D.ui.services) + '</b>' + D.services.slice(0, 4).map(function (s) { return '<a href="#services">' + esc(s.title) + '</a>'; }).join('') + '</div>' +
      '</div><div class="ftc-bot"><span>' + esc(legalLine(D)) + '</span><span>© ' + new Date().getFullYear() + ' ' + esc(D.name) + '</span></div>' + channelsHTML(D, 'ftm-ch') + '</div></footer>';
  };

  /* ---------------------------------------------------------------- build section list */
  function sectionsHTML(D, T, recipe) {
    if (!recipe || !recipe.length) return '';
    var out = [];
    recipe.forEach(function (item) {
      var kind = item[0], variant = item[1], alt = !!item[2];
      var fn = SEC[kind] && SEC[kind][variant];
      if (!fn) return;
      // data-empty guards
      if (kind === 'trust' && variant === 'logos') { if (!(D.trust.length || D.regions.length || D.services.length)) return; }
      else if ((kind === 'trust' || kind === 'metrics') && !D.trust.length) return;
      if (kind === 'services' && !D.services.length) return;
      if (kind === 'works' && !D.works.length) return;
      if (kind === 'process' && !D.process.length) return;
      if (kind === 'faq' && !D.faq.length) return;
      if (kind === 'contact' && !(D.phone || D.email || D.addr || D.hours)) return;
      if (kind === 'cta' && !(D.phone || D.ctaLabel)) return;
      if (kind === 'band' && D.services.length + D.regions.length < 2 && !D.short) return;
      var inner = fn(D, T, alt);
      if (!inner) return;
      if (kind === 'cta') { out.push(inner); return; }
      out.push(sec(kind, alt, inner, item[3] || ''));
    });
    return out.join('\n');
  }

  /* ---------------------------------------------------------------- section CSS (token-driven) */
  var SEC_CSS = `
.sh-lead{margin-top:14px}
.sh{margin-bottom:44px;max-width:820px}
/* ---------- about ---------- */
.ab-split{display:grid;grid-template-columns:1.05fr .95fr;gap:clamp(28px,5vw,72px);align-items:center}
.ab-split .lead{margin-top:20px}
.ab-chips{margin-top:24px}
.ab-m{position:relative;aspect-ratio:4/4.6;border-radius:var(--rad2);overflow:hidden;background:var(--card)}
.ab-m img{width:100%;height:100%;object-fit:cover}
.ab-m figcaption{position:absolute;left:14px;bottom:12px;color:#fff;font-size:12.5px;font-weight:600;text-shadow:0 1px 8px rgba(0,0,0,.6)}
.ab-m.noph{display:grid;place-items:center;background:linear-gradient(140deg,var(--card),color-mix(in srgb,var(--ac) 38%,var(--card)))}
.ab-m.noph b{font-family:var(--head);font-size:clamp(90px,14vw,180px);line-height:1;opacity:.9;color:var(--ac)}
.ab-st{display:grid;grid-template-columns:1.25fr .75fr;gap:clamp(24px,4vw,56px);align-items:end}
.ab-st-t{font-size:clamp(30px,5vw,64px);font-weight:var(--w1);line-height:1.08;margin-top:14px;letter-spacing:var(--track)}
.ab-st-b .lead{font-size:clamp(16px,1.35vw,19px)}
.ab-ed{display:grid;grid-template-columns:1fr 1.15fr;gap:clamp(24px,4vw,64px);align-items:start}
.ab-ed-n{display:block;font-family:var(--mono);font-size:12px;color:var(--mut);margin-bottom:44px;letter-spacing:.1em}
.ab-ed-r .lead{margin-top:6px}
.ab-bento{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:minmax(170px,auto);gap:12px}
.abb{border:1px solid var(--line);border-radius:var(--rad2);padding:26px;background:var(--card);display:flex;flex-direction:column;justify-content:space-between;gap:10px;min-width:0}
.abb-main{grid-column:span 2;grid-row:span 2;background:transparent;justify-content:flex-start;gap:0}
.abb-main .lead{margin-top:16px}
.abb-ph{padding:0;overflow:hidden}
.abb-ph img{width:100%;height:100%;object-fit:cover}
.abb-mark{align-items:center;justify-content:center}
.abb-mark b{font-family:var(--head);font-size:72px;line-height:1;color:var(--ac)}
.abb-stat b{font-family:var(--head);font-size:clamp(22px,2.4vw,34px);font-weight:var(--w2);letter-spacing:var(--track);line-height:1.1}
.abb-stat span,.abb-lb{font-size:12.5px;color:var(--mut)}
.abb-reg{grid-column:span 2}
.ab-pl{border-radius:var(--rad2);padding:clamp(28px,5vw,72px);background:var(--ac);color:var(--acfg)}
.ab-pl-t{font-size:clamp(30px,5.6vw,76px);font-weight:var(--w1);line-height:1.05;margin-top:14px;letter-spacing:var(--track)}
.ab-pl-p{font-size:clamp(16px,1.5vw,21px);line-height:1.65;margin-top:20px;max-width:62ch;opacity:.92}
.ab-pl-r{display:flex;flex-wrap:wrap;gap:8px 18px;margin-top:26px;font-size:13.5px;font-weight:700;opacity:.85}
.ab-pl-r span::before{content:"— ";opacity:.6}
.ab-side{display:grid;grid-template-columns:.9fr 1.1fr;gap:clamp(24px,5vw,72px);align-items:start}
.ab-side-l{position:sticky;top:96px}
.ab-meta{margin-top:30px;border-top:1px solid var(--line)}
.ab-meta div{display:grid;grid-template-columns:110px 1fr;gap:14px;padding:13px 0;border-bottom:1px solid var(--line);font-size:14.5px}
.ab-meta dt{color:var(--mut)}
.ab-meta dd{font-weight:600}
@media(max-width:860px){
.ab-split,.ab-st,.ab-ed,.ab-side{grid-template-columns:1fr}
.ab-side-l{position:static}
.ab-m{aspect-ratio:16/11}
.ab-bento{grid-template-columns:repeat(2,1fr)}
.abb-main{grid-column:span 2;grid-row:auto}
.abb-reg{grid-column:span 2}
.ab-ed-n{margin-bottom:18px}
}
/* ---------- trust ---------- */
.tr-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:0 26px}
.tr-st{border-top:1px solid var(--line);padding:22px 0 4px}
.tr-st b{display:block;font-family:var(--head);font-size:clamp(24px,3vw,42px);font-weight:var(--w2);letter-spacing:var(--track);line-height:1.12;font-variant-numeric:tabular-nums}
.tr-st span{display:block;margin-top:8px;color:var(--mut);font-size:13.5px}
.tr-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px}
.tr-c{display:flex;flex-direction:column;gap:8px;padding:24px;border:1px solid var(--line);border-radius:var(--rad2);background:var(--card);min-width:0}
.tr-c i{font-style:normal;font-family:var(--mono);font-size:11px;color:var(--ac)}
.tr-c b{font-family:var(--head);font-size:clamp(22px,2.6vw,36px);font-weight:var(--w2);line-height:1.15;letter-spacing:var(--track)}
.tr-c span{color:var(--mut);font-size:13.5px}
.tr-rows{border-top:1px solid var(--line)}
.tr-w{display:flex;justify-content:space-between;align-items:baseline;gap:20px;padding:20px 0;border-bottom:1px solid var(--line)}
.tr-l{color:var(--mut);font-size:14px}
.tr-v{font-family:var(--head);font-size:clamp(20px,2.6vw,36px);font-weight:var(--w2);letter-spacing:var(--track);text-align:right;line-height:1.2}
.tr-ticker{overflow:hidden;white-space:nowrap;border-block:1px solid var(--line);padding:16px 0;margin:0 calc(50% - 50vw)}
.tr-tk{display:inline-flex;align-items:center;gap:14px;animation:tr-tk 34s linear infinite;will-change:transform}
.tr-tk span{font-family:var(--head);font-size:clamp(20px,2.6vw,34px);font-weight:var(--w2);letter-spacing:var(--track);margin-left:28px}
.tr-tk i{font-style:normal;color:var(--mut);font-size:13px;text-transform:uppercase;letter-spacing:.12em}
.tr-ticker:hover .tr-tk{animation-play-state:paused}
@keyframes tr-tk{to{transform:translateX(-33.333%)}}
.tr-inline{display:flex;flex-wrap:wrap;gap:12px 34px}
.tr-i{display:flex;align-items:baseline;gap:10px}
.tr-i b{font-family:var(--head);font-size:clamp(18px,2vw,26px);font-weight:var(--w2);letter-spacing:var(--track)}
.tr-i span{color:var(--mut);font-size:13.5px}
/* hero trust bar */
.tr-bar{display:grid;grid-template-columns:repeat(4,1fr);background:rgba(12,14,18,.55);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);color:#fff;text-align:left}
.tr-bar>div{padding:20px 22px;border-left:1px solid rgba(255,255,255,.18);display:flex;flex-direction:column;gap:3px;min-width:0}
.tr-bar>div:first-child{border-left:0}
.tr-bar small{font-family:var(--mono);font-size:10.5px;letter-spacing:.12em;opacity:.65}
.tr-bar b{font-family:var(--head);font-size:16px;font-weight:700;line-height:1.3}
.tr-bar span{font-size:12.5px;opacity:.75}
@media(max-width:760px){.tr-bar{grid-template-columns:repeat(2,1fr)}.tr-bar>div:nth-child(3){border-left:0}.tr-bar>div:nth-child(n+3){border-top:1px solid rgba(255,255,255,.18)}}
/* ---------- services ---------- */
.sv-n{font-family:var(--mono);font-size:11.5px;font-weight:700;color:var(--ac);letter-spacing:.06em}
.sv-b{margin-top:16px;display:grid;gap:6px}
.sv-b li{position:relative;padding-left:13px;font-size:13.5px;color:var(--mut);line-height:1.5}
.sv-b li::before{content:"";position:absolute;left:0;top:.62em;width:4px;height:4px;border-radius:50%;background:var(--ac);opacity:.85}
.sv-cards{display:grid;gap:14px}
.sv-cards.n1{grid-template-columns:1fr}
.sv-cards.n2{grid-template-columns:repeat(2,1fr)}
.sv-cards.n3,.sv-cards.n5{grid-template-columns:repeat(3,1fr)}
.sv-cards.n4{grid-template-columns:repeat(4,1fr)}
.sv-c{border:1px solid var(--line);border-radius:var(--rad2);padding:28px 26px;background:var(--card);transition:transform .3s ease,border-color .3s ease;min-width:0}
.sv-c:hover{transform:translateY(-4px);border-color:var(--ac)}
.sv-c.hi{background:linear-gradient(180deg,color-mix(in srgb,var(--ac) 16%,var(--card)),var(--card))}
.sv-c h3{font-size:20px;margin-top:14px;line-height:1.25}
.sv-c p{margin-top:10px;color:var(--mut);font-size:15px;line-height:1.62}
.sv-bento{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
.svb{border:1px solid var(--line);border-radius:var(--rad2);padding:26px;background:var(--card);display:flex;flex-direction:column;min-width:0;transition:border-color .3s}
.svb:hover{border-color:var(--ac)}
.svb h3{font-size:19px;margin-top:12px;line-height:1.25}
.svb p{margin-top:8px;color:var(--mut);font-size:14.5px;line-height:1.6}
.svb-main{grid-column:span 2;grid-row:span 2;padding:32px}
.svb-main h3{font-size:clamp(24px,2.6vw,36px);margin-top:14px}
.svb-main p{font-size:16px}
.svb-ph{margin-top:auto;padding-top:22px}
.svb-ph img{width:100%;aspect-ratio:16/8.5;object-fit:cover;border-radius:var(--rad)}
.sv-bento.n2{grid-template-columns:repeat(2,1fr)}.sv-bento.n2 .svb-main{grid-row:auto}
.sv-bento.n3 .svb:nth-child(3),.sv-bento.n4 .svb:nth-child(4){grid-column:span 2}
.sv-bento.n1{grid-template-columns:1fr}.sv-bento.n1 .svb-main{grid-column:auto;grid-row:auto}
.sv-rows{border-top:1px solid var(--line)}
.svr{display:grid;grid-template-columns:70px 1fr 1.25fr 36px;gap:14px 24px;align-items:baseline;padding:30px 0;border-bottom:1px solid var(--line);transition:padding .3s ease,background .3s ease}
.svr:hover{padding-left:12px}
.svr-n{font-family:var(--mono);font-size:12px;color:var(--ac)}
.svr h3{font-size:clamp(20px,2vw,28px);font-weight:var(--w2);line-height:1.25}
.svr-d p{color:var(--mut);font-size:15px;line-height:1.62}
.svr-d .sv-b{margin-top:10px}
.svr-a{font-size:18px;color:var(--mut);transition:transform .3s,color .3s}
.svr:hover .svr-a{transform:translate(4px,-4px);color:var(--ac)}
.sv-tbl{border-top:1px solid var(--line2,var(--fg))}
.svt{display:grid;grid-template-columns:120px 1fr 1.35fr;gap:14px 28px;align-items:start;padding:30px 0;border-bottom:1px solid var(--line)}
.svt b{font-family:var(--head);font-size:clamp(30px,3.4vw,54px);font-weight:var(--w1);line-height:.95;color:transparent;-webkit-text-stroke:1px var(--ac);letter-spacing:var(--track)}
.svt h3{font-size:clamp(19px,1.9vw,26px);margin-top:4px;line-height:1.25}
.svt p{color:var(--mut);font-size:15px;line-height:1.62}
.sv-tabs{display:grid;grid-template-columns:.85fr 1.15fr;gap:clamp(20px,4vw,56px);align-items:start}
.svt-list{display:flex;flex-direction:column;border-top:1px solid var(--line)}
.svt-list button{display:flex;align-items:baseline;gap:14px;text-align:left;padding:20px 4px;border-bottom:1px solid var(--line);font-family:var(--head);font-size:clamp(18px,1.8vw,24px);font-weight:var(--w2);letter-spacing:var(--track);color:var(--mut);transition:color .25s,padding .25s;line-height:1.25}
.svt-list button span{font-family:var(--mono);font-size:11.5px;color:var(--ac)}
.svt-list button.on,.svt-list button:hover{color:var(--fg);padding-left:12px}
.svt-p{padding:clamp(22px,3vw,40px);border:1px solid var(--line);border-radius:var(--rad2);background:var(--card)}
.svt-p h3{font-size:clamp(22px,2.4vw,32px)}
.svt-p p{margin-top:14px;color:var(--mut);font-size:16px;line-height:1.7}
.svt-p .sv-b{margin-top:20px}
.sv-acc{border-top:1px solid var(--line)}
.sva{border-bottom:1px solid var(--line)}
.sva summary{display:flex;align-items:center;gap:16px;padding:22px 4px;list-style:none}
.sva summary::-webkit-details-marker{display:none}
.sva-n{font-family:var(--mono);font-size:12px;color:var(--ac)}
.sva-t{font-family:var(--head);font-size:clamp(18px,1.9vw,25px);font-weight:var(--w2);letter-spacing:var(--track);flex:1;line-height:1.25}
.sva summary i,.pqa summary i,.pqn summary i{width:26px;height:26px;flex:none;border-radius:50%;border:1px solid var(--line);position:relative;transition:transform .3s,background .3s}
.sva summary i::before,.pqa summary i::before,.pqn summary i::before{content:"";position:absolute;left:50%;top:50%;width:10px;height:1.5px;background:currentColor;transform:translate(-50%,-50%)}
.sva summary i::after,.pqa summary i::after,.pqn summary i::after{content:"";position:absolute;left:50%;top:50%;width:1.5px;height:10px;background:currentColor;transform:translate(-50%,-50%);transition:transform .3s}
details[open]>summary i{background:var(--ac);border-color:var(--ac);color:var(--acfg)}
details[open]>summary i::after{transform:translate(-50%,-50%) scaleY(0)}
.sva-b{padding:0 4px 26px 58px}
.sva-b p{color:var(--mut);font-size:15.5px;line-height:1.7;max-width:68ch}
.sv-tiles-lead{max-width:64ch;color:var(--mut);font-size:clamp(15px,1.3vw,18px);margin-bottom:28px}
.sv-tiles{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
.svtl{border:1px solid var(--line);border-radius:var(--rad2);background:var(--card);padding:22px;aspect-ratio:1/1;display:flex;flex-direction:column;gap:10px;transition:transform .3s ease;min-width:0}
.svtl:hover{transform:translateY(-5px) rotate(-.8deg)}
.svtl b{font-family:var(--mono);font-size:11.5px;color:var(--mut)}
.svtl h3{font-size:clamp(16px,1.4vw,21px);margin-top:auto;line-height:1.25}
.svtl p{font-size:13px;color:var(--mut);line-height:1.5}
.svtl.hi{background:var(--ac);color:var(--acfg);border-color:var(--ac)}
.svtl.hi b,.svtl.hi p{color:inherit;opacity:.8}
.sv-sticky{display:grid;grid-template-columns:.8fr 1.2fr;gap:clamp(24px,4vw,64px);align-items:start}
.sv-st-l{position:sticky;top:96px}
.sv-st-r{margin-top:20px}
.sv-st-r2{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}
.svs{border:1px solid var(--line);border-radius:var(--rad2);padding:26px;background:var(--card);min-width:0}
.svs.hi{border-color:var(--ac)}
.svs h3{font-size:20px;margin-top:12px}
.svs p{margin-top:8px;color:var(--mut);font-size:14.5px;line-height:1.6}
@media(max-width:980px){.sv-cards.n4{grid-template-columns:repeat(2,1fr)}.sv-tiles{grid-template-columns:repeat(2,1fr)}}
@media(max-width:760px){
.sv-cards.n2,.sv-cards.n3,.sv-cards.n4,.sv-cards.n5{grid-template-columns:1fr}
.sv-bento,.sv-bento.n2{grid-template-columns:1fr}
.svb-main{grid-column:auto;grid-row:auto}
.svr{grid-template-columns:44px 1fr;gap:8px 12px}.svr-a{display:none}.svr-d{grid-column:2}
.svt{grid-template-columns:60px 1fr}.svt>div{grid-column:2}
.sv-tabs,.sv-sticky{grid-template-columns:1fr}
.sv-st-l{position:static}
.sv-st-r2{grid-template-columns:1fr}
.sva-b{padding-left:4px}
}
/* ---------- works ---------- */
.wk-grid{display:grid;gap:10px}
.wk-grid figure{position:relative;overflow:hidden;border-radius:min(var(--rad2),20px);background:var(--card);min-height:160px}
.wk-grid img{width:100%;height:100%;object-fit:cover;transition:transform .7s cubic-bezier(.2,.7,.2,1)}
.wk-grid figure:hover img{transform:scale(1.05)}
.wk-grid figcaption,.wkc figcaption,.wk-mas figcaption{position:absolute;left:0;right:0;bottom:0;padding:36px 14px 12px;color:#fff;font-size:13px;font-weight:600;line-height:1.35;background:linear-gradient(0deg,rgba(0,0,0,.62),transparent);text-shadow:0 1px 6px rgba(0,0,0,.5);display:flex;gap:8px;align-items:baseline}
.wk-grid figcaption b,.wkc figcaption b,.wk-mas figcaption b{font-family:var(--mono);font-size:10.5px;opacity:.8;font-weight:500}
.wk-grid.g1{grid-template-columns:1fr}.wk-grid.g1 figure{aspect-ratio:16/8.5}
.wk-grid.g2{grid-template-columns:repeat(2,1fr)}.wk-grid.g2 figure{aspect-ratio:4/3}
.wk-grid.g3{grid-template-columns:2fr 1fr;grid-template-rows:repeat(2,minmax(180px,240px))}.wk-grid.g3 figure:first-child{grid-row:span 2}
.wk-grid.g4{grid-template-columns:repeat(2,1fr)}.wk-grid.g4 figure{aspect-ratio:16/10}
.wk-grid.g5{grid-template-columns:2fr 1fr 1fr;grid-template-rows:repeat(2,minmax(170px,225px))}.wk-grid.g5 figure:first-child{grid-row:span 2}
.wk-grid.g6{grid-template-columns:repeat(3,1fr)}.wk-grid.g6 figure{aspect-ratio:4/3}
.wk-grid.g7{grid-template-columns:repeat(4,1fr);grid-auto-rows:minmax(150px,215px)}.wk-grid.g7 figure:first-child{grid-column:span 2;grid-row:span 2}
.wk-mas{columns:3;column-gap:10px}
.wk-mas figure{position:relative;break-inside:avoid;margin-bottom:10px;border-radius:min(var(--rad2),18px);overflow:hidden;background:var(--card)}
.wk-mas img{width:100%;height:auto;transition:transform .7s ease}
.wk-mas figure:hover img{transform:scale(1.04)}
.wk-film{display:flex;gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;padding:4px 24px 18px;margin:0 -24px;scrollbar-width:thin}
.wk-film figure{flex:0 0 min(74%,720px);scroll-snap-align:start;border-radius:var(--rad2);overflow:hidden;background:var(--card);position:relative}
.wk-film figure:first-child{flex-basis:min(84%,840px)}
.wk-film img{width:100%;aspect-ratio:16/10.5;object-fit:cover}
.wk-film figcaption{padding:14px 18px 18px;display:flex;gap:10px;align-items:baseline;font-size:14.5px;font-weight:600}
.wk-film figcaption b{font-family:var(--mono);font-size:11px;color:var(--ac)}
.wk-stack{padding:0 0 10vh}
.wks{position:sticky;top:calc(70px + var(--i)*14px);height:min(76vh,720px);border-radius:24px;overflow:hidden;margin:0 auto 5vh;max-width:1320px;box-shadow:0 30px 80px -40px rgba(0,0,0,.5);background:var(--card)}
.wks img{width:100%;height:100%;object-fit:cover}
.wks figcaption{position:absolute;left:0;right:0;bottom:0;padding:60px 30px 26px;background:linear-gradient(0deg,rgba(0,0,0,.66),transparent);color:#fff;display:flex;flex-direction:column;gap:6px}
.wks figcaption span{font-family:var(--mono);font-size:11px;letter-spacing:.14em;opacity:.8}
.wks figcaption b{font-family:var(--head);font-size:clamp(20px,2.6vw,34px);font-weight:var(--w2);letter-spacing:var(--track);line-height:1.2}
.wk-collage{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
.wkc{position:relative;border-radius:min(var(--rad2),18px);overflow:hidden;background:var(--card);aspect-ratio:1/1}
.wkc:nth-child(3n+1){grid-column:span 2;grid-row:span 2;aspect-ratio:auto}
.wkc img{width:100%;height:100%;object-fit:cover;transition:transform .7s ease}
.wkc:hover img{transform:scale(1.04)}
.wk-slides{display:grid;grid-template-columns:1.45fr .75fr;gap:clamp(20px,4vw,56px);align-items:start}
.wksl-stage{position:relative;border-radius:var(--rad2);overflow:hidden;background:var(--card);aspect-ratio:16/10}
.wksl{position:absolute;inset:0;opacity:0;transition:opacity .6s ease;pointer-events:none}
.wksl.on{opacity:1;pointer-events:auto}
.wksl img{width:100%;height:100%;object-fit:cover}
.wksl figcaption{position:absolute;left:0;right:0;bottom:0;padding:60px 24px 20px;color:#fff;font-size:15px;font-weight:600;background:linear-gradient(0deg,rgba(0,0,0,.6),transparent)}
.wksl-list h2{margin-bottom:26px}
.wksl-list button{display:flex;gap:14px;align-items:baseline;width:100%;text-align:left;padding:14px 2px;border-top:1px solid var(--line);font-size:15px;color:var(--mut);transition:color .25s,padding .25s}
.wksl-list button i{font-style:normal;font-family:var(--mono);font-size:11px;color:var(--ac)}
.wksl-list button.on,.wksl-list button:hover{color:var(--fg);padding-left:10px}
.wk-plates{display:grid;grid-template-columns:repeat(2,1fr);gap:22px 14px}
.wk-plates figure{min-width:0}
.wkp-im{border-radius:var(--rad2);overflow:hidden;background:var(--card);aspect-ratio:4/3}
.wkp-im img{width:100%;height:100%;object-fit:cover;transition:transform .7s ease}
.wk-plates figure:hover img{transform:scale(1.04)}
.wk-plates figcaption{display:flex;gap:12px;align-items:baseline;padding:14px 4px 0;font-size:14.5px;font-weight:600}
.wk-plates figcaption b{font-family:var(--mono);font-size:11px;color:var(--ac);font-weight:500}
@media(max-width:860px){
.wk-film{margin:0 -18px;padding:4px 18px 16px}
.wk-grid.g7{grid-template-columns:repeat(2,1fr);grid-auto-rows:auto}.wk-grid.g7 figure{aspect-ratio:1/1}.wk-grid.g7 figure:first-child{grid-column:span 2;grid-row:auto;aspect-ratio:16/10}
.wk-grid.g5{grid-template-columns:1fr 1fr;grid-template-rows:auto}.wk-grid.g5 figure{aspect-ratio:1/1}.wk-grid.g5 figure:first-child{grid-column:span 2;grid-row:auto;aspect-ratio:16/10}
.wk-grid.g3{grid-template-columns:1fr 1fr;grid-template-rows:auto}.wk-grid.g3 figure{aspect-ratio:1/1}.wk-grid.g3 figure:first-child{grid-column:span 2;grid-row:auto;aspect-ratio:16/10}
.wk-grid.g6{grid-template-columns:repeat(2,1fr)}
.wk-mas{columns:2}
.wk-collage{grid-template-columns:repeat(2,1fr)}
.wkc:nth-child(3n+1){grid-column:auto;grid-row:auto;aspect-ratio:1/1}
.wk-slides{grid-template-columns:1fr}
.wk-plates{grid-template-columns:1fr}
.wks{height:62vh}
}
@media(max-width:560px){.wk-grid.g2,.wk-grid.g4{grid-template-columns:1fr}.wk-mas{columns:1}.wk-tiles{grid-template-columns:1fr}}
/* ---------- process ---------- */
.pr-steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));border-top:1px solid var(--line2,var(--fg))}
.pr-s{padding:26px 22px 6px 0}
.pr-s b{font-family:var(--mono);font-size:11.5px;letter-spacing:.12em;color:var(--ac)}
.pr-s h3{font-size:19px;margin:12px 0 6px}
.pr-s p{color:var(--mut);font-size:14.5px;line-height:1.6}
.pr-rail{border-left:1px solid var(--line);margin-left:18px}
.pr-r{position:relative;padding:0 0 34px 34px}
.pr-r:last-child{padding-bottom:0}
.pr-r::before{content:"";position:absolute;left:-5px;top:6px;width:9px;height:9px;border-radius:50%;background:var(--ac);box-shadow:0 0 0 5px color-mix(in srgb,var(--ac) 20%,transparent)}
.pr-r>b{font-family:var(--mono);font-size:11.5px;color:var(--ac);letter-spacing:.1em}
.pr-r h3{font-size:21px;margin:6px 0 4px}
.pr-r p{color:var(--mut);font-size:15px;line-height:1.6;max-width:60ch}
.pr-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px}
.pr-c{border:1px solid var(--line);border-radius:var(--rad2);padding:24px;background:var(--card);min-width:0}
.pr-c b{font-family:var(--mono);font-size:11.5px;color:var(--ac)}
.pr-c h3{font-size:19px;margin:12px 0 6px}
.pr-c p{color:var(--mut);font-size:14.5px;line-height:1.6}
.pr-big{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:24px}
.pr-b{position:relative;padding-top:18px;border-top:1px solid var(--line)}
.pr-b i{position:absolute;right:0;top:8px;font-style:normal;font-family:var(--head);font-size:clamp(54px,6vw,92px);font-weight:var(--w1);line-height:1;color:transparent;-webkit-text-stroke:1px color-mix(in srgb,var(--ac) 55%,transparent);opacity:.9}
.pr-b h3{font-size:21px;margin-top:36px;line-height:1.25}
.pr-b p{color:var(--mut);font-size:14.5px;line-height:1.6;margin-top:6px;position:relative}
/* ---------- faq ---------- */
.pq-acc{border-top:1px solid var(--line);max-width:860px}
.pqa,.pqn{border-bottom:1px solid var(--line)}
.pqa summary,.pqn summary{display:flex;align-items:center;gap:16px;padding:22px 2px;list-style:none}
.pqa summary::-webkit-details-marker,.pqn summary::-webkit-details-marker{display:none}
.pqa-q{flex:1;font-family:var(--head);font-size:clamp(16px,1.5vw,20px);font-weight:var(--w2);letter-spacing:var(--track);line-height:1.4}
.pqa-a{padding:0 2px 24px 0}
.pqa-a p{color:var(--mut);font-size:15.5px;line-height:1.72;max-width:70ch}
.pq-two{display:grid;grid-template-columns:repeat(2,1fr);gap:0 28px;border-top:1px solid var(--line)}
.pqn summary b{font-family:var(--mono);font-size:12px;color:var(--ac);font-weight:600}
@media(max-width:760px){.pq-two{grid-template-columns:1fr}}
/* ---------- cta ---------- */
.ct-band{background:var(--ac);color:var(--acfg);padding:clamp(64px,8vw,110px) 0;text-align:center}
.ct-band h2{font-size:clamp(26px,3.8vw,48px);font-weight:var(--w1);letter-spacing:var(--track);line-height:1.14}
.ct-ph{display:inline-block;margin-top:26px;font-family:var(--head);font-size:clamp(32px,6vw,72px);font-weight:800;letter-spacing:-.02em;line-height:1.05}
.ct-ph:hover{opacity:.82}
.ct-band p{opacity:.85;margin-top:10px;font-size:15px}
.ct-glow{padding:clamp(40px,6vw,84px) 0}
.ctg{position:relative;overflow:hidden;border-radius:min(var(--rad2),28px);border:1px solid var(--line);background:radial-gradient(ellipse 70% 90% at 50% 0%,color-mix(in srgb,var(--ac) 42%,var(--bg2)),var(--bg2) 62%);padding:clamp(44px,6vw,92px) clamp(20px,4vw,56px);text-align:center}
.ctg h2{font-size:clamp(26px,3.6vw,48px);letter-spacing:var(--track);line-height:1.14}
.ctg p{color:var(--mut);margin:16px auto 0;max-width:56ch;font-size:16px}
.ct-inv{padding:clamp(40px,5vw,72px) 0}
.cti{display:flex;justify-content:space-between;align-items:center;gap:26px;flex-wrap:wrap;border-radius:min(var(--rad2),28px);padding:clamp(30px,4vw,58px);background:var(--fg);color:var(--bg)}
.cti h2{font-size:clamp(24px,3vw,40px);letter-spacing:var(--track);line-height:1.15}
.cti p{opacity:.7;margin-top:10px;font-size:15px}
.cti .btns{margin-top:0}
.cti .btn.ghost{box-shadow:inset 0 0 0 1.5px currentColor;color:inherit}
.ct-type{padding:clamp(60px,8vw,120px) 0;text-align:center}
.ct-type h2{font-size:clamp(22px,3vw,40px);margin-top:12px;letter-spacing:var(--track);line-height:1.15}
.ctt-ph{display:block;margin:18px 0 6px;font-family:var(--head);font-size:clamp(40px,9vw,132px);font-weight:var(--w1);letter-spacing:-.04em;line-height:1;word-break:keep-all}
.ctt-ph:hover{color:var(--ac)}
.ct-type .btns{justify-content:center;align-items:center}
.ctt-h{font-size:14px;color:var(--mut)}
.ct-split{padding:clamp(50px,7vw,100px) 0}
.cts{display:flex;justify-content:space-between;align-items:flex-end;gap:28px;flex-wrap:wrap;border-top:1px solid var(--line2,var(--fg));padding-top:38px}
.cts h2{font-size:clamp(28px,4vw,56px);letter-spacing:var(--track);line-height:1.1}
.cts .lead{margin-top:14px}
.cts .btns{margin-top:0}
/* ---------- contact ---------- */
.co-cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:24px}
.co-cols>div{border-top:2px solid var(--fg);padding-top:14px;min-width:0}
.co-cols small,.co-c small{display:block;color:var(--mut);font-size:12.5px;margin-bottom:6px}
.co-cols b{font-size:16.5px;font-weight:600;line-height:1.45;word-break:break-word}
.co-rows{border-top:1px solid var(--line)}
.co-rows>div{display:grid;grid-template-columns:130px 1fr;gap:16px;padding:16px 0;border-bottom:1px solid var(--line);align-items:baseline}
.co-rows dt{color:var(--mut);font-size:13.5px}
.co-rows dd{font-family:var(--head);font-size:clamp(16px,1.6vw,22px);font-weight:var(--w2);letter-spacing:var(--track);line-height:1.4;word-break:break-word}
.co-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px}
.co-c{border:1px solid var(--line);border-radius:var(--rad2);padding:24px;background:var(--card);display:flex;flex-direction:column;gap:6px;min-width:0}
.co-c i{font-style:normal;font-family:var(--mono);font-size:11px;color:var(--ac)}
.co-c b{font-size:16.5px;font-weight:600;line-height:1.45}
.co-ch,.chlinks{display:flex;flex-wrap:wrap;gap:8px 22px;margin-top:26px;font-size:14px;color:var(--mut)}
.co-ch a:hover,.chlinks a:hover{color:var(--ac)}
@media(max-width:640px){.co-rows>div{grid-template-columns:1fr;gap:2px}}
/* ---------- footer ---------- */
.ft{padding:42px 0 64px;border-top:1px solid var(--line);color:var(--mut);font-size:13.5px;line-height:1.7}
.ft-simple .wrap{display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap}
.ft-simple b{color:var(--fg);font-weight:600}
.ft-mega{padding:clamp(40px,6vw,80px) 0 36px}
.ftm-wm{font-family:var(--head);font-size:clamp(48px,11vw,150px);font-weight:var(--w1);letter-spacing:-.05em;line-height:.9;color:var(--fg);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ftm-row{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-top:26px;border-top:1px solid var(--line);padding-top:18px}
.ft-line .wrap{display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap}
.ft-line{padding:26px 0}
.ft-mega .chlinks{margin-top:16px}
/* ---------- band words ---------- */
.bd-words{overflow:hidden;border-block:1px solid var(--line);padding:clamp(18px,2.4vw,34px) 0;white-space:nowrap}
.bd-w{display:inline-flex;align-items:center;gap:22px;animation:bd-w 38s linear infinite;will-change:transform}
.bd-w span{font-family:var(--head);font-size:clamp(30px,5.4vw,86px);font-weight:var(--w1);letter-spacing:-.04em;line-height:1}
.bd-w i{font-style:normal;font-size:clamp(16px,2vw,30px);color:var(--ac)}
.bd-words:hover .bd-w{animation-play-state:paused}
@keyframes bd-w{to{transform:translateX(-50%)}}
@media (prefers-reduced-motion:reduce){.bd-w,.tr-tk{animation:none}}
/* ================= v2 sections ================= */
.lgstrip{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));border-top:1px solid var(--line);border-left:1px solid var(--line)}
.sec-logos{padding-top:0;padding-bottom:calc(var(--sp)*.55)}
.lgc{border-right:1px solid var(--line);border-bottom:1px solid var(--line);padding:22px 18px;text-align:center;min-width:0;display:flex;flex-direction:column;justify-content:center;gap:4px}
.lgc b{font-family:var(--head);font-size:clamp(15px,1.4vw,20px);font-weight:var(--w2);letter-spacing:var(--track);line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lgc span{font-size:11.5px;color:var(--mut);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sv-show{display:grid;gap:clamp(34px,6vw,84px)}
.sv-show-r{display:grid;grid-template-columns:1fr 1.08fr;gap:clamp(24px,4.4vw,64px);align-items:center}
.sv-show-r.rev .sv-show-t{order:2}
.sv-show-r.rev .sv-show-m{order:1}
.sv-show-t h3{font-size:clamp(23px,2.6vw,36px);margin-top:12px;line-height:1.16}
.sv-show-t p{color:var(--mut);font-size:16px;line-height:1.68;margin-top:12px;max-width:56ch}
.sv-show-t .sv-b{margin-top:18px}
.sv-show-t .sv-b li{font-size:14.5px}
.sv-show-a{display:inline-block;margin-top:20px;font-weight:700;font-size:14px;color:var(--ac);border-bottom:1px solid color-mix(in srgb,var(--ac) 45%,transparent);padding-bottom:2px}
.sv-show-a:hover{border-color:var(--ac)}
.sv-show-m{position:relative;border-radius:var(--rad2);overflow:hidden;aspect-ratio:16/11;background:var(--card);margin:0}
.sv-show-m img{width:100%;height:100%;object-fit:cover;transition:transform .8s cubic-bezier(.2,.7,.2,1)}
.sv-show-m:hover img{transform:scale(1.04)}
.sv-show-m figcaption{position:absolute;left:14px;bottom:12px;color:#fff;font-size:12px;font-weight:600;text-shadow:0 1px 8px rgba(0,0,0,.7);background:rgba(0,0,0,.28);padding:5px 10px;border-radius:999px;backdrop-filter:blur(6px)}
.wk-arc{border-top:1px solid var(--line)}
.wka{display:grid;grid-template-columns:54px 88px 1fr 160px 26px;gap:16px;align-items:center;padding:16px 6px;border-bottom:1px solid var(--line);transition:background .25s,padding .25s;min-width:0}
.wka:hover{background:var(--bg2);padding-left:14px}
.wka>i{font-style:normal;font-family:var(--mono);font-size:12px;color:var(--mut)}
.wka-th{width:88px;height:60px;overflow:hidden;border-radius:3px;background:var(--card);display:block}
.wka-th img{width:100%;height:100%;object-fit:cover;transition:transform .6s ease}
.wka:hover .wka-th img{transform:scale(1.08)}
.wka b{font-family:var(--head);font-size:clamp(17px,1.8vw,24px);font-weight:var(--w2);letter-spacing:var(--track);line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wka-r{font-size:12.5px;color:var(--mut);text-align:right;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wka em{font-style:normal;font-size:16px;color:var(--mut);text-align:right}
.wka:hover em{color:var(--ac);transform:translate(3px,-3px)}
.pr-specs{display:grid;grid-template-columns:.8fr 1.2fr;gap:clamp(24px,4.4vw,64px);align-items:start}
.pr-sp-h{position:sticky;top:92px}
.pr-sp-list{border-top:1px solid var(--fg)}
.pr-sp{display:grid;grid-template-columns:minmax(150px,.9fr) 1.15fr;gap:18px 28px;padding:20px 2px;border-bottom:1px solid var(--line);align-items:baseline}
.pr-sp dt{display:flex;align-items:baseline;gap:12px;min-width:0}
.pr-sp dt i{font-style:normal;font-family:var(--mono);font-size:11.5px;color:var(--ac);flex:none}
.pr-sp dt b{font-family:var(--head);font-size:clamp(16px,1.5vw,20px);font-weight:var(--w2);letter-spacing:var(--track);line-height:1.3}
.pr-sp dd{color:var(--mut);font-size:14.5px;line-height:1.65}
.pq-split{display:grid;grid-template-columns:.8fr 1.2fr;gap:clamp(24px,4.4vw,64px);align-items:start}
.pq-split-l{position:sticky;top:92px}
.pq-split-r{max-width:none}
.ft-cols{padding:clamp(44px,5.4vw,76px) 0 28px}
.ftc-top{display:grid;grid-template-columns:1.4fr 1fr 1.2fr 1.2fr;gap:clamp(18px,3vw,40px);padding-bottom:36px;border-bottom:1px solid var(--line)}
.ftc-brand p{margin-top:14px;font-size:13.5px;line-height:1.65;max-width:34ch}
.ftc-col{display:flex;flex-direction:column;gap:9px;font-size:13.5px;min-width:0}
.ftc-col b{font-size:11.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--mut);font-weight:700;margin-bottom:4px}
.ftc-col a,.ftc-col span{color:var(--fg);opacity:.82;overflow-wrap:anywhere;line-height:1.5}
.ftc-col a:hover{opacity:1;color:var(--ac)}
.ftc-bot{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;padding-top:18px;font-size:12.5px;color:var(--mut)}
@media(max-width:900px){.sv-show-r{grid-template-columns:1fr}.sv-show-r.rev .sv-show-t{order:0}.sv-show-r.rev .sv-show-m{order:0}.pr-specs,.pq-split{grid-template-columns:1fr}.pr-sp-h,.pq-split-l{position:static}.ftc-top{grid-template-columns:1fr 1fr}.ftc-brand{grid-column:span 2}}
@media(max-width:640px){.wka{grid-template-columns:34px 62px 1fr 18px;gap:10px;padding:12px 2px}.wka-th{width:62px;height:46px}.wka-r{display:none}.pr-sp{grid-template-columns:1fr;gap:4px}.ftc-top{grid-template-columns:1fr}}
`;

  /* ---------------------------------------------------------------- runtime JS for exported page */
  var RUNTIME_JS = [
    "(function(){",
    "var d=document;d.documentElement.classList.add('rv');",
    "var rv=[].slice.call(d.querySelectorAll('[data-rv]'));",
    "if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}})},{threshold:.1,rootMargin:'0px 0px -7% 0px'});rv.forEach(function(el){io.observe(el)});}else{rv.forEach(function(el){el.classList.add('on')});}",
    "function animCount(el){var raw=el.getAttribute('data-count');if(!raw||el.getAttribute('data-done'))return;var m=raw.match(/^(\\D*?)(\\d[\\d,.]*)(.*)$/);if(!m)return;var num=parseFloat(m[2].replace(/,/g,''));if(!isFinite(num)||num>1e9||num<=0)return;el.setAttribute('data-done','1');var dec=(m[2].split('.')[1]||'').length;var t0=0,dur=1100;function step(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur);var e=1-Math.pow(1-p,3);var v=num*e;var s=dec?v.toFixed(dec):Math.round(v).toLocaleString('en-US');el.textContent=m[1]+s+m[3];if(p<1)requestAnimationFrame(step);}requestAnimationFrame(step);}",
    "var cs=[].slice.call(d.querySelectorAll('[data-count]'));if('IntersectionObserver' in window){var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){animCount(e.target);io2.unobserve(e.target)}})},{threshold:.4});cs.forEach(function(el){io2.observe(el)});}",
    "d.addEventListener('click',function(e){",
    "var tb=e.target.closest('[data-tab]');if(tb){var box=tb.closest('[data-tabs]');if(!box)return;var k=tb.getAttribute('data-tab');box.querySelectorAll('[data-tab]').forEach(function(b){var on=b===tb;b.classList.toggle('on',on);b.setAttribute('aria-selected',on?'true':'false')});box.querySelectorAll('[data-panel]').forEach(function(p){if(p.getAttribute('data-panel')===k){p.removeAttribute('hidden')}else{p.setAttribute('hidden','')}});return;}",
    "var sl=e.target.closest('[data-slide-to]');if(sl){var sb=sl.closest('[data-slides]');if(!sb)return;var i=sl.getAttribute('data-slide-to');sb.querySelectorAll('[data-slide]').forEach(function(s){s.classList.toggle('on',s.getAttribute('data-slide')===i)});sb.querySelectorAll('[data-slide-to]').forEach(function(b){b.classList.toggle('on',b===sl)});}",
    "});",
    "var pars=[].slice.call(d.querySelectorAll('[data-par]'));if(pars.length&&!matchMedia('(prefers-reduced-motion: reduce)').matches){var tick=false;var par=function(){tick=false;var vh=innerHeight;pars.forEach(function(el){var r=el.getBoundingClientRect();if(r.bottom<0||r.top>vh)return;var sp=parseFloat(el.getAttribute('data-par'))||.1;var y=(r.top+r.height/2-vh/2)*-sp;el.style.transform='translate3d(0,'+y.toFixed(1)+'px,0)';});};addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(par)}},{passive:true});par();}",
    "[].slice.call(d.querySelectorAll('[data-ptr]')).forEach(function(box){var kids=[].slice.call(box.querySelectorAll('[data-depth]'));if(!kids.length)return;box.addEventListener('pointermove',function(e){var r=box.getBoundingClientRect();var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;kids.forEach(function(k){var dp=parseFloat(k.getAttribute('data-depth'))||6;k.style.transform='translate3d('+(-x*dp).toFixed(1)+'px,'+(-y*dp).toFixed(1)+'px,0)';});});box.addEventListener('pointerleave',function(){kids.forEach(function(k){k.style.transform='';});});});",
    "var clk=d.getElementById('pt-clock');if(clk){var f=function(){var n=new Date();clk.textContent=String(n.getHours()).padStart(2,'0')+':'+String(n.getMinutes()).padStart(2,'0');};f();setInterval(f,15000);}",
    "var pdt=d.getElementById('pt-date');if(pdt){var dd=new Date();pdt.textContent=['SUN','MON','TUE','WED','THU','FRI','SAT'][dd.getDay()]+' '+String(dd.getDate()).padStart(2,'0')+' '+['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'][dd.getMonth()]+' '+dd.getFullYear();}",
    "[].slice.call(d.querySelectorAll('[data-drag]')).forEach(function(w){var tb=w.querySelector('.ptb');if(!tb)return;var sx,sy,ox,oy,on=false;tb.addEventListener('pointerdown',function(e){on=true;sx=e.clientX;sy=e.clientY;ox=w.offsetLeft;oy=w.offsetTop;w.style.right='auto';try{tb.setPointerCapture(e.pointerId)}catch(_){};});tb.addEventListener('pointermove',function(e){if(!on)return;w.style.left=(ox+e.clientX-sx)+'px';w.style.top=(oy+e.clientY-sy)+'px';});tb.addEventListener('pointerup',function(){on=false});});",
    "})();"
  ].join("\n");

  /* ---------------------------------------------------------------- public surface */
  window.SITEGEN = {
    esc: esc, FONTS: FONTS, SANS: SANS, SERIF: SERIF, MONO: MONO,
    color: { hex2rgb: hex2rgb, rgb2hex: rgb2hex, mix: mix, lum: lum, onColor: onColor, hue: hue, isHex: isHex },
    text: { josa: josa, withJosa: withJosa, clip: clip, firstSent: firstSent, words: words, headParts: headParts, isLatin: isLatin },
    normalize: normalize, themeOf: themeOf,
    partials: { brandHTML: brandHTML, navHTML: navHTML, ctaBtn: ctaBtn, ghostBtn: ghostBtn, regionsHTML: regionsHTML, haloHead: haloHead, channelsHTML: channelsHTML, trustBar: trustBar, photoAt: photoAt, imgTag: imgTag, hasPhoto: hasPhoto, splitHeadHTML: splitHeadHTML, telDigits: telDigits },
    SEC: SEC, sectionsHTML: sectionsHTML, baseCSS: baseCSS, SEC_CSS: SEC_CSS, RUNTIME_JS: RUNTIME_JS,
    heroes: {}, styles: {}, build: null
  };

  function baseCSS(T) {
    var c = T.c;
    return `
:root{--bg:${c.bg};--bg2:${c.bg2 || c.bg};--card:${c.card || c.bg2 || c.bg};--fg:${c.fg};--mut:${c.mut};--line:${c.line};
--ac:${T.ac};--acfg:${T.acfg};--ac2:${T.ac2};--ac3:${T.ac3};--rad:${T.rad}px;--rad2:${T.rad2}px;
--font:${T.font};--head:${T.head};--mono:${MONO};--w1:${T.w1};--w2:${T.w2};--track:${T.track};--up:${T.up};
--sp:${T.sp}px;--maxw:${T.maxw}px;--h2s:${T.h2s};--img-fx:${T.img.fx};--img-scrim:${T.img.scrim};--img-blend:${T.img.blend};--img-pos:${T.img.pos};--img-alt0:${T.img.alt[0]};--img-alt1:${T.img.alt[1]};--img-alt2:${T.img.alt[2]};--img-alt3:${T.img.alt[3]};}
*,*::before,*::after{box-sizing:border-box}
html{-webkit-text-size-adjust:100%;scroll-behavior:smooth;scroll-padding-top:80px}
body{margin:0;font-family:var(--font);background:var(--bg);color:var(--fg);line-height:1.62;-webkit-font-smoothing:antialiased;overflow-x:hidden;font-size:16px;word-break:keep-all}
h1,h2,h3,h4,p,figure,ul,ol,dl,dd{margin:0;padding:0}
ul,ol{list-style:none}
img{display:block;max-width:100%}
a{color:inherit;text-decoration:none}
button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer}
summary{cursor:pointer}
summary::-webkit-details-marker{display:none}
.wrap{width:min(var(--maxw),100% - 48px);margin-inline:auto}
@media(max-width:700px){.wrap{width:calc(100% - 36px)}.wk-film{margin:0 -18px;padding:4px 18px 16px}}
.sec{padding:var(--sp) 0;position:relative}
.sec.alt{background:var(--bg2)}
.eyebrow{display:inline-flex;align-items:center;gap:9px;font-family:var(--mono);font-size:11.5px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:var(--ac)}
.eyebrow::before{content:"";width:20px;height:1px;background:currentColor;opacity:.55}
h1,h2,h3,h4{font-family:var(--head);font-weight:var(--w2);letter-spacing:var(--track);line-height:1.12;text-transform:var(--up);text-wrap:balance}
.h2{font-size:var(--h2s);margin-top:14px;line-height:1.1}
.lead{color:var(--mut);font-size:clamp(15.5px,1.25vw,18px);line-height:1.7;max-width:66ch}
.btns{display:flex;flex-wrap:wrap;gap:10px;margin-top:30px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:15px 26px;border-radius:var(--rad);background:var(--ac);color:var(--acfg);font-weight:700;font-size:15px;letter-spacing:-.01em;line-height:1.2;transition:transform .25s ease,filter .25s ease,box-shadow .25s ease;white-space:nowrap}
.btn:hover{transform:translateY(-2px);filter:brightness(1.08)}
.btn.ghost{background:transparent;color:inherit;box-shadow:inset 0 0 0 1.5px currentColor}
.btn.light{background:#fff;color:#111}
.chips{display:flex;flex-wrap:wrap;gap:7px}
.chip{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:999px;border:1px solid var(--line);font-size:13px;line-height:1.4;color:var(--fg);background:color-mix(in srgb,var(--fg) 4%,transparent);white-space:nowrap}
.noimg{background:linear-gradient(135deg,var(--card) 0%,color-mix(in srgb,var(--ac) 55%,var(--card)) 160%);position:relative;overflow:hidden}
.gd{filter:var(--img-fx);object-position:var(--img-pos)}
/* 사진 아트 디렉션 오버레이 — 히어로를 뺀 모든 사진 슬롯(소개·쇼케이스·작품 갤러리·아카이브)에 스크림/틴트를 자동 적용 */
.abb-ph,.svb-ph,.wkp-im,.wka-th{position:relative}
.ab-m::after,.abb-ph::after,.sv-show-m::after,.wk-grid figure::after,.wk-mas figure::after,.wk-film figure::after,.wks::after,.wkc::after,.wksl::after,.wkp-im::after,.wka-th::after{content:"";position:absolute;inset:0;pointer-events:none;background:var(--img-scrim);mix-blend-mode:var(--img-blend);z-index:1}
.svb-ph::after{content:"";position:absolute;left:0;right:0;bottom:0;aspect-ratio:16/8.5;border-radius:var(--rad);pointer-events:none;background:var(--img-scrim);mix-blend-mode:var(--img-blend);z-index:1}
.wk-film figure::after{inset:0 0 auto 0;aspect-ratio:16/10.5}
.ab-m figcaption,.sv-show-m figcaption,.wk-grid figcaption,.wkc figcaption,.wk-mas figcaption,.wks figcaption,.wksl figcaption{z-index:2}
.wk-film figcaption{position:relative;z-index:2}
html.rv [data-rv]{opacity:0;transform:translateY(26px);transition:opacity .85s cubic-bezier(.2,.7,.2,1),transform .85s cubic-bezier(.2,.7,.2,1);transition-delay:calc(var(--i,0)*65ms)}
html.rv [data-rv].on{opacity:1;transform:none}
.fab{position:fixed;right:18px;bottom:18px;z-index:80;display:inline-flex;align-items:center;gap:8px;padding:13px 18px;border-radius:999px;background:var(--ac);color:var(--acfg);font-weight:800;font-size:14px;box-shadow:0 14px 40px -10px rgba(0,0,0,.42);transition:transform .25s}
.fab:hover{transform:translateY(-2px)}
.fab svg{width:17px;height:17px}
@media(min-width:901px){.fab{display:none}}
/* nav */
.ann{font-size:12.5px;line-height:1.4;position:relative;z-index:60}
.ann-in{width:min(var(--maxw),100% - 32px);margin:0 auto;padding:9px 0;display:flex;justify-content:center;text-align:center}
.ann-dark{background:#fff;color:#111;font-weight:600}
.ann-grad{background:linear-gradient(90deg,var(--ac),#b05cff 52%,#ff6f9d 100%);color:#fff;font-weight:700}
.ann-yellow{background:#ffd400;color:#111;font-weight:800;font-size:11.5px;letter-spacing:.06em;text-transform:uppercase}
.ann-black{background:#000;color:#fff;font-size:12px}
.ann-ac{background:var(--ac);color:var(--acfg);font-weight:700}
.nav{position:absolute;top:0;left:0;right:0;z-index:50;display:flex;align-items:center;justify-content:space-between;gap:18px;padding:18px 32px;color:#fff}
.nav.solid{position:sticky;background:color-mix(in srgb,var(--bg) 82%,transparent);backdrop-filter:blur(16px) saturate(1.3);-webkit-backdrop-filter:blur(16px) saturate(1.3);border-bottom:1px solid var(--line);color:var(--fg)}
.nav.ov{position:absolute;color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.45),0 2px 16px rgba(0,0,0,.6)}
.nav-r{display:flex;align-items:center;gap:14px;min-width:0}
.nav-txt{font-size:13px;color:var(--mut);white-space:nowrap}
.nav.pill{position:absolute;top:14px;left:50%;transform:translateX(-50%);width:min(1160px,calc(100% - 28px));padding:9px 10px 9px 20px;border-radius:999px;background:color-mix(in srgb,var(--bg) 70%,transparent);border:1px solid var(--line);backdrop-filter:blur(18px) saturate(1.4);-webkit-backdrop-filter:blur(18px) saturate(1.4);color:var(--fg)}
.nav.pill .nav-cta{border-radius:999px;padding:9px 16px}
.nav.center{position:sticky;top:0;background:color-mix(in srgb,var(--bg) 92%,transparent);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-bottom:1px solid var(--line);color:var(--fg);display:grid;grid-template-columns:1fr auto 1fr;align-items:center}
.nav.center .nav-l-left{justify-content:flex-start}
.nav.center .nav-l-right{justify-content:flex-end}
.nav.center .brand{justify-content:center}
.nav.search{position:sticky;top:0;background:var(--bg);border-bottom:1px solid var(--line);color:var(--fg);display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding:15px 30px}
.nav.search .brand{justify-self:center;font-size:24px;letter-spacing:-.03em}
.nav.search .brand .mk{display:none}
.nav.search .nav-txt:last-child{justify-self:end}
.nav.minimal{position:sticky;top:0;background:var(--bg);border-bottom:1px solid var(--line);color:var(--fg);padding:14px 28px}
.nav.minimal .nav-cta{background:var(--fg);color:var(--bg);border-radius:var(--rad)}
.nav-l{display:flex;gap:26px;font-size:14.5px;font-weight:500}
.nav-l a{opacity:.82;transition:opacity .2s}
.nav-l a:hover{opacity:1}
.nav-cta{padding:10px 17px;border-radius:var(--rad);background:var(--ac);color:var(--acfg);font-weight:700;font-size:13.5px;white-space:nowrap}
.nav.ov .nav-cta{background:#fff;color:#111}
.brand{display:inline-flex;align-items:center;gap:9px;font-weight:800;font-size:19px;letter-spacing:-.02em;font-family:var(--head);white-space:nowrap}
.brand img{height:32px;width:auto;max-width:170px;object-fit:contain}
.brand .mk{display:grid;place-items:center;width:32px;height:32px;border-radius:9px;background:var(--ac);color:var(--acfg);font-style:normal;font-weight:800;font-size:16px;line-height:1}
.nav.ov .brand .mk{background:#fff;color:#111}
@media(max-width:820px){.nav{padding:14px 18px}.nav-l{display:none}.brand{font-size:17px}.nav-cta{padding:9px 13px;font-size:12.5px}.nav.pill{padding-left:16px}.nav.search{padding:12px 16px}.nav.search .brand{font-size:20px}.nav.minimal{padding:12px 16px}}
@media (prefers-reduced-motion:reduce){html.rv [data-rv]{opacity:1!important;transform:none!important;transition:none!important}html{scroll-behavior:auto}}
@media print{html.rv [data-rv]{opacity:1!important;transform:none!important}}
`;
  }
})();
