/* =====================================================================
 *  SITEGEN Engine — 24 Reference Style Recipes + build()  (v2 · 구조 복원)
 *  각 스타일 = 팔레트·타입 스케일·히어로·섹션 순서/변형·사진 톤이 통째로 다른 "레시피"
 * ===================================================================== */
(function () {
  'use strict';
  var S = window.SITEGEN, esc = S.esc;

  var DARK = { bg: '#08090a', bg2: '#0d0e11', card: '#121316', fg: '#f7f8f8', mut: '#8a8f98', line: 'rgba(255,255,255,.09)' };
  var LIGHT = { bg: '#ffffff', bg2: '#f6f6f7', card: '#f8f8f9', fg: '#121417', mut: '#5d6470', line: '#e6e8ec' };
  function c(base, over) { return Object.assign({}, base, over || {}); }

  /* 사진 아트 디렉션 공용 레시피 — 모든 사진 슬롯(.gd + 배경 사진)에 CSS 변수로 자동 적용
     fx: 사진 색보정 필터 · scrim: 컨테이너 위에 얹는 오버레이(스크림·틴트·비네트) · blend: 오버레이 블렌드 · pos: 기본 object-position(초점)
     grade 옵션이 꺼지면 fx 없음 · scrim none · blend normal 로 원본 사진이 보인다. */
  var GRAIN = 'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27140%27 height=%27140%27%3E%3Cfilter id=%27n%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%27.9%27 numOctaves=%272%27 stitchTiles=%27stitch%27/%3E%3CfeColorMatrix type=%27saturate%27 values=%270%27/%3E%3C/filter%3E%3Crect width=%27140%27 height=%27140%27 filter=%27url(%23n)%27 opacity=%27.5%27/%3E%3C/svg%3E")';

  S.cats = [
    ['all', '전체'], ['ai', 'AI·SaaS'], ['build', '건설·건축'], ['b2b', 'B2B·브랜드'], ['motion', '모션·3D'], ['onepage', '원페이지·제품'], ['typo', '타이포·크리에이티브']
  ];

  S.styles = {
    1: {
      ref: 'Linear', label: '다크 미니멀 · 제품 UI + 커맨드 팔레트', cat: 'ai',
      c: DARK, sig: '#5e6ad2', rad: 8, type: { f: 'sans', w1: 600, w2: 600, track: '-.04em' },
      hero: 'darkui', sp: 104, h2s: 'clamp(30px,4vw,54px)', img: { fx: 'saturate(.58) contrast(1.16) brightness(.74) hue-rotate(-14deg)', scrim: 'linear-gradient(165deg, rgba(94,106,210,.32) 0%, rgba(8,9,10,.42) 48%, rgba(8,9,10,.84) 100%), radial-gradient(ellipse at 50% 40%, transparent 38%, rgba(5,6,9,.62) 100%)', blend: 'normal', pos: '50% 45%' }, pack: 'saas',
      recipe: [['trust', 'logos', 0, 'sec-logos'], ['services', 'bento', 1], ['about', 'split'], ['metrics', 'stats'], ['works', 'grid'], ['process', 'rail'], ['faq', 'accordion'], ['cta', 'glow', 1], ['contact', 'columns'], ['footer', 'cols']]
    },
    2: {
      ref: 'Stripe', label: '라이트 · 그라데이션 리본 + 로고 그리드', cat: 'ai',
      c: c(LIGHT, { bg2: '#f6f9fc', fg: '#0a2540', mut: '#425466', line: '#e3e8ee' }), sig: '#635bff', rad: 999, type: { f: 'sans', w1: 700, w2: 700, track: '-.04em' },
      hero: 'ribbon', sp: 104, h2s: 'clamp(30px,4.1vw,54px)', img: { fx: 'contrast(1.06) saturate(1.12) brightness(1.05)', scrim: 'linear-gradient(180deg, rgba(99,91,255,.08) 0%, rgba(10,37,64,.12) 100%)', blend: 'normal', pos: '50% 50%' }, pack: 'saas',
      recipe: [['about', 'editorial'], ['services', 'showcase'], ['trust', 'stats'], ['works', 'plates'], ['process', 'steps', 1], ['faq', 'twocol'], ['cta', 'split', 1], ['contact', 'columns'], ['footer', 'cols']]
    },
    3: {
      ref: 'Raycast', label: '블랙 · 빛줄기 글로우 + 커맨드 팔레트', cat: 'ai',
      c: c(DARK, { bg: '#050505', bg2: '#0b0b0c', card: '#111114', fg: '#f5f5f7', mut: '#8e8e93' }), sig: '#ff5a4d', rad: 12, type: { f: 'sans', w1: 780, w2: 780, track: '-.045em' },
      hero: 'glow', sp: 104, h2s: 'clamp(30px,4vw,52px)', img: { fx: 'contrast(1.22) saturate(.74) brightness(.68) hue-rotate(-12deg)', scrim: 'linear-gradient(150deg, rgba(255,90,77,.34) 0%, rgba(5,5,5,.42) 40%, rgba(5,5,5,.9) 100%), radial-gradient(ellipse at 50% 35%, transparent 30%, rgba(0,0,0,.66) 100%)', blend: 'normal', pos: '50% 45%' }, pack: 'saas',
      recipe: [['trust', 'logos', 0, 'sec-logos'], ['services', 'bento', 1], ['about', 'split'], ['works', 'grid', 1], ['process', 'cards'], ['faq', 'accordion', 1], ['cta', 'band'], ['contact', 'cards'], ['footer', 'cols']]
    },
    4: {
      ref: 'Notion', label: '라이트 · 떠 있는 앱 창 + 컬러 스테이지', cat: 'ai',
      c: c(LIGHT, { bg2: '#f7f7f5', card: '#fbfbfa', fg: '#191918', mut: '#6b6b66', line: '#e9e9e7' }), sig: '#2f80ed', rad: 8, type: { f: 'sans', w1: 820, w2: 820, track: '-.035em' },
      hero: 'floatwin', sp: 104, img: { fx: 'saturate(1.08) contrast(1.03) brightness(1.06)', scrim: 'linear-gradient(135deg, rgba(216,241,228,.18) 0%, rgba(230,226,251,.12) 48%, rgba(251,230,215,.2) 100%)', blend: 'normal', pos: '50% 50%' }, pack: 'saas',
      recipe: [['trust', 'logos', 0, 'sec-logos'], ['about', 'statement'], ['services', 'showcase'], ['works', 'masonry'], ['process', 'steps', 1], ['faq', 'split'], ['cta', 'inverse'], ['contact', 'columns'], ['footer', 'cols']]
    },
    5: {
      ref: '유닛하우스', label: '풀블리드 사진 · 하단 4열 신뢰 바 + 슬라이드', cat: 'build',
      c: c(LIGHT, { bg2: '#f4f3ef', card: '#f4f3ef', fg: '#141a17', mut: '#5b6560', line: '#e3e1da' }), sig: '#1f6b4a', rad: 4, type: { f: 'sans', w1: 620, w2: 700, track: '-.03em' },
      hero: 'trust', sp: 104, img: { fx: 'saturate(.86) contrast(1.1) brightness(.94) hue-rotate(-5deg)', scrim: 'linear-gradient(180deg, rgba(10,18,15,.44) 0%, rgba(10,18,15,.06) 30%, rgba(10,18,15,.26) 64%, rgba(10,18,15,.84) 100%)', blend: 'normal', pos: '50% 58%' }, pack: 'interior',
      recipe: [['about', 'split'], ['services', 'rows', 1], ['trust', 'stats'], ['works', 'plates'], ['process', 'steps', 1], ['faq', 'twocol'], ['cta', 'band'], ['contact', 'columns'], ['footer', 'simple']]
    },
    6: {
      ref: '웨이비룸', label: '풀스크린 감성 · 좌하단 거대 워드마크', cat: 'build',
      c: c(LIGHT, { bg: '#f6f3ee', bg2: '#efeae1', card: '#ffffff', fg: '#221c15', mut: '#7a6f63', line: '#e2dbcf' }), sig: '#b4763a', rad: 4, type: { f: 'sans', h: 'serif', w1: 400, w2: 600, track: '-.02em' },
      hero: 'wordmark', sp: 100, img: { fx: 'saturate(1.14) contrast(1.05) sepia(.2) hue-rotate(-6deg) brightness(1.02)', scrim: 'linear-gradient(180deg, rgba(34,24,14,.46) 0%, rgba(34,24,14,.1) 38%, rgba(34,24,14,.7) 100%)', blend: 'normal', pos: '50% 50%' }, pack: 'cafe',
      recipe: [['band', 'words'], ['about', 'editorial', 1], ['works', 'film', 1], ['services', 'rows'], ['process', 'steps'], ['faq', 'accordion', 1], ['cta', 'type'], ['contact', 'rows'], ['footer', 'line']]
    },
    7: {
      ref: 'Olson Kundig', label: '시네마틱 사진 · 에디토리얼 캡션', cat: 'build',
      c: c(LIGHT, { bg: '#f5f4f0', bg2: '#ebe9e3', card: '#ffffff', fg: '#1a1a18', mut: '#6f6c65', line: '#d9d6cd' }), sig: '#222222', rad: 0, type: { f: 'sans', h: 'serif', w1: 400, w2: 400, track: '-.015em' },
      hero: 'cinema', sp: 108, img: { fx: 'contrast(1.1) saturate(.74) sepia(.26) brightness(.92)', scrim: 'linear-gradient(180deg, rgba(20,18,14,.4) 0%, rgba(20,18,14,.06) 42%, rgba(20,18,14,.66) 100%), radial-gradient(ellipse at 50% 45%, transparent 44%, rgba(12,10,8,.5) 100%)', blend: 'normal', pos: '50% 50%' }, pack: 'interior',
      recipe: [['about', 'statement'], ['works', 'slides', 1], ['services', 'table'], ['trust', 'rows', 1], ['process', 'rail'], ['faq', 'split'], ['cta', 'band'], ['contact', 'rows'], ['footer', 'cols']]
    },
    8: {
      ref: 'DPR Construction', label: '현장 사진 · 세리프 헤드라인 · 검색/메뉴 헤더', cat: 'build',
      c: c(LIGHT, { bg2: '#eef1f7', fg: '#0f1a2e', mut: '#52617a', line: '#dfe5ef' }), sig: '#1f3a93', rad: 2, type: { f: 'sans', h: 'serif', w1: 600, w2: 600, track: '-.02em' },
      hero: 'serif', sp: 104, img: { fx: 'contrast(1.12) saturate(1.18) brightness(.97) hue-rotate(-4deg)', scrim: 'linear-gradient(100deg, rgba(15,26,46,.58) 0%, rgba(15,26,46,.14) 52%, rgba(15,26,46,.3) 100%)', blend: 'normal', pos: '50% 50%' }, pack: 'construction',
      recipe: [['trust', 'stats'], ['about', 'editorial', 1], ['services', 'cards'], ['works', 'grid', 1], ['process', 'steps'], ['faq', 'accordion', 1], ['cta', 'band'], ['contact', 'columns'], ['footer', 'mega']]
    },
    9: {
      ref: '토스', label: '라운드 사진 패널 · 단어 단위 초대형 문장', cat: 'b2b',
      c: c(LIGHT, { bg2: '#f4f6f9', fg: '#191f28', mut: '#6b7684', line: '#e5e8eb' }), sig: '#3182f6', rad: 18, type: { f: 'sans', w1: 820, w2: 820, track: '-.045em' },
      hero: 'bigline', sp: 108, img: { fx: 'saturate(1.22) contrast(1.04) brightness(1.05)', scrim: 'linear-gradient(0deg, rgba(0,0,0,.52) 0%, rgba(0,0,0,.08) 38%, transparent 58%)', blend: 'normal', pos: '50% 42%' }, pack: 'saas',
      recipe: [['trust', 'stats'], ['about', 'statement', 1], ['services', 'cards'], ['works', 'plates', 1], ['process', 'steps'], ['faq', 'twocol', 1], ['cta', 'split'], ['contact', 'columns'], ['footer', 'simple']]
    },
    10: {
      ref: '채널톡', label: '스카이블루 · 상담 UI 목업 + 그라데이션 공지', cat: 'b2b',
      c: c(LIGHT, { bg2: '#f3f8ff', fg: '#16233a', mut: '#5a6b85', line: '#dde7f5' }), sig: '#2b8cff', rad: 16, type: { f: 'sans', w1: 800, w2: 800, track: '-.04em' },
      hero: 'sky', sp: 100, img: { fx: 'contrast(1.02) saturate(1.08) brightness(1.08) hue-rotate(-6deg)', scrim: 'linear-gradient(180deg, rgba(43,140,255,.14) 0%, rgba(207,226,243,.1) 100%)', blend: 'normal', pos: '50% 40%' }, pack: 'clinic',
      recipe: [['trust', 'inline'], ['about', 'split'], ['services', 'tabs', 1], ['works', 'masonry'], ['process', 'cards', 1], ['faq', 'accordion'], ['cta', 'glow', 1], ['contact', 'cards'], ['footer', 'cols']]
    },
    11: {
      ref: '당근비즈니스', label: '화이트 · 오렌지 원포인트 · 사례 카드', cat: 'b2b',
      c: c(LIGHT, { bg2: '#fbfaf7', fg: '#1d1d1b', mut: '#6b6b66', line: '#ecebe6' }), sig: '#ff6f0f', rad: 12, type: { f: 'sans', w1: 800, w2: 800, track: '-.04em' },
      hero: 'cards', sp: 96, img: { fx: 'saturate(1.18) contrast(1.06) brightness(1.04)', scrim: 'linear-gradient(180deg, rgba(40,25,15,.46) 0%, rgba(40,25,15,.08) 42%, rgba(40,25,15,.38) 100%)', blend: 'normal', pos: '50% 45%' }, pack: 'cafe',
      recipe: [['trust', 'inline'], ['about', 'split', 1], ['services', 'cards'], ['works', 'masonry', 1], ['process', 'rail'], ['faq', 'accordion', 1], ['cta', 'inverse'], ['contact', 'columns'], ['footer', 'simple']]
    },
    12: {
      ref: '우아한형제들', label: '색면 배경 · 굵은 카피 · 모노톤 사진', cat: 'b2b',
      c: c(LIGHT, { bg2: '#f4f6f5', fg: '#141414', mut: '#5f6663', line: '#e4e7e5' }), sig: '#2ac1bc', rad: 8, type: { f: 'sans', w1: 900, w2: 900, track: '-.05em' },
      hero: 'block', sp: 100, img: { fx: 'grayscale(.94) contrast(1.18) brightness(.97)', scrim: 'linear-gradient(0deg, rgba(0,0,0,.36) 0%, transparent 42%)', blend: 'normal', pos: '50% 40%' }, pack: 'cafe',
      recipe: [['trust', 'ticker', 1], ['about', 'plate'], ['services', 'rows', 1], ['works', 'grid'], ['process', 'steps', 1], ['faq', 'twocol'], ['cta', 'band'], ['contact', 'columns'], ['footer', 'line']]
    },
    13: {
      ref: 'Lusion', label: '라운드 다크 프레임 · 떠다니는 3D 오브제', cat: 'motion',
      c: c(LIGHT, { bg: '#f0f0ee', bg2: '#e7e7e4', fg: '#111214', mut: '#62656a', line: '#dcdcd8' }), sig: '#1f3bff', rad: 20, type: { f: 'sans', w1: 620, w2: 620, track: '-.03em' },
      hero: 'frame', sp: 100, img: { fx: 'saturate(.68) contrast(1.18) brightness(.78) hue-rotate(-20deg)', scrim: 'linear-gradient(160deg, rgba(31,59,255,.3) 0%, rgba(11,12,14,.44) 48%, rgba(11,12,14,.88) 100%), radial-gradient(ellipse at 50% 42%, transparent 34%, rgba(0,0,0,.64) 100%)', blend: 'normal', pos: '50% 45%' }, pack: 'saas',
      recipe: [['trust', 'cards'], ['about', 'statement', 1], ['services', 'bento'], ['works', 'grid', 1], ['process', 'cards'], ['faq', 'accordion', 1], ['cta', 'inverse'], ['contact', 'rows'], ['footer', 'simple']]
    },
    14: {
      ref: 'basement.studio', label: '블랙 · 와이어프레임 공간 · HUMAN/MACHINE', cat: 'motion',
      c: { bg: '#000000', bg2: '#0a0a0a', card: '#0c0c0c', fg: '#f2f2f2', mut: '#8a8a8a', line: 'rgba(255,255,255,.13)' }, sig: '#ffffff', rad: 0, type: { f: 'mono', h: 'mono', w1: 700, w2: 700, track: '-.02em', up: 'uppercase' },
      hero: 'wire', sp: 100, img: { fx: 'grayscale(1) contrast(1.42) brightness(.76)', scrim: 'linear-gradient(180deg, rgba(0,0,0,.26) 0%, rgba(0,0,0,.74) 100%), ' + GRAIN, blend: 'normal', pos: '50% 50%' }, pack: 'interior',
      recipe: [['about', 'side', 1], ['services', 'rows'], ['trust', 'rows', 1], ['works', 'grid'], ['process', 'rail', 1], ['faq', 'accordion'], ['cta', 'type', 1], ['contact', 'rows'], ['footer', 'line']]
    },
    15: {
      ref: 'Studio Freight', label: '썸네일 콜라주 · 마우스 반응', cat: 'motion',
      c: c(LIGHT, { bg2: '#f1f0ed', fg: '#111111', mut: '#666666', line: '#e3e2de' }), sig: '#111111', rad: 2, type: { f: 'sans', w1: 620, w2: 620, track: '-.03em' },
      hero: 'collage', sp: 104, img: { fx: 'contrast(1.08) saturate(.92) brightness(.98)', scrim: 'linear-gradient(180deg, rgba(17,17,17,.16) 0%, rgba(17,17,17,.46) 100%)', blend: 'normal', pos: '50% 50%' }, pack: 'interior',
      recipe: [['about', 'editorial'], ['services', 'rows', 1], ['works', 'collage'], ['process', 'steps', 1], ['faq', 'accordion'], ['cta', 'split', 1], ['contact', 'rows'], ['footer', 'mega']]
    },
    16: {
      ref: 'Locomotive', label: '강렬한 레드 · 키네틱 타이포 · 듀오톤 인물', cat: 'motion',
      c: c(LIGHT, { bg: '#f5f4f0', bg2: '#ffffff', fg: '#111111', mut: '#636363', line: '#e0ded8' }), sig: '#ff2a12', rad: 0, type: { f: 'sans', h: 'serif', w1: 400, w2: 400, track: '-.03em' },
      hero: 'kinetic', sp: 100, img: { fx: 'grayscale(1) contrast(1.34) brightness(.96)', scrim: 'linear-gradient(180deg, #ff3a1c 0%, #e0200a 60%, #b81505 100%)', blend: 'multiply', pos: '50% 30%' }, pack: 'saas',
      recipe: [['band', 'words', 1], ['about', 'plate'], ['services', 'table', 1], ['works', 'film'], ['process', 'bignum', 1], ['faq', 'accordion'], ['cta', 'type', 1], ['contact', 'columns'], ['footer', 'line']]
    },
    17: {
      ref: 'Teenage Engineering', label: '블랙 헤더 · 메탈릭 패널 · 4열 타일', cat: 'onepage',
      c: { bg: '#e9e9e7', bg2: '#dededb', card: '#f4f4f2', fg: '#141414', mut: '#58585a', line: '#cfcfcb' }, sig: '#ff5a1f', rad: 4, type: { f: 'sans', w1: 700, w2: 800, track: '-.03em' },
      hero: 'tiles', sp: 96, img: { fx: 'saturate(.64) contrast(.95) brightness(1.07) sepia(.06)', scrim: 'linear-gradient(180deg, rgba(233,233,231,.16) 0%, rgba(196,196,190,.24) 100%)', blend: 'normal', pos: '50% 50%' }, pack: 'saas',
      recipe: [['about', 'editorial', 1], ['services', 'tiles'], ['works', 'grid', 1], ['process', 'specs'], ['faq', 'accordion', 1], ['cta', 'band'], ['contact', 'cards'], ['footer', 'cols']]
    },
    18: {
      ref: 'Nothing', label: '매크로 클로즈업 · 클래식 세리프 · 옐로 공지', cat: 'onepage',
      c: { bg: '#111111', bg2: '#0b0b0b', card: '#171717', fg: '#f3f1ec', mut: '#9b9791', line: 'rgba(255,255,255,.11)' }, sig: '#d5d5d5', rad: 2, type: { f: 'sans', h: 'serif', w1: 400, w2: 400, track: '-.02em' },
      hero: 'macro', sp: 112, img: { fx: 'grayscale(1) contrast(1.4) brightness(.82)', scrim: 'radial-gradient(ellipse at 28% 76%, rgba(0,0,0,.12), rgba(0,0,0,.64) 78%), linear-gradient(180deg, rgba(0,0,0,.36), transparent 30%)', blend: 'normal', pos: '50% 45%' }, pack: 'saas',
      recipe: [['trust', 'rows', 1], ['about', 'statement'], ['services', 'table', 1], ['works', 'stack'], ['process', 'specs'], ['faq', 'accordion'], ['cta', 'type', 1], ['contact', 'rows'], ['footer', 'simple']]
    },
    19: {
      ref: 'Playdate', label: '팝 컬러 포켓 게임기 · 스티커', cat: 'onepage',
      c: { bg: '#f2f2ef', bg2: '#e6e6e2', card: '#ffffff', fg: '#111111', mut: '#61615d', line: '#d9d9d4' }, sig: '#ffc800', rad: 22, type: { f: 'sans', w1: 860, w2: 860, track: '-.04em' },
      hero: 'pop', sp: 96, img: { fx: 'saturate(1.42) contrast(1.09) brightness(1.05)', scrim: 'linear-gradient(180deg, rgba(255,200,0,.08) 0%, rgba(0,0,0,.16) 100%)', blend: 'normal', pos: '50% 50%' }, pack: 'cafe',
      recipe: [['trust', 'inline'], ['about', 'split', 1], ['services', 'cards'], ['works', 'masonry', 1], ['process', 'cards'], ['faq', 'accordion', 1], ['cta', 'inverse'], ['contact', 'cards'], ['footer', 'line']]
    },
    20: {
      ref: 'Polestar', label: '블랙 공지 · 화이트 헤더 · 프리미엄 풀블리드', cat: 'onepage',
      c: c(LIGHT, { bg2: '#f5f5f5', card: '#fafafa', fg: '#111111', mut: '#6b6b6b', line: '#e4e4e4' }), sig: '#111111', rad: 0, type: { f: 'sans', w1: 300, w2: 400, track: '-.01em' },
      hero: 'premium', sp: 112, img: { fx: 'contrast(.98) saturate(.68) brightness(1.02) hue-rotate(-6deg)', scrim: 'linear-gradient(180deg, rgba(0,0,0,.34) 0%, transparent 28%, transparent 58%, rgba(0,0,0,.56) 100%), linear-gradient(100deg, rgba(0,0,0,.46) 0%, rgba(0,0,0,.1) 46%, transparent 68%)', blend: 'normal', pos: '50% 50%' }, pack: 'interior',
      recipe: [['about', 'statement'], ['services', 'rows', 1], ['works', 'plates'], ['process', 'specs'], ['faq', 'split'], ['cta', 'type', 1], ['contact', 'rows'], ['footer', 'line']]
    },
    21: {
      ref: 'Bruno Simon', label: '보랏빛 등각 그리드 · 네온 링 3D 씬', cat: 'typo',
      c: { bg: '#120a2a', bg2: '#180e36', card: '#1c1240', fg: '#f4f0ff', mut: '#b5a8dd', line: 'rgba(180,140,255,.2)' }, sig: '#b46bff', rad: 14, type: { f: 'sans', w1: 800, w2: 800, track: '-.035em' },
      hero: 'neon', sp: 104, img: { fx: 'contrast(1.12) saturate(1.12) brightness(.86) hue-rotate(16deg)', scrim: 'linear-gradient(160deg, rgba(180,107,255,.4) 0%, rgba(18,10,42,.46) 55%, rgba(18,10,42,.78) 100%)', blend: 'normal', pos: '50% 50%' }, pack: 'saas',
      recipe: [['trust', 'cards', 1], ['about', 'side'], ['services', 'bento', 1], ['works', 'grid'], ['process', 'cards', 1], ['faq', 'accordion'], ['cta', 'glow', 1], ['contact', 'columns'], ['footer', 'line']]
    },
    22: {
      ref: 'Pentagram', label: '초대형 잘린 타이포 · 괄호 문장 드롭다운', cat: 'typo',
      c: c(LIGHT, { bg2: '#f2f2f2', fg: '#111111', mut: '#5a5a5a', line: '#e2e2e2' }), sig: '#0b1fd6', rad: 0, type: { f: 'sans', w1: 800, w2: 800, track: '-.04em' },
      hero: 'cut', sp: 104, img: { fx: 'grayscale(.62) contrast(1.18) brightness(1)', scrim: 'linear-gradient(165deg, rgba(11,31,214,.24) 0%, rgba(17,17,17,.2) 100%)', blend: 'normal', pos: '50% 50%' }, pack: 'interior',
      recipe: [['band', 'words', 1], ['works', 'archive'], ['about', 'editorial'], ['services', 'rows', 1], ['process', 'bignum', 1], ['faq', 'numbered'], ['cta', 'type', 1], ['contact', 'columns'], ['footer', 'cols']]
    },
    23: {
      ref: 'Poolsuite', label: '레트로 데스크톱 · Mac OS 창 + 독', cat: 'typo',
      c: { bg: '#fbe9ec', bg2: '#f7dde3', card: '#ffffff', fg: '#3b1f28', mut: '#8a6470', line: '#f0cfd6' }, sig: '#ff7aa2', rad: 4, type: { f: 'sans', w1: 800, w2: 800, track: '-.03em' },
      hero: 'retro', sp: 96, img: { fx: 'sepia(.46) saturate(1.24) contrast(.96) brightness(1.05) hue-rotate(-10deg)', scrim: 'linear-gradient(180deg, rgba(255,122,162,.18) 0%, rgba(255,214,190,.12) 100%), ' + GRAIN, blend: 'normal', pos: '50% 50%' }, pack: 'cafe',
      recipe: [['trust', 'ticker', 1], ['about', 'split'], ['services', 'cards', 1], ['works', 'masonry'], ['process', 'cards', 1], ['faq', 'accordion'], ['cta', 'inverse', 1], ['contact', 'cards'], ['footer', 'simple']]
    },
    24: {
      ref: 'Obys Agency', label: '스위스 그리드 · 거대 워드마크 · 아카이브 리스트', cat: 'typo',
      c: c(LIGHT, { bg2: '#efefef', fg: '#111111', mut: '#585858', line: '#dedede' }), sig: '#111111', rad: 0, type: { f: 'sans', w1: 600, w2: 600, track: '-.05em' },
      hero: 'swiss', sp: 104, img: { fx: 'grayscale(1) contrast(1.34) brightness(.98)', scrim: 'linear-gradient(180deg, transparent 40%, rgba(0,0,0,.3) 100%)', blend: 'normal', pos: '50% 50%' }, pack: 'interior',
      recipe: [['works', 'archive'], ['about', 'editorial'], ['services', 'table', 1], ['process', 'bignum', 1], ['faq', 'numbered'], ['cta', 'type', 1], ['contact', 'columns'], ['footer', 'mega']]
    }
  };

  /* ---------------------------------------------------------------- favicon */
  function favicon(D, T) {
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="' + T.ac + '"/><text x="32" y="45" font-size="34" font-weight="800" text-anchor="middle" fill="' + T.acfg + '" font-family="Arial,Helvetica,sans-serif">' + esc(D.initial) + '</text></svg>';
    return 'data:image/svg+xml,' + encodeURIComponent(svg);
  }

  /* ---------------------------------------------------------------- build() */
  S.build = function (profile, styleNo, opts) {
    opts = opts || {};
    var style = S.styles[styleNo] || S.styles[1];
    var D = (profile && profile.__norm) ? profile : S.normalize(profile);
    var T = S.themeOf(style, D, opts);
    var hero = (S.heroes[style.hero] || S.heroes.darkui)(D, T);
    var has = { about: true, services: D.services.length > 0, works: D.works.length > 0, contact: true };
    var nav = S.partials.navHTML(D, T, hero.nav, has);
    var secs = S.sectionsHTML(D, T, style.recipe);
    var fab = D.phone
      ? '<a class="fab" href="' + esc(D.phoneHref) + '" aria-label="' + esc(D.ctaLabel) + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>' + esc(S.text.clip(D.ctaLabel, 12)) + '</a>'
      : '';
    var ld = JSON.stringify({
      '@context': 'https://schema.org', '@type': 'LocalBusiness', name: D.name, telephone: D.phone || undefined,
      email: D.email || undefined, address: D.addr || undefined, areaServed: D.regions.length ? D.regions : undefined,
      description: D.summary || D.sub || undefined, url: (D.channels.find(function (x) { return x.label === '웹사이트'; }) || {}).url
    }).replace(/</g, '\\u003c');

    var css = S.baseCSS(T) + '\n' + S.SEC_CSS + '\n' + hero.css + (opts.extraCSS ? '\n' + opts.extraCSS : '');
    var js = S.RUNTIME_JS + '\n' + (hero.js || '');

    return '<!DOCTYPE html>\n<html lang="ko">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n' +
      '<title>' + esc(D.title) + '</title>\n' +
      '<meta name="description" content="' + esc(S.text.clip(D.desc, 155)) + '">\n' +
      '<meta property="og:title" content="' + esc(D.name) + '">\n' +
      '<meta property="og:description" content="' + esc(S.text.clip(D.sub || D.summary, 120)) + '">\n' +
      (D.heroPhoto && !/^data:/.test(D.heroPhoto) ? '<meta property="og:image" content="' + esc(D.heroPhoto) + '">\n' : '') +
      '<link rel="icon" href="' + favicon(D, T) + '">\n' +
      S.FONTS + '\n' +
      '<script type="application/ld+json">' + ld + '</script>\n' +
      '<style>\n' + css + '\n</style>\n</head>\n<body id="top">\n' + nav + '\n' + hero.html + '\n' + secs + '\n' + fab + '\n<script>\n' + js + '\n</script>\n</body>\n</html>';
  };
})();
