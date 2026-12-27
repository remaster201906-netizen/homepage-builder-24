/* =====================================================================
 *  홈페이지 빌더 (Upgraded) — 앱 로직
 *  · 회사 정보 폼 ⇄ JSON 양방향 동기화  · 사진 업로드(Data URL) 즉시 반영
 *  · 레퍼런스 24종 원클릭 전환  · PC/태블릿/모바일 미리보기  · HTML 다운로드
 * ===================================================================== */
(function () {
  'use strict';
  var S = window.SITEGEN;
  var PRE = Array.isArray(window.PRESETS) ? window.PRESETS : [];
  var PACKS = Array.isArray(window.IMAGE_PACKS) ? window.IMAGE_PACKS : [];
  var PACK_SRC = {};
  PACKS.forEach(function (pk) { PACK_SRC[pk.hero] = 1; pk.gallery.forEach(function (g) { PACK_SRC[g.path] = 1; }); });
  var PACK_KEYWORDS = {
    construction: ['건설', '건축', '토목', '배관', '굴착', '삭기', '조경', '보강토', '옹벽', '공용부', '아파트', '현장', '보수', '시공', '도급', '해체'],
    cafe: ['카페', '로스터리', '원두', '커피', '라떼', '에스프레소', '핸드드립', '베이커리', '디저트', '브런치', '음료', 'F&B'],
    saas: ['saas', '소프트웨어', '솔루션', '자동화', '워크플로', '대시보드', 'api', '구독', '플랫폼', '데이터', '클라우드', '노코드'],
    interior: ['인테리어', '리모델링', '주방', '욕실', '주거', '도배', '목공', '수납', '도장', '가구', '공간'],
    clinic: ['치과', '병원', '의원', '진료', '클리닉', '환자', '치료', '검진', '상담실', '임플란트', '교정', '의료']
  };
  function packOf(id) { for (var i = 0; i < PACKS.length; i++) if (PACKS[i].id === id) return PACKS[i]; return null; }
  function isPackSrc(s) { return !!PACK_SRC[s]; }
  function profileText(p) {
    var m = p.meta || {}, b = p.brand || {};
    return [m.name, m.primary_category, m.business_type && m.business_type.join(' '), b.headline, b.subheadline, b.summary,
      (p.services || []).map(function (s) { return (s.title || '') + ' ' + (s.short_desc || ''); }).join(' '),
      (p.regions || []).join(' ')].join(' ').toLowerCase();
  }
  function detectPack(p) {
    var txt = profileText(p || {}), best = '', score = 0;
    PACKS.forEach(function (pk) {
      var kws = PACK_KEYWORDS[pk.id] || [], sc = 0;
      kws.forEach(function (k) { if (txt.indexOf(String(k).toLowerCase()) >= 0) sc++; });
      if (sc > score) { score = sc; best = pk.id; }
    });
    return score >= 1 ? best : '';
  }
  var $ = function (id) { return document.getElementById(id); };
  var clone = function (o) { return JSON.parse(JSON.stringify(o)); };
  var esc = S.esc;
  var LS_KEY = 'sitebuilder_upgraded_v2';
  var LS_OLD = 'sitebuilder_upgraded_v1';

  var state = {
    presetId: PRE[0] ? PRE[0].id : '',
    profile: PRE[0] ? clone(PRE[0].profile) : {},
    style: PRE[0] ? (PRE[0].suggest || 1) : 1,
    packId: '',
    autoPack: true,
    autoStylePack: true,
    packPinned: false,
    brandAccent: false,
    grading: true,
    device: 'pc',
    tab: 'styles',
    cat: 'all'
  };

  /* ---------------------------------------------------------------- toast */
  var toastTm = null;
  function toast(m) {
    var t = $('toast'); t.textContent = m; t.classList.add('on');
    clearTimeout(toastTm); toastTm = setTimeout(function () { t.classList.remove('on'); }, 2300);
  }

  /* ---------------------------------------------------------------- form spec */
  var CH_MAP = [
    ['website_domain', '웹사이트'], ['instagram', '인스타그램'], ['naver_blog', '네이버 블로그'],
    ['google_blogger', '블로그'], ['youtube', '유튜브'], ['kakao_channel', '카카오톡 채널'], ['aptville_or_directory', '기업 프로필']
  ];
  var FIELDS = [
    { sec: '기본 정보' },
    { k: 'name', l: '회사 이름' },
    { k: 'short', l: '짧은 이름 (영문·약칭 — 로고 마크·워드마크에 사용)' },
    { k: 'headline', l: '대표 문구 — 히어로 첫 화면 큰 글씨 (45자 이내 권장)' },
    { k: 'subheadline', l: '보조 문구', ta: 2 },
    { k: 'summary', l: '회사 소개 (2~3문장)', ta: 3 },
    { sec: '서비스 · 신뢰 · 과정' },
    { k: 'services', ta: 4, l: '서비스 한 줄에 하나 · "제목 | 설명 | 불릿1, 불릿2" · 맨 앞에 *를 붙이면 강조 카드' },
    { k: 'trust', ta: 3, l: '신뢰 수치 한 줄에 하나 · "라벨 | 값" (비우면 신뢰 밴드가 자동으로 빠짐)' },
    { k: 'regions', l: '지역 — 쉼표로 구분' },
    { k: 'process', ta: 3, l: '진행 과정 한 줄에 하나 · "단계 | 설명" (비우면 섹션 숨김)' },
    { k: 'faq', ta: 3, l: 'FAQ 한 줄에 하나 · "질문 | 답변" (비우면 섹션 숨김)' },
    { sec: '연락처 · 채널' },
    { k: 'phone', l: '대표 전화' },
    { k: 'ctaLabel', l: 'CTA 버튼 글자' },
    { k: 'ctaValue', l: 'CTA 값 (전화번호 또는 URL)' },
    { k: 'email', l: '이메일' },
    { k: 'hours', l: '영업·상담 시간' },
    { k: 'addr', l: '주소' },
    { k: 'ceo', l: '대표자' },
    { k: 'bizno', l: '사업자등록번호' },
    { k: 'channels', ta: 2, l: '채널 한 줄에 하나 · "이름 | 주소" (웹사이트 · 인스타그램 · 네이버 블로그 · 블로그 · 유튜브 · 카카오톡 채널 · 기업 프로필)' },
    { k: 'labels', ta: 2, l: '섹션 이름 바꾸기 (선택) · "키 | 이름" — about · aboutTitle · services · works · process · faq · contact · ctaTitle' }
  ];

  /* ---------------------------------------------------------------- profile ⇄ flat */
  function flatFromProfile(p) {
    p = p || {}; var m = p.meta || {}, b = p.brand || {}, c = p.contact || {}, ch = p.channels || {}, lab = p.labels || {};
    var chLines = [];
    CH_MAP.forEach(function (x) { if (ch[x[0]]) chLines.push(x[1] + ' | ' + ch[x[0]]); });
    var cta = b.cta_primary || {};
    return {
      name: m.name || '', short: m.brand_short || '', headline: b.headline || '', subheadline: b.subheadline || '', summary: b.summary || '',
      services: (p.services || []).map(function (s) { var line = (s.highlight ? '*' : '') + (s.title || '') + ' | ' + (s.short_desc || ''); if (s.bullets && s.bullets.length) line += ' | ' + s.bullets.join(', '); return line; }).join('\n'),
      trust: (p.trust_points || []).map(function (t) { return (t.label || '') + ' | ' + (t.value || ''); }).join('\n'),
      regions: (p.regions || []).join(', '),
      process: (p.process || []).map(function (x) { return typeof x === 'string' ? x : ((x.title || x.t || '') + ' | ' + (x.desc || x.d || '')); }).join('\n'),
      faq: (p.faq || []).map(function (f) { return (f.q || '') + ' | ' + (f.a || ''); }).join('\n'),
      phone: c.phone_main || '', ctaLabel: cta.label || '', ctaValue: cta.value || '',
      email: c.email || '', hours: c.business_hours || '', addr: c.address_display || '',
      ceo: m.ceo || '', bizno: m.business_number || '',
      channels: chLines.join('\n'),
      labels: Object.keys(lab).filter(function (k) { return k !== 'aboutEy' && k !== 'servicesEy' && k !== 'worksEy' && k !== 'processEy' && k !== 'faqEy' && k !== 'contactEy'; }).map(function (k) { return k + ' | ' + lab[k]; }).join('\n')
    };
  }

  function lines(s) { return String(s || '').split('\n').map(function (x) { return x.trim(); }).filter(Boolean); }
  function splitPipe(s) { var i = String(s).indexOf('|'); return i < 0 ? [String(s).trim(), ''] : [String(s).slice(0, i).trim(), String(s).slice(i + 1).trim()]; }
  function inferCtaType(v) {
    v = String(v || '').trim();
    if (/^https?:\/\//.test(v)) return 'link';
    if (/^[^@\s]+@[^@\s]+$/.test(v)) return 'mailto';
    if (/^[\d\s\-+()]{7,}$/.test(v)) return 'tel';
    return 'form';
  }
  function ensure(p) {
    p.meta = p.meta || {}; p.brand = p.brand || {}; p.contact = p.contact || {};
    p.brand.cta_primary = p.brand.cta_primary || { label: '', action_type: 'tel', value: '' };
    p.assets = p.assets || {}; p.assets.gallery = Array.isArray(p.assets.gallery) ? p.assets.gallery : [];
    p.channels = p.channels || {}; p.theme_preference = p.theme_preference || {};
    p.labels = p.labels || {};
    if (!Array.isArray(p.services)) p.services = [];
    if (!Array.isArray(p.regions)) p.regions = [];
    if (!Array.isArray(p.trust_points)) p.trust_points = [];
    if (!Array.isArray(p.faq)) p.faq = [];
    if (!Array.isArray(p.process)) p.process = [];
    return p;
  }
  function applyFlat(k, v) {
    var p = ensure(state.profile);
    switch (k) {
      case 'name': p.meta.name = v.trim(); break;
      case 'short': p.meta.brand_short = v.trim(); break;
      case 'headline': p.brand.headline = v.trim(); break;
      case 'subheadline': p.brand.subheadline = v.trim(); break;
      case 'summary': p.brand.summary = v.trim(); break;
      case 'phone': p.contact.phone_main = v.trim(); break;
      case 'email': p.contact.email = v.trim(); break;
      case 'hours': p.contact.business_hours = v.trim(); break;
      case 'addr': p.contact.address_display = v.trim(); break;
      case 'ceo': p.meta.ceo = v.trim(); break;
      case 'bizno': p.meta.business_number = v.trim(); p.meta.show_business_number = !!v.trim(); break;
      case 'ctaLabel': p.brand.cta_primary.label = v.trim(); break;
      case 'ctaValue': p.brand.cta_primary.value = v.trim(); p.brand.cta_primary.action_type = inferCtaType(v); break;
      case 'regions': p.regions = String(v).split(/[,，、]/).map(function (x) { return x.trim(); }).filter(Boolean); break;
      case 'services':
        p.services = lines(v).map(function (line, i) {
          var parts = line.split('|').map(function (x) { return x.trim(); });
          var title = parts[0] || ''; var hi = false;
          if (title.charAt(0) === '*') { hi = true; title = title.slice(1).trim(); }
          return {
            id: 'svc-' + (i + 1), title: title, short_desc: parts[1] || '',
            bullets: parts[2] ? parts[2].split(/[,，]/).map(function (x) { return x.trim(); }).filter(Boolean) : [],
            highlight: hi
          };
        }).filter(function (s) { return s.title; });
        break;
      case 'trust':
        p.trust_points = lines(v).map(function (line) { var pr = splitPipe(line); return { label: pr[0], value: pr[1] }; }).filter(function (t) { return t.label || t.value; });
        break;
      case 'process': p.process = lines(v); break;
      case 'faq':
        p.faq = lines(v).map(function (line) { var pr = splitPipe(line); return { q: pr[0], a: pr[1] }; }).filter(function (f) { return f.q; });
        break;
      case 'channels':
        p.channels = {};
        lines(v).forEach(function (line) {
          var pr = splitPipe(line); var key = null;
          CH_MAP.forEach(function (x) { if (pr[0] === x[1] || pr[0] === x[0]) key = x[0]; });
          if (key && pr[1]) p.channels[key] = pr[1];
        });
        break;
      case 'labels':
        p.labels = {};
        lines(v).forEach(function (line) { var pr = splitPipe(line); if (pr[0] && pr[1]) p.labels[pr[0]] = pr[1]; });
        break;
    }
  }

  /* ---------------------------------------------------------------- style cards */
  var VLABEL = {
    trust: { stats: '스탯 밴드', cards: '스탯 카드', rows: '신뢰 리스트', ticker: '흐르는 티커', inline: '인라인 지표' },
    about: { split: '사진 분할', statement: '빅 스테이트먼트', editorial: '에디토리얼', bento: '벤토 그리드', plate: '색면 플레이트', side: '스티키 사이드' },
    services: { cards: '카드 그리드', bento: '벤토(강조 확대)', rows: '에디토리얼 행', table: '테이블·아웃라인 숫자', tabs: '탭 전환', accordion: '아코디언', tiles: '정사각 타일', sticky: '스티키 리스트' },
    works: { grid: '모자이크 그리드', masonry: '메이슨리', film: '가로 필름스트립', stack: '스티키 스택', collage: '콜라주', slides: '슬라이드 쇼', plates: '2열 플레이트' },
    process: { steps: '스텝 컬럼', rail: '수직 레일', cards: '카드', bignum: '빅 넘버' },
    faq: { accordion: '아코디언', twocol: '2열 아코디언', numbered: '넘버링' },
    cta: { band: '컬러 밴드', glow: '글로우 패널', inverse: '반전 카드', type: '초대형 타이포', split: '스플릿' },
    contact: { columns: '컬럼', rows: '행 리스트', cards: '카드' },
    footer: { simple: '심플', mega: '메가 워드마크', line: '라인' },
    band: { words: '흐르는 단어 밴드' }
  };

  function swatch(n) {
    var st = S.styles[n], c = st.c, sig = st.sig;
    var r = st.rad >= 100 ? 99 : Math.min(st.rad, 16);
    var rr = function (k) { return Math.min(r, k) + 'px'; };
    return '<div class="sw" style="background:' + c.bg + ';color:' + c.fg + '">' +
      '<div class="sw-nav"><b style="display:block;width:8px;height:8px;border-radius:' + (r >= 10 ? '50%' : '2px') + ';background:' + sig + '"></b><i style="background:' + c.fg + '"></i><i style="background:' + c.fg + '"></i><em style="background:' + sig + ';border-radius:' + rr(6) + '"></em></div>' +
      '<div class="sw-body"><span class="sw-h1" style="background:' + c.fg + '"></span><span class="sw-h2" style="background:' + c.fg + '"></span><span class="sw-row"><span class="sw-pill" style="background:' + sig + ';border-radius:' + rr(5) + '"></span><span class="sw-sub" style="background:' + c.fg + '"></span></span></div>' +
      '<div class="sw-blk" style="background:linear-gradient(135deg,' + sig + ',' + S.color.hue(sig, -42) + ');border-radius:' + rr(12) + '"></div>' +
      '<span class="num">' + n + '</span></div>';
  }

  function renderCats() {
    $('cats').innerHTML = S.cats.map(function (c) {
      return '<button type="button" data-cat="' + c[0] + '" class="' + (state.cat === c[0] ? 'on' : '') + '">' + esc(c[1]) + '</button>';
    }).join('');
  }
  function renderStyleCards() {
    var html = '';
    for (var n = 1; n <= 24; n++) {
      var st = S.styles[n]; if (!st) continue;
      if (state.cat !== 'all' && st.cat !== state.cat) continue;
      html += '<button type="button" class="ref' + (state.style === n ? ' on' : '') + '" data-style="' + n + '">' + swatch(n) +
        '<div class="meta"><b>' + n + ' · ' + esc(st.ref) + '</b><small>' + esc(st.label) + '</small></div></button>';
    }
    $('refgrid').innerHTML = html;
    renderSelInfo();
  }
  function renderSelInfo() {
    var st = S.styles[state.style];
    var flow = ['<span>히어로 · ' + esc(st.hero) + '</span>'];
    st.recipe.forEach(function (it) { var lb = (VLABEL[it[0]] || {})[it[1]] || it[1]; flow.push('<span>' + esc(lb) + '</span>'); });
    $('selInfo').innerHTML = '<h3>' + state.style + '. ' + esc(st.ref) + ' — ' + esc(st.label) + '</h3><div class="flow">' + flow.join('') + '</div>' +
      '<p>이 스타일만의 섹션 순서·레이아웃·타이포·모션·사진 톤이 적용됩니다. 데이터가 비면 해당 칩은 자동으로 빠집니다.' +
      (packOf(st.pack) ? ' <b style="color:var(--ac)">스타일 맞춤 기본 사진: 「' + esc(packOf(st.pack).label) + '」</b> — 스타일을 바꾸면 색보정·스크림·크롭·오버레이가 모든 사진에 자동 적용됩니다.' : '') + '</p>';
  }
  function setStyle(n) {
    state.style = +n;
    var autoPk = maybeAutoStylePack();
    renderStyleCards();
    renderBar();
    renderPreview(true);
    save();
    if (autoPk) toast('스타일 ' + String(state.style).padStart(2, '0') + ' ' + S.styles[state.style].ref + ' — 「' + packOf(autoPk).label + '」 기본 사진으로 자동 전환');
  }

  /* ---------------------------------------------------------------- form */
  function renderForm() {
    var h = '';
    FIELDS.forEach(function (f) {
      if (f.sec) { h += '<div class="sec-h">' + esc(f.sec) + '</div>'; return; }
      h += '<div class="field"><label for="f_' + f.k + '">' + esc(f.l) + '</label>' +
        (f.ta ? '<textarea id="f_' + f.k + '" data-fk="' + f.k + '" rows="' + f.ta + '" spellcheck="false"></textarea>'
          : '<input type="text" id="f_' + f.k + '" data-fk="' + f.k + '" autocomplete="off">') + '</div>';
    });
    $('form').innerHTML = h;
    syncForm();
  }
  function syncForm() {
    var flat = flatFromProfile(state.profile);
    document.querySelectorAll('[data-fk]').forEach(function (el) {
      if (document.activeElement === el) return;
      var v = flat[el.getAttribute('data-fk')]; el.value = v == null ? '' : v;
    });
  }
  function renderPresets() {
    $('presets').innerHTML = PRE.map(function (p) {
      return '<button type="button" data-preset="' + esc(p.id) + '" class="' + (state.presetId === p.id ? 'on' : '') + '">' + esc(p.label) + '<small>' + esc(p.hint || '') + '</small></button>';
    }).join('');
  }
  function loadPreset(id, withStyle, pinned) {
    var p = PRE.filter(function (x) { return x.id === id; })[0]; if (!p) return;
    state.presetId = p.id; state.profile = clone(p.profile);
    state.packId = p.pack || ensure(state.profile).assets.image_pack || detectPack(state.profile);
    state.packPinned = !!pinned;
    if (withStyle && p.suggest) state.style = p.suggest;
    renderPresets(); syncForm(); renderMedia(); renderPacks(); renderStyleCards(); renderBar(); renderPreview(true); syncJSON(true);
    toast(p.label + ' 프리셋을 채웠습니다' + (pinned ? ' — 이 프리셋 사진은 스타일을 바꿔도 유지됩니다' : ''));
  }

  /* ---------------------------------------------------------------- image packs */
  function imagesAreDefault() {
    var a = ensure(state.profile).assets || {};
    var hero = a.hero_image_path || '', gal = a.gallery || [];
    if (hero && !isPackSrc(hero)) return false;
    for (var i = 0; i < gal.length; i++) { var src = typeof gal[i] === 'string' ? gal[i] : gal[i].path; if (src && !isPackSrc(src)) return false; }
    return true;
  }
  function applyPack(id, opts) {
    opts = opts || {};
    var pk = packOf(id); if (!pk) return false;
    var a = ensure(state.profile).assets;
    if (!opts.silent && !imagesAreDefault()) {
      if (!confirm('현재 사진을 「' + pk.label + '」 기본 이미지 팩으로 바꿀까요?\n직접 올린 사진은 사라집니다. (갤러리도 함께 바뀝니다)')) return false;
    }
    a.hero_image_path = pk.hero;
    a.gallery = pk.gallery.map(function (g) { return { path: g.path, caption: g.caption, region: '', is_ai_reference: true }; });
    a.image_pack = pk.id;
    state.packId = pk.id;
    renderMedia(); renderPacks(); renderPreview(true); syncJSON(true);
    if (!opts.silent) toast('「' + pk.label + '」 기본 이미지 팩을 적용했습니다');
    return true;
  }

  /* 스타일 → 가장 어울리는 기본 이미지 팩 */
  function stylePack(n) {
    var st = S.styles[n];
    return (st && st.pack && packOf(st.pack)) ? st.pack : '';
  }
  /* 기본(샘플) 상태 = 직접 올린 사진이 없고, 업종 프리셋/팩을 직접 고정하지 않은 상태.
     이때만 스타일 전환 시 어울리는 기본 사진 팩으로 자동 전환한다. */
  function maybeAutoStylePack() {
    if (!state.autoStylePack) return '';
    if (!imagesAreDefault()) return '';   // 직접 업로드한 회사 사진 보호
    if (state.packPinned) return '';      // 직접 고른 업종 프리셋·이미지 팩 보호
    var target = stylePack(state.style);
    if (!target || target === state.packId) return '';
    applyPack(target, { silent: true, auto: true });
    return target;
  }
  function renderPacks() {
    var a = ensure(state.profile).assets || {};
    var cur = state.packId || a.image_pack || '';
    var hasSome = !!(a.hero_image_path || (a.gallery && a.gallery.length));
    if (!packOf(cur)) cur = (hasSome && imagesAreDefault()) ? (detectPack(state.profile) || '') : '';
    state.packId = cur;
    $('packs').innerHTML = PACKS.map(function (pk) {
      return '<button type="button" class="pack' + (cur === pk.id ? ' on' : '') + '" data-pack="' + esc(pk.id) + '"><span class="pk-im" style="background-image:url(\'' + pk.hero + '\')"><b>' + (cur === pk.id ? '적용 중' : pk.label.split('·')[0].trim()) + '</b></span><span class="pk-m"><b>' + esc(pk.label) + '</b><small>' + esc(pk.hint || '') + '</small></span></button>';
    }).join('');
    var pk = packOf(cur);
    $('packNow').textContent = pk ? '— ' + pk.label : (imagesAreDefault() ? '— 자동' : '— 직접 올린 사진');
  }
  function maybeAutoPack() {
    if (!state.autoPack) return;
    if (!imagesAreDefault()) return;
    var det = detectPack(state.profile);
    if (det && det !== state.packId) applyPack(det, { silent: true });
  }

  /* ---------------------------------------------------------------- media */
  var MAXW = 1600;
  function fileToDataURL(file, isLogo) {
    return new Promise(function (resolve, reject) {
      if (isLogo && /svg/.test(file.type)) {
        var fr = new FileReader(); fr.onload = function () { resolve(fr.result); }; fr.onerror = function () { reject(new Error('읽기 실패')); }; fr.readAsDataURL(file); return;
      }
      var url = URL.createObjectURL(file);
      var im = new Image();
      im.onload = function () {
        var max = isLogo ? 420 : MAXW;
        var k = Math.min(1, max / Math.max(im.naturalWidth || im.width, im.naturalHeight || im.height));
        var w = Math.max(1, Math.round((im.naturalWidth || im.width) * k)), h = Math.max(1, Math.round((im.naturalHeight || im.height) * k));
        var cv = document.createElement('canvas'); cv.width = w; cv.height = h;
        var cx = cv.getContext('2d'); cx.drawImage(im, 0, 0, w, h);
        URL.revokeObjectURL(url);
        try { resolve(cv.toDataURL(isLogo ? 'image/png' : 'image/jpeg', 0.82)); } catch (e) { reject(e); }
      };
      im.onerror = function () { URL.revokeObjectURL(url); reject(new Error('이미지 파일이 아닙니다')); };
      im.src = url;
    });
  }
  function renderMedia() {
    var a = ensure(state.profile).assets;
    var logo = a.logo_path || '';
    $('logoPrev').style.backgroundImage = logo ? 'url("' + logo + '")' : 'none';
    $('logoName').textContent = logo ? '로고 적용됨' : '로고 없음 — 이니셜 마크 자동 생성';
    $('logoOnly').checked = !!a.logo_only;
    $('heroPrev').style.backgroundImage = a.hero_image_path ? 'url("' + a.hero_image_path + '")' : 'none';
    $('heroName').textContent = a.hero_image_path ? '대표 사진 적용됨' : '대표 사진 없음 — 타이포 폴백';
    var gal = a.gallery || [];
    $('galCount').textContent = gal.length + '장';
    $('thumbs').innerHTML = gal.map(function (g, i) {
      var src = typeof g === 'string' ? g : (g.path || '');
      var cap = typeof g === 'string' ? '' : (g.caption || '');
      return '<div class="thumb"><div class="im"><img src="' + esc(src) + '" alt="" style="width:100%;height:100%;object-fit:cover;display:block"><span>' + String(i + 1).padStart(2, '0') + '</span></div>' +
        '<div class="ops"><button type="button" data-gact="left" data-i="' + i + '" title="앞으로">←</button><button type="button" data-gact="right" data-i="' + i + '" title="뒤로">→</button><button type="button" data-gact="hero" data-i="' + i + '" title="대표(히어로) 사진으로">★</button><button type="button" class="del" data-gact="del" data-i="' + i + '" title="빼기">✕</button></div>' +
        '<div style="padding:0 6px 6px"><input type="text" data-gcap="' + i + '" value="' + esc(cap) + '" placeholder="사진 설명(캡션)" spellcheck="false"></div></div>';
    }).join('');
    var ac = (state.profile.theme_preference || {}).accent_color || '#24559a';
    $('accentColor').value = /^#[0-9a-fA-F]{6}$/.test(ac) ? ac : '#24559a';
    $('accentHex').value = ac;
    $('brandOn').checked = state.brandAccent;
    $('gradeOn').checked = state.grading;
    syncAutoStyleUI();
  }
  function syncAutoStyleUI() {
    ['autoStylePack', 'autoStylePackBar'].forEach(function (id) {
      var el = $(id); if (!el) return;
      el.checked = state.autoStylePack;
      if (id === 'autoStylePackBar') {
        var lab = el.closest('.bar-tg'); if (lab) lab.classList.toggle('on', state.autoStylePack);
      }
    });
  }
  function setAutoStylePack(v) {
    state.autoStylePack = !!v;
    syncAutoStyleUI();
    save();
    if (state.autoStylePack) {
      var autoPk = maybeAutoStylePack();
      toast(autoPk ? '스타일 맞춤 사진 자동 전환 ON — 「' + packOf(autoPk).label + '」 사진으로 전환' : '스타일 맞춤 사진 자동 전환 ON — 스타일을 바꾸면 어울리는 기본 사진으로 전환됩니다');
    } else {
      toast('스타일 맞춤 사진 자동 전환 OFF — 스타일을 바꿔도 사진은 그대로 유지됩니다');
    }
  }
  function addGalleryFiles(files) {
    var a = ensure(state.profile).assets;
    var arr = [].slice.call(files || []).filter(function (f) { return /^image\//.test(f.type); });
    if (!arr.length) { toast('이미지 파일을 올려 주세요'); return; }
    a.image_pack = ''; state.packId = '';
    toast('사진 정리 중… (위치정보 제거·리사이즈)');
    var chain = Promise.resolve();
    arr.forEach(function (f) {
      chain = chain.then(function () {
        return fileToDataURL(f, false).then(function (url) {
          var nm = (f.name || '사진').replace(/\.[^.]+$/, '').slice(0, 28);
          a.gallery.push({ path: url, caption: nm, region: '', is_ai_reference: false });
        }).catch(function () { });
      });
    });
    chain.then(function () { renderMedia(); renderPacks(); renderPreview(true); toast(arr.length + '장 추가 (위치정보 제거됨)'); });
  }

  /* ---------------------------------------------------------------- JSON tab */
  var PHOTO_TOKEN = '__PHOTO__';
  function isData(u) { return /^data:/i.test(String(u || '')); }
  function jsonForEdit() {
    var p = clone(ensure(state.profile));
    if (isData(p.assets.logo_path)) p.assets.logo_path = PHOTO_TOKEN;
    if (isData(p.assets.hero_image_path)) p.assets.hero_image_path = PHOTO_TOKEN;
    p.assets.gallery = (p.assets.gallery || []).map(function (g) {
      if (typeof g === 'string') return isData(g) ? PHOTO_TOKEN : g;
      if (isData(g.path)) g.path = PHOTO_TOKEN;
      return g;
    });
    return JSON.stringify(p, null, 2);
  }
  function syncJSON(force) {
    var box = $('jsonBox');
    if (!force && document.activeElement === box) return;
    box.value = jsonForEdit();
  }
  function jsonMsg(text, cls) { var m = $('jsonMsg'); m.textContent = text; m.className = 'json-msg' + (cls ? ' ' + cls : ''); }
  function applyJSON() {
    var raw = $('jsonBox').value, parsed;
    try { parsed = JSON.parse(raw); } catch (e) { jsonMsg('JSON 문법 오류: ' + e.message, 'err'); return; }
    if (!parsed || typeof parsed !== 'object') { jsonMsg('JSON 최상위는 객체여야 합니다.', 'err'); return; }
    var old = ensure(state.profile), oa = old.assets || {};
    var np = ensure(parsed);
    // __PHOTO__ 토큰 복원
    if (np.assets.hero_image_path === PHOTO_TOKEN) np.assets.hero_image_path = oa.hero_image_path || '';
    if (np.assets.logo_path === PHOTO_TOKEN) np.assets.logo_path = oa.logo_path || '';
    np.assets.gallery = (np.assets.gallery || []).map(function (g, i) {
      var og = (oa.gallery || [])[i]; var op = og ? (typeof og === 'string' ? og : og.path) : '';
      if (typeof g === 'string') return { path: g === PHOTO_TOKEN ? op : g, caption: '' };
      if (g.path === PHOTO_TOKEN) g.path = op || oa.hero_image_path || '';
      return g;
    }).filter(function (g) { return g && g.path; });
    state.profile = np;
    state.presetId = '';
    state.packId = np.assets.image_pack || '';
    jsonMsg('적용 완료 — 폼과 미리보기에 반영했습니다.', 'ok');
    renderPresets(); syncForm(); renderMedia(); renderPacks(); renderBar(); renderPreview(true); syncJSON(true);
  }

  /* ---------------------------------------------------------------- bar / preview */
  function renderBar() {
    var m = (state.profile.meta || {}), st = S.styles[state.style];
    $('barTitle').textContent = m.name || '우리 회사';
    $('barSub').textContent = '× ' + st.ref + ' — ' + st.label;
  }
  var pvTm = null;
  function renderPreview(now) {
    clearTimeout(pvTm);
    pvTm = setTimeout(function () {
      var html;
      try { html = S.build(state.profile, state.style, { brand: state.brandAccent, grading: state.grading }); }
      catch (e) { console.error(e); toast('빌드 오류: ' + (e.message || e)); return; }
      var pv = $('pv'); pv.srcdoc = html;
      renderBar();
      save();
    }, now ? 0 : 200);
  }
  function save() {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify({ v: 2, presetId: state.presetId, profile: state.profile, style: state.style, packId: state.packId, autoPack: state.autoPack, autoStylePack: state.autoStylePack, packPinned: state.packPinned, brandAccent: state.brandAccent, grading: state.grading }));
    } catch (e) {
      try {
        var slim = clone(state.profile); slim.assets = slim.assets || {};
        if (isData(slim.assets.hero_image_path)) slim.assets.hero_image_path = '';
        if (isData(slim.assets.logo_path)) slim.assets.logo_path = '';
        slim.assets.gallery = [];
        localStorage.setItem(LS_KEY, JSON.stringify({ v: 2, presetId: state.presetId, profile: slim, style: state.style, packId: state.packId, autoPack: state.autoPack, autoStylePack: state.autoStylePack, packPinned: state.packPinned, brandAccent: state.brandAccent, grading: state.grading }));
      } catch (_) { }
    }
  }
  function loadState() {
    try {
      // v1로 저장된 구버전 상태도 읽어 v2로 이전한다 (새 자동 적응 옵션은 기본 ON)
      var raw = localStorage.getItem(LS_KEY) || localStorage.getItem(LS_OLD); if (!raw) return;
      var s = JSON.parse(raw);
      if (s && s.profile && s.profile.meta) {
        state.profile = ensure(s.profile); state.style = s.style || 1; state.brandAccent = !!s.brandAccent; state.grading = s.grading !== false; state.presetId = s.presetId || '';
        state.autoPack = s.autoPack !== false; state.packId = s.packId || (s.profile.assets && s.profile.assets.image_pack) || '';
        state.autoStylePack = s.autoStylePack !== false;
        state.packPinned = s.packPinned === true;
      }
    } catch (e) { }
  }

  /* ---------------------------------------------------------------- download / new window */
  function downloadHTML() {
    var html = S.build(state.profile, state.style, { brand: state.brandAccent, grading: state.grading });
    var m = state.profile.meta || {}; var st = S.styles[state.style];
    var nm = String(m.brand_short || m.name || 'homepage').replace(/[\\/:*?"<>|\s]+/g, '_');
    var blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob);
    a.download = nm + '_' + st.ref.replace(/[^A-Za-z0-9가-힣.-]+/g, '') + '_' + state.style + '.html';
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
    toast('HTML 받기 완료 · ' + Math.round(html.length / 1024) + ' KB (사진 내장 단일 파일)');
  }
  function openNewWindow() {
    var html = S.build(state.profile, state.style, { brand: state.brandAccent, grading: state.grading });
    var blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var w = window.open(url, '_blank');
    if (!w) toast('팝업이 차단됐어요 — [HTML 받기]로 받아 열어 보세요');
  }

  /* ---------------------------------------------------------------- events */
  function bind() {
    // tabs
    $('tabs').addEventListener('click', function (e) {
      var b = e.target.closest('[data-tab-btn]'); if (!b) return;
      state.tab = b.getAttribute('data-tab-btn');
      document.querySelectorAll('[data-tab-btn]').forEach(function (x) { x.classList.toggle('on', x === b); });
      document.querySelectorAll('.tabpane').forEach(function (p) { p.classList.toggle('on', p.id === 'tab-' + state.tab); });
      if (state.tab === 'json') syncJSON(true);
    });
    // cats + style cards
    $('cats').addEventListener('click', function (e) {
      var b = e.target.closest('[data-cat]'); if (!b) return;
      state.cat = b.getAttribute('data-cat'); renderCats(); renderStyleCards();
    });
    $('refgrid').addEventListener('click', function (e) {
      var b = e.target.closest('[data-style]'); if (!b) return;
      setStyle(b.getAttribute('data-style'));
    });
    // presets
    $('presets').addEventListener('click', function (e) {
      var b = e.target.closest('[data-preset]'); if (!b) return;
      loadPreset(b.getAttribute('data-preset'), true, true);
    });
    // form inputs
    $('form').addEventListener('input', function (e) {
      var el = e.target.closest('[data-fk]'); if (!el) return;
      applyFlat(el.getAttribute('data-fk'), el.value);
      maybeAutoPack();
      renderPreview(false); syncJSON(false);
    });
    // image packs
    $('packs').addEventListener('click', function (e) {
      var b = e.target.closest('[data-pack]'); if (!b) return;
      if (applyPack(b.getAttribute('data-pack'))) { state.packPinned = true; save(); }
    });
    $('autoPack').addEventListener('change', function (e) { state.autoPack = e.target.checked; save(); if (state.autoPack) maybeAutoPack(); });
    ['autoStylePack', 'autoStylePackBar'].forEach(function (id) {
      var el = $(id); if (!el) return;
      el.addEventListener('change', function (e) { setAutoStylePack(e.target.checked); });
    });
    // clear all
    $('clearAll').addEventListener('click', function () {
      if (!confirm('회사 정보(글)를 모두 비울까요? 사진은 [사진·색] 탭에 남습니다.')) return;
      var keepAssets = ensure(state.profile).assets;
      state.profile = ensure({ meta: {}, brand: { cta_primary: { label: '', action_type: 'tel', value: '' } }, contact: {}, regions: [], services: [], trust_points: [], faq: [], process: [], channels: {}, assets: keepAssets, theme_preference: { selected_template: 'solid-build', accent_color: '#2563eb' } });
      state.presetId = ''; syncForm(); renderPresets(); renderPacks(); renderPreview(true); syncJSON(true); toast('회사 정보를 비웠습니다 — 빈 항목은 자동으로 숨겨집니다');
    });
    // media: logo
    $('logoFile').addEventListener('change', function (e) {
      var f = e.target.files && e.target.files[0]; e.target.value = ''; if (!f) return;
      fileToDataURL(f, true).then(function (url) { ensure(state.profile).assets.logo_path = url; renderMedia(); renderPreview(true); toast('로고 적용'); }).catch(function () { toast('로고 파일을 읽지 못했어요'); });
    });
    $('logoDel').addEventListener('click', function () { var a = ensure(state.profile).assets; a.logo_path = ''; a.logo_only = false; renderMedia(); renderPreview(true); });
    $('logoOnly').addEventListener('change', function (e) { ensure(state.profile).assets.logo_only = e.target.checked; renderPreview(true); });
    // hero
    $('heroFile').addEventListener('change', function (e) {
      var f = e.target.files && e.target.files[0]; e.target.value = ''; if (!f) return;
      fileToDataURL(f, false).then(function (url) { ensure(state.profile).assets.hero_image_path = url; ensure(state.profile).assets.image_pack = ''; state.packId = ''; renderMedia(); renderPacks(); renderPreview(true); toast('대표 사진 적용'); });
    });
    $('heroDel').addEventListener('click', function () { var a = ensure(state.profile).assets; a.hero_image_path = ''; a.image_pack = ''; state.packId = ''; renderMedia(); renderPacks(); renderPreview(true); });
    // gallery
    $('galFile').addEventListener('change', function (e) { addGalleryFiles(e.target.files); e.target.value = ''; });
    $('galClear').addEventListener('click', function () { if (!confirm('갤러리 사진을 모두 비울까요?')) return; ensure(state.profile).assets.gallery = []; ensure(state.profile).assets.image_pack = ''; state.packId = ''; renderMedia(); renderPacks(); renderPreview(true); });
    $('galFromHero').addEventListener('click', function () {
      var a = ensure(state.profile).assets; if (!a.hero_image_path) { toast('대표 사진이 없어요'); return; }
      a.gallery.push({ path: a.hero_image_path, caption: '대표 사진', region: '', is_ai_reference: false }); renderMedia(); renderPreview(true);
    });
    $('thumbs').addEventListener('click', function (e) {
      var b = e.target.closest('[data-gact]'); if (!b) return;
      var a = ensure(state.profile).assets, g = a.gallery, i = +b.getAttribute('data-i'), act = b.getAttribute('data-gact');
      if (act === 'del') g.splice(i, 1);
      else if (act === 'left' && i > 0) { var t = g[i - 1]; g[i - 1] = g[i]; g[i] = t; }
      else if (act === 'right' && i < g.length - 1) { var t2 = g[i + 1]; g[i + 1] = g[i]; g[i] = t2; }
      else if (act === 'hero') { a.hero_image_path = typeof g[i] === 'string' ? g[i] : g[i].path; a.image_pack = ''; state.packId = ''; }
      renderMedia(); renderPacks(); renderPreview(true);
    });
    $('thumbs').addEventListener('input', function (e) {
      var el = e.target.closest('[data-gcap]'); if (!el) return;
      var a = ensure(state.profile).assets, i = +el.getAttribute('data-gcap');
      var g = a.gallery[i]; if (!g) return;
      if (typeof g === 'string') g = a.gallery[i] = { path: g, caption: '', region: '' };
      g.caption = el.value; renderPreview(false);
    });
    // drag & drop onto drops
    [['logoDrop', 'logoFile'], ['heroDrop', 'heroFile'], ['galDrop', 'galFile']].forEach(function (pair) {
      var el = $(pair[0]);
      el.addEventListener('dragover', function (e) { e.preventDefault(); el.style.borderColor = 'var(--ac)'; });
      el.addEventListener('dragleave', function () { el.style.borderColor = ''; });
      el.addEventListener('drop', function (e) {
        e.preventDefault(); el.style.borderColor = '';
        var fs = e.dataTransfer && e.dataTransfer.files; if (!fs || !fs.length) return;
        if (pair[1] === 'logoFile') { $(pair[1]).files = fs; $(pair[1]).dispatchEvent(new Event('change')); }
        else if (pair[1] === 'heroFile') { $(pair[1]).files = fs; $(pair[1]).dispatchEvent(new Event('change')); }
        else addGalleryFiles(fs);
      });
    });
    // accent color
    $('accentColor').addEventListener('input', function (e) {
      ensure(state.profile).theme_preference.accent_color = e.target.value; $('accentHex').value = e.target.value; renderPreview(false);
    });
    $('accentHex').addEventListener('input', function (e) {
      var v = e.target.value.trim(); if (/^#?[0-9a-fA-F]{6}$/.test(v)) { v = v[0] === '#' ? v : '#' + v; $('accentColor').value = v; ensure(state.profile).theme_preference.accent_color = v; renderPreview(false); }
    });
    $('brandOn').addEventListener('change', function (e) { state.brandAccent = e.target.checked; renderPreview(true); });
    $('gradeOn').addEventListener('change', function (e) { state.grading = e.target.checked; renderPreview(true); });
    // json
    $('jsonApply').addEventListener('click', applyJSON);
    $('jsonSync').addEventListener('click', function () { syncJSON(true); jsonMsg('현재 상태로 다시 채웠습니다.', ''); });
    $('jsonCopy').addEventListener('click', function () {
      var t = $('jsonBox').value;
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(function () { jsonMsg('JSON을 복사했습니다.', 'ok'); }, function () { jsonMsg('복사 권한이 없어요 — 직접 선택해 복사해 주세요.', 'err'); });
      else jsonMsg('이 브라우저는 클립보드 복사를 지원하지 않아요.', 'err');
    });
    $('jsonSave').addEventListener('click', function () {
      var m = state.profile.meta || {}; var nm = String(m.brand_short || m.name || 'company').replace(/[\\/:*?"<>|\s]+/g, '_');
      var blob = new Blob([jsonForEdit()], { type: 'application/json' });
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = nm + '.company.json'; document.body.appendChild(a); a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 800);
    });
    $('jsonFile').addEventListener('change', function (e) {
      var f = e.target.files && e.target.files[0]; e.target.value = ''; if (!f) return;
      var fr = new FileReader(); fr.onload = function () { $('jsonBox').value = fr.result; applyJSON(); }; fr.readAsText(f);
    });
    // device & actions
    $('devSeg').addEventListener('click', function (e) {
      var b = e.target.closest('[data-dev]'); if (!b) return;
      state.device = b.getAttribute('data-dev'); $('stage').setAttribute('data-dev', state.device);
      document.querySelectorAll('#devSeg button').forEach(function (x) { x.classList.toggle('on', x === b); });
    });
    $('dl').addEventListener('click', downloadHTML);
    $('openNew').addEventListener('click', openNewWindow);
  }

  /* ---------------------------------------------------------------- init */
  function init() {
    ensure(state.profile);
    loadState();
    try {
      var q = new URLSearchParams(location.search);
      if (q.get('s')) state.style = Math.max(1, Math.min(24, +q.get('s') || 1));
      if (q.get('preset')) { var p = PRE.filter(function (x) { return x.id === q.get('preset'); })[0]; if (p) { state.presetId = p.id; state.profile = clone(p.profile); state.packId = p.pack || ''; state.packPinned = true; if (!q.get('s')) state.style = p.suggest || state.style; } }
    } catch (e) { }
    if (!state.packId) state.packId = ensure(state.profile).assets.image_pack || detectPack(state.profile) || '';
    $('autoPack').checked = state.autoPack;
    syncAutoStyleUI();
    renderCats(); renderPresets(); renderForm(); renderStyleCards(); renderMedia(); renderPacks(); renderBar();
    bind();
    renderPreview(true); syncJSON(true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
