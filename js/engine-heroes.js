/* =====================================================================
 *  SITEGEN Engine — 24 Reference Heroes (레퍼런스별 고유 히어로 구도)
 *  모두 D(회사 데이터)에서만 렌더링. 사진·서비스·신뢰수치가 없어도 폴백.
 * ===================================================================== */
(function () {
  'use strict';
  var S = window.SITEGEN, esc = S.esc, P = S.partials, tx = S.text, col = S.color;
  var ph = P.imgTag, at = P.photoAt, ctaBtn = P.ctaBtn, ghostBtn = P.ghostBtn, regionsHTML = P.regionsHTML;

  function hp(D, em) { var p = tx.headParts(D.headline || D.name); return esc(p.a) + (p.b ? ' <em>' + esc(p.b) + '</em>' : ''); }
  function hasImg(D) { return P.hasPhoto(D); }
  function firstPhoto(D) { var p = at(D, 0); return p ? p : null; }
  function photoDiv(D, i, cls) {
    var p = at(D, i);
    return p ? '<img class="gd ' + cls + '" src="' + esc(p.src) + '" alt="' + esc(p.caption || D.name) + '"' + (i === 0 ? '' : ' loading="lazy"') + ' decoding="async">' : '<div class="' + cls + ' noimg" aria-hidden="true"></div>';
  }
  function primaryBtns(D) { return '<div class="btns">' + ctaBtn(D) + ghostBtn(D, '#works', D.ui.works) + '</div>'; }

  /* 1. Linear — 다크 미니멀 · 제품 화면 */
  S.heroes.darkui = function (D, T) {
    var svc = D.services;
    var mock = '';
    if (svc.length) {
      var rows = [0, 1, 2].map(function (i) {
        var s = svc[i % svc.length];
        var p = at(D, i + 1) || at(D, i);
        var chip = s.bullets[0] ? tx.clip(s.bullets[0], 12) : (D.regions[i] || D.ui.services);
        return '<div class="hx-row"><div class="hx-th">' + (p ? '<img class="gd" src="' + esc(p.src) + '" alt="" loading="lazy">' : '<span class="noimg"></span>') + '</div><div class="hx-rt"><b>' + esc(s.title) + '</b><small>' + esc(D.regions[i] || D.bt[i] || '') + '</small></div><span class="hx-st' + (i === 1 ? ' ac' : '') + '">' + esc(chip) + '</span></div>';
      }).join('');
      var side = svc.slice(0, 5).map(function (s, i) { return '<div class="' + (i ? '' : 'on') + '">' + esc(tx.clip(s.title, 16)) + '</div>'; }).join('');
      mock = '<div class="hx-mock" data-rv style="--i:2"><div class="hx-mb"><i></i><i></i><i></i><span>' + esc(D.name) + ' · ' + esc(D.ui.services) + '</span></div><div class="hx-mi"><aside>' + side + '</aside><main>' + rows + '</main></div></div>';
    }
    return {
      nav: 'solid',
      css: '.hx-darkui{padding:120px 0 96px;background:radial-gradient(ellipse 80% 50% at 50% -12%,rgba(255,255,255,.085),transparent 70%)}' +
        '.hx-darkui h1{font-size:clamp(38px,6vw,76px);font-weight:640;max-width:940px;background:linear-gradient(180deg,#fff 32%,#8a8f98);-webkit-background-clip:text;background-clip:text;color:transparent}' +
        '.hx-darkui h1 em{font-style:normal;-webkit-text-fill-color:var(--ac2);color:var(--ac2)}' +
        '.hx-darkui .hx-s{color:var(--mut);font-size:clamp(16px,1.5vw,19px);max-width:620px;margin-top:22px}' +
        '.hx-mock{margin-top:64px;border:1px solid rgba(255,255,255,.1);border-radius:14px;background:color-mix(in srgb,var(--bg2) 88%,#fff 4%);box-shadow:0 50px 140px -50px var(--ac);overflow:hidden}' +
        '.hx-mb{display:flex;gap:7px;align-items:center;padding:13px 16px;border-bottom:1px solid rgba(255,255,255,.07)}.hx-mb i{width:11px;height:11px;border-radius:50%;background:rgba(255,255,255,.16)}.hx-mb span{margin-left:12px;font-size:12px;color:var(--mut)}' +
        '.hx-mi{display:grid;grid-template-columns:220px 1fr}.hx-mi aside{border-right:1px solid rgba(255,255,255,.07);padding:16px;font-size:13px;color:var(--mut)}.hx-mi aside div{padding:7px 10px;border-radius:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.hx-mi aside div.on{background:rgba(255,255,255,.06);color:var(--fg)}' +
        '.hx-mi main{padding:18px;display:grid;gap:10px;min-width:0}.hx-row{display:grid;grid-template-columns:64px 1fr auto;gap:14px;align-items:center;padding:10px;border:1px solid rgba(255,255,255,.06);border-radius:10px;background:color-mix(in srgb,var(--bg) 70%,#fff 3%);min-width:0}' +
        '.hx-th{width:64px;height:44px;border-radius:6px;overflow:hidden}.hx-th img,.hx-th .noimg{width:100%;height:100%;object-fit:cover}' +
        '.hx-rt{min-width:0}.hx-rt b{display:block;font-size:14px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.hx-rt small{display:block;color:var(--mut);font-size:12px}' +
        '.hx-st{font-size:11.5px;padding:4px 9px;border-radius:999px;border:1px solid rgba(255,255,255,.14);color:var(--mut);white-space:nowrap}.hx-st.ac{border-color:var(--ac);color:var(--ac2)}' +
        '@media(max-width:760px){.hx-mi{grid-template-columns:1fr}.hx-mi aside{display:none}.hx-row{grid-template-columns:52px 1fr}.hx-th{width:52px;height:38px}.hx-st{display:none}}',
      html: '<section class="hx hx-darkui"><div class="wrap"><h1 data-rv>' + hp(D, 1) + '</h1>' + (D.sub ? '<p class="hx-s" data-rv style="--i:1">' + esc(D.sub) + '</p>' : '') + '<div class="btns" data-rv style="--i:1">' + ctaBtn(D) + ghostBtn(D, '#works', D.ui.works) + '</div>' + mock + '</div></section>'
    };
  };

  /* 2. Stripe — 라이트 · 그라데이션 리본 */
  S.heroes.ribbon = function (D, T) {
    return {
      nav: 'solid',
      css: '.hx-ribbon{position:relative;overflow:hidden;padding:104px 0 118px}' +
        '.hx-rib{position:absolute;top:-34%;right:-18%;width:58%;height:160%;background:linear-gradient(115deg,var(--ac) 0%,var(--ac2) 46%,var(--ac3) 76%,#ffd27a 100%);transform:skewY(-12deg) rotate(-8deg);opacity:.95;border-radius:0 0 0 42%}' +
        '.hx-ribbon .wrap{position:relative;display:grid;grid-template-columns:1.08fr .92fr;gap:40px;align-items:center}' +
        '.hx-ribbon h1{font-size:clamp(36px,5.2vw,66px);font-weight:700;letter-spacing:-.035em;line-height:1.08}' +
        '.hx-ribbon h1 em{font-style:normal;color:var(--ac)}' +
        '.hx-ribbon .hx-s{font-size:clamp(16px,1.5vw,19px);color:var(--mut);margin-top:22px;max-width:560px}' +
        '.hx-logos{display:flex;gap:12px 28px;flex-wrap:wrap;margin-top:52px;color:var(--mut);font-weight:700;font-size:14.5px}' +
        '.hx-stack{position:relative;height:440px}.hx-stack img,.hx-stack .noimg{position:absolute;object-fit:cover;border-radius:16px;box-shadow:0 30px 60px -20px rgba(10,37,64,.4)}' +
        '.hx-stack .a{width:78%;height:300px;right:0;top:16px}.hx-stack .b{width:56%;height:220px;left:0;bottom:6px;border:6px solid var(--bg)}' +
        '.hx-stack .noph.a{background:linear-gradient(140deg,var(--ac2),var(--ac) 55%,var(--ac3))}' +
        '@media(max-width:860px){.hx-ribbon .wrap{grid-template-columns:1fr}.hx-stack{height:320px}.hx-rib{width:130%;right:-58%;opacity:.5;top:-18%}}',
      html: '<section class="hx hx-ribbon"><div class="hx-rib" aria-hidden="true"></div><div class="wrap"><div><h1 data-rv>' + hp(D, 1) + '</h1>' + (D.sub ? '<p class="hx-s" data-rv style="--i:1">' + esc(D.sub) + '</p>' : '') + '<div class="btns" data-rv style="--i:2">' + ctaBtn(D) + ghostBtn(D, '#services', D.ui.services) + '</div>' + (D.regions.length ? '<div class="hx-logos" data-rv style="--i:2">' + D.regions.slice(0, 5).map(function (r) { return '<span>' + esc(r) + '</span>'; }).join('') + '</div>' : '') + '</div>' +
        '<div class="hx-stack" data-rv style="--i:1">' + photoDiv(D, 0, 'a') + photoDiv(D, 1, at(D, 1) ? 'b' : 'b noph') + '</div></div></section>'
    };
  };

  /* 3. Raycast — 블랙 · 빛줄기 글로우 */
  S.heroes.glow = function (D, T) {
    var shot;
    if (hasImg(D)) shot = '<div class="hx-shot" data-rv style="--i:2">' + photoDiv(D, 0, '') + '</div>';
    else if (D.services.length) {
      shot = '<div class="hx-shot hx-pal" data-rv style="--i:2"><div class="hx-pb"><i></i>⌘ ' + esc(D.ui.services) + '</div>' + D.services.slice(0, 4).map(function (s, i) { return '<div class="hx-p' + (i ? '' : ' on') + '"><b>' + esc(s.title) + '</b><small>' + esc(tx.clip(s.desc, 46)) + '</small></div>'; }).join('') + '</div>';
    } else shot = '';
    return {
      nav: 'solid',
      css: '.hx-glow{position:relative;overflow:hidden;text-align:center;padding:140px 0 96px}' +
        '.hx-beam{position:absolute;top:120px;height:230px;width:60%;filter:blur(46px);opacity:.75;pointer-events:none}' +
        '.hx-beam.l{left:-14%;background:linear-gradient(100deg,transparent,var(--ac));transform:rotate(14deg)}.hx-beam.r{right:-14%;background:linear-gradient(-100deg,transparent,var(--ac));transform:rotate(-14deg)}' +
        '.hx-glow .wrap{position:relative}.hx-glow h1{font-size:clamp(40px,6.4vw,86px);font-weight:800;line-height:1.04}' +
        '.hx-glow h1 em{font-style:normal;color:var(--ac2)}' +
        '.hx-glow .hx-s{color:var(--mut);font-size:clamp(16px,1.5vw,19px);max-width:620px;margin:22px auto 0}' +
        '.hx-glow .btns{justify-content:center}' +
        '.hx-shot{margin:72px auto 0;max-width:980px;border-radius:18px;overflow:hidden;border:1px solid rgba(255,255,255,.14);box-shadow:0 0 0 1px rgba(255,255,255,.04),0 44px 130px -34px var(--ac);background:color-mix(in srgb,var(--bg2) 80%,#fff 4%);text-align:left}' +
        '.hx-shot img{width:100%;aspect-ratio:16/7.4;object-fit:cover}' +
        '.hx-pb{padding:13px 18px;border-bottom:1px solid rgba(255,255,255,.09);font-size:12.5px;color:var(--mut);display:flex;gap:10px;align-items:center}.hx-pb i{width:10px;height:10px;border-radius:50%;background:var(--ac)}' +
        '.hx-p{display:flex;justify-content:space-between;gap:16px;padding:14px 20px;border-bottom:1px solid rgba(255,255,255,.06);font-size:14.5px}.hx-p.on{background:color-mix(in srgb,var(--ac) 16%,transparent)}.hx-p small{color:var(--mut);font-size:12.5px;white-space:nowrap}' +
        '@media(max-width:760px){.hx-shot img{aspect-ratio:16/10}.hx-p small{display:none}.hx-glow{padding-top:110px}}',
      html: '<section class="hx hx-glow"><div class="hx-beam l" aria-hidden="true"></div><div class="hx-beam r" aria-hidden="true"></div><div class="wrap"><h1 data-rv>' + hp(D, 1) + '</h1>' + (D.sub ? '<p class="hx-s" data-rv style="--i:1">' + esc(D.sub) + '</p>' : '') + '<div class="btns" data-rv style="--i:1">' + ctaBtn(D) + ghostBtn(D, '#works', D.ui.works) + '</div>' + shot + '</div></section>'
    };
  };

  /* 4. Notion — 라이트 · 떠 있는 창 */
  S.heroes.floatwin = function (D, T) {
    var side = D.services.slice(0, 5).map(function (s) { return '<li>' + esc(s.title) + '</li>'; }).join('');
    var media = hasImg(D) ? photoDiv(D, 0, '') : '<div class="hx-plate noimg" aria-hidden="true"></div>';
    return {
      nav: 'solid',
      css: '.hx-floatwin{text-align:center;padding:92px 0 0}' +
        '.hx-floatwin h1{font-size:clamp(36px,5.8vw,72px);font-weight:800;line-height:1.06}' +
        '.hx-floatwin h1 em{font-style:normal;color:var(--ac)}' +
        '.hx-floatwin .hx-s{color:var(--mut);font-size:clamp(16px,1.5vw,19px);max-width:640px;margin:20px auto 0}' +
        '.hx-floatwin .btns{justify-content:center}' +
        '.hx-stage{margin:56px auto 0;max-width:1060px;padding:56px 40px 0;border-radius:26px 26px 0 0;background:linear-gradient(135deg,color-mix(in srgb,var(--ac) 22%,#fff),color-mix(in srgb,var(--ac3) 20%,#fff) 60%,color-mix(in srgb,var(--ac2) 22%,#fff))}' +
        '.hx-win{background:var(--bg);border-radius:14px 14px 0 0;box-shadow:0 -10px 60px -20px rgba(0,0,0,.28);overflow:hidden;text-align:left;animation:hx-fl 7s ease-in-out infinite}' +
        '@keyframes hx-fl{50%{transform:translateY(-8px)}}' +
        '.hx-wb{display:flex;gap:7px;padding:12px 16px;border-bottom:1px solid var(--line)}.hx-wb i{width:11px;height:11px;border-radius:50%;background:var(--line)}' +
        '.hx-win .in{display:grid;grid-template-columns:1.25fr 1fr}.hx-win img,.hx-win .hx-plate{width:100%;height:330px;object-fit:cover}' +
        '.hx-win .side{padding:28px}.hx-win .side h3{font-size:21px}.hx-win .side li{list-style:none;padding:9px 0;border-bottom:1px solid var(--line);font-size:14.5px}.hx-win .side li::before{content:"→ ";color:var(--ac)}' +
        '@media(max-width:760px){.hx-win .in{grid-template-columns:1fr}.hx-win img,.hx-win .hx-plate{height:190px}.hx-stage{padding:28px 12px 0}}',
      html: '<section class="hx hx-floatwin"><div class="wrap"><h1 data-rv>' + hp(D, 1) + '</h1>' + (D.sub ? '<p class="hx-s" data-rv style="--i:1">' + esc(D.sub) + '</p>' : '') + '<div class="btns" data-rv style="--i:1">' + ctaBtn(D) + ghostBtn(D, '#about', D.ui.about) + '</div></div>' +
        '<div class="hx-stage" data-rv style="--i:2"><div class="hx-win"><div class="hx-wb"><i></i><i></i><i></i></div><div class="in">' + media + '<div class="side"><h3>' + esc(D.name) + '</h3>' + (side ? '<ul>' + side + '</ul>' : (D.summary ? '<p style="color:var(--mut);font-size:14.5px;line-height:1.65">' + esc(tx.clip(D.summary, 140)) + '</p>' : '')) + '</div></div></div></div></section>'
    };
  };

  /* 5. 유닛하우스 — 풀블리드 사진 · 신뢰 포인트 */
  S.heroes.trust = function (D, T) {
    var has = hasImg(D);
    return {
      nav: 'ov',
      css: '.hx-trust{position:relative;min-height:100vh;min-height:100svh;color:#fff;display:flex;flex-direction:column;justify-content:center;text-align:center;overflow:hidden;background:linear-gradient(160deg,color-mix(in srgb,var(--ac) 60%,#10151c),#0b0e13)}' +
        (has ? '.hx-trust .hx-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}' : '') +
        '.hx-trust::before{content:"";position:absolute;inset:0;background:radial-gradient(ellipse 80% 48% at 50% 46%,rgba(0,0,0,.5),transparent 72%),linear-gradient(180deg,rgba(0,0,0,.52),rgba(0,0,0,.14) 34%,rgba(0,0,0,.62))}' +
        '.hx-trust .wrap{position:relative;padding-bottom:110px}' +
        '.hx-trust h1{font-size:clamp(34px,5.4vw,68px);font-weight:800;text-shadow:0 2px 24px rgba(0,0,0,.35);line-height:1.1}' +
        '.hx-trust .hx-s{font-size:clamp(15.5px,1.5vw,18px);margin:18px auto 0;max-width:640px;opacity:.96;text-shadow:0 1px 14px rgba(0,0,0,.65)}' +
        '.hx-trust .btns{justify-content:center}.hx-trust .btn{background:#fff;color:#111}.hx-trust .btn.ghost{background:transparent;color:#fff}' +
        '.hx-trust .tr-bar{position:absolute;left:0;right:0;bottom:0}' +
        '@media(max-width:760px){.hx-trust .wrap{padding-bottom:150px}.hx-trust{min-height:92svh}}',
      html: '<section class="hx hx-trust">' + (has ? '<img class="gd hx-bg" src="' + esc(D.heroPhoto) + '" alt="' + esc(D.name) + '">' : '') + '<div class="wrap"><h1 data-rv>' + hp(D, 1) + '</h1>' + (D.sub ? '<p class="hx-s" data-rv style="--i:1">' + esc(D.sub) + '</p>' : '') + '<div class="btns" data-rv style="--i:1">' + ctaBtn(D) + '</div></div>' + P.trustBar(D, T) + '</section>'
    };
  };

  /* 6. 웨이비룸 — 풀스크린 감성 · 큰 워드마크 */
  S.heroes.wordmark = function (D, T) {
    var has = hasImg(D);
    return {
      nav: 'ov',
      css: '.hx-wordmark{position:relative;min-height:100vh;min-height:100svh;color:#fff;overflow:hidden;background:linear-gradient(170deg,color-mix(in srgb,var(--ac) 46%,#2a1b10),#1a120b)}' +
        (has ? '.hx-wordmark .hx-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}' : '') +
        '.hx-wordmark::before{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(20,12,6,.82),rgba(20,12,6,.05) 58%)}' +
        '.hx-wordmark .in{position:absolute;left:clamp(20px,3vw,36px);right:clamp(20px,3vw,36px);bottom:34px;display:flex;justify-content:space-between;align-items:flex-end;gap:30px;z-index:2}' +
        '.hx-wm{font-size:clamp(56px,13vw,206px);font-weight:800;letter-spacing:-.06em;line-height:.85;word-break:break-word;text-transform:none}' +
        '.hx-wordmark .tag{margin-top:14px;font-size:clamp(16px,1.8vw,21px);font-weight:600;max-width:720px;line-height:1.4}' +
        '.hx-wordmark .side{max-width:380px;font-size:15px;line-height:1.6;opacity:.94}' +
        '.hx-wordmark .side .btn{margin-top:18px;background:#fff;color:#111}' +
        '@media(max-width:760px){.hx-wordmark .in{flex-direction:column;align-items:flex-start;gap:18px;bottom:24px}.hx-wordmark .tag{font-size:15px}}',
      html: '<section class="hx hx-wordmark">' + (has ? '<img class="gd hx-bg" src="' + esc(D.heroPhoto) + '" alt="' + esc(D.name) + '">' : '') + '<div class="in"><div><h1 class="hx-wm" data-rv>' + esc(D.short || D.name) + '</h1>' + (D.headline ? '<p class="tag" data-rv style="--i:1">' + esc(D.headline) + '</p>' : '') + '</div><div class="side" data-rv style="--i:1">' + (D.sub ? esc(D.sub) + '<br>' : '') + ctaBtn(D) + '</div></div></section>'
    };
  };

  /* 7. Olson Kundig — 시네마틱 사진 · 에디토리얼 */
  S.heroes.cinema = function (D, T) {
    var has = hasImg(D);
    return {
      nav: 'ov',
      css: '.hx-cinema{position:relative;min-height:100vh;min-height:100svh;color:#fff;overflow:hidden;background:#1b1a18}' +
        (has ? '.hx-cinema .hx-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;animation:hx-cz 16s ease-out both}' : '') +
        '@keyframes hx-cz{from{transform:scale(1.07)}to{transform:scale(1)}}' +
        '.hx-cinema::before{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(0,0,0,.62),transparent 58%)}' +
        '.hx-cinema .in{position:absolute;left:clamp(20px,3vw,36px);right:clamp(20px,3vw,36px);bottom:44px;display:flex;justify-content:space-between;align-items:flex-end;gap:30px;z-index:2}' +
        '.hx-cinema h1{font-size:clamp(24px,3.4vw,46px);font-weight:400;max-width:900px;line-height:1.32;letter-spacing:-.02em}' +
        '.hx-cinema .cap{font-size:12.5px;opacity:.8;text-align:right;white-space:nowrap;line-height:1.7}' +
        '@media(max-width:760px){.hx-cinema .in{flex-direction:column;align-items:flex-start;gap:12px}.hx-cinema .cap{text-align:left}}',
      html: '<section class="hx hx-cinema">' + (has ? '<img class="gd hx-bg" src="' + esc(D.heroPhoto) + '" alt="' + esc(D.name) + '">' : '') + '<div class="in"><h1 data-rv>' + esc(D.name) + ' — ' + esc(tx.clip(D.summary || D.headline || D.sub, 96)) + '</h1><div class="cap" data-rv>' + esc((D.gallery[0] && D.gallery[0].caption) || D.regions[0] || D.ui.works) + '<br>↓ Scroll</div></div></section>'
    };
  };

  /* 8. DPR Construction — 현장 사진 · 세리프 헤드라인 */
  S.heroes.serif = function (D, T) {
    var has = hasImg(D);
    return {
      nav: 'ov',
      css: '.hx-serif{position:relative;min-height:92vh;color:#fff;display:flex;align-items:center;overflow:hidden;background:color-mix(in srgb,var(--ac) 70%,#0a1220)}' +
        (has ? '.hx-serif .hx-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}' : '') +
        '.hx-serif::before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,color-mix(in srgb,var(--ac) 72%,#050b16) 8%,rgba(8,16,30,.55) 46%,rgba(8,16,30,.1) 78%)}' +
        '.hx-serif .wrap{position:relative;width:100%;padding-top:60px;padding-bottom:40px}' +
        '.hx-serif h1{font-family:var(--head);font-size:clamp(38px,6.2vw,84px);font-weight:600;max-width:960px;letter-spacing:-.025em;line-height:1.06}' +
        '.hx-serif h1 sup{font-size:.28em;vertical-align:super;font-weight:400}' +
        '.hx-serif .ey{font-size:13px;letter-spacing:.18em;font-weight:700;text-transform:uppercase;opacity:.88;margin-top:24px;max-width:640px;line-height:1.8}' +
        '.hx-serif .btn{border-radius:2px}',
      html: '<section class="hx hx-serif">' + (has ? '<img class="gd hx-bg" src="' + esc(D.heroPhoto) + '" alt="' + esc(D.name) + '">' : '') + '<div class="wrap"><h1 data-rv>' + esc(D.headline || D.name) + (D.headline ? '<sup>®</sup>' : '') + '</h1>' + (D.sub ? '<div class="ey" data-rv style="--i:1">' + esc(D.sub) + '</div>' : '') + '<div class="btns" data-rv style="--i:2">' + ctaBtn(D) + ghostBtn(D, '#works', D.ui.works) + '</div></div></section>'
    };
  };

  /* 9. 토스 — 인물·풍경 사진 · 초대형 문장 */
  S.heroes.bigline = function (D, T) {
    var has = hasImg(D);
    var ws = tx.words(D.headline || D.name);
    return {
      nav: 'solid',
      css: '.hx-bigline{padding:10px 14px 0}' +
        '.hx-bigline .ph{position:relative;height:calc(100vh - 96px);min-height:500px;border-radius:24px;overflow:hidden;background:linear-gradient(160deg,var(--ac2),var(--ac) 55%,var(--ac3))}' +
        (has ? '.hx-bigline .ph>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}' : '') +
        '.hx-bigline .ph::after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(0,0,0,.52),transparent 46%)}' +
        '.hx-bigline .line{position:absolute;left:clamp(18px,2.6vw,32px);right:clamp(18px,2.6vw,32px);bottom:26px;z-index:2;display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px 26px;color:#fff;font-size:clamp(28px,5vw,68px);font-weight:800;letter-spacing:-.045em;line-height:1.08}' +
        '.hx-bigline .sub{max-width:1180px;margin:26px auto 0;padding:0 12px 30px;display:flex;justify-content:space-between;align-items:center;gap:20px;flex-wrap:wrap;color:var(--mut);font-size:16px}' +
        '.hx-bigline .sub p{max-width:640px;line-height:1.6}' +
        '@media(max-width:760px){.hx-bigline .ph{height:68vh;min-height:420px}.hx-bigline{padding:8px 8px 0}}',
      html: '<section class="hx hx-bigline"><div class="ph">' + (has ? '<img class="gd" src="' + esc(D.heroPhoto) + '" alt="' + esc(D.name) + '">' : '') + '<h1 class="line" data-rv>' + ws.map(function (w) { return '<span>' + esc(w) + '</span>'; }).join('') + '</h1></div><div class="sub" data-rv>' + (D.sub ? '<p>' + esc(D.sub) + '</p>' : '<span></span>') + ctaBtn(D) + '</div></section>'
    };
  };

  /* 10. 채널톡 — 스카이블루 · 상담 화면 */
  S.heroes.sky = function (D, T) {
    var s0 = D.services[0];
    var reply = s0 ? tx.clip(s0.desc || s0.title, 90) : (tx.clip(D.summary || D.sub, 90) || D.name + ' 상담을 도와드릴게요.');
    var p1 = at(D, 1) || at(D, 0);
    return {
      nav: 'solid',
      css: '.hx-sky{background:linear-gradient(180deg,color-mix(in srgb,var(--ac) 26%,#fff),color-mix(in srgb,var(--ac) 9%,#fff) 72%,var(--bg));padding:84px 0 108px;overflow:hidden}' +
        '.hx-sky .wrap{display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:center}' +
        '.hx-sky h1{font-size:clamp(34px,4.6vw,58px);font-weight:800;line-height:1.08}' +
        '.hx-sky h1 em{font-style:normal;color:var(--ac)}' +
        '.hx-sky .hx-s{font-size:clamp(15.5px,1.4vw,18px);color:var(--mut);margin-top:20px;max-width:520px}' +
        '.hx-chat{position:relative;background:color-mix(in srgb,var(--bg) 82%,transparent);backdrop-filter:blur(14px);border:1px solid var(--line);border-radius:22px;padding:22px;box-shadow:0 30px 70px -30px color-mix(in srgb,var(--ac) 60%,#0a1a33)}' +
        '.hx-chat .hd{display:flex;align-items:center;gap:10px;font-weight:700;padding-bottom:14px;border-bottom:1px solid var(--line)}' +
        '.hx-chat .hd i{width:34px;height:34px;border-radius:50%;background:var(--ac);display:grid;place-items:center;color:var(--acfg);font-style:normal;font-size:15px;font-weight:800}' +
        '.hx-chat .m{max-width:80%;padding:12px 15px;border-radius:16px;font-size:14.5px;margin-top:12px;line-height:1.55}' +
        '.hx-chat .m.c{margin-left:auto;background:var(--ac);color:var(--acfg);border-bottom-right-radius:4px}' +
        '.hx-chat .m.a{background:color-mix(in srgb,var(--fg) 6%,var(--bg));border-bottom-left-radius:4px}' +
        '.hx-chat img{width:64%;aspect-ratio:4/2.6;height:auto;object-fit:cover;border-radius:14px;margin:12px 0 0 auto}' +
        '.hx-chat .cap{font-size:11px;color:var(--mut);text-align:right;margin-top:10px}' +
        '@media(max-width:860px){.hx-sky .wrap{grid-template-columns:1fr}}',
      html: '<section class="hx hx-sky"><div class="wrap"><div><h1 data-rv>' + hp(D, 1) + '</h1>' + (D.sub ? '<p class="hx-s" data-rv style="--i:1">' + esc(D.sub) + '</p>' : '') + '<div class="btns" data-rv style="--i:1">' + ctaBtn(D) + ghostBtn(D, '#services', D.ui.services) + '</div></div>' +
        '<div class="hx-chat" data-rv style="--i:1"><div class="hd"><i>' + esc(D.initial) + '</i>' + esc(D.name) + '</div><div class="m c">안녕하세요! 무엇이든 물어보세요.</div>' + (p1 ? '<img class="gd" src="' + esc(p1.src) + '" alt="' + esc(p1.caption || D.name) + '" loading="lazy">' : '') + '<div class="m a">' + esc(reply) + '</div><div class="cap">상담 화면 예시</div></div></div></section>'
    };
  };

  /* 11. 당근비즈니스 — 화이트 · 원포인트 컬러 · 사례 카드 */
  S.heroes.cards = function (D, T) {
    var has = hasImg(D);
    var cards = [1, 2, 3].filter(function (i) { return at(D, i) || D.services[i - 1]; }).slice(0, 3).map(function (i) {
      var p = at(D, i), s = D.services[i - 1] || D.services[0] || null;
      return '<a class="hx-case" href="#works" data-rv style="--i:' + i + '">' + (p ? '<img class="gd" src="' + esc(p.src) + '" alt="" loading="lazy">' : '<div class="noimg ph"></div>') + '<div><b>' + esc((p && p.region) || D.regions[i - 1] || D.regions[0] || D.ui.works) + '</b><h3>' + esc(s ? s.title : D.ui.works) + '</h3></div></a>';
    }).join('');
    return {
      nav: 'solid',
      css: '.hx-cards{padding:56px 0 30px}' +
        '.hx-cards .ph{position:relative;height:min(70vh,560px);border-radius:20px;overflow:hidden;display:flex;align-items:center;justify-content:center;text-align:center;color:#fff;background:linear-gradient(150deg,var(--ac2),var(--ac) 60%,var(--ac3))}' +
        (has ? '.hx-cards .ph>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}' : '') +
        '.hx-cards .ph::before{content:"";position:absolute;inset:0;background:rgba(0,0,0,.4)}' +
        '.hx-cards .ph div{position:relative;padding:0 20px}' +
        '.hx-cards h1{font-size:clamp(32px,4.8vw,58px);font-weight:800;line-height:1.08}' +
        '.hx-cards .hx-s{margin-top:14px;font-size:16px;opacity:.94;max-width:600px}' +
        '.hx-cards .btns{justify-content:center}.hx-cards .btn{background:#fff;color:#111}' +
        '.hx-cases{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:20px}' +
        '.hx-case{display:block;border-radius:14px;overflow:hidden;border:1px solid var(--line);background:var(--card);transition:box-shadow .25s,transform .25s}' +
        '.hx-case:hover{box-shadow:0 16px 40px -20px rgba(0,0,0,.3);transform:translateY(-3px)}' +
        '.hx-case img,.hx-case .ph{width:100%;height:170px;object-fit:cover}' +
        '.hx-case div{padding:16px 18px}.hx-case b{color:var(--ac);font-size:13px}.hx-case h3{font-size:18px;margin-top:4px;line-height:1.25}' +
        '@media(max-width:760px){.hx-cases{grid-template-columns:1fr}.hx-cards .ph{height:min(62vh,460px)}}',
      html: '<section class="hx hx-cards"><div class="wrap"><div class="ph">' + (has ? '<img class="gd" src="' + esc(D.heroPhoto) + '" alt="' + esc(D.name) + '">' : '') + '<div><h1 data-rv>' + hp(D, 1) + '</h1>' + (D.sub ? '<p class="hx-s" data-rv style="--i:1">' + esc(D.sub) + '</p>' : '') + '<div class="btns" data-rv style="--i:1">' + ctaBtn(D) + '</div></div></div>' + (cards ? '<div class="hx-cases">' + cards + '</div>' : '') + '</div></section>'
    };
  };

  /* 12. 우아한형제들 — 색면 배경 · 굵은 카피 */
  S.heroes.block = function (D, T) {
    var has = hasImg(D);
    return {
      nav: 'solid',
      css: '.hx-block{background:var(--ac);color:var(--acfg);padding:64px 0 0;overflow:hidden;text-align:center}' +
        '.hx-block h1{font-size:clamp(38px,6.6vw,92px);font-weight:900;letter-spacing:-.05em;line-height:1.02}' +
        '.hx-block .hx-s{font-size:clamp(15px,1.4vw,18px);opacity:.86;margin-top:14px;max-width:640px;margin-inline:auto}' +
        '.hx-block .btns{justify-content:center;margin-top:26px}.hx-block .btn{background:var(--acfg);color:var(--ac)}.hx-block .btn.ghost{background:transparent;color:var(--acfg)}' +
        '.hx-block .ph{margin:42px auto 0;max-width:1100px;height:min(56vh,460px);border-radius:8px 8px 0 0;overflow:hidden;background:rgba(0,0,0,.25)}' +
        (has ? '.hx-block .ph img{width:100%;height:100%;object-fit:cover;filter:grayscale(1) contrast(1.08);mix-blend-mode:' + (col.lum(T.ac) > 0.45 ? 'multiply' : 'normal') + '}' : '') +
        '@media(max-width:760px){.hx-block .ph{height:260px}}',
      html: '<section class="hx hx-block"><div class="wrap"><h1 data-rv>' + hp(D, 1) + '</h1>' + (D.sub ? '<p class="hx-s" data-rv style="--i:1">' + esc(D.sub) + '</p>' : '') + '<div class="btns" data-rv style="--i:1">' + ctaBtn(D) + '</div></div><div class="ph" data-rv style="--i:2">' + (has ? '<img src="' + esc(D.heroPhoto) + '" alt="' + esc(D.name) + '">' : '') + '</div></section>'
    };
  };

  /* 13. Lusion — 라운드 프레임 · 떠다니는 오브제 */
  S.heroes.frame = function (D, T) {
    var has = hasImg(D);
    return {
      nav: 'solid',
      css: '.hx-frame{padding:4px 24px 40px}' +
        '.hx-frame .fr{position:relative;height:calc(100vh - 120px);min-height:520px;border-radius:28px;background:#111;overflow:hidden;color:#fff;background:radial-gradient(120% 120% at 20% 10%,color-mix(in srgb,var(--ac) 55%,#0b0b0d),#0b0b0d 60%)}' +
        '.hx-orb{position:absolute;border-radius:50%;animation:hx-bob 9s ease-in-out infinite}' +
        '.hx-orb.a{width:34vmin;height:34vmin;left:8%;top:14%;background:radial-gradient(circle at 30% 30%,#fff,#b9bcc4 46%,#4c5058)}' +
        '.hx-orb.b{width:24vmin;height:24vmin;right:14%;top:10%;background:radial-gradient(circle at 30% 30%,color-mix(in srgb,var(--ac) 40%,#fff),var(--ac) 52%,color-mix(in srgb,var(--ac) 60%,#000));animation-delay:-3s}' +
        '.hx-orb.c{width:42vmin;height:42vmin;right:2%;bottom:-14%;background:radial-gradient(circle at 30% 30%,#3b3d44,#141518 62%,#000);animation-delay:-5s}' +
        (has ? '.hx-orb.p{width:30vmin;height:30vmin;left:38%;top:28%;background-size:cover;background-position:center;box-shadow:0 30px 80px -20px rgba(0,0,0,.8);animation-delay:-1.5s}' : '') +
        '@keyframes hx-bob{50%{transform:translateY(-22px) rotate(8deg)}}' +
        '.hx-frame .tx{position:absolute;left:clamp(20px,3vw,36px);bottom:30px;right:clamp(20px,3vw,36px);display:flex;justify-content:space-between;align-items:flex-end;gap:20px;z-index:2}' +
        '.hx-frame h1{font-size:clamp(28px,4vw,54px);font-weight:600;max-width:720px;line-height:1.1}' +
        '.hx-frame .btn{background:#fff;color:#111}.hx-frame .btn.ghost{background:transparent;color:#fff}' +
        '@media(max-width:760px){.hx-frame .tx{flex-direction:column;align-items:flex-start}.hx-frame{padding:4px 10px 24px}}',
      html: '<section class="hx hx-frame"><div class="fr"><i class="hx-orb a"></i><i class="hx-orb b"></i><i class="hx-orb c"></i>' + (has ? '<i class="hx-orb p" style="background-image:url(' + JSON.stringify(at(D, 0).src).replace(/"/g, '&quot;') + ')"></i>' : '') + '<div class="tx" data-rv><h1>' + hp(D, 1) + '</h1><div class="btns" style="margin-top:0">' + ctaBtn(D) + '</div></div></div></section>'
    };
  };

  /* 14. basement.studio — 블랙 · 와이어프레임 공간 */
  S.heroes.wire = function (D, T) {
    return {
      nav: 'solid',
      css: '.hx-wire{position:relative;height:100vh;min-height:560px;overflow:hidden;perspective:620px;display:flex;align-items:center;justify-content:center;text-align:center;background:#000}' +
        '.hx-floor,.hx-ceil{position:absolute;left:-50%;right:-50%;background-image:linear-gradient(rgba(255,255,255,.34) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.34) 1px,transparent 1px);background-size:60px 60px}' +
        '.hx-floor{bottom:-30%;height:90%;transform:rotateX(72deg);animation:hx-mv 3s linear infinite;mask-image:linear-gradient(0deg,#000 30%,transparent 90%);-webkit-mask-image:linear-gradient(0deg,#000 30%,transparent 90%)}' +
        '.hx-ceil{top:-30%;height:60%;transform:rotateX(-72deg);animation:hx-mv 3s linear infinite reverse;opacity:.55;mask-image:linear-gradient(180deg,#000 10%,transparent 80%);-webkit-mask-image:linear-gradient(180deg,#000 10%,transparent 80%)}' +
        '@keyframes hx-mv{to{background-position:0 60px}}' +
        '.hx-wire .tx{position:relative;z-index:2;padding:0 20px}' +
        '.hx-wire h1{font-family:var(--mono);font-size:clamp(32px,6vw,80px);font-weight:700;text-transform:uppercase;letter-spacing:-.02em;line-height:1}' +
        '.hx-wire p{font-family:var(--mono);font-size:13.5px;color:var(--mut);margin-top:16px;text-transform:uppercase;letter-spacing:.1em;line-height:1.8}' +
        '.hx-wire .btns{justify-content:center}.hx-wire .btn{border-radius:0;background:#fff;color:#000;font-family:var(--mono)}.hx-wire .btn.ghost{background:transparent;color:#fff}',
      html: '<section class="hx hx-wire"><div class="hx-ceil" aria-hidden="true"></div><div class="hx-floor" aria-hidden="true"></div><div class="tx"><h1 data-rv>' + esc(D.short || D.name) + '</h1><p data-rv style="--i:1">' + esc(D.headline || D.name) + '</p><div class="btns" data-rv style="--i:1">' + ctaBtn(D) + '</div></div></section>'
    };
  };

  /* 15. Studio Freight — 사진 콜라주 · 마우스 반응 */
  S.heroes.collage = function (D, T) {
    var pos = [[3, 7, 13], [20, 3, 9], [75, 5, 12], [88, 17, 9], [2, 41, 10], [86, 47, 11], [7, 73, 12], [27, 82, 8], [70, 77, 10], [49, 86, 8], [40, 5, 7], [58, 11, 8]];
    var items = pos.map(function (p, i) {
      var ph2 = at(D, i);
      var inner = ph2 ? '<img class="gd" src="' + esc(ph2.src) + '" alt="" loading="lazy">' : '<div class="noimg" style="width:100%;aspect-ratio:4/3"></div>';
      return '<div class="hx-cl" data-depth="' + ((i % 4 + 1) * 6) + '" style="left:' + p[0] + '%;top:' + p[1] + '%;width:' + p[2] + 'vw">' + inner + '</div>';
    }).join('');
    return {
      nav: 'solid',
      css: '.hx-collage{position:relative;height:100vh;min-height:640px;overflow:hidden;display:flex;align-items:center;justify-content:center;text-align:center;background:var(--bg2)}' +
        '.hx-cl{position:absolute;transition:transform .45s cubic-bezier(.2,.7,.2,1);min-width:64px}' +
        '.hx-cl img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:4px;box-shadow:0 18px 40px -20px rgba(0,0,0,.35)}' +
        '.hx-collage .tx{position:relative;z-index:2;background:color-mix(in srgb,var(--bg) 86%,transparent);padding:20px 28px;border-radius:8px;backdrop-filter:blur(8px);max-width:min(640px,88vw)}' +
        '.hx-collage h1{font-size:clamp(26px,3.8vw,50px);font-weight:600;line-height:1.12}' +
        '.hx-collage h1 em{font-style:normal;color:var(--ac)}' +
        '.hx-collage .hx-s{color:var(--mut);margin-top:10px;font-size:15.5px}.hx-collage .btns{justify-content:center;margin-top:20px}' +
        '@media(max-width:860px){.hx-collage{height:auto;min-height:0;padding:80px 0;display:block}.hx-cl{position:relative!important;left:auto!important;top:auto!important;width:auto!important;display:none}.hx-collage .tx{margin:0 auto}}',
      html: '<section class="hx hx-collage" data-ptr>' + items + '<div class="tx" data-rv><h1>' + hp(D, 1) + '</h1>' + (D.sub ? '<p class="hx-s">' + esc(D.sub) + '</p>' : '') + '<div class="btns">' + ctaBtn(D) + ghostBtn(D, '#works', D.ui.works) + '</div></div></section>'
    };
  };

  /* 16. Locomotive — 강렬한 색 · 움직이는 글자 */
  S.heroes.kinetic = function (D, T) {
    var w = D.services.map(function (s) { return s.title.split(/[·\s,]/)[0]; }).filter(Boolean).slice(0, 4);
    if (w.length < 3) { w = w.concat([D.short || D.name, D.ui.services, D.regions[0] || D.ui.about]); }
    w = w.slice(0, Math.max(3, w.length));
    var has = hasImg(D);
    var n = w.length;
    var kf = '';
    for (var i = 0; i < n; i++) kf += (i / n * 100).toFixed(2) + '%{transform:translateY(-' + (i * 1.05).toFixed(2) + 'em)}';
    return {
      nav: 'ov',
      css: '.hx-kinetic{position:relative;min-height:100vh;background:var(--ac);color:var(--acfg);overflow:hidden;display:flex;align-items:center}' +
        '.hx-kinetic .hx-knav{color:var(--acfg)}' +
        (has ? '.hx-kinetic .ph{position:absolute;right:0;top:0;bottom:0;width:42%;background-size:cover;background-position:center;filter:grayscale(1) contrast(1.25);mix-blend-mode:multiply}' : '') +
        '.hx-kinetic .wrap{position:relative;width:100%;padding-top:80px;padding-bottom:60px}' +
        '.hx-k{font-family:var(--head);font-size:clamp(44px,7.6vw,116px);line-height:1;height:1.05em;overflow:hidden;font-weight:400}' +
        '.hx-k ul{list-style:none;animation:hx-sp ' + (n * 1.7).toFixed(1) + 's steps(1) infinite}' + '.hx-k li{height:1.05em}' +
        '@keyframes hx-sp{' + kf + '}' +
        '.hx-kinetic .big{font-family:var(--head);font-size:clamp(38px,6.2vw,92px);line-height:1.02;font-weight:400}' +
        '.hx-kinetic .big sup{font-size:.3em;vertical-align:super}' +
        '.hx-kinetic .hx-s{max-width:460px;margin-top:24px;font-size:16.5px;opacity:.92;line-height:1.6}' +
        '.hx-kinetic .btn{background:var(--acfg);color:var(--ac)}.hx-kinetic .btn.ghost{background:transparent;color:var(--acfg)}' +
        '.hx-kinetic .nav.ov .brand .mk{background:var(--acfg);color:var(--ac)}.hx-kinetic .nav.ov .nav-cta{background:var(--acfg);color:var(--ac)}' +
        '@media(max-width:760px){.hx-kinetic .ph{width:100%;opacity:.28}}',
      html: '<section class="hx hx-kinetic">' + (has ? '<div class="ph" style="background-image:url(' + JSON.stringify(at(D, 0).src).replace(/"/g, '&quot;') + ')"></div>' : '') + '<div class="wrap"><div class="hx-k" data-rv><ul>' + w.concat([w[0]]).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div><h1 class="big" data-rv style="--i:1">' + esc(D.short || D.name) + '<sup>®</sup></h1>' + (D.headline || D.sub ? '<p class="hx-s" data-rv style="--i:1">' + esc(D.headline || '') + (D.headline && D.sub ? ' ' : '') + esc(D.sub || '') + '</p>' : '') + '<div class="btns" data-rv style="--i:2">' + ctaBtn(D) + '</div></div></section>'
    };
  };

  /* 17. Teenage Engineering — 메탈릭 그리드 · 플레이풀 */
  S.heroes.tiles = function (D, T) {
    var svc = D.services.slice(0, 4);
    var tiles = [];
    tiles.push('<div class="hx-tl ph">' + photoDiv(D, 0, '') + '</div>');
    svc.forEach(function (s, i) { tiles.push('<div class="hx-tl"><b>' + String(i + 1).padStart(2, '0') + '</b><span>' + esc(s.title) + '</span></div>'); });
    if (D.phone) tiles.push('<a class="hx-tl ac" href="' + esc(D.phoneHref) + '"><b>CALL</b><span>' + esc(D.phone) + '</span></a>');
    else tiles.push('<a class="hx-tl ac" href="#contact"><b>CONTACT</b><span>' + esc(tx.clip(D.ctaLabel, 14)) + '</span></a>');
    tiles.push('<div class="hx-tl ph">' + photoDiv(D, 1, '') + '</div>');
    tiles.push('<div class="hx-tl"><b>AREA</b><span>' + esc(D.regions.slice(0, 3).join(' · ') || D.name) + '</span></div>');
    while (tiles.length < 8) tiles.push('<div class="hx-tl"><b>EST.</b><span>' + esc((D.founded || '').slice(0, 4) || D.short || D.name) + '</span></div>');
    return {
      nav: 'solid',
      css: '.hx-tiles{padding:40px 0 80px;background:linear-gradient(180deg,var(--bg2),var(--bg))}' +
        '.hx-tiles .top{font-family:var(--mono);font-size:12.5px;text-transform:uppercase;text-align:center;color:var(--mut);max-width:660px;margin:0 auto 30px;letter-spacing:.05em;line-height:1.8}' +
        '.hx-tgrid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}' +
        '.hx-tl{aspect-ratio:1;border-radius:14px;background:linear-gradient(145deg,color-mix(in srgb,var(--bg) 60%,#fff 12%),color-mix(in srgb,var(--card) 88%,#000 6%));box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 18px 30px -18px rgba(0,0,0,.35);padding:20px;display:flex;flex-direction:column;justify-content:space-between;transition:transform .3s;min-width:0;overflow:hidden}' +
        '.hx-tl:hover{transform:translateY(-6px) rotate(-1deg)}' +
        '.hx-tl b{font-family:var(--mono);font-size:12.5px;color:var(--mut);font-weight:600}' +
        '.hx-tl span{font-size:clamp(15px,1.7vw,21px);font-weight:700;color:var(--fg);line-height:1.25;overflow-wrap:anywhere}' +
        '.hx-tl.ph{padding:0}.hx-tl.ph img,.hx-tl.ph .noimg{width:100%;height:100%;object-fit:cover}' +
        '.hx-tl.ac{background:var(--ac)}.hx-tl.ac b,.hx-tl.ac span{color:var(--acfg)}' +
        '.hx-tiles h1{font-size:clamp(25px,3.3vw,42px);text-align:center;margin-top:38px;font-weight:700}' +
        '@media(max-width:760px){.hx-tgrid{grid-template-columns:repeat(2,1fr);gap:10px}.hx-tl{padding:16px}}',
      html: '<section class="hx hx-tiles"><div class="wrap">' + (D.sub ? '<p class="top" data-rv>' + esc(D.sub) + '</p>' : '') + '<div class="hx-tgrid" data-rv>' + tiles.slice(0, 8).join('') + '</div><h1 data-rv style="--i:1">' + hp(D, 1) + '</h1></div></section>'
    };
  };

  /* 18. Nothing — 매크로 클로즈업 · 클래식 세리프 */
  S.heroes.macro = function (D, T) {
    var has = hasImg(D);
    return {
      nav: 'ov',
      css: '.hx-macro{position:relative;height:100vh;min-height:560px;overflow:hidden;color:#fff;background:#111}' +
        (has ? '.hx-macro .ph{position:absolute;inset:-10%;background-size:cover;background-position:center;background-size:cover;filter:grayscale(.9) contrast(1.32) brightness(.82);transform:scale(1.32);animation:hx-zm 20s ease-in-out infinite alternate}' : '') +
        '@keyframes hx-zm{to{transform:scale(1.5) translate(-2%,-2%)}}' +
        '.hx-macro::after{content:"";position:absolute;inset:0;background:radial-gradient(ellipse at 30% 70%,rgba(0,0,0,.15),rgba(0,0,0,.68))}' +
        '.hx-macro .tx{position:absolute;left:clamp(20px,3vw,36px);bottom:40px;z-index:2;max-width:780px}' +
        '.hx-macro .lb{font-family:var(--mono);font-size:11px;letter-spacing:.2em;text-transform:uppercase;opacity:.75}' +
        '.hx-macro h1{font-family:var(--head);font-size:clamp(30px,4.4vw,60px);font-weight:400;margin-top:12px;line-height:1.15}' +
        '.hx-macro .btn{background:#fff;color:#111;border-radius:2px;font-size:14px;padding:12px 20px}.hx-macro .btn.ghost{background:transparent;color:#fff}',
      html: '<section class="hx hx-macro">' + (has ? '<div class="ph" style="background-image:url(' + JSON.stringify(at(D, 0).src).replace(/"/g, '&quot;') + ')"></div>' : '') + '<div class="tx"><div class="lb" data-rv>' + esc(D.short || D.name) + (D.regions[0] ? ' / ' + esc(D.regions[0]) : '') + '</div><h1 data-rv style="--i:1">' + hp(D, 1) + '</h1><div class="btns" data-rv style="--i:2">' + ctaBtn(D) + '</div></div></section>'
    };
  };

  /* 19. Playdate — 팝 컬러 · 스티커 */
  S.heroes.pop = function (D, T) {
    var has = hasImg(D);
    return {
      nav: 'solid',
      css: '.hx-pop{background:color-mix(in srgb,var(--bg2) 70%,#9a9a95);padding:76px 0 96px;text-align:center;overflow:hidden}' +
        '.hx-dev{position:relative;display:inline-block;background:var(--ac);border-radius:30px;padding:24px 24px 66px;box-shadow:0 40px 60px -30px rgba(0,0,0,.5),inset 0 -6px 0 rgba(0,0,0,.14);transform:rotate(-2deg)}' +
        '.hx-dev .sc{width:min(430px,68vw);aspect-ratio:5/3;border-radius:10px;overflow:hidden;background:#222;border:10px solid #2b2b2b}' +
        (has ? '.hx-dev .sc img{width:100%;height:100%;object-fit:cover}' : '.hx-dev .sc .noimg{width:100%;height:100%}') +
        '.hx-dev .hi{position:absolute;left:50%;top:43%;transform:translate(-50%,-50%) rotate(-4deg);background:#fff;color:#111;font-weight:900;font-size:24px;padding:8px 16px;border-radius:12px;box-shadow:4px 4px 0 #111;white-space:nowrap}' +
        '.hx-dev .kn{position:absolute;bottom:16px;left:36px;width:42px;height:42px;border-radius:50%;background:rgba(0,0,0,.2)}.hx-dev .kn2{position:absolute;bottom:20px;right:36px;display:flex;gap:10px}.hx-dev .kn2 i{width:28px;height:28px;border-radius:50%;background:rgba(0,0,0,.22)}' +
        '.hx-stk{position:absolute;left:-28px;top:-26px;background:#111;color:var(--ac);font-weight:900;font-size:18px;line-height:1.05;padding:11px 15px;transform:rotate(-12deg);text-transform:uppercase;box-shadow:3px 3px 0 #fff;border-radius:4px}' +
        '.hx-pop h1{font-size:clamp(26px,3.8vw,44px);font-weight:800;color:var(--fg);margin-top:44px;line-height:1.12}' +
        '.hx-pop .hx-s{color:var(--mut);margin:10px auto 0;max-width:600px;font-size:15.5px}' +
        '.hx-pop .btns{justify-content:center}.hx-pop .btn{background:#111;color:#fff;border-radius:999px}.hx-pop .btn.ghost{background:transparent;color:var(--fg)}' +
        '@media(max-width:560px){.hx-dev{padding:16px 16px 54px;border-radius:24px}.hx-dev .hi{font-size:19px}}',
      html: '<section class="hx hx-pop"><div class="wrap"><div class="hx-dev" data-rv><div class="hx-stk">상담<br>가능</div><div class="sc">' + (has ? '<img class="gd" src="' + esc(D.heroPhoto) + '" alt="' + esc(D.name) + '">' : '<div class="noimg"></div>') + '</div><div class="hi">환영합니다.</div><i class="kn"></i><div class="kn2"><i></i><i></i></div></div><h1 data-rv style="--i:1">' + hp(D, 1) + '</h1>' + (D.sub ? '<p class="hx-s" data-rv style="--i:1">' + esc(D.sub) + '</p>' : '') + '<div class="btns" data-rv style="--i:2">' + ctaBtn(D) + ghostBtn(D, '#services', D.ui.services) + '</div></div></section>'
    };
  };

  /* 20. Polestar — 프리미엄 풀블리드 · 절제 */
  S.heroes.premium = function (D, T) {
    var has = hasImg(D);
    return {
      nav: 'ov',
      css: '.hx-premium{position:relative;height:100vh;min-height:580px;color:#fff;overflow:hidden;background:linear-gradient(160deg,#1c1f24,#0c0d0f)}' +
        (has ? '.hx-premium .hx-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}' : '') +
        '.hx-premium::before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.42),transparent 30%,transparent 62%,rgba(0,0,0,.5)),linear-gradient(90deg,rgba(0,0,0,.55),rgba(0,0,0,.12) 48%,transparent 70%)}' +
        '.hx-premium .tx{position:absolute;left:clamp(20px,3vw,36px);top:108px;z-index:2;max-width:560px}' +
        '.hx-premium h1{font-size:clamp(21px,2.4vw,32px);font-weight:500;letter-spacing:-.01em;line-height:1.3;text-shadow:0 1px 12px rgba(0,0,0,.45)}' +
        '.hx-premium .hx-s{font-size:14px;opacity:.86;margin-top:10px;max-width:460px;line-height:1.65;text-shadow:0 1px 10px rgba(0,0,0,.45)}' +
        '.hx-premium .btns{margin-top:22px}.hx-premium .btn{background:transparent;color:#fff;box-shadow:inset 0 0 0 1px rgba(255,255,255,.8);font-weight:500;font-size:13px;padding:11px 20px;border-radius:2px}.hx-premium .btn:hover{background:#fff;color:#111}' +
        '.hx-premium .tr-bar{position:absolute;left:0;right:0;bottom:0;background:linear-gradient(0deg,rgba(0,0,0,.36),transparent)}' +
        '@media(max-width:760px){.hx-premium .tx{top:88px}.hx-premium .tr-bar b{font-size:13.5px}.hx-premium .tr-bar span{font-size:11.5px}}',
      html: '<section class="hx hx-premium">' + (has ? '<img class="gd hx-bg" src="' + esc(D.heroPhoto) + '" alt="' + esc(D.name) + '">' : '') + '<div class="tx"><h1 data-rv>' + esc(D.headline || D.name) + '</h1>' + (D.sub ? '<p class="hx-s" data-rv style="--i:1">' + esc(D.sub) + '</p>' : '') + '<div class="btns" data-rv style="--i:1">' + ctaBtn(D) + ghostBtn(D, '#works', D.ui.works) + '</div></div>' + P.trustBar(D, T) + '</section>'
    };
  };

  /* 21. Bruno Simon — 보랏빛 등각 그리드 · 네온 링 */
  S.heroes.neon = function (D, T) {
    return {
      nav: 'ov',
      css: '.hx-neon{position:relative;height:100vh;min-height:600px;overflow:hidden;background:radial-gradient(ellipse at 50% 40%,color-mix(in srgb,var(--ac) 30%,#1a1036),#0b0618 72%);perspective:900px;display:flex;align-items:center;justify-content:center;text-align:center;color:#fff}' +
        '.hx-iso{position:absolute;width:200%;height:200%;left:-50%;top:-20%;background-image:linear-gradient(rgba(190,150,255,.2) 1px,transparent 1px),linear-gradient(90deg,rgba(190,150,255,.2) 1px,transparent 1px);background-size:70px 70px;transform:rotateX(62deg) rotateZ(45deg)}' +
        '.hx-ring{position:absolute;width:min(56vw,520px);height:min(34vw,300px);border-radius:50%;border:3px solid var(--ac);box-shadow:0 0 30px var(--ac),inset 0 0 30px var(--ac);animation:hx-ring 10s linear infinite}' +
        '@keyframes hx-ring{0%{transform:rotateX(65deg) rotateZ(0)}100%{transform:rotateX(65deg) rotateZ(360deg)}}' +
        '.hx-neon .tx{position:relative;z-index:2;padding:0 20px}' +
        '.hx-neon h1{font-size:clamp(34px,5.4vw,70px);font-weight:800;text-shadow:0 0 30px color-mix(in srgb,var(--ac) 65%,transparent);line-height:1.08}' +
        '.hx-neon h1 em{font-style:normal;color:var(--ac2)}' +
        '.hx-neon .hx-s{color:#d4c8f6;margin:16px auto 0;font-size:clamp(15px,1.5vw,18px);max-width:600px}' +
        '.hx-neon .btns{justify-content:center}.hx-neon .btn.ghost{box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.7)}' +
        '.hx-neon .nav.ov .brand .mk{background:var(--ac);color:var(--acfg)}',
      html: '<section class="hx hx-neon"><div class="hx-iso" aria-hidden="true"></div><div class="hx-ring" aria-hidden="true"></div><div class="tx"><h1 data-rv>' + hp(D, 1) + '</h1>' + (D.sub ? '<p class="hx-s" data-rv style="--i:1">' + esc(D.sub) + '</p>' : '') + '<div class="btns" data-rv style="--i:1">' + ctaBtn(D) + ghostBtn(D, '#services', D.ui.services) + '</div></div></section>'
    };
  };

  /* 22. Pentagram — 초대형 잘린 타이포 · 괄호 문장 */
  S.heroes.cut = function (D, T) {
    var reg = D.regions[0] || D.ui.about;
    var svc = D.services[0] ? D.services[0].title : D.ui.services;
    var rot = D.regions.length > 1 ? D.regions : (D.services.length > 1 ? D.services.map(function (s) { return s.title; }) : [D.short || D.name]);
    var rot2 = D.services.length > 1 ? D.services.map(function (s) { return s.title; }) : [D.ui.services];
    var safe = function (o) { return JSON.stringify(o).replace(/</g, '\\u003c'); };
    var js = "(function(){var a=" + safe(rot) + ",b=" + safe(rot2) + ",i=0,x=document.getElementById('hx-b1'),y=document.getElementById('hx-b2');if(!x||!y)return;setInterval(function(){i++;x.style.opacity=0;y.style.opacity=0;setTimeout(function(){x.textContent=a[i%a.length];y.textContent=b[i%b.length];x.style.opacity=1;y.style.opacity=1;},320);},2400);})();";
    var jj = tx.josa(svc, '을/를') || '을(를)';
    return {
      nav: 'solid',
      css: '.hx-cut{padding:38px 0 66px;overflow:hidden}' +
        '.hx-giant{font-size:clamp(96px,25vw,400px);font-weight:900;letter-spacing:-.07em;line-height:.8;white-space:nowrap;margin-left:-.05em;color:var(--ac);font-family:var(--head)}' +
        '.hx-cut .line{font-size:clamp(22px,3.2vw,44px);font-weight:600;letter-spacing:-.03em;line-height:1.4;margin-top:30px;max-width:1100px}' +
        '.hx-cut .line span{display:inline-block;padding:0 .22em;border:2px solid var(--fg);border-radius:999px;transition:opacity .3s;line-height:1.25}' +
        '.hx-cut .hx-s{color:var(--mut);margin-top:22px;font-size:16px;max-width:640px}' +
        '.hx-cut .btn{border-radius:999px}',
      html: '<section class="hx hx-cut"><div class="hx-giant" data-rv>' + esc(D.short || D.name) + '</div><div class="wrap"><h1 class="line" data-rv style="--i:1">' + esc(reg) + '에서 <span id="hx-b1">' + esc(svc) + '</span>' + jj + ' 합니다.</h1>' + (D.headline || D.sub ? '<p class="hx-s" data-rv style="--i:1">' + esc(D.headline || '') + (D.headline && D.sub ? ' ' : '') + esc(D.sub || '') + '</p>' : '') + '<div class="btns" data-rv style="--i:2">' + ctaBtn(D) + '</div></div></section>',
      js: js
    };
  };

  /* 23. Poolsuite — 레트로 데스크톱 · 창 UI */
  S.heroes.retro = function (D, T) {
    var icons = D.services.slice(0, 4).map(function (s, i) {
      var ic = ['◐', '▤', '✦', '◉'][i] || '◈';
      return '<a href="#services"><i>' + ic + '</i>' + esc(tx.clip(s.title, 8)) + '</a>';
    }).join('');
    var has = hasImg(D);
    return {
      nav: 'none',
      css: '.hx-retro{position:relative;min-height:100vh;background:color-mix(in srgb,var(--ac) 34%,#fff);overflow:hidden;font-family:var(--mono)}' +
        '.hx-mbar{display:flex;justify-content:space-between;align-items:center;background:#fff;border-bottom:2px solid #111;padding:6px 14px;font-size:13px;font-weight:700;color:#111;position:relative;z-index:5}' +
        '.hx-mbar span{margin-right:18px}' +
        '.hx-wn{position:absolute;background:#fff;color:#111;border:2px solid #111;border-radius:6px;box-shadow:5px 5px 0 rgba(0,0,0,.85);min-width:220px;z-index:2}' +
        '.hx-wn .ptb{display:flex;align-items:center;gap:8px;padding:5px 8px;border-bottom:2px solid #111;font-size:12px;font-weight:700;background:repeating-linear-gradient(0deg,#fff 0 2px,#ddd 2px 4px);cursor:move;touch-action:none}' +
        '.hx-wn .ptb i{width:12px;height:12px;border:2px solid #111;background:#fff}' +
        '.hx-wn .ptb span{background:#fff;padding:0 6px}' +
        '.hx-wn .bd{padding:14px;font-size:13.5px;line-height:1.6;font-family:var(--font)}' +
        '.hx-wn img{width:100%;height:220px;object-fit:cover;filter:sepia(.2) saturate(1.15)}' +
        '.hx-w1{left:8%;top:86px;width:min(440px,84vw)}.hx-w2{right:7%;top:112px;width:min(340px,84vw);z-index:3}.hx-w3{right:14%;top:392px;width:min(300px,84vw);z-index:4}' +
        '.hx-w2 h1{font-family:var(--font);font-size:22px;font-weight:800;margin-bottom:8px;line-height:1.25}' +
        '.hx-w2 .hx-s{color:#444;font-size:13px}' +
        '.hx-w2 .btns{margin-top:12px}.hx-w2 .btn{padding:10px 14px;font-size:13px;border:2px solid #111;border-radius:4px;background:#111;color:#fff}' +
        '.hx-ic{position:absolute;left:16px;top:64px;display:grid;gap:16px;z-index:1}' +
        '.hx-ic a{display:grid;justify-items:center;gap:4px;font-size:10.5px;width:78px;text-align:center;color:#111;background:rgba(255,255,255,.55);padding:6px 4px;border-radius:6px}' +
        '.hx-ic a i{width:40px;height:40px;border:2px solid #111;border-radius:8px;background:#fff;display:grid;place-items:center;font-style:normal;font-size:19px}' +
        '.hx-dock{position:absolute;left:50%;bottom:18px;transform:translateX(-50%);display:flex;gap:10px;background:rgba(255,255,255,.72);border:2px solid #111;border-radius:12px;padding:7px 11px;z-index:6}' +
        '.hx-dock a{width:42px;height:42px;border:2px solid #111;border-radius:9px;background:#fff;display:grid;place-items:center;font-size:18px;color:#111}' +
        '@media(max-width:860px){.hx-retro{min-height:auto;padding:14px 14px 96px}.hx-wn{position:relative;left:auto!important;right:auto!important;top:auto!important;width:auto!important;margin-top:16px}.hx-ic{display:none}.hx-mbar .mm{display:none}.hx-dock{bottom:12px}}',
      html: '<section class="hx hx-retro" id="top"><div class="hx-mbar"><div><span>◐</span><span>' + esc(D.name) + '</span><span class="mm">파일</span><span class="mm">편집</span><span class="mm">보기</span></div><div id="pt-clock"></div></div>' +
        '<div class="hx-ic">' + icons + '</div>' +
        '<div class="hx-wn hx-w1" data-drag><div class="ptb"><i></i><span>' + esc(D.ui.works) + '.jpg</span></div>' + (has ? '<img class="gd" src="' + esc(D.heroPhoto) + '" alt="' + esc(D.name) + '">' : '<div class="noimg" style="height:220px"></div>') + '</div>' +
        '<div class="hx-wn hx-w2" data-drag><div class="ptb"><i></i><span>' + esc(D.ui.about) + '.txt</span></div><div class="bd"><h1>' + esc(D.headline || D.name) + '</h1>' + (D.sub ? '<p class="hx-s">' + esc(D.sub) + '</p>' : '') + '<div class="btns">' + ctaBtn(D) + '</div></div></div>' +
        '<div class="hx-wn hx-w3" data-drag><div class="ptb"><i></i><span>' + esc(D.ui.contact) + '</span></div><div class="bd">' + (D.phone ? '<b style="font-size:21px">' + esc(D.phone) + '</b><br>' : '') + (D.hours ? esc(tx.clip(D.hours, 34)) + '<br>' : '') + (D.email ? esc(D.email) + '<br>' : '') + '<a class="btn" style="margin-top:10px;padding:9px 14px;font-size:13px;border:2px solid #111;background:#111;color:#fff" href="' + esc(D.ctaHref) + '">' + esc(tx.clip(D.ctaLabel, 16)) + '</a></div></div>' +
        '<div class="hx-dock"><a href="#about" aria-label="about">▤</a><a href="#services" aria-label="services">✦</a><a href="#works" aria-label="works">◫</a><a href="#contact" aria-label="contact">✉</a></div></section>'
    };
  };

  /* 24. Obys Agency — 스위스 그리드 · 거대 워드마크 */
  S.heroes.swiss = function (D, T) {
    var list = D.services.map(function (s) { return '<li>' + esc(s.title) + '</li>'; }).join('') + D.regions.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('');
    return {
      nav: 'none',
      css: '.hx-swiss{padding:22px 0 60px}' +
        '.hx-swiss .top{display:flex;justify-content:space-between;align-items:flex-start;gap:20px}' +
        '.hx-swiss .wm{font-size:clamp(60px,11.5vw,184px);font-weight:600;letter-spacing:-.06em;line-height:.85}' +
        '.hx-swiss .wm sup{font-size:.24em;vertical-align:top}' +
        '.hx-swiss .topnav{display:flex;gap:18px;font-size:13px;padding-top:10px;white-space:nowrap}' +
        '.hx-swiss .topnav a:hover{text-decoration:underline}' +
        '.hx-swiss .cols{display:grid;grid-template-columns:1fr 1.1fr 1fr;gap:clamp(18px,2.6vw,32px);margin-top:40px;align-items:start}' +
        '.hx-swiss ol{list-style:none;font-size:14px;counter-reset:k}' +
        '.hx-swiss ol li{counter-increment:k;padding:8px 0;border-top:1px solid var(--line);display:flex;gap:16px;line-height:1.4}' +
        '.hx-swiss ol li::before{content:counter(k,decimal-leading-zero);color:var(--mut);font-size:12px;min-width:20px}' +
        '.hx-swiss .pc{display:grid;gap:10px}' +
        '.hx-swiss .pc img,.hx-swiss .pc .noimg{width:100%;height:236px;object-fit:cover;filter:grayscale(1);transition:filter .4s}' +
        '.hx-swiss .pc img:hover{filter:none}' +
        '.hx-swiss .r{font-size:14.5px;line-height:1.7}' +
        '.hx-swiss .r .wm-h{font-size:clamp(20px,2vw,25px);font-weight:600;margin-bottom:12px;letter-spacing:-.02em;line-height:1.3}' +
        '.hx-swiss .r .hx-s{color:var(--mut)}' +
        '.hx-swiss .btn{border-radius:0;background:var(--fg);color:var(--bg);font-size:14px;padding:12px 18px}' +
        '.hx-swiss .btn.ghost{background:transparent;color:var(--fg)}' +
        '@media(max-width:860px){.hx-swiss .cols{grid-template-columns:1fr}.hx-swiss .topnav{display:none}.hx-swiss .pc{grid-template-columns:1fr 1fr}}',
      html: '<section class="hx hx-swiss"><div class="wrap"><div class="top"><h1 class="wm" data-rv>' + esc(D.short || D.name) + '<sup>®</sup></h1><nav class="topnav"><a href="#about">' + esc(D.ui.about) + '</a><a href="#services">' + esc(D.ui.services) + '</a><a href="#works">' + esc(D.ui.works) + '</a><a href="#contact">' + esc(D.ui.contact) + '</a></nav></div>' +
        '<div class="cols"><ol data-rv>' + list + '</ol><div class="pc" data-rv style="--i:1">' + photoDiv(D, 0, '') + photoDiv(D, 1, '') + '</div><div class="r" data-rv style="--i:2"><h2 class="wm-h">' + hp(D, 1) + '</h2>' + (D.sub ? '<p class="hx-s">' + esc(D.sub) + '</p>' : '') + '<div class="btns"><a class="btn" href="' + esc(D.ctaHref) + '">' + esc(tx.clip(D.ctaLabel, 18)) + '</a></div></div></div></div></section>'
    };
  };
})();
