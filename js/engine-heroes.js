/* =====================================================================
 *  SITEGEN Engine — 24 Reference Heroes v2 (구조·틀 충실 복원)
 *  모든 값은 D(회사 데이터)에서만 렌더링. 특정 회사 하드코딩 없음.
 * ===================================================================== */
(function () {
  'use strict';
  var S = window.SITEGEN, esc = S.esc, P = S.partials, tx = S.text, col = S.color;
  var at = P.photoAt, ctaBtn = P.ctaBtn, ghostBtn = P.ghostBtn;
  var SVG_ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  function hp(D) { var p = tx.headParts(D.headline || D.name); return esc(p.a) + (p.b ? ' <em>' + esc(p.b) + '</em>' : ''); }
  function hasImg(D) { return P.hasPhoto(D); }
  function imgURL(D, i) { var p = at(D, i); return p ? p.src : ''; }
  function photoDiv(D, i, cls, alt) {
    var p = at(D, i);
    if (p) return '<img class="gd ' + cls + '" src="' + esc(p.src) + '" alt="' + esc(alt || p.caption || D.name) + '"' + (i === 0 ? '' : ' loading="lazy"') + ' decoding="async">';
    return '<div class="' + cls + ' noimg" aria-hidden="true"></div>';
  }
  function bgURL(D, i) { var u = imgURL(D, i); return u ? ' style="background-image:url(' + esc(u).replace(/&quot;/g, '&quot;') + ')"' : ''; }
  function regs(D, n, sep) { return D.regions.slice(0, n || 3).join(sep || ' · '); }
  function trustV(D, i, fb) { return D.trust[i] ? D.trust[i].value : (fb || ''); }
  function trustL(D, i, fb) { return D.trust[i] ? D.trust[i].label : (fb || ''); }
  function svcAt(D, i) { return D.services[i] || null; }
  function clip(s, n) { return tx.clip(s, n); }
  function navBrand(D) { return esc(D.short || D.name); }

  /* =====================================================================
   * 1. Linear — 다크 미니멀 · 제품 UI 목업 + 커맨드 팔레트
   * ===================================================================== */
  S.heroes.darkui = function (D, T) {
    var svc = D.services;
    var rows = svc.slice(0, 5).map(function (s, i) {
      var r1 = D.regions[i % Math.max(1, D.regions.length)] || '';
      var tags = ['진행 중', '검토 중', '완료', '대기', '진행 중'];
      return '<div class="hx-row"' + (i === 0 ? ' data-sel="1"' : '') + '>' +
        '<span class="hx-stt' + (i === 0 ? ' ac' : i === 2 ? ' dn' : '') + '">' + (i === 2 ? '✓' : i === 0 ? '◐' : '○') + '</span>' +
        '<span class="hx-pri"><i></i><i></i><i class="on"></i></span>' +
        '<span class="hx-id">' + esc((D.short || 'WK').toUpperCase().slice(0, 3)) + '-' + (128 + i) + '</span>' +
        '<span class="hx-rt"><b>' + esc(s.title) + '</b><small>' + esc(clip(s.desc || (s.bullets[0] || ''), 46)) + '</small></span>' +
        '<span class="hx-has"><i>' + esc((r1 || D.name).charAt(0)) + '</i>' + esc(clip(r1 || D.name, 8)) + '</span>' +
        '<span class="hx-tag">' + esc(clip(s.bullets[0] || tags[i], 10)) + '</span>' +
        '<span class="hx-dot">⋯</span></div>';
    }).join('');
    var side = svc.slice(0, 5).map(function (s, i) {
      return '<div class="' + (i ? '' : 'on') + '"><i>' + ['◧', '◫', '◉', '▤', '✦'][i % 5] + '</i><span>' + esc(clip(s.title, 13)) + '</span></div>';
    }).join('');
    var cmdRows = svc.slice(0, 4).map(function (s, i) {
      return '<div class="hx-ci' + (i === 1 ? ' on' : '') + '"><i>' + ['◧', '◫', '◉', '▤'][i % 4] + '</i><span>' + esc(clip(s.title, 22)) + '</span><kbd>' + esc(clip(D.regions[i % Math.max(1, D.regions.length)] || D.ui.about, 5)) + '</kbd></div>';
    }).join('');
    var mock = svc.length ? '<div class="hx-lin-stage" data-rv style="--i:2">' +
      '<div class="hx-lin-win"><div class="hx-lin-side">' +
      '<div class="hx-lin-ws"><i class="mk">' + esc(D.initial) + '</i><b>' + esc(D.short || D.name) + '</b><span>⌄</span></div>' +
      '<div class="hx-lin-find">⌕ ' + esc(D.ui.services) + '…</div>' +
      '<div class="hx-lin-sidel">' + side + '</div>' +
      '<div class="hx-lin-team"><small>' + esc(D.ui.about) + '</small>' + D.regions.slice(0, 3).map(function (r) { return '<span>' + esc(r) + '</span>'; }).join('') + '</div>' +
      '</div><div class="hx-lin-main">' +
      '<div class="hx-lin-top"><b>' + esc(D.ui.services) + '</b><div><span class="hx-lin-flt">⚙ 필터</span><span class="hx-lin-add">+ ' + esc(clip(D.ctaLabel, 10)) + '</span></div></div>' +
      '<div class="hx-lin-cols"><span></span><span>상태</span><span>번호</span><span>항목</span><span>지역</span><span>구분</span><span></span></div>' +
      (rows || '<div class="hx-row"><span class="hx-rt"><b>' + esc(D.name) + '</b></span></div>') +
      '</div></div>' +
      '<div class="hx-lin-cmd"><div class="hx-lin-cmdi">⌘ ' + esc(D.ui.services) + ' 검색…</div>' + cmdRows +
      '<div class="hx-lin-cmdf"><span>↑↓ 이동</span><span>↵ 열기</span><span>esc 닫기</span></div></div>' +
      '</div>' : '';
    var css = `
.hx-lin{position:relative;overflow:hidden;padding:86px 0 0;background:var(--bg)}
.hx-lin-glow{position:absolute;left:0;right:0;top:-160px;height:720px;background:radial-gradient(ellipse 44% 52% at 50% 0%,color-mix(in srgb,var(--ac) 42%,transparent),transparent 70%),radial-gradient(ellipse 26% 36% at 82% 16%,rgba(255,255,255,.07),transparent 70%);pointer-events:none}
.hx-lin-dots{position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.075) 1px,transparent 1px);background-size:26px 26px;-webkit-mask-image:linear-gradient(180deg,#000,transparent 58%);mask-image:linear-gradient(180deg,#000,transparent 58%);pointer-events:none}
.hx-lin .wrap{position:relative;z-index:2}
.hx-lin-badge{display:inline-flex;align-items:center;gap:10px;padding:5px 12px 5px 6px;border:1px solid rgba(255,255,255,.14);border-radius:999px;background:rgba(255,255,255,.035);font-size:12.5px;color:var(--mut)}
.hx-lin-badge i{font-style:normal;font-size:10px;font-weight:800;letter-spacing:.08em;padding:3px 7px;border-radius:999px;background:var(--ac);color:var(--acfg)}
.hx-lin-badge em{font-style:normal;color:var(--fg)}
.hx-lin h1{font-size:clamp(40px,5.7vw,78px);font-weight:600;letter-spacing:-.045em;line-height:1.03;margin-top:24px;max-width:1000px;background:linear-gradient(180deg,#fff 28%,#8a8f98 112%);-webkit-background-clip:text;background-clip:text;color:transparent}
.hx-lin h1 em{font-style:normal;-webkit-text-fill-color:var(--ac2);color:var(--ac2)}
.hx-lin .hx-s{color:var(--mut);font-size:clamp(16px,1.4vw,19.5px);max-width:640px;margin-top:22px;line-height:1.62}
.hx-lin .btns{align-items:center}
.hx-lin .btn{border-radius:8px;padding:13px 20px;font-size:14.5px}
.hx-lin .btn:not(.ghost){background:#fff;color:#08090a}
.hx-lin .hx-lin-note{display:inline-flex;align-items:center;font-size:13px;color:var(--mut);margin-left:6px}
.hx-lin-stage{position:relative;margin:56px 0 0;max-width:1080px}
.hx-lin-win{border:1px solid #23252c;border-radius:14px;background:#101114;box-shadow:0 60px 140px -60px color-mix(in srgb,var(--ac) 70%,transparent),0 0 0 1px rgba(255,255,255,.02);overflow:hidden;display:grid;grid-template-columns:222px 1fr}
.hx-lin-side{border-right:1px solid #1c1e24;background:#0c0d10;padding:14px 12px;display:flex;flex-direction:column;gap:12px;font-size:13px;color:#9aa0aa;min-width:0}
.hx-lin-ws{display:flex;align-items:center;gap:8px;color:#e8e9ec;font-weight:600;padding:2px 4px}
.hx-lin-ws .mk{width:22px;height:22px;border-radius:6px;background:var(--ac);color:#fff;display:grid;place-items:center;font-style:normal;font-size:11px;font-weight:800}
.hx-lin-ws span{margin-left:auto;opacity:.5}
.hx-lin-find{padding:7px 9px;border:1px solid #1e2027;border-radius:7px;background:#0a0b0e;font-size:12px;color:#6f7480}
.hx-lin-sidel{display:grid;gap:2px}
.hx-lin-sidel div{display:flex;align-items:center;gap:9px;padding:7px 9px;border-radius:6px;min-width:0}
.hx-lin-sidel div i{font-style:normal;opacity:.7;font-size:12px;flex:none}
.hx-lin-sidel div span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hx-lin-sidel div.on{background:#1a1c22;color:#f2f3f5}
.hx-lin-team{margin-top:auto;padding:12px 6px 2px;border-top:1px solid #1c1e24;display:flex;flex-direction:column;gap:6px;font-size:12px}
.hx-lin-team small{color:#6f7480;font-size:10.5px;letter-spacing:.06em}
.hx-lin-team span{padding:5px 8px;border-radius:6px;background:#13151a;border:1px solid #1e2027}
.hx-lin-main{padding:16px 18px;min-width:0}
.hx-lin-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;gap:10px}
.hx-lin-top b{font-size:14.5px;color:#f2f3f5}
.hx-lin-top div{display:flex;gap:8px}
.hx-lin-flt,.hx-lin-add{font-size:12px;padding:5px 10px;border-radius:6px;border:1px solid #22252c;color:#9aa0aa;white-space:nowrap}
.hx-lin-add{background:var(--ac);border-color:var(--ac);color:var(--acfg);font-weight:600}
.hx-lin-cols{display:grid;grid-template-columns:20px 52px 60px minmax(0,1fr) 110px 84px 14px;gap:10px;font-size:10.5px;color:#5f6470;padding:0 10px 8px;letter-spacing:.04em}
.hx-row{display:grid;grid-template-columns:20px 52px 60px minmax(0,1fr) 110px 84px 14px;gap:10px;align-items:center;padding:11px 10px;border:1px solid #1b1d23;border-radius:9px;background:#0e0f12;margin-bottom:7px;min-width:0}
.hx-row>*{min-width:0}
.hx-row[data-sel]{background:#14161b;border-color:#2a2d37}
.hx-stt{width:18px;height:18px;border-radius:50%;border:1.5px solid #33363f;display:grid;place-items:center;font-size:10px;color:#7c8290}
.hx-stt.ac{border-color:#e8a33d;color:#e8a33d}
.hx-stt.dn{border-color:var(--ac);background:var(--ac);color:var(--acfg)}
.hx-pri{display:flex;align-items:flex-end;gap:2px;height:12px}
.hx-pri i{width:4px;border-radius:1px;background:#3a3e49;height:6px}
.hx-pri i:nth-child(2){height:9px}
.hx-pri i.on{background:#c9ccd4;height:12px}
.hx-id{font-family:var(--mono);font-size:11px;color:#5f6470;white-space:nowrap}
.hx-rt{min-width:0}
.hx-rt b{display:block;font-size:13.5px;font-weight:600;color:#f0f1f3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hx-rt small{display:block;font-size:11.5px;color:#6f7480;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px}
.hx-has{display:flex;align-items:center;gap:6px;font-size:11.5px;color:#8a90a0;white-space:nowrap;overflow:hidden;min-width:0}
.hx-has i{width:16px;height:16px;border-radius:50%;background:linear-gradient(135deg,var(--ac2),#2a2d44);flex:none;display:grid;place-items:center;font-style:normal;font-size:8px;color:#fff}
.hx-tag{font-size:11px;padding:3px 8px;border-radius:999px;border:1px solid #262932;color:#9aa0aa;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;box-sizing:border-box}
.hx-dot{color:#5f6470;text-align:center}
.hx-lin-cmd{position:absolute;right:-30px;top:78px;width:336px;border:1px solid #2b2e38;border-radius:12px;background:rgba(16,17,20,.95);box-shadow:0 34px 90px -20px rgba(0,0,0,.85);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);overflow:hidden;font-size:13px}
.hx-lin-cmdi{padding:12px 14px;border-bottom:1px solid #22252c;color:#8a90a0;font-size:12.5px}
.hx-ci{display:flex;align-items:center;gap:10px;padding:9px 14px;color:#d7d9de}
.hx-ci.on{background:#1b1d24}
.hx-ci i{font-style:normal;width:20px;height:20px;border-radius:5px;background:#242732;display:grid;place-items:center;font-size:11px;color:var(--ac2);flex:none}
.hx-ci span{flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hx-ci kbd{font-family:var(--mono);font-size:10.5px;color:#6f7480;border:1px solid #2a2d36;border-radius:4px;padding:1px 5px}
.hx-lin-cmdf{display:flex;gap:14px;padding:9px 14px;border-top:1px solid #22252c;font-size:10.5px;color:#6f7480}
.hx-lin::after{content:"";position:absolute;left:0;right:0;bottom:0;height:150px;background:linear-gradient(0deg,var(--bg),transparent);pointer-events:none;z-index:3}
@media(max-width:1080px){.hx-lin-cmd{display:none}}
@media(max-width:760px){
.hx-lin{padding-top:58px}
.hx-lin-win{grid-template-columns:1fr}
.hx-lin-side{display:none}
.hx-lin-cols{display:none}
.hx-row{grid-template-columns:18px minmax(0,1fr) 70px;gap:8px;padding:10px}
.hx-pri,.hx-id,.hx-has,.hx-dot{display:none}
.hx-lin-stage{margin-top:36px}
.hx-lin .hx-lin-note{width:100%;margin-left:0}
}`;
    return {
      nav: { k: 'solid', ann: 'dark' },
      css: css,
      html: '<section class="hx hx-lin"><div class="hx-lin-glow" aria-hidden="true"></div><div class="hx-lin-dots" aria-hidden="true"></div><div class="wrap">' +
        '<div class="hx-lin-badge" data-rv><i>NEW</i><span>' + esc(clip((D.trust[0] ? D.trust[0].value + ' · ' + D.trust[0].label : regs(D, 2)) || D.ui.services, 36)) + '</span><em>→</em></div>' +
        '<h1 data-rv>' + hp(D) + '</h1>' +
        (D.sub ? '<p class="hx-s" data-rv style="--i:1">' + esc(D.sub) + '</p>' : '') +
        '<div class="btns" data-rv style="--i:1">' + ctaBtn(D) + ghostBtn(D, '#works', D.ui.works) +
        '<span class="hx-lin-note">' + esc(clip(D.phone || regs(D, 3), 26)) + ' →</span></div>' + mock +
        '</div></section>'
    };
  };

  /* =====================================================================
   * 2. Stripe — 라이트 · 그라데이션 리본 · 로고 그리드
   * ===================================================================== */
  S.heroes.ribbon = function (D, T) {
    var p0 = photoDiv(D, 0, 'hx-st-ph');
    var chips = D.services.slice(0, 3).map(function (s) { return '<span>' + esc(clip(s.title, 12)) + '</span>'; }).join('');
    var logos = [];
    D.trust.forEach(function (t) { logos.push('<div class="hx-st-lg"><b>' + esc(t.value) + '</b><span>' + esc(t.label) + '</span></div>'); });
    D.regions.forEach(function (r) { if (logos.length < 6) logos.push('<div class="hx-st-lg"><b>' + esc(r) + '</b></div>'); });
    var css = `
.hx-st{position:relative;overflow:hidden;padding:58px 0 0;background:linear-gradient(180deg,#fff 0%,#f6f9fc 100%)}
.hx-st-swoosh{position:absolute;right:-22%;top:-40%;width:62%;height:150%;transform:rotate(-14deg);pointer-events:none;opacity:.96}
.hx-st-swoosh::after{content:"";position:absolute;left:-9%;top:10%;width:22%;height:80%;border-radius:50%;background:linear-gradient(90deg,rgba(255,255,255,.9),transparent);filter:blur(18px);opacity:.5}
.hx-st-swoosh i{position:absolute;inset:0;border-radius:0 0 0 64% / 0 0 0 74%}
.hx-st-swoosh .a{background:linear-gradient(150deg,#ffb56b 0%,#ff5f8f 22%,#a45cff 46%,#635bff 66%,#3d8bff 82%,#28d3ff 100%)}
.hx-st-swoosh .b{inset:7% 0 7% 8%;background:linear-gradient(150deg,rgba(255,255,255,.55),rgba(255,255,255,.06) 46%,transparent 70%);border-radius:0 0 0 64% / 0 0 0 74%}
.hx-st-swoosh .c{inset:auto 0 0 22%;height:46%;background:linear-gradient(0deg,rgba(10,37,64,.18),transparent);border-radius:0}
.hx-st .wrap{position:relative;z-index:2}
.hx-st-grid{display:grid;grid-template-columns:1.04fr .96fr;gap:40px;align-items:center;min-height:560px;padding-bottom:44px}
.hx-st-ey{display:inline-flex;align-items:center;gap:9px;font-size:13.5px;font-weight:700;color:#0e8a5f;letter-spacing:.01em}
.hx-st-ey i{width:7px;height:7px;border-radius:50%;background:#14b87a;box-shadow:0 0 0 4px rgba(20,184,122,.16)}
.hx-st h1{font-size:clamp(40px,5.4vw,70px);font-weight:700;letter-spacing:-.04em;line-height:1.06;color:#0a2540;margin-top:18px}
.hx-st h1 em{font-style:normal;background:linear-gradient(92deg,#635bff 6%,#a45cff 42%,#ff5f8f 78%,#ff8a3d 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.hx-st .hx-s{font-size:clamp(17px,1.5vw,20.5px);color:#425466;margin-top:24px;max-width:540px;line-height:1.55}
.hx-st .btns{align-items:center;margin-top:30px}
.hx-st .btn{border-radius:999px;padding:12px 22px;font-size:15px;background:var(--ac);color:#fff}
.hx-st .btn.ghost{color:#0a2540;box-shadow:none;background:#fff;border:1px solid #d6dde6;font-weight:600}
.hx-st .btn svg{width:15px;height:15px}
.hx-st-r{position:relative;height:440px}
.hx-st-shot{position:absolute;right:0;top:8px;width:76%;border-radius:18px;overflow:hidden;background:#fff;border:1px solid rgba(255,255,255,.6);box-shadow:0 40px 90px -30px rgba(10,37,64,.5);transform:rotate(1.5deg)}
.hx-st-shb{display:flex;align-items:center;gap:6px;padding:10px 12px;background:#fbfcfe;border-bottom:1px solid #e8edf3}
.hx-st-shb i{width:8px;height:8px;border-radius:50%;background:#d5dce5}
.hx-st-shb span{margin-left:8px;font-size:11px;color:#7d8b9c;font-family:var(--mono)}
.hx-st-ph{width:100%;height:236px;object-fit:cover}
.hx-st-chips{display:flex;flex-wrap:wrap;gap:6px;padding:12px 14px 14px}
.hx-st-chips span{font-size:11.5px;padding:4px 9px;border-radius:999px;background:#f1f4f9;color:#334e68;font-weight:600}
.hx-st-glass{position:absolute;left:0;bottom:14px;width:46%;border-radius:16px;background:rgba(255,255,255,.86);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.9);box-shadow:0 30px 70px -28px rgba(10,37,64,.45);padding:18px 18px 16px;transform:rotate(-2deg)}
.hx-st-glass small{display:block;font-size:11px;color:#637487;letter-spacing:.04em}
.hx-st-glass b{display:block;font-family:var(--head);font-size:24px;color:#0a2540;letter-spacing:-.03em;line-height:1.2;margin-top:2px}
.hx-st-bars{display:flex;align-items:flex-end;gap:5px;height:44px;margin-top:12px}
.hx-st-bars i{flex:1;border-radius:3px 3px 0 0;background:linear-gradient(180deg,var(--ac),#8f7bff)}
.hx-st-logos{position:relative;display:grid;grid-template-columns:repeat(6,1fr);border-top:1px solid #dbe4ee;border-bottom:1px solid #dbe4ee;margin-top:10px;background:rgba(255,255,255,.78);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}
.hx-st-lg{padding:22px 16px;border-left:1px solid #dbe4ee;text-align:center;min-width:0}
.hx-st-lg:first-child{border-left:0}
.hx-st-lg b{display:block;font-family:var(--head);font-size:clamp(15px,1.3vw,19px);font-weight:700;letter-spacing:-.02em;color:#0a2540;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hx-st-lg span{display:block;font-size:11.5px;color:#637487;margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
@media(max-width:900px){.hx-st-grid{grid-template-columns:1fr;min-height:0}.hx-st-r{height:360px}.hx-st-swoosh{width:120%;right:-56%;top:-10%;opacity:.55}.hx-st-logos{grid-template-columns:repeat(2,1fr)}.hx-st-lg:nth-child(odd){border-left:0}.hx-st-lg:nth-child(n+3){border-top:1px solid #dbe4ee}}
@media(max-width:560px){.hx-st-shot{width:84%}.hx-st-glass{width:58%;bottom:0}.hx-st-r{height:330px}}`;
    return {
      nav: 'solid',
      css: css,
      html: '<section class="hx hx-st"><div class="hx-st-swoosh" aria-hidden="true"><i class="a"></i><i class="b"></i><i class="c"></i></div><div class="wrap">' +
        '<div class="hx-st-grid"><div class="hx-st-l">' +
        '<div class="hx-st-ey" data-rv><i></i>' + esc(trustV(D, 0, regs(D, 2)) + (trustL(D, 0) ? ' — ' + trustL(D, 0) : '')) + '</div>' +
        '<h1 data-rv style="--i:1">' + hp(D) + '</h1>' +
        (D.sub ? '<p class="hx-s" data-rv style="--i:1">' + esc(D.sub) + '</p>' : '') +
        '<div class="btns" data-rv style="--i:2"><a class="btn" href="' + esc(D.ctaHref) + '">' + esc(clip(D.ctaLabel, 20)) + SVG_ARROW + '</a>' + ghostBtn(D, '#services', D.ui.services) + '</div>' +
        '</div><div class="hx-st-r" data-rv style="--i:1">' +
        '<div class="hx-st-shot"><div class="hx-st-shb"><i></i><i></i><i></i><span>' + esc(D.short || D.name) + '.com/' + esc(D.ui.services) + '</span></div>' + p0 + '<div class="hx-st-chips">' + chips + '</div></div>' +
        '<div class="hx-st-glass"><small>' + esc(trustL(D, 1, D.ui.about)) + '</small><b>' + esc(trustV(D, 1, D.name)) + '</b><div class="hx-st-bars"><i style="height:38%"></i><i style="height:62%"></i><i style="height:48%"></i><i style="height:84%"></i><i style="height:70%"></i><i style="height:100%"></i><i style="height:76%"></i></div></div>' +
        '</div></div>' +
        (logos.length ? '<div class="hx-st-logos" data-rv>' + logos.slice(0, 6).join('') + '</div>' : '') +
        '</div></section>'
    };
  };

  /* =====================================================================
   * 3. Raycast — 블랙 · 빛줄기 글로우 · 커맨드 팔레트
   * ===================================================================== */
  S.heroes.glow = function (D, T) {
    var rows = D.services.slice(0, 5).map(function (s, i) {
      return '<div class="hx-ray-row' + (i === 0 ? ' on' : '') + '"><span class="hx-ray-ic i' + (i % 4) + '">' + ['◧', '◫', '◉', '▤', '✦'][i % 5] + '</span><span class="hx-ray-rt"><b>' + esc(clip(s.title, 24)) + '</b><small>' + esc(clip(s.desc || s.bullets[0] || '', 40)) + '</small></span><kbd>' + esc(clip(D.regions[i % Math.max(1, D.regions.length)] || D.ui.about, 7)) + '</kbd></div>';
    }).join('');
    var palette = D.services.length ? '<div class="hx-ray-pal" data-rv style="--i:2">' +
      '<div class="hx-ray-inp"><span>⌕</span><em>' + esc(D.ui.services) + ' 검색…</em><kbd>⌘ K</kbd></div>' + rows +
      '<div class="hx-ray-foot"><span><i></i>' + esc(regs(D, 2, ' · ') || D.name) + '</span><span>' + D.services.length + ' commands</span></div></div>'
      : (hasImg(D) ? '<div class="hx-ray-shot" data-rv style="--i:2">' + photoDiv(D, 0, '') + '</div>' : '');
    var css = `
.hx-ray{position:relative;overflow:hidden;text-align:center;padding:142px 0 0;background:#050505}
.hx-ray-beam{position:absolute;height:104px;width:46%;filter:blur(34px);opacity:.52;pointer-events:none;border-radius:50%}
.hx-ray-beam.a{left:-24%;top:190px;background:linear-gradient(100deg,transparent 12%,#ff4455 50%,#ff7a4d 74%,transparent);transform:rotate(16deg)}
.hx-ray-beam.b{right:-24%;top:206px;background:linear-gradient(-100deg,transparent 12%,#ff4455 50%,#ff7a4d 74%,transparent);transform:rotate(-16deg)}
.hx-ray-beam.c{left:50%;top:300px;width:30%;height:110px;transform:translateX(-50%);opacity:.35;background:radial-gradient(ellipse at center,rgba(255,90,60,.4),transparent 70%)}
.hx-ray .wrap{position:relative;z-index:2}
.hx-ray h1{font-size:clamp(42px,6.4vw,90px);font-weight:800;line-height:1.02;letter-spacing:-.045em;color:#f6f6f8;text-shadow:0 0 60px rgba(255,80,60,.25)}
.hx-ray h1 em{font-style:normal;color:#ff6a5c}
.hx-ray .hx-s{color:#9a9aa2;font-size:clamp(16px,1.4vw,19.5px);max-width:620px;margin:22px auto 0;line-height:1.6}
.hx-ray-cta{display:flex;justify-content:center;align-items:center;gap:16px;margin-top:30px;flex-wrap:wrap}
.hx-ray-cta .btn{background:#fff;color:#0b0b0d;border-radius:999px;padding:13px 22px;font-size:14.5px}
.hx-ray-alt{font-size:13px;color:#8e8e96;font-family:var(--mono)}
.hx-ray-alt b{color:#e8e8ec;font-weight:500}
.hx-ray-banner{display:inline-flex;align-items:center;gap:12px;margin-top:34px;padding:10px 14px 10px 12px;border:1px solid rgba(255,255,255,.12);border-radius:12px;background:rgba(255,255,255,.04);text-align:left;max-width:min(560px,100%)}
.hx-ray-banner>i{width:32px;height:32px;border-radius:8px;background:linear-gradient(135deg,#ff5a4d,#ff9a3d);color:#fff;display:grid;place-items:center;font-style:normal;flex:none;font-size:14px}
.hx-ray-banner div{min-width:0}
.hx-ray-banner b{display:block;font-size:13px;color:#f0f0f2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hx-ray-banner small{display:block;font-size:11.5px;color:#8e8e96;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px}
.hx-ray-banner span{color:#8e8e96;font-size:18px;margin-left:4px}
.hx-ray-pal{margin:46px auto 0;max-width:720px;border:1px solid rgba(255,255,255,.14);border-radius:16px;background:rgba(17,17,19,.9);box-shadow:0 0 0 1px rgba(255,255,255,.03),0 46px 140px -30px rgba(255,70,50,.5);text-align:left;overflow:hidden;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}
.hx-ray-inp{display:flex;align-items:center;gap:10px;padding:14px 18px;border-bottom:1px solid rgba(255,255,255,.09);font-size:14.5px;color:#7c7c86}
.hx-ray-inp em{flex:1;font-style:normal;color:#c9c9d0}
.hx-ray-inp kbd,.hx-ray-row kbd{font-family:var(--mono);font-size:10.5px;color:#8e8e96;border:1px solid rgba(255,255,255,.14);border-radius:5px;padding:2px 6px;white-space:nowrap}
.hx-ray-row{display:grid;grid-template-columns:34px 1fr auto;gap:12px;align-items:center;padding:10px 14px;border-bottom:1px solid rgba(255,255,255,.05)}
.hx-ray-row.on{background:rgba(255,82,68,.14)}
.hx-ray-ic{width:30px;height:30px;border-radius:8px;display:grid;place-items:center;font-style:normal;font-size:13px;background:#22232a;color:#fff}
.hx-ray-ic.i0{background:#ff5a4d;color:#fff}.hx-ray-ic.i1{background:#f2c14e;color:#1a1a1a}.hx-ray-ic.i2{background:#5b7cfa}.hx-ray-ic.i3{background:#2fb37a}.hx-ray-ic.i4{background:#a86bff}
.hx-ray-rt{min-width:0}
.hx-ray-rt b{display:block;font-size:14px;color:#f1f1f3;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hx-ray-rt small{display:block;font-size:12px;color:#82828c;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:1px}
.hx-ray-foot{display:flex;justify-content:space-between;gap:10px;padding:10px 16px;font-size:11px;color:#6f6f79}
.hx-ray-foot span{display:flex;align-items:center;gap:6px}
.hx-ray-foot i{width:6px;height:6px;border-radius:50%;background:#3ddc84}
.hx-ray-shot{position:relative;margin:44px auto 0;max-width:920px;border-radius:18px;overflow:hidden;border:1px solid rgba(255,255,255,.13);box-shadow:0 44px 130px -30px rgba(255,70,50,.5)}
.hx-ray-shot::after{content:"";position:absolute;inset:0;pointer-events:none;background:var(--img-scrim);mix-blend-mode:var(--img-blend)}
.hx-ray-shot img{width:100%;aspect-ratio:16/7.6;object-fit:cover}
.hx-ray::after{content:"";position:absolute;left:0;right:0;bottom:0;height:130px;background:linear-gradient(0deg,#05050a,transparent);pointer-events:none;z-index:3}
@media(max-width:760px){.hx-ray{padding-top:108px}.hx-ray-pal{margin-top:34px}.hx-ray-row{grid-template-columns:30px 1fr;padding:9px 12px}.hx-ray-row kbd{display:none}.hx-ray-beam{height:200px;top:90px}}`;
    return {
      nav: { k: 'pill' },
      css: css,
      html: '<section class="hx hx-ray"><div class="hx-ray-beam a" aria-hidden="true"></div><div class="hx-ray-beam b" aria-hidden="true"></div><div class="hx-ray-beam c" aria-hidden="true"></div><div class="wrap">' +
        '<h1 data-rv>' + hp(D) + '</h1>' +
        (D.sub ? '<p class="hx-s" data-rv style="--i:1">' + esc(D.sub) + '</p>' : '') +
        '<div class="hx-ray-cta" data-rv style="--i:1"><a class="btn" href="' + esc(D.ctaHref) + '">⬇ ' + esc(clip(D.ctaLabel, 20)) + '</a><span class="hx-ray-alt">또는 <b>' + esc(D.phone || D.email || regs(D, 2)) + '</b></span></div>' +
        '<div class="hx-ray-banner" data-rv style="--i:2"><i>✦</i><div><b>' + esc(clip(D.headline || D.name, 46)) + '</b><small>' + esc(clip(D.summary || D.sub, 68)) + '</small></div><span>→</span></div>' +
        palette + '</div></section>'
    };
  };

  /* =====================================================================
   * 4. Notion — 라이트 · 떠 있는 앱 창 + 컬러 스테이지
   * ===================================================================== */
  S.heroes.floatwin = function (D, T) {
    var pages = D.services.slice(0, 5).map(function (s, i) {
      return '<li><i>' + ['◻', '◼', '◈', '▤', '✦'][i % 5] + '</i><span>' + esc(clip(s.title, 12)) + '</span></li>';
    }).join('');
    var cards = D.services.slice(0, 4).map(function (s, i) {
      return '<div class="hx-not-card"><i class="c' + (i % 4) + '">' + ['✦', '◧', '◉', '▤'][i % 4] + '</i><b>' + esc(clip(s.title, 14)) + '</b><small>' + esc(clip(s.desc || s.bullets[0] || '', 34)) + '</small></div>';
    }).join('');
    var stats = D.trust.slice(0, 4).map(function (t) {
      return '<div><b>' + esc(t.value) + '</b><span>' + esc(t.label) + '</span></div>';
    }).join('');
    var css = `
.hx-not{text-align:center;padding:84px 0 0;background:var(--bg)}
.hx-not h1{font-size:clamp(38px,5.4vw,72px);font-weight:800;line-height:1.05;letter-spacing:-.045em}
.hx-not h1 em{font-style:normal;color:var(--ac)}
.hx-not .hx-s{color:var(--mut);font-size:clamp(16px,1.4vw,19.5px);max-width:640px;margin:20px auto 0;line-height:1.6}
.hx-not .btns{justify-content:center;align-items:center;margin-top:26px}
.hx-not .btn{border-radius:999px;padding:12px 22px;font-size:14.5px;background:var(--fg);color:var(--bg)}
.hx-not .btn.ghost{background:transparent;color:var(--fg);box-shadow:none;border:1px solid var(--line);font-weight:600}
.hx-not-stage{margin:46px auto 0;max-width:1160px;padding:44px 36px 0;border-radius:28px 28px 0 0;background:linear-gradient(118deg,#d8f1e4 0%,#e6e2fb 32%,#fbe6d7 64%,#d9ecfb 100%);overflow:hidden;position:relative}
.hx-not-stage::before{content:"";position:absolute;inset:0;background:radial-gradient(60% 70% at 20% 10%,rgba(255,255,255,.55),transparent 70%)}
.hx-not-win{position:relative;background:var(--bg);border-radius:12px 12px 0 0;border:1px solid var(--line);border-bottom:0;box-shadow:0 -8px 60px -18px rgba(15,15,15,.32);overflow:hidden;text-align:left;max-width:1000px;margin:0 auto;animation:hx-fl 8s ease-in-out infinite}
@keyframes hx-fl{50%{transform:translateY(-7px)}}
.hx-not-bar{display:flex;align-items:center;gap:8px;padding:10px 14px;background:var(--bg2);border-bottom:1px solid var(--line)}
.hx-not-bar i{width:10px;height:10px;border-radius:50%;background:var(--line)}
.hx-not-url{margin:0 auto;font-family:var(--mono);font-size:11.5px;color:var(--mut);background:var(--bg);border:1px solid var(--line);border-radius:7px;padding:3px 40px}
.hx-not-acts{font-size:12px;color:var(--mut);letter-spacing:.2em}
.hx-not-body{display:grid;grid-template-columns:224px 1fr}
.hx-not-side{background:var(--bg2);border-right:1px solid var(--line);padding:14px 12px;font-size:13px;color:var(--mut);display:flex;flex-direction:column;gap:10px;min-width:0}
.hx-not-ws{display:flex;align-items:center;gap:8px;font-weight:700;color:var(--fg);padding:2px 4px}
.hx-not-ws i{width:24px;height:24px;border-radius:6px;background:var(--fg);color:var(--bg);display:grid;place-items:center;font-style:normal;font-size:12px;font-weight:800}
.hx-not-find{padding:6px 9px;background:var(--bg);border:1px solid var(--line);border-radius:7px;font-size:12px}
.hx-not-nav{display:grid;gap:1px}
.hx-not-nav span{display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hx-not-nav span:first-child{background:color-mix(in srgb,var(--fg) 7%,transparent);color:var(--fg);font-weight:600}
.hx-not-side small{font-size:10.5px;letter-spacing:.06em;color:var(--mut);padding:6px 8px 0}
.hx-not-side ul{display:grid;gap:1px}
.hx-not-side li{display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:6px;min-width:0}
.hx-not-side li i{font-style:normal;color:var(--ac);font-size:11px}
.hx-not-side li span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hx-not-main{min-width:0;background:var(--bg)}
.hx-not-cover{position:relative;height:170px;overflow:hidden;background:var(--card)}
.hx-not-cover::after{content:"";position:absolute;inset:0;pointer-events:none;background:var(--img-scrim);mix-blend-mode:var(--img-blend)}
.hx-not-cover img{width:100%;height:100%;object-fit:cover}
.hx-not-page{padding:22px 34px 30px}
.hx-not-ic{width:46px;height:46px;border-radius:12px;background:var(--ac);color:var(--acfg);display:grid;place-items:center;font-weight:800;font-size:20px;margin-top:-46px;position:relative;border:3px solid var(--bg)}
.hx-not-page h2{font-size:clamp(22px,2.2vw,30px);font-weight:800;margin-top:12px;letter-spacing:-.03em}
.hx-not-page>p{color:var(--mut);font-size:14.5px;line-height:1.65;margin-top:8px;max-width:60ch}
.hx-not-cards{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin-top:20px}
.hx-not-card{border:1px solid var(--line);border-radius:10px;padding:13px 14px;background:var(--bg2);min-width:0}
.hx-not-card i{display:inline-grid;place-items:center;width:26px;height:26px;border-radius:7px;font-style:normal;font-size:12px;color:#fff;margin-bottom:8px}
.hx-not-card i.c0{background:#2f80ed}.hx-not-card i.c1{background:#ff6b3d}.hx-not-card i.c2{background:#14b87a}.hx-not-card i.c3{background:#a45cff}
.hx-not-card b{display:block;font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hx-not-card small{display:block;font-size:12px;color:var(--mut);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hx-not-trust{display:flex;flex-wrap:wrap;gap:10px 28px;margin-top:20px;padding-top:16px;border-top:1px solid var(--line)}
.hx-not-trust div{display:flex;align-items:baseline;gap:8px}
.hx-not-trust b{font-family:var(--head);font-size:17px;letter-spacing:-.02em}
.hx-not-trust span{font-size:12px;color:var(--mut)}
@media(max-width:800px){.hx-not{padding-top:58px}.hx-not-stage{padding:20px 10px 0;border-radius:20px 20px 0 0}.hx-not-body{grid-template-columns:1fr}.hx-not-side{display:none}.hx-not-cover{height:120px}.hx-not-page{padding:16px 16px 22px}.hx-not-cards{grid-template-columns:1fr}}`;
    return {
      nav: 'center',
      css: css,
      html: '<section class="hx hx-not"><div class="wrap"><h1 data-rv>' + hp(D) + '</h1>' +
        (D.sub ? '<p class="hx-s" data-rv style="--i:1">' + esc(D.sub) + '</p>' : '') +
        '<div class="btns" data-rv style="--i:1">' + ctaBtn(D) + ghostBtn(D, '#about', D.ui.about) + '</div></div>' +
        '<div class="hx-not-stage" data-rv style="--i:2"><div class="hx-not-win">' +
        '<div class="hx-not-bar"><i></i><i></i><i></i><span class="hx-not-url">' + esc((D.short || D.name).toLowerCase().replace(/\s+/g, '')) + '.com</span><span class="hx-not-acts">↗ ⋯</span></div>' +
        '<div class="hx-not-body"><aside class="hx-not-side">' +
        '<div class="hx-not-ws"><i>' + esc(D.initial) + '</i>' + esc(D.name) + '</div>' +
        '<div class="hx-not-find">⌕ 검색</div>' +
        '<div class="hx-not-nav"><span>◻ ' + esc(D.ui.about) + '</span><span>◼ ' + esc(D.ui.services) + '</span><span>◈ ' + esc(D.ui.works) + '</span><span>▤ ' + esc(D.ui.process) + '</span><span>✦ ' + esc(D.ui.contact) + '</span></div>' +
        '<small>페이지</small><ul>' + pages + '</ul></aside>' +
        '<main class="hx-not-main"><div class="hx-not-cover">' + photoDiv(D, 0, '') + '</div>' +
        '<div class="hx-not-page"><div class="hx-not-ic">' + esc(D.initial) + '</div>' +
        '<h2>' + esc(D.headline || D.name) + '</h2>' +
        (D.summary ? '<p>' + esc(D.summary) + '</p>' : '') +
        (cards ? '<div class="hx-not-cards">' + cards + '</div>' : '') +
        (stats ? '<div class="hx-not-trust">' + stats + '</div>' : '') +
        '</div></main></div></div></div></section>'
    };
  };

  /* =====================================================================
   * 5. 유닛하우스 — 풀블리드 사진 · 하단 4열 신뢰 바 · 슬라이드 컨트롤
   * ===================================================================== */
  S.heroes.trust = function (D, T) {
    var has = hasImg(D);
    var n = Math.max(2, Math.min(6, D.works.length || 4));
    var dots = ''; for (var i = 0; i < n; i++) dots += '<i' + (i === 0 ? ' class="on"' : '') + '></i>';
    var bar = D.trust.length ? '<div class="hx-uni-bar">' + D.trust.slice(0, 4).map(function (t, k) {
      return '<div><small>' + ('0' + (k + 1)) + '</small><b>' + esc(t.value) + '</b><span>' + esc(t.label) + '</span></div>';
    }).join('') + '</div>' : '';
    var css = `
.hx-uni{position:relative;min-height:100svh;color:#fff;display:flex;flex-direction:column;overflow:hidden;background:linear-gradient(160deg,color-mix(in srgb,var(--ac) 58%,#0d1117),#0a0d12)}
.hx-uni .hx-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 58%}
.hx-uni::before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(4,8,12,.52) 0%,rgba(4,8,12,.08) 26%,rgba(4,8,12,.16) 54%,rgba(4,8,12,.78) 100%),radial-gradient(ellipse 62% 44% at 50% 44%,rgba(0,0,0,.34),transparent 72%);z-index:1}
.hx-uni-mid{position:relative;z-index:2;margin:auto;text-align:center;padding:130px 22px 30px;max-width:920px}
.hx-uni-tag{display:inline-flex;align-items:center;gap:8px;font-size:12.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;opacity:.92;text-shadow:0 1px 12px rgba(0,0,0,.6)}
.hx-uni-tag::before{content:"";width:22px;height:1px;background:currentColor;opacity:.7}
.hx-uni h1{font-size:clamp(30px,4.3vw,56px);font-weight:800;text-shadow:0 2px 26px rgba(0,0,0,.4);line-height:1.14;letter-spacing:-.035em;margin-top:16px}
.hx-uni h1 em{font-style:normal}
.hx-uni .hx-s{font-size:clamp(14.5px,1.3vw,17px);margin:14px auto 0;max-width:600px;opacity:.94;text-shadow:0 1px 14px rgba(0,0,0,.7);line-height:1.6}
.hx-uni .btn{margin-top:26px;background:#fff;color:#0d1117;border-radius:999px;padding:13px 28px;font-size:14.5px;font-weight:800}
.hx-uni-ctl{position:absolute;z-index:3;left:clamp(18px,3vw,40px);right:clamp(18px,3vw,40px);bottom:150px;display:flex;align-items:center;gap:16px;color:#fff}
.hx-uni-num{font-family:var(--mono);font-size:12px;opacity:.8;white-space:nowrap}
.hx-uni-num b{font-family:var(--font);font-size:19px;font-weight:800;opacity:1;margin-right:4px}
.hx-uni-dots{display:flex;gap:5px;flex:1}
.hx-uni-dots i{height:2px;flex:1;max-width:34px;background:rgba(255,255,255,.32)}
.hx-uni-dots i.on{background:#fff}
.hx-uni-next{width:44px;height:44px;border-radius:50%;border:1.5px solid rgba(255,255,255,.9);display:grid;place-items:center;font-size:18px;flex:none;transition:background .25s,color .25s;background:rgba(20,30,40,.18);backdrop-filter:blur(6px)}
.hx-uni-next:hover{background:#fff;color:#0d1117}
.hx-uni-bar{position:relative;z-index:3;display:grid;grid-template-columns:repeat(4,1fr);border-top:1px solid rgba(255,255,255,.34);background:linear-gradient(0deg,rgba(6,10,14,.62),rgba(6,10,14,.18))}
.hx-uni-bar>div{padding:18px 22px 20px;border-left:1px solid rgba(255,255,255,.26);min-width:0;text-align:left}
.hx-uni-bar>div:first-child{border-left:0}
.hx-uni-bar small{display:block;font-family:var(--mono);font-size:10px;letter-spacing:.12em;opacity:.55}
.hx-uni-bar b{display:block;font-size:clamp(15px,1.5vw,20px);font-weight:800;line-height:1.3;margin-top:5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hx-uni-bar span{display:block;font-size:12.5px;opacity:.78;margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
@media(max-width:760px){
.hx-uni{min-height:88svh}
.hx-uni-mid{padding-top:104px}
.hx-uni-ctl{bottom:168px}
.hx-uni-bar{grid-template-columns:repeat(2,1fr)}
.hx-uni-bar>div{padding:13px 14px 14px;border-top:1px solid rgba(255,255,255,.22)}
.hx-uni-bar>div:nth-child(odd){border-left:0}
.hx-uni-bar>div:nth-child(-n+2){border-top:0}
.hx-uni-bar b{font-size:14.5px}
.hx-uni-bar span{font-size:11.5px}
}`;
    return {
      nav: 'ov',
      css: css,
      html: '<section class="hx hx-uni">' + (has ? '<img class="gd hx-bg" src="' + esc(D.heroPhoto) + '" alt="' + esc(D.name) + '">' : '') +
        '<div class="hx-uni-mid"><span class="hx-uni-tag" data-rv>' + esc((D.trust[0] ? D.trust[0].value + ' · ' + D.trust[0].label : regs(D, 2)) || D.ui.about) + '</span>' +
        '<h1 data-rv style="--i:1">' + hp(D) + '</h1>' +
        (D.sub ? '<p class="hx-s" data-rv style="--i:1">' + esc(clip(D.sub, 84)) + '</p>' : '') +
        '<a class="btn" href="' + esc(D.ctaHref) + '" data-rv style="--i:2">' + esc(clip(D.ctaLabel, 20)) + '</a></div>' +
        '<div class="hx-uni-ctl" data-rv style="--i:2"><span class="hx-uni-num"><b>01</b>/ ' + ('0' + n) + '</span><span class="hx-uni-dots">' + dots + '</span><a class="hx-uni-next" href="#about" aria-label="' + esc(D.ui.about) + '">→</a></div>' +
        bar + '</section>'
    };
  };

  /* =====================================================================
   * 6. 웨이비룸 — 풀스크린 감성 · 좌하단 거대 워드마크
   * ===================================================================== */
  S.heroes.wordmark = function (D, T) {
    var has = hasImg(D);
    var css = `
.hx-wavy{position:relative;min-height:100svh;color:#fff;overflow:hidden;display:flex;flex-direction:column;background:linear-gradient(170deg,color-mix(in srgb,var(--ac) 46%,#2a1b10),#1a120b)}
.hx-wavy .hx-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.hx-wavy::before{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(16,9,4,.86) 0%,rgba(16,9,4,.24) 42%,rgba(16,9,4,.12) 66%,rgba(16,9,4,.42) 100%);z-index:1}
.hx-wavy-top{position:relative;z-index:2;display:flex;justify-content:space-between;gap:16px;padding:92px clamp(20px,3.4vw,44px) 0;font-size:12.5px;letter-spacing:.08em;opacity:.9;text-transform:uppercase}
.hx-wavy-top span{display:inline-flex;align-items:center;gap:8px}
.hx-wavy-in{position:relative;z-index:2;margin-top:auto;padding:0 clamp(20px,3.4vw,44px) 36px;display:flex;justify-content:space-between;align-items:flex-end;gap:30px}
.hx-wavy-l{min-width:0;flex:1}
.hx-wavy-ey{display:inline-flex;align-items:center;gap:8px;font-size:12px;letter-spacing:.18em;text-transform:uppercase;opacity:.86;margin-bottom:8px}
.hx-wavy-ey::before{content:"";width:24px;height:1px;background:currentColor}
.hx-wm{font-size:clamp(58px,13.2vw,208px);font-weight:800;letter-spacing:-.065em;line-height:.82;word-break:break-word;text-transform:none;text-shadow:0 4px 40px rgba(0,0,0,.35)}
.hx-wavy .tag{margin-top:16px;font-size:clamp(16px,1.8vw,22px);font-weight:600;max-width:720px;line-height:1.42;text-shadow:0 2px 16px rgba(0,0,0,.4)}
.hx-wavy-r{max-width:340px;font-size:14.5px;line-height:1.65;opacity:.94;text-shadow:0 1px 12px rgba(0,0,0,.5);flex:none}
.hx-wavy-r .btn{margin-top:18px;background:#fff;color:#1a120b;border-radius:999px;padding:12px 22px;font-size:13.5px}
.hx-wavy-scroll{display:block;margin-top:20px;font-family:var(--mono);font-size:11px;letter-spacing:.2em;opacity:.75}
@media(max-width:760px){.hx-wavy-top{padding-top:78px}.hx-wavy-in{flex-direction:column;align-items:flex-start;gap:16px;bottom:24px}.hx-wavy-r{max-width:none}.hx-wavy .tag{font-size:15px}.hx-wavy-scroll{display:none}}`;
    return {
      nav: 'ov',
      css: css,
      html: '<section class="hx hx-wavy">' + (has ? '<img class="gd hx-bg" src="' + esc(D.heroPhoto) + '" alt="' + esc(D.name) + '">' : '') +
        '<div class="hx-wavy-top" data-rv><span>◈ ' + esc(regs(D, 2) || D.ui.about) + '</span><span>' + esc(D.trust[0] ? D.trust[0].value : D.ui.works) + '</span></div>' +
        '<div class="hx-wavy-in"><div class="hx-wavy-l"><span class="hx-wavy-ey" data-rv>' + esc(D.ui.about) + '</span>' +
        '<h1 class="hx-wm" data-rv style="--i:1">' + esc(D.short || D.name) + '</h1>' +
        (D.headline ? '<p class="tag" data-rv style="--i:1">' + esc(D.headline) + '</p>' : '') + '</div>' +
        '<div class="hx-wavy-r" data-rv style="--i:2">' + (D.sub ? esc(clip(D.sub, 96)) : '') + '<br><a class="btn" href="' + esc(D.ctaHref) + '">' + esc(clip(D.ctaLabel, 18)) + '</a><span class="hx-wavy-scroll">SCROLL ↓</span></div></div></section>'
    };
  };

  /* =====================================================================
   * 7. Olson Kundig — 시네마틱 사진 · 에디토리얼 캡션
   * ===================================================================== */
  S.heroes.cinema = function (D, T) {
    var has = hasImg(D);
    var css = `
.hx-ok{position:relative;min-height:100svh;color:#fff;overflow:hidden;background:#191815;display:flex;flex-direction:column}
.hx-ok .hx-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;animation:hx-cz 18s ease-out both}
@keyframes hx-cz{from{transform:scale(1.08)}to{transform:scale(1)}}
.hx-ok::before{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(0,0,0,.66) 0%,rgba(0,0,0,.08) 46%,rgba(0,0,0,.22) 100%);z-index:1}
.hx-ok-top{position:relative;z-index:2;display:flex;justify-content:space-between;gap:20px;padding:92px clamp(20px,3.2vw,44px) 0;font-size:12px;letter-spacing:.14em;text-transform:uppercase;opacity:.88}
.hx-ok-in{position:relative;z-index:2;margin-top:auto;padding:0 clamp(20px,3.2vw,44px) 78px;display:flex;justify-content:space-between;align-items:flex-end;gap:34px}
.hx-ok-l{max-width:920px}
.hx-ok-l h1{font-size:clamp(22px,2.9vw,42px);font-weight:400;line-height:1.36;letter-spacing:-.02em;text-shadow:0 2px 22px rgba(0,0,0,.5)}
.hx-ok-l h1 em{font-style:normal;font-family:var(--head)}
.hx-ok-cap{flex:none;font-size:12px;opacity:.82;text-align:right;white-space:nowrap;line-height:1.8;font-family:var(--mono);letter-spacing:.04em}
.hx-ok-line{position:absolute;left:0;right:0;bottom:0;height:3px;background:rgba(255,255,255,.16);z-index:3}
.hx-ok-line i{display:block;width:34%;height:100%;background:#fff}
@media(max-width:760px){.hx-ok-top{padding-top:76px}.hx-ok-in{flex-direction:column;align-items:flex-start;gap:14px}.hx-ok-cap{text-align:left}}`;
    return {
      nav: 'ov',
      css: css,
      html: '<section class="hx hx-ok">' + (has ? '<img class="gd hx-bg" src="' + esc(D.heroPhoto) + '" alt="' + esc(D.name) + '">' : '') +
        '<div class="hx-ok-top" data-rv><span>' + esc(trustV(D, 0, regs(D, 2)) || D.name) + '</span><span>' + esc(regs(D, 2) || D.ui.about) + '</span></div>' +
        '<div class="hx-ok-in"><h1 data-rv>' + esc(D.name) + ' — ' + esc(clip(D.summary || D.headline || D.sub, 74)) + '</h1>' +
        '<div class="hx-ok-cap" data-rv>— ' + esc((D.gallery[0] && D.gallery[0].caption) || regs(D, 1) || D.ui.works) + '<br>↓ Scroll</div></div>' +
        '<div class="hx-ok-line" aria-hidden="true"><i></i></div></section>'
    };
  };

  /* =====================================================================
   * 8. DPR Construction — 현장 사진 · 세리프 헤드라인 · 검색/메뉴 헤더
   * ===================================================================== */
  S.heroes.serif = function (D, T) {
    var has = hasImg(D);
    var stats = D.trust.slice(0, 4).map(function (t) { return '<div><b>' + esc(t.value) + '</b><span>' + esc(t.label) + '</span></div>'; }).join('');
    var css = `
.hx-dpr{position:relative;min-height:calc(100svh - 62px);color:#fff;display:flex;flex-direction:column;overflow:hidden;background:color-mix(in srgb,var(--ac) 70%,#0a1220)}
.hx-dpr .hx-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.hx-dpr::before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,color-mix(in srgb,var(--ac) 82%,#050b16) 4%,color-mix(in srgb,var(--ac) 44%,#07101f) 42%,rgba(8,16,30,.12) 82%),linear-gradient(0deg,rgba(6,12,24,.6),transparent 46%);z-index:1}
.hx-dpr-in{position:relative;z-index:2;width:100%;padding-top:120px;padding-bottom:36px;margin-top:auto}
.hx-dpr-kick{display:inline-flex;align-items:center;gap:9px;font-family:var(--mono);font-size:11.5px;letter-spacing:.2em;text-transform:uppercase;opacity:.9}
.hx-dpr-kick::before{content:"";width:26px;height:1px;background:currentColor}
.hx-dpr h1{font-family:var(--head);font-size:clamp(40px,6.4vw,92px);font-weight:600;max-width:980px;letter-spacing:-.025em;line-height:1.03;margin-top:18px}
.hx-dpr h1 sup{font-size:.26em;vertical-align:super;font-weight:400}
.hx-dpr .ey{font-size:clamp(12.5px,1.05vw,14px);letter-spacing:.14em;font-weight:700;text-transform:uppercase;opacity:.9;margin-top:22px;max-width:620px;line-height:1.85}
.hx-dpr .btns{align-items:center;margin-top:26px}
.hx-dpr .btn{border-radius:2px;background:#fff;color:#0c1728;font-size:13px;padding:12px 20px;letter-spacing:.04em;text-transform:uppercase}
.hx-dpr .btn.ghost{background:transparent;color:#fff;box-shadow:inset 0 0 0 1.5px #fff}
.hx-dpr-arr{width:44px;height:44px;border-radius:50%;border:1.5px solid rgba(255,255,255,.85);display:grid;place-items:center;font-size:18px;margin-left:6px}
.hx-dpr-arr:hover{background:#fff;color:#0c1728}
.hx-dpr-stats{position:relative;z-index:2;display:grid;grid-template-columns:repeat(4,1fr);border-top:1px solid rgba(255,255,255,.3);background:linear-gradient(0deg,rgba(5,10,20,.62),rgba(5,10,20,.12))}
.hx-dpr-stats>div{padding:18px 26px 20px;border-left:1px solid rgba(255,255,255,.22);min-width:0}
.hx-dpr-stats>div:first-child{border-left:0;padding-left:max(24px,calc((100vw - var(--maxw))/2))}
.hx-dpr-stats b{display:block;font-family:var(--head);font-size:clamp(16px,1.7vw,22px);font-weight:600;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hx-dpr-stats span{display:block;font-size:12px;opacity:.72;margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
@media(max-width:800px){.hx-dpr{min-height:auto;padding-bottom:0}.hx-dpr-in{padding-top:96px;padding-bottom:30px}.hx-dpr-stats{grid-template-columns:repeat(2,1fr)}.hx-dpr-stats>div{padding:12px 16px;border-top:1px solid rgba(255,255,255,.22)}.hx-dpr-stats>div:nth-child(odd){border-left:0}.hx-dpr-stats>div:first-child{padding-left:16px}}`;
    return {
      nav: 'search',
      css: css,
      html: '<section class="hx hx-dpr">' + (has ? '<img class="gd hx-bg" src="' + esc(D.heroPhoto) + '" alt="' + esc(D.name) + '">' : '') +
        '<div class="wrap hx-dpr-in"><span class="hx-dpr-kick" data-rv>' + esc(trustL(D, 0, D.ui.about)) + '</span>' +
        '<h1 data-rv style="--i:1">' + esc(D.headline || D.name) + (D.headline ? '<sup>®</sup>' : '') + '</h1>' +
        (D.sub ? '<p class="ey" data-rv style="--i:1">' + esc(D.sub) + '</p>' : '') +
        '<div class="btns" data-rv style="--i:2">' + ctaBtn(D) + ghostBtn(D, '#works', D.ui.works) + '<a class="hx-dpr-arr" href="#services" aria-label="' + esc(D.ui.services) + '">→</a></div></div>' +
        (stats ? '<div class="hx-dpr-stats" data-rv style="--i:2">' + stats + '</div>' : '') + '</section>'
    };
  };

  /* =====================================================================
   * 9. 토스 — 라운드 사진 패널 · 단어 단위로 넓게 벌린 초대형 문장
   * ===================================================================== */
  S.heroes.bigline = function (D, T) {
    var has = hasImg(D);
    var ws = tx.words(D.headline || D.name).slice(0, 9);
    var pills = D.trust.slice(0, 3).map(function (t) { return '<span><b>' + esc(t.value) + '</b>' + esc(t.label) + '</span>'; }).join('');
    var css = `
.hx-toss{padding:8px 12px 0;background:var(--bg)}
.hx-toss-ph{position:relative;height:calc(100svh - 92px);min-height:520px;border-radius:28px;overflow:hidden;background:linear-gradient(160deg,var(--ac2),var(--ac) 55%,var(--ac3))}
.hx-toss-ph>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.hx-toss-ph::after{content:"";position:absolute;inset:0;background:var(--img-scrim);mix-blend-mode:var(--img-blend)}
.hx-toss-rail{position:absolute;left:18px;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:6px;z-index:3}
.hx-toss-rail i{display:block;width:3px;height:22px;border-radius:2px;background:rgba(255,255,255,.38)}
.hx-toss-rail i.on{background:#fff}
.hx-toss-line{position:absolute;left:clamp(20px,3vw,44px);right:clamp(20px,3vw,44px);bottom:clamp(24px,5.4vh,54px);z-index:3;display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:4px 0;color:#fff;font-size:clamp(24px,4.6vw,62px);font-weight:800;letter-spacing:-.045em;line-height:1.08;text-shadow:0 2px 24px rgba(0,0,0,.35);word-break:keep-all}
.hx-toss-line span{display:inline-block;max-width:100%}
.hx-toss-sub{max-width:1180px;margin:0 auto;padding:22px 12px 30px;display:flex;justify-content:space-between;align-items:center;gap:18px 30px;flex-wrap:wrap}
.hx-toss-pills{display:flex;gap:22px;flex-wrap:wrap}
.hx-toss-pills span{font-size:12.5px;color:var(--mut)}
.hx-toss-pills b{display:block;font-size:clamp(17px,1.5vw,22px);font-weight:800;color:var(--fg);letter-spacing:-.03em}
.hx-toss-sub p{flex:1;min-width:220px;max-width:640px;color:var(--mut);font-size:15.5px;line-height:1.6}
.hx-toss-sub .btn{border-radius:12px}
@media(max-width:760px){.hx-toss{padding:6px 6px 0}.hx-toss-ph{height:68svh;min-height:440px;border-radius:20px}.hx-toss-line{font-size:clamp(22px,6.2vw,34px)}.hx-toss-pills{gap:14px}}`;
    return {
      nav: 'solid',
      css: css,
      html: '<section class="hx hx-toss"><div class="hx-toss-ph">' + (has ? '<img class="gd" src="' + esc(D.heroPhoto) + '" alt="' + esc(D.name) + '">' : '') +
        '<div class="hx-toss-rail" aria-hidden="true"><i class="on"></i><i></i><i></i><i></i></div>' +
        '<h1 class="hx-toss-line" data-rv>' + ws.map(function (w) { return '<span>' + esc(w) + '</span>'; }).join('') + '</h1></div>' +
        '<div class="hx-toss-sub" data-rv>' + (pills ? '<div class="hx-toss-pills">' + pills + '</div>' : '') +
        (D.sub ? '<p>' + esc(clip(D.sub, 96)) + '</p>' : '') + ctaBtn(D) + '</div></section>'
    };
  };

  /* =====================================================================
   * 10. 채널톡 — 스카이블루 · 상담 UI 목업 · 그라데이션 공지 바
   * ===================================================================== */
  S.heroes.sky = function (D, T) {
    var s0 = svcAt(D, 0), s1 = svcAt(D, 1);
    var reply = s0 ? clip(s0.desc || s0.title, 74) : (clip(D.summary || D.sub, 74) || D.name + ' 상담을 도와드릴게요.');
    var reply2 = s1 ? clip(s1.desc || s1.title, 60) : clip(D.summary, 60);
    var chips = D.faq.slice(0, 2).map(function (f) { return '<span class="hx-sky-chip">' + esc(clip(f.q, 22)) + '</span>'; }).join('');
    var css = `
.hx-sky{position:relative;overflow:hidden;padding:54px 0 96px;background:linear-gradient(180deg,color-mix(in srgb,var(--ac) 58%,#7fb0dd) 0%,color-mix(in srgb,var(--ac) 28%,#cfe2f3) 52%,var(--bg) 100%)}
.hx-sky::before{content:"";position:absolute;inset:0;background:radial-gradient(60% 60% at 72% 18%,rgba(255,255,255,.34),transparent 70%);pointer-events:none}
.hx-sky .wrap{position:relative;display:grid;grid-template-columns:1.02fr .98fr;gap:40px;align-items:center}
.hx-sky-pill{display:inline-flex;align-items:center;gap:8px;padding:6px 12px;border-radius:999px;background:rgba(255,255,255,.26);color:#fff;font-size:12.5px;font-weight:700;border:1px solid rgba(255,255,255,.4);backdrop-filter:blur(6px)}
.hx-sky h1{font-size:clamp(34px,4.6vw,60px);font-weight:800;line-height:1.08;color:#fff;letter-spacing:-.04em;margin-top:18px;text-shadow:0 2px 26px rgba(20,60,110,.28)}
.hx-sky h1 em{font-style:normal;color:#0d2742}
.hx-sky .hx-s{font-size:clamp(15px,1.35vw,18px);color:rgba(255,255,255,.94);margin-top:18px;max-width:520px;line-height:1.6}
.hx-sky .btn{margin-top:26px;background:#111418;color:#fff;border-radius:999px;padding:14px 26px;font-size:15px}
.hx-sky-proof{display:flex;align-items:center;gap:12px;margin-top:26px;color:#fff;font-size:12.5px;opacity:.95}
.hx-sky-ics{display:flex;gap:6px}
.hx-sky-ics i{width:26px;height:26px;border-radius:50%;background:rgba(255,255,255,.86);color:#1f6fd0;display:grid;place-items:center;font-style:normal;font-size:12px}
.hx-sky-r{position:relative;min-height:480px}
.hx-sky-frame{position:absolute;left:6%;top:12%;width:62%;height:78%;border:1.5px solid rgba(255,255,255,.72);border-radius:30px}
.hx-sky-photo{position:absolute;right:0;top:0;width:74%;height:100%;border-radius:28px;overflow:hidden;box-shadow:0 40px 90px -34px rgba(11,42,80,.55);background:linear-gradient(150deg,var(--ac2),var(--ac))}
.hx-sky-photo img{width:100%;height:100%;object-fit:cover}
.hx-sky-photo::after{content:"";position:absolute;inset:0;pointer-events:none;background:var(--img-scrim);mix-blend-mode:var(--img-blend)}
.hx-sky-bub{position:absolute;left:0;background:rgba(255,255,255,.88);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.9);border-radius:16px;padding:12px 14px;box-shadow:0 20px 50px -22px rgba(11,42,80,.45);max-width:64%}
.hx-sky-bub small{display:block;font-size:10.5px;color:#5a6b85;font-weight:700;margin-bottom:3px}
.hx-sky-bub b{display:block;font-size:13px;font-weight:600;color:#16233a;line-height:1.45}
.hx-sky-bub.a{top:22%;left:0}
.hx-sky-bub.b{top:48%;left:12%}
.hx-sky-bub.c{top:72%;left:2%}
.hx-sky-chip{position:absolute;right:-4px;border:1px solid rgba(255,255,255,.85);background:rgba(255,255,255,.2);color:#fff;font-size:12px;padding:7px 12px;border-radius:999px;white-space:nowrap;backdrop-filter:blur(8px);max-width:250px;overflow:hidden;text-overflow:ellipsis}
.hx-sky-chip.a{top:34%;right:-18px}
.hx-sky-chip.b{top:42%;right:-40px}
.hx-sky-fab{position:absolute;right:8px;bottom:6px;width:46px;height:46px;border-radius:50%;background:#6a4cff;color:#fff;display:grid;place-items:center;font-size:18px;box-shadow:0 14px 34px -10px rgba(40,20,120,.6);z-index:3}
@media(max-width:880px){.hx-sky .wrap{grid-template-columns:1fr}.hx-sky{padding-top:36px}.hx-sky-r{min-height:420px}.hx-sky-chip{display:none}.hx-sky-bub{max-width:74%}}`;
    return {
      nav: { k: 'solid', ann: 'grad' },
      css: '.nav.solid{background:color-mix(in srgb,var(--ac) 46%,#7fb0dd);border-bottom:0}\n' + css,
      html: '<section class="hx hx-sky"><div class="wrap"><div class="hx-sky-l">' +
        '<span class="hx-sky-pill" data-rv>✦ ' + esc((D.trust[0] ? D.trust[0].value + ' · ' + D.trust[0].label : regs(D, 2)) || D.ui.services) + '</span>' +
        '<h1 data-rv style="--i:1">' + hp(D) + '</h1>' +
        (D.sub ? '<p class="hx-s" data-rv style="--i:1">' + esc(D.sub) + '</p>' : '') +
        '<div data-rv style="--i:2"><a class="btn" href="' + esc(D.ctaHref) + '">' + esc(clip(D.ctaLabel, 18)) + '</a></div>' +
        '<div class="hx-sky-proof" data-rv style="--i:2"><span class="hx-sky-ics"><i>◉</i><i>✉</i><i>▣</i><i>✦</i></span><span>' + esc(trustV(D, 1, regs(D, 3)) + (trustL(D, 1) ? ' · ' + trustL(D, 1) : '')) + '</span></div></div>' +
        '<div class="hx-sky-r" data-rv style="--i:1"><div class="hx-sky-frame" aria-hidden="true"></div>' +
        '<div class="hx-sky-photo">' + photoDiv(D, 0, '') + '</div>' +
        '<div class="hx-sky-bub a"><small>' + esc(D.ui.contact) + '</small><b>' + esc(D.headline || D.name) + '</b></div>' +
        '<div class="hx-sky-bub b"><small>✦ ' + esc(s1 ? clip(s1.title, 14) : D.ui.services) + '</small><b>' + esc(clip(reply, 48)) + '</b></div>' +
        '<div class="hx-sky-bub c"><small>↩ ' + esc(s0 ? clip(s0.title, 14) : D.ui.about) + '</small><b>' + esc(clip(s1 ? reply2 : reply, 48)) + '</b></div>' +
        chips + '<span class="hx-sky-fab" aria-hidden="true">✉</span></div></div></section>'
    };
  };

  /* =====================================================================
   * 11. 당근비즈니스 — 사진 위 헤드라인 · 오렌지 원포인트 · 캐러셀 띠 · 사례 카드
   * ===================================================================== */
  S.heroes.cards = function (D, T) {
    var has = hasImg(D);
    var cards = [1, 2, 3].map(function (i) {
      var p = at(D, i), s = D.services[i - 1] || null;
      if (!p && !s) return '';
      return '<a class="hx-dg-case" href="#works" data-rv style="--i:' + i + '">' + (p ? '<img class="gd" src="' + esc(p.src) + '" alt="" loading="lazy">' : '<div class="noimg hx-dg-noimg"></div>') +
        '<div class="hx-dg-caseb"><b>' + esc((p && p.region) || D.regions[i - 1] || D.regions[0] || D.ui.works) + '</b><h3>' + esc(s ? s.title : D.ui.works) + '</h3>' + (s && s.desc ? '<small>' + esc(clip(s.desc, 50)) + '</small>' : '') + '</div></a>';
    }).join('');
    var css = `
.hx-dg{padding:10px 0 0;background:var(--bg)}
.hx-dg-hero{position:relative;margin:0 12px;height:min(68vh,560px);border-radius:22px;overflow:hidden;display:flex;align-items:center;justify-content:center;text-align:center;color:#fff;background:linear-gradient(150deg,var(--ac2),var(--ac) 60%,var(--ac3))}
.hx-dg-hero>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.hx-dg-hero::before{content:"";position:absolute;inset:0;background:var(--img-scrim);mix-blend-mode:var(--img-blend)}
.hx-dg-ctr{position:relative;padding:0 22px;max-width:920px}
.hx-dg h1{font-size:clamp(34px,5vw,68px);font-weight:800;line-height:1.08;letter-spacing:-.04em;text-shadow:0 2px 26px rgba(0,0,0,.35)}
.hx-dg .hx-s{margin-top:14px;font-size:16px;opacity:.94;max-width:600px;margin-inline:auto}
.hx-dg-ctr .btn{margin-top:22px;background:var(--ac);color:#fff;border-radius:4px;padding:14px 24px;font-size:15px;font-weight:700}
.hx-dg-strip{display:flex;align-items:center;justify-content:space-between;gap:14px;margin:0 12px;height:60px;border-bottom:1px solid var(--line);padding:0 8px}
.hx-dg-prev{width:34px;height:34px;display:grid;place-items:center;font-size:20px;color:var(--mut)}
.hx-dg-dots{display:flex;gap:6px}
.hx-dg-dots i{width:6px;height:6px;border-radius:50%;background:var(--line)}
.hx-dg-dots i.on{background:var(--ac);width:18px;border-radius:4px}
.hx-dg-pill{display:inline-flex;align-items:center;gap:8px;border:1px solid var(--line);border-radius:999px;padding:8px 14px;font-size:13px;font-weight:700;white-space:nowrap;max-width:72%;overflow:hidden;text-overflow:ellipsis}
.hx-dg-pill b{color:var(--ac)}
.hx-dg-cases{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin:20px 12px 0}
.hx-dg-case{display:block;border-radius:16px;overflow:hidden;border:1px solid var(--line);background:var(--card);transition:box-shadow .25s,transform .25s;min-width:0}
.hx-dg-case:hover{box-shadow:0 18px 44px -22px rgba(0,0,0,.32);transform:translateY(-3px)}
.hx-dg-case>img,.hx-dg-noimg{width:100%;height:176px;object-fit:cover}
.hx-dg-caseb{padding:14px 16px 16px}
.hx-dg-caseb b{color:var(--ac);font-size:12.5px}
.hx-dg-caseb h3{font-size:17px;margin-top:4px;line-height:1.3;letter-spacing:-.02em}
.hx-dg-caseb small{display:block;color:var(--mut);font-size:12.5px;margin-top:4px;line-height:1.5;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
@media(max-width:760px){.hx-dg-hero{height:min(60vh,460px);margin:0 8px;border-radius:18px}.hx-dg-cases{grid-template-columns:1fr;margin:16px 8px 0}.hx-dg-pill{max-width:66%;font-size:12px}.hx-dg-strip{margin:0 8px}}`;
    return {
      nav: 'solid',
      css: css,
      html: '<section class="hx hx-dg"><div class="hx-dg-hero">' + (has ? '<img class="gd" src="' + esc(D.heroPhoto) + '" alt="' + esc(D.name) + '">' : '') +
        '<div class="hx-dg-ctr"><h1 data-rv>' + hp(D) + '</h1>' + (D.sub ? '<p class="hx-s" data-rv style="--i:1">' + esc(clip(D.sub, 70)) + '</p>' : '') +
        '<div data-rv style="--i:1">' + ctaBtn(D) + '</div></div></div>' +
        '<div class="hx-dg-strip" data-rv><a class="hx-dg-prev" href="#works" aria-label="' + esc(D.ui.works) + '">‹</a><span class="hx-dg-dots"><i class="on"></i><i></i><i></i></span><a class="hx-dg-pill" href="#contact">' + esc(clip(trustV(D, 0, D.headline || D.name), 26)) + ' <b>→</b></a></div>' +
        (cards ? '<div class="hx-dg-cases">' + cards + '</div>' : '') + '</section>'
    };
  };

  /* =====================================================================
   * 12. 우아한형제들 — 색면 배경 · 굵은 카피 · 모노톤 사진 · 슬라이드 바
   * ===================================================================== */
  S.heroes.block = function (D, T) {
    var has = hasImg(D);
    var metas = D.trust.slice(0, 3).map(function (t) { return '<span><b>' + esc(t.value) + '</b> ' + esc(t.label) + '</span>'; }).join('');
    var css = `
.hx-woo{background:var(--bg);overflow:hidden}
.hx-woo-top{background:var(--ac);color:#111;padding:36px 20px 46px;text-align:center}
.hx-woo h1{font-size:clamp(40px,6.6vw,92px);font-weight:900;letter-spacing:-.055em;line-height:1.02}
.hx-woo h1 em{font-style:normal}
.hx-woo-btn{display:inline-block;margin-top:22px;background:#111;color:#fff;border-radius:999px;padding:12px 24px;font-size:14px;font-weight:700}
.hx-woo-mid{font-size:13.5px;font-weight:700;letter-spacing:.02em;margin-top:12px;opacity:.9}
.hx-woo-ph{position:relative;height:min(62vh,560px);overflow:hidden;background:#222}
.hx-woo-ph img{width:100%;height:100%;object-fit:cover;object-position:center 40%}
.hx-woo-ph::after{content:"";position:absolute;inset:0;background:var(--img-scrim);mix-blend-mode:var(--img-blend);pointer-events:none}
.hx-woo-ctl{position:absolute;left:50%;bottom:20px;transform:translateX(-50%);z-index:2;display:flex;align-items:center;gap:10px}
.hx-woo-bar{display:block;width:150px;height:3px;background:rgba(255,255,255,.36);position:relative}
.hx-woo-bar b{position:absolute;left:0;top:0;bottom:0;width:38%;background:#fff}
.hx-woo-ctl a{width:30px;height:30px;border-radius:50%;background:rgba(0,0,0,.42);color:#fff;display:grid;place-items:center;font-size:15px}
.hx-woo-meta{display:flex;justify-content:space-between;align-items:center;gap:14px 28px;flex-wrap:wrap;padding:20px 28px;border-bottom:1px solid var(--line);font-size:13px;color:var(--mut)}
.hx-woo-meta span b{color:var(--fg);font-weight:800;font-size:15px;margin-right:4px}
.hx-woo-meta .btn{border-radius:999px;padding:10px 20px;font-size:13.5px}
@media(max-width:760px){.hx-woo-top{padding:28px 16px 34px}.hx-woo-ph{height:300px}.hx-woo-meta{padding:14px 16px}}`;
    return {
      nav: 'solid',
      css: '.nav.solid{background:var(--ac);border-bottom:0;color:#111}\n.nav.solid .brand .mk{background:#111;color:var(--ac)}\n.nav.solid .nav-l a{opacity:.85}\n.nav.solid .nav-cta{background:#111;color:#fff}\n' + css,
      html: '<section class="hx hx-woo"><div class="hx-woo-top"><h1 data-rv>' + hp(D) + '</h1>' +
        (D.headline ? '<div class="hx-woo-mid" data-rv>about ' + esc(D.short || D.name) + '</div>' : '') +
        '<div data-rv style="--i:1"><a class="hx-woo-btn" href="' + esc(D.ctaHref) + '">' + esc(clip(D.ctaLabel, 18)) + '</a></div></div>' +
        '<div class="hx-woo-ph">' + (has ? '<img class="gd" src="' + esc(D.heroPhoto) + '" alt="' + esc(D.name) + '">' : '') +
        '<div class="hx-woo-ctl" data-rv><i class="hx-woo-bar"><b></b></i><a href="#about" aria-label="prev">‹</a><a href="#services" aria-label="next">›</a></div></div>' +
        '<div class="hx-woo-meta" data-rv><div style="display:flex;gap:24px;flex-wrap:wrap">' + metas + '</div><a class="btn" href="' + esc(D.ctaHref) + '">' + esc(clip(D.ctaLabel, 18)) + '</a></div></section>'
    };
  };

  /* =====================================================================
   * 13. Lusion — 오프화이트 여백 · 라운드 다크 프레임 · 떠다니는 3D 오브제
   * ===================================================================== */
  S.heroes.frame = function (D, T) {
    var has = hasImg(D);
    var links = [['#about', D.ui.about], ['#services', D.ui.services], ['#works', D.ui.works], ['#contact', D.ui.contact]].map(function (x) { return '<a href="' + x[0] + '">' + esc(x[1]) + '</a>'; }).join('');
    var css = `
.hx-lus{background:var(--bg);padding:14px 0 70px;overflow:hidden}
.hx-lus-head{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:8px clamp(20px,4.6vw,64px) 20px}
.hx-lus-logo{font-weight:800;letter-spacing:.16em;font-size:15px;text-transform:uppercase}
.hx-lus-nav{display:flex;gap:22px;font-size:13px;color:var(--mut)}
.hx-lus-nav a:hover{color:var(--fg)}
.hx-lus-frame{position:relative;margin:0 clamp(12px,4.6vw,64px);height:min(66vh,620px);min-height:430px;border-radius:28px;background:radial-gradient(120% 120% at 24% 12%,#2b2e34,#111214 58%,#0b0c0e);overflow:hidden;box-shadow:0 44px 110px -54px rgba(0,0,0,.65)}
.hx-lus-frame::before{content:"";position:absolute;inset:0;background:radial-gradient(46% 60% at 46% 50%,rgba(255,255,255,.07),transparent 70%)}
.hx-lus-obj{position:absolute;width:124px;height:124px;animation:hx-bob 9s ease-in-out infinite;filter:drop-shadow(0 26px 30px rgba(0,0,0,.6))}
.hx-lus-obj::before,.hx-lus-obj::after{content:"";position:absolute;left:50%;top:50%;border-radius:26px}
.hx-lus-obj::before{width:42px;height:124px;transform:translate(-50%,-50%);background:linear-gradient(90deg,#3a3e45,#d3d6da 44%,#666b73)}
.hx-lus-obj::after{width:124px;height:42px;transform:translate(-50%,-50%);background:linear-gradient(180deg,#dee1e4,#575c64)}
.hx-lus-obj.a{left:7%;top:15%;transform:rotate(-16deg)}
.hx-lus-obj.b{left:30%;top:46%;width:104px;height:104px;animation-delay:-3s;transform:rotate(22deg)}
.hx-lus-obj.b::before,.hx-lus-obj.b::after{border-radius:22px}
.hx-lus-obj.b::before{width:36px;height:104px;background:linear-gradient(90deg,#0a23e6,#5a78ff 44%,#102ccc)}
.hx-lus-obj.b::after{width:104px;height:36px;background:linear-gradient(180deg,#7d93ff,#0a1fc9)}
.hx-lus-obj.c{left:16%;bottom:6%;width:150px;height:150px;animation-delay:-5.5s;transform:rotate(8deg)}
.hx-lus-obj.c::before{width:50px;height:150px;background:linear-gradient(90deg,#050506,#3a3d44 46%,#0b0c0e)}
.hx-lus-obj.c::after{width:150px;height:50px;background:linear-gradient(180deg,#33363c,#050506)}
.hx-lus-obj.d{right:36%;top:10%;width:74px;height:74px;animation-delay:-4s;transform:rotate(-30deg);opacity:.85}
.hx-lus-obj.d::before{width:24px;height:74px;border-radius:14px;background:linear-gradient(90deg,#5b6068,#b9bdc3 44%,#4a4e55)}
.hx-lus-obj.d::after{width:74px;height:24px;border-radius:14px;background:linear-gradient(180deg,#b4b8be,#454950)}
@keyframes hx-bob{50%{translate:0 -20px;rotate:7deg}}
.hx-lus-ph{position:absolute;right:7%;top:11%;width:29%;height:72%;border-radius:22px;overflow:hidden;border:1px solid rgba(255,255,255,.14);box-shadow:0 34px 80px -24px rgba(0,0,0,.8);animation:hx-bob 11s ease-in-out infinite;animation-delay:-2s}
.hx-lus-ph img{width:100%;height:100%;object-fit:cover}
.hx-lus-ph::after{content:"";position:absolute;inset:0;pointer-events:none;background:var(--img-scrim);mix-blend-mode:var(--img-blend)}
.hx-lus-cap{position:absolute;left:22px;bottom:18px;color:#fff;font-family:var(--mono);font-size:10.5px;letter-spacing:.12em;text-transform:uppercase;display:flex;flex-direction:column;gap:4px;z-index:2}
.hx-lus-cap b{font-family:var(--font);font-size:15px;letter-spacing:-.01em;font-weight:600;text-transform:none}
.hx-lus-hint{position:absolute;right:22px;bottom:18px;color:#fff;font-size:11.5px;letter-spacing:.06em;padding:7px 12px;border-radius:999px;border:1px solid rgba(255,255,255,.28);background:rgba(0,0,0,.3);backdrop-filter:blur(6px);z-index:2}
.hx-lus-ft{display:grid;grid-template-columns:1.15fr .85fr;gap:26px 44px;align-items:end;margin-top:38px}
.hx-lus-ft h1{font-size:clamp(28px,3.5vw,52px);font-weight:600;letter-spacing:-.035em;line-height:1.1}
.hx-lus-ft h1 em{font-style:normal;color:var(--ac)}
.hx-lus-ft .hx-s{color:var(--mut);font-size:16px;line-height:1.65}
.hx-lus-ft .btns{grid-column:1;margin-top:0}
.hx-lus-ft .btn{border-radius:999px;padding:13px 24px}
@media(max-width:860px){.hx-lus-frame{height:52vh;min-height:360px;border-radius:22px}.hx-lus-obj.c{display:none}.hx-lus-ph{width:40%;right:5%;height:60%;top:20%}.hx-lus-ft{grid-template-columns:1fr}.hx-lus-obj{width:84px;height:84px}.hx-lus-obj::before{width:28px;height:84px}.hx-lus-obj::after{width:84px;height:28px}.hx-lus-obj.b{width:72px;height:72px}.hx-lus-obj.b::before{width:24px;height:72px}.hx-lus-obj.b::after{width:72px;height:24px}}`;
    return {
      nav: 'none',
      css: css,
      html: '<section class="hx hx-lus"><div class="hx-lus-head"><a class="hx-lus-logo" href="#top">' + esc(D.short || D.name) + '</a><nav class="hx-lus-nav">' + links + '</nav></div>' +
        '<div class="hx-lus-frame" data-rv><i class="hx-lus-obj a" aria-hidden="true"></i><i class="hx-lus-obj b" aria-hidden="true"></i><i class="hx-lus-obj c" aria-hidden="true"></i><i class="hx-lus-obj d" aria-hidden="true"></i>' +
        (has ? '<div class="hx-lus-ph"><img class="gd" src="' + esc(D.heroPhoto) + '" alt="' + esc(D.name) + '"></div>' : '') +
        '<div class="hx-lus-cap"><span>01 — ' + esc(D.ui.works) + '</span><b>' + esc(regs(D, 2) || D.name) + '</b></div>' +
        '<span class="hx-lus-hint">◉ ' + esc(clip(D.ui.services, 14)) + '</span></div>' +
        '<div class="wrap hx-lus-ft"><h1 data-rv>' + hp(D) + '</h1>' +
        (D.sub ? '<p class="hx-s" data-rv style="--i:1">' + esc(clip(D.sub, 110)) + '</p>' : '') +
        '<div class="btns" data-rv style="--i:2">' + ctaBtn(D) + ghostBtn(D, '#works', D.ui.works) + '</div></div></section>'
    };
  };

  /* =====================================================================
   * 14. basement.studio — 블랙 · 와이어프레임 공간 · HUMAN/MACHINE 토글
   * ===================================================================== */
  S.heroes.wire = function (D, T) {
    var L = [];
    var ln = function (x1, y1, x2, y2, o, w) { L.push('<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" opacity="' + (o || .5) + '"' + (w ? ' stroke-width="' + w + '"' : '') + '/>'); };
    var VPX = 730, VPY = 430;
    [-360, 40, 350, 640, 730, 1010, 1380, 1800].forEach(function (x) { ln(VPX, VPY, x, 900, .42); });
    [-260, 120, 420, 730, 1040, 1340, 1700].forEach(function (x) { ln(VPX, VPY, x, -80, .3); });
    [472, 500, 536, 584, 648, 730, 830].forEach(function (y) { var t = (y - VPY) / (900 - VPY); ln(VPX + (-360 - VPX) * t, y, VPX + (1800 - VPX) * t, y, .3); });
    [150, 300, 470, 880, 1130, 1320].forEach(function (x) { ln(x, 24, x, 790, .4, 1.2); });
    // 계단(왼쪽): 3D 스텝 윤곽
    var st = [[90, 840], [90, 720], [230, 720], [230, 660], [370, 660], [370, 610], [510, 610], [510, 566], [650, 566], [650, 530], [790, 530]];
    for (var i = 0; i < st.length; i++) { var a = st[i], b = st[i + 1] || [790, 840]; ln(a[0], a[1], b[0], b[1], .75, 1.4); }
    [1, 3, 5, 7, 9].forEach(function (k) { var p = st[k]; ln(p[0], p[1], p[0] + 74, p[1] - 42, .55); ln(p[0] + 74, p[1] - 42, p[0] + 74, 840, .38); });
    ln(90 + 74, 720 - 42, 790 + 74, 530 - 42, .5);
    // 문/프레임
    L.push('<rect x="900" y="420" width="250" height="330" opacity=".6"/>');
    L.push('<rect x="936" y="452" width="178" height="298" opacity=".45"/>');
    ln(900, 420, 1150, 420, .7, 1.6); ln(1150, 420, 1150, 750, .7, 1.6);
    // 천장 조명 슬랩
    L.push('<polygon points="694,36 752,36 692,330 652,330" fill="rgba(255,255,255,.82)" stroke="none"/>');
    L.push('<polygon points="820,118 858,118 796,310 772,310" fill="rgba(255,255,255,.55)" stroke="none"/>');
    // 픽셀 블록
    var px = [[130, 350], [180, 390], [100, 420], [210, 470], [470, 320], [520, 280], [560, 340], [1060, 560], [1120, 600], [180, 250], [230, 220], [90, 180], [1200, 320], [380, 470], [430, 500], [610, 710], [770, 760], [840, 780], [960, 800], [120, 640], [170, 620], [60, 700]];
    px.forEach(function (p, k) { L.push('<rect x="' + p[0] + '" y="' + p[1] + '" width="' + (k % 3 ? 14 : 20) + '" height="' + (k % 4 ? 10 : 16) + '" fill="rgba(255,255,255,' + (k % 2 ? .28 : .16) + ')" stroke="none"/>'); });
    var svg = '<svg class="hx-bs-svg" viewBox="0 0 1440 840" preserveAspectRatio="xMidYMid slice" aria-hidden="true" fill="none" stroke="rgba(255,255,255,.62)" stroke-width="1">' + L.join('') +
      '<text x="1006" y="352" font-family="Arial,Helvetica,sans-serif" font-size="44" font-weight="700" fill="none" stroke="rgba(255,255,255,.75)" stroke-width="1.2" letter-spacing="-1">' + esc((D.short || D.name).toUpperCase()) + '</text></svg>';
    var css = `
.hx-bs{position:relative;height:100svh;min-height:600px;overflow:hidden;background:#000;color:#fff}
.hx-bs-svg{position:absolute;inset:0;width:100%;height:100%;animation:hx-bs-d 16s ease-in-out infinite alternate}
@keyframes hx-bs-d{from{transform:scale(1.02) translate3d(0,0,0)}to{transform:scale(1.07) translate3d(-1.4%,-.6%,0)}}
.hx-bs::before{content:"";position:absolute;inset:0;background:radial-gradient(60% 60% at 50% 46%,transparent 40%,rgba(0,0,0,.65) 100%);z-index:1;pointer-events:none}
.hx-bs-grid{position:absolute;left:-20%;right:-20%;bottom:-24%;height:66%;background-image:linear-gradient(rgba(255,255,255,.26) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.26) 1px,transparent 1px);background-size:64px 64px;transform:perspective(520px) rotateX(74deg);animation:hx-bs-mv 2.6s linear infinite;-webkit-mask-image:linear-gradient(0deg,#000 20%,transparent 92%);mask-image:linear-gradient(0deg,#000 20%,transparent 92%);z-index:1}
@keyframes hx-bs-mv{to{background-position:0 64px}}
.hx-bs-tx{position:absolute;left:clamp(20px,3.2vw,40px);bottom:74px;z-index:3;max-width:600px}
.hx-bs-tx h1{font-family:var(--mono);font-size:clamp(30px,4.6vw,62px);font-weight:700;text-transform:uppercase;letter-spacing:-.02em;line-height:1;text-shadow:0 0 30px rgba(0,0,0,.8)}
.hx-bs-tx p{font-family:var(--mono);font-size:12.5px;color:#b9b9b9;margin-top:14px;text-transform:uppercase;letter-spacing:.12em;line-height:1.8;text-shadow:0 0 18px #000}
.hx-bs-tx .btns{margin-top:20px}
.hx-bs-tx .btn{border-radius:0;background:#fff;color:#000;font-family:var(--mono);font-size:12.5px;padding:11px 16px;text-transform:uppercase;letter-spacing:.06em}
.hx-bs-tx .btn.ghost{background:rgba(0,0,0,.4);color:#fff}
.hx-bs-tog{position:absolute;left:50%;bottom:22px;transform:translateX(-50%);z-index:3;display:flex;align-items:center;gap:4px;background:#0b0b0b;border-radius:999px;padding:5px 7px;border:1px solid rgba(255,255,255,.12);font-family:var(--mono);font-size:11px;letter-spacing:.08em}
.hx-bs-tog span{padding:4px 11px;border-radius:999px;color:#9a9a9a}
.hx-bs-tog span.on{background:#fff;color:#000;font-weight:700}
.hx-bs-tog i{width:6px;height:6px;border-radius:50%;background:#e5342b;margin-right:2px;display:inline-block}
.hx-bs-corner{position:absolute;right:clamp(20px,3vw,40px);bottom:84px;z-index:3;font-family:var(--mono);font-size:11px;letter-spacing:.12em;color:#9a9a9a;text-transform:uppercase;text-align:right;line-height:1.8}
@media(max-width:760px){.hx-bs{min-height:560px}.hx-bs-tx{bottom:86px}.hx-bs-tx p{font-size:11px}.hx-bs-corner{display:none}.hx-bs-tog{bottom:22px}}`;
    return {
      nav: 'minimal',
      css: '.nav.minimal{position:absolute;left:0;right:0;top:0;background:transparent;border-bottom:0;color:#fff;padding:14px 26px;z-index:5}\n.nav.minimal .nav-cta{background:#fff;color:#000;border-radius:0;font-family:var(--mono);font-size:11.5px;text-transform:uppercase}\n.nav.minimal .brand .mk{background:#fff;color:#000;border-radius:0}\n' + css,
      html: '<section class="hx hx-bs">' + svg + '<div class="hx-bs-grid" aria-hidden="true"></div>' +
        '<div class="hx-bs-tx"><h1 data-rv>' + esc(D.short || D.name) + '</h1>' +
        '<p data-rv style="--i:1">' + esc(D.headline || D.name) + '</p>' +
        '<div class="btns" data-rv style="--i:2">' + ctaBtn(D) + ghostBtn(D, '#works', D.ui.works) + '</div></div>' +
        '<div class="hx-bs-tog" data-rv><span class="on"><i></i>HUMAN</span><span>MACHINE</span></div>' +
        '<div class="hx-bs-corner">' + esc(regs(D, 2, ' / ') || D.ui.works) + '<br>' + esc(trustV(D, 0, D.ui.about)) + '</div></section>'
    };
  };

  /* =====================================================================
   * 15. Studio Freight — 흩뿌린 수십 개 썸네일 콜라주 · 중앙 헤드라인
   * ===================================================================== */
  S.heroes.collage = function (D, T) {
    var pos = [
      [1, 12, 9], [11, 12, 8], [1, 25, 8], [10, 25, 9], [1, 38, 9], [1, 52, 8], [2, 66, 9], [14, 72, 8], [24, 72, 8], [34, 73, 7], [43, 73, 8], [52, 73, 8], [61, 73, 7], [70, 73, 8], [79, 77, 8],
      [31, 3, 6], [67, 6, 9], [77, 6, 7], [85, 6, 6], [68, 17, 7], [76, 17, 8], [92, 20, 7], [92, 36, 8], [91, 52, 8], [90, 70, 8],
      [12, 84, 9], [24, 85, 8], [40, 84, 7], [52, 84, 8], [64, 85, 8], [76, 86, 7], [85, 84, 7], [4, 78, 7], [84, 30, 8]
    ];
    var tiles = pos.map(function (p, i) {
      var ph = at(D, i);
      var inner = ph ? '<img class="gd" src="' + esc(ph.src) + '" alt="" loading="lazy" style="object-position:' + (20 + (i * 17) % 60) + '% ' + (20 + (i * 23) % 60) + '%">' : '<div class="noimg" style="width:100%;height:100%"></div>';
      return '<div class="hx-cl f' + (i % 4) + '" data-depth="' + ((i % 4 + 1) * 5) + '" style="left:' + p[0] + '%;top:' + p[1] + '%;width:' + p[2] + 'vw">' + inner + '</div>';
    }).join('');
    var css = `
.hx-sf{position:relative;height:100svh;min-height:700px;overflow:hidden;display:flex;align-items:center;justify-content:center;text-align:center;background:var(--bg)}
.hx-sf-top{position:absolute;left:0;right:0;top:0;height:46px;font-size:11.5px;letter-spacing:.02em;color:var(--fg)}
.hx-cl{position:absolute;aspect-ratio:1.62/1;transition:transform .5s cubic-bezier(.2,.7,.2,1);min-width:76px;z-index:1;overflow:hidden;background:#ddd}
.hx-cl img{width:100%;height:100%;object-fit:cover;transition:transform .6s ease}
.hx-cl::after{content:"";position:absolute;inset:0;pointer-events:none;background:var(--img-scrim);mix-blend-mode:var(--img-blend)}
.hx-cl:hover{z-index:3}.hx-cl:hover img{transform:scale(1.08)}
.hx-cl.f0 img{filter:var(--img-fx) var(--img-alt0)}
.hx-cl.f1 img{filter:var(--img-fx) var(--img-alt1)}
.hx-cl.f2 img{filter:var(--img-fx) var(--img-alt2)}
.hx-cl.f3 img{filter:var(--img-fx) var(--img-alt3)}
.hx-sf-tx{position:relative;z-index:4;padding:26px 18px;max-width:min(760px,86vw)}
.hx-sf-tx h1{font-size:clamp(34px,4.8vw,64px);font-weight:500;letter-spacing:-.03em;line-height:1.06}
.hx-sf-tx h1 em{font-style:normal}
.hx-sf-tx .hx-s{color:var(--mut);margin-top:12px;font-size:15.5px;line-height:1.6}
.hx-sf-tx .btns{justify-content:center;margin-top:22px}
.hx-sf-tx .btn{border-radius:999px;padding:12px 22px;font-size:14px}
.hx-sf-bot{position:absolute;left:22px;right:22px;bottom:14px;z-index:4;display:flex;justify-content:space-between;align-items:center;font-family:var(--mono);font-size:10.5px;letter-spacing:.04em;color:var(--fg)}
.hx-sf-bot span:nth-child(2){font-family:var(--head);font-weight:700;font-size:12px;letter-spacing:0}
@media(max-width:900px){.hx-sf{height:auto;min-height:0;padding:70px 0 48px;display:block}.hx-sf-tx{margin:0 auto}.hx-cl{display:none}.hx-sf-tx h1{font-size:34px}.hx-sf-bot{position:relative;left:auto;right:auto;bottom:auto;margin-top:30px;padding:0 18px}.hx-sf-top{height:42px}}`;
    return {
      nav: 'minimal',
      css: '.nav.minimal{position:absolute;left:0;right:0;top:0;background:transparent;border-bottom:0;padding:10px 20px;z-index:6;font-size:12px}\n.nav.minimal .brand{font-size:14px}\n.nav.minimal .brand .mk{width:26px;height:26px;font-size:12px;border-radius:6px}\n.nav.minimal .nav-l{gap:18px;font-size:11.5px}\n.nav.minimal .nav-cta{padding:6px 12px;font-size:11.5px;border-radius:999px}\n' + css,
      html: '<section class="hx hx-sf" data-ptr>' + tiles +
        '<div class="hx-sf-tx" data-rv><h1>' + hp(D) + '</h1>' + (D.sub ? '<p class="hx-s">' + esc(clip(D.sub, 90)) + '</p>' : '') +
        '<div class="btns">' + ctaBtn(D) + ghostBtn(D, '#works', D.ui.works) + '</div></div>' +
        '<div class="hx-sf-bot"><span>IG / LI</span><span>' + esc(D.name) + '</span><span>© ' + new Date().getFullYear() + ' / ' + esc(regs(D, 1) || D.ui.contact) + '</span></div></section>'
    };
  };

  /* =====================================================================
   * 16. Locomotive — 강렬한 레드 · 키네틱 타이포 · 듀오톤 인물 · 세리프 워드마크
   * ===================================================================== */
  S.heroes.kinetic = function (D, T) {
    var w = D.services.map(function (s) { return s.title.split(/[·\s,]/)[0]; }).filter(Boolean).slice(0, 4);
    if (w.length < 3) { w = w.concat([D.short || D.name, D.ui.services, D.regions[0] || D.ui.about]); }
    w = w.slice(0, 4);
    var lines = [w[0], w[1], (w[2] + (w[3] ? ' & ' + w[3] : ''))];
    var n = w.length, kf = '';
    for (var i = 0; i < n; i++) kf += (i / n * 100).toFixed(2) + '%{transform:translateY(-' + i.toFixed(2) + 'em)}';
    var ghost = (D.services.map(function (s) { return s.title; }).concat(D.regions.slice(0, 2))).slice(0, 6).map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('');
    var has = hasImg(D);
    var css = `
.hx-loco{position:relative;min-height:100svh;background:var(--ac);color:#f3efe6;overflow:hidden;display:flex;align-items:center}
.hx-loco-ph{position:absolute;right:0;top:0;bottom:0;width:46%;background-size:cover;background-position:center 30%;filter:var(--img-fx);mix-blend-mode:var(--img-blend);opacity:.92}
.hx-loco-ghost{position:absolute;right:-1%;top:5%;width:48%;font-size:clamp(34px,5.2vw,84px);line-height:.96;font-weight:800;letter-spacing:-.04em;color:rgba(255,255,255,.13);text-align:right;overflow:hidden;pointer-events:none}
.hx-loco-ghost span{display:block;height:.96em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hx-loco-in{position:relative;z-index:2;width:min(var(--maxw),100% - 48px);margin-inline:auto;padding:88px 0 34px}
.hx-loco-k{font-family:var(--font);font-size:clamp(34px,4.6vw,70px);font-weight:300;letter-spacing:-.04em;line-height:1.04}
.hx-loco-k div{height:1.05em;overflow:hidden}
.hx-loco-k .rot ul{animation:hx-sp ${(n * 1.9).toFixed(1)}s steps(1) infinite}
.hx-loco-k .rot li{height:1.05em}
@keyframes hx-sp{${kf}}
.hx-loco-arr{font-size:clamp(26px,3.4vw,52px);letter-spacing:.14em;font-weight:300;margin-top:10px;opacity:.92}
.hx-loco-bot{margin-top:clamp(16px,4.5vh,50px);max-width:760px}
.hx-loco-tag{display:inline-flex;font-size:10.5px;font-weight:700;letter-spacing:.08em;margin-bottom:10px}
.hx-loco-tag i{font-style:normal;border:1.5px solid currentColor;padding:2px 8px}
.hx-loco-tag i+i{border-left:0}
.hx-loco-wm{font-family:var(--head);font-size:clamp(40px,5.6vw,84px);font-weight:400;line-height:.95;letter-spacing:-.02em}
.hx-loco-wm sup{font-size:.24em;vertical-align:super}
.hx-loco-line{font-family:var(--head);font-size:clamp(21px,2.9vw,42px);line-height:1.16;margin-top:6px;font-weight:400}
.hx-loco-line b{font-weight:400;font-style:normal}
.hx-loco-sub{max-width:470px;margin-top:16px;font-size:15px;line-height:1.6;opacity:.9}
.hx-loco .btns{margin-top:22px}
.hx-loco .btn{background:#f3efe6;color:var(--ac);border-radius:0;padding:13px 22px;font-size:14px}
.hx-loco .btn.ghost{background:transparent;color:#f3efe6}
.hx-loco .nav.ov .brand .mk{background:#f3efe6;color:var(--ac)}
.hx-loco .nav.ov .nav-cta{background:#f3efe6;color:var(--ac);border-radius:0}
@media(max-width:860px){.hx-loco-ph{width:100%;opacity:.2}.hx-loco-ghost{display:none}.hx-loco-in{padding-top:92px}.hx-loco-k{font-size:36px}}`;
    return {
      nav: 'ov',
      css: css,
      html: '<section class="hx hx-loco">' + (has ? '<div class="hx-loco-ph" style="background-image:url(' + esc(at(D, 0).src) + ')"></div>' : '') +
        '<div class="hx-loco-ghost" aria-hidden="true">' + ghost + '</div>' +
        '<div class="wrap hx-loco-in"><div class="hx-loco-k" data-rv>' +
        '<div>' + esc(lines[0]) + '</div><div>' + esc(lines[1]) + '</div><div>' + esc(lines[2]) + '</div>' +
        '<div class="rot"><ul>' + w.concat([w[0]]).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div></div>' +
        '<div class="hx-loco-arr" data-rv style="--i:1">↗ \\ \\ \\ \\ \\</div>' +
        '<div class="hx-loco-bot"><div class="hx-loco-tag" data-rv><i>OPS</i><i>DES</i></div>' +
        '<h1 class="hx-loco-wm" data-rv style="--i:1">' + esc(D.short || D.name) + '<sup>®</sup></h1>' +
        '<p class="hx-loco-line" data-rv style="--i:1">' + esc(D.headline || D.name) + ' <b>✳</b></p>' +
        (D.sub ? '<p class="hx-loco-sub" data-rv style="--i:2">' + esc(clip(D.sub, 96)) + '</p>' : '') +
        '<div class="btns" data-rv style="--i:2">' + ctaBtn(D) + ghostBtn(D, '#works', D.ui.works) + '</div></div></div></section>'
    };
  };

  /* =====================================================================
   * 17. Teenage Engineering — 블랙 헤더 · 메탈릭 패널 · 4열 타일 그리드
   * ===================================================================== */
  S.heroes.tiles = function (D, T) {
    var svc = D.services;
    var cols = [
      { ic: '◉', t: D.ui.services, l: svc.slice(0, 3).map(function (s) { return clip(s.title, 10); }).join(' · ') || D.ui.services },
      { ic: '▢', t: D.ui.works, l: (D.gallery[0] && D.gallery[0].caption) || D.ui.works },
      { ic: '✉', t: D.ui.contact, l: D.phone || D.email || D.ui.contact },
      { ic: '⌕', t: D.ui.about, l: regs(D, 3) || D.ui.about }
    ];
    var head = '<header class="hx-te-head"><div class="hx-te-brand"><b>' + esc(D.short || D.name) + '</b><small>' + esc(D.name) + '</small></div>' +
      cols.map(function (c) { return '<div class="hx-te-col"><i>' + c.ic + '</i><b>' + esc(c.t) + '</b><span>' + esc(c.l) + '</span></div>'; }).join('') +
      '<div class="hx-te-mark" aria-hidden="true">✳</div></header>';
    var tiles = [];
    tiles.push('<div class="hx-te-tl ph">' + photoDiv(D, 0, '') + '<i>1</i></div>');
    svc.slice(0, 3).forEach(function (s, i) {
      tiles.push('<div class="hx-te-tl"><i>' + (i + 2) + '</i><b>' + esc(clip(s.title, 18)) + '</b><small>' + esc(clip(s.desc || s.bullets[0] || '', 44)) + '</small></div>');
    });
    tiles.push('<div class="hx-te-tl ph">' + photoDiv(D, 1, '') + '<i>5</i></div>');
    tiles.push('<div class="hx-te-tl"><i>6</i><b>' + esc(svc[3] ? clip(svc[3].title, 18) : (D.ui.about)) + '</b><small>' + esc(svc[3] ? clip(svc[3].desc || '', 44) : clip(D.summary || '', 44)) + '</small></div>');
    tiles.push('<div class="hx-te-tl"><i>7</i><b>' + esc(regs(D, 3, ' / ') || D.name) + '</b><small>' + esc(trustV(D, 0, D.ui.about) + (trustL(D, 0) ? ' — ' + trustL(D, 0) : '')) + '</small></div>');
    tiles.push('<a class="hx-te-tl ac" href="' + esc(D.ctaHref) + '"><i>8</i><b>' + esc(clip(D.ctaLabel, 16)) + '</b><small>' + esc(D.phone || D.email || D.ui.contact) + '</small></a>');
    var css = `
.hx-te{background:var(--bg)}
.hx-te-head{display:grid;grid-template-columns:1.15fr 1fr 1fr 1fr 1fr .7fr;gap:18px;padding:22px clamp(18px,2.6vw,40px) 26px;background:#0b0b0b;color:#fff;align-items:start}
.hx-te-brand b{display:block;font-size:19px;font-weight:500;line-height:1.1;letter-spacing:-.01em}
.hx-te-brand small{display:block;font-size:11px;color:#8b8b8b;margin-top:5px}
.hx-te-col i{display:grid;place-items:center;width:34px;height:34px;border:1.4px solid #fff;border-radius:4px;font-style:normal;font-size:15px;margin-bottom:9px}
.hx-te-col b{display:block;font-size:15px;font-weight:500}
.hx-te-col span{display:block;font-size:10.5px;color:#9a9a9a;margin-top:4px;line-height:1.45}
.hx-te-mark{font-size:58px;line-height:.8;text-align:right;color:transparent;-webkit-text-stroke:1.5px #fff;font-weight:800;padding-top:2px}
.hx-te-panel{background:#e4e4e1;padding:26px 0 0}
.hx-te-intro{max-width:720px;margin:0 auto 24px;padding:0 18px;text-align:center;font-size:clamp(12.5px,1.1vw,14.5px);letter-spacing:.07em;line-height:1.9;text-transform:uppercase;color:#222}
.hx-te-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;padding:0 5px}
.hx-te-tl{position:relative;aspect-ratio:1/1.04;border:1px solid #bcbcb7;background:linear-gradient(145deg,#f5f5f3 0%,#ddddda 52%,#c9c9c5 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.85),inset 0 -10px 24px rgba(0,0,0,.06);padding:24px 22px;display:flex;flex-direction:column;justify-content:flex-end;gap:5px;overflow:hidden;min-width:0;transition:transform .3s ease}
.hx-te-tl:hover{transform:translateY(-3px)}
.hx-te-tl::before{content:"";position:absolute;left:50%;top:40%;width:44%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:linear-gradient(145deg,#fbfbfa,#cfcfcb);box-shadow:10px 12px 20px rgba(0,0,0,.13),-6px -6px 14px rgba(255,255,255,.85)}
.hx-te-tl:nth-child(3)::before{border-radius:18px}
.hx-te-tl:nth-child(4)::before{width:52%;aspect-ratio:2.1/1;border-radius:999px}
.hx-te-tl:nth-child(6)::before{border-radius:14px;aspect-ratio:1.4/1;width:48%}
.hx-te-tl:nth-child(7)::before{width:50%;aspect-ratio:1.5/1;border-radius:12px}
.hx-te-tl.ph::before{display:none}
.hx-te-tl i{position:absolute;right:14px;top:12px;font-family:var(--mono);font-style:normal;font-size:12px;color:#555}
.hx-te-tl b{font-size:clamp(16px,1.65vw,23px);font-weight:800;line-height:1.2;letter-spacing:-.02em}
.hx-te-tl small{font-size:11.5px;color:#5c5c5c;line-height:1.45;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.hx-te-tl.ph{padding:0;background:#ccc}
.hx-te-tl.ph img,.hx-te-tl.ph .noimg{width:100%;height:100%;object-fit:cover;filter:var(--img-fx)}
.hx-te-tl.ph::after{content:"";position:absolute;inset:0;pointer-events:none;background:var(--img-scrim);mix-blend-mode:var(--img-blend);z-index:1}
.hx-te-tl i{z-index:2}
.hx-te-tl.ac{background:var(--ac);border-color:var(--ac);color:var(--acfg)}
.hx-te-tl.ac i,.hx-te-tl.ac small{color:inherit;opacity:.82}
.hx-te-foot{padding:34px 16px 60px;text-align:center;background:var(--bg)}
.hx-te-foot h1{font-size:clamp(26px,3.4vw,46px);font-weight:700}
.hx-te-foot h1 em{font-style:normal;color:var(--ac)}
@media(max-width:900px){.hx-te-head{grid-template-columns:repeat(2,1fr)}.hx-te-brand{grid-column:span 2}.hx-te-mark{display:none}}
@media(max-width:620px){.hx-te-grid{grid-template-columns:repeat(2,1fr)}.hx-te-tl{padding:16px 14px}.hx-te-tl b{font-size:15px}.hx-te-tl small{font-size:10.5px}}`;
    return {
      nav: 'none',
      css: css,
      html: '<section class="hx hx-te">' + head + '<div class="hx-te-panel">' +
        (D.sub || D.headline ? '<p class="hx-te-intro" data-rv>' + esc(clip(D.sub || D.headline, 118)) + '</p>' : '') +
        '<div class="hx-te-grid" data-rv>' + tiles.join('') + '</div></div>' +
        '<div class="hx-te-foot"><h1 data-rv>' + hp(D) + '</h1></div></section>'
    };
  };

  /* =====================================================================
   * 18. Nothing — 옐로 공지 바 · 매크로 클로즈업 · 클래식 세리프
   * ===================================================================== */
  S.heroes.macro = function (D, T) {
    var has = hasImg(D);
    var css = `
.hx-noth{position:relative;height:calc(100svh - 106px);min-height:560px;overflow:hidden;color:#fff;background:#111}
.hx-noth .ph{position:absolute;inset:-8%;background-size:cover;background-position:center;filter:var(--img-fx);transform:scale(1.08);animation:hx-zm 22s ease-in-out infinite alternate;background-color:#15161a}
.hx-noth .ph.noimg{background:radial-gradient(70% 70% at 50% 40%,#3a3d43,#111 80%)}
@keyframes hx-zm{to{transform:scale(1.19) translate(-1.6%,-1.2%)}}
.hx-noth::after{content:"";position:absolute;inset:0;background:var(--img-scrim);mix-blend-mode:var(--img-blend)}
.hx-noth-in{position:absolute;left:clamp(20px,3.4vw,48px);bottom:52px;z-index:2;max-width:780px}
.hx-noth-ey{font-family:var(--mono);font-size:11px;letter-spacing:.22em;text-transform:uppercase;opacity:.86}
.hx-noth h1{font-family:var(--head);font-size:clamp(32px,4.3vw,60px);font-weight:400;margin-top:14px;line-height:1.16;letter-spacing:-.015em;text-shadow:0 2px 30px rgba(0,0,0,.45)}
.hx-noth .hx-s{margin-top:14px;max-width:520px;font-size:14.5px;line-height:1.65;color:rgba(255,255,255,.86)}
.hx-noth .btn{margin-top:24px;background:#fff;color:#111;border-radius:2px;font-family:var(--mono);font-size:12px;padding:12px 20px;letter-spacing:.08em;text-transform:uppercase}
.hx-noth .btn.ghost{background:transparent;color:#fff}
.hx-noth-ctrl{position:absolute;right:clamp(20px,3vw,40px);bottom:76px;z-index:2;display:flex;gap:8px;align-items:center;font-family:var(--mono);font-size:11px;letter-spacing:.14em;opacity:.86}
.hx-noth-ctrl i{display:grid;place-items:center;width:34px;height:34px;border:1px solid rgba(255,255,255,.6);border-radius:50%;font-style:normal;font-size:14px}
.hx-noth-num{margin-right:8px}
@media(max-width:760px){.hx-noth{height:72svh;min-height:460px}.hx-noth-in{bottom:34px}.hx-noth-ctrl{bottom:26px}}`;
    return {
      nav: { k: 'solid', ann: 'yellow' },
      css: '.nav.solid{background:#f4f4f4;color:#111;border-bottom:0}\n.nav.solid .brand .mk{background:#111;color:#fff;border-radius:50%}\n.nav.solid .brand{font-weight:700}\n.nav.solid .nav-cta{background:#111;color:#fff;border-radius:999px}\n' + css,
      html: '<section class="hx hx-noth"><div class="ph' + (has ? '" style="background-image:url(' + esc(D.heroPhoto) + ')' : ' noimg"') + '" aria-hidden="true"></div>' +
        '<div class="hx-noth-in"><div class="hx-noth-ey" data-rv>' + esc((trustL(D, 0) || D.ui.about) + ' — ' + (trustV(D, 0, D.name))) + '</div>' +
        '<h1 data-rv style="--i:1">' + hp(D) + '</h1>' +
        (D.sub ? '<p class="hx-s" data-rv style="--i:1">' + esc(clip(D.sub, 96)) + '</p>' : '') +
        '<div data-rv style="--i:2">' + ctaBtn(D) + '</div></div>' +
        '<div class="hx-noth-ctrl" data-rv><span class="hx-noth-num">01 / ' + ('0' + Math.max(2, Math.min(9, D.works.length || 4))) + '</span><i>‹</i><i>›</i></div></section>'
    };
  };

  /* =====================================================================
   * 19. Playdate — 팝 컬러 포켓 게임기 · 스티커 · 회색 캔버스
   * ===================================================================== */
  S.heroes.pop = function (D, T) {
    var trust = D.trust.slice(0, 3).map(function (t) { return '<span><b>' + esc(t.value) + '</b>' + esc(t.label) + '</span>'; }).join('');
    var bubble = clip(D.short || D.name, 9);
    var css = `
.hx-pop{background:linear-gradient(180deg,#9b9da0 0%,#85878a 58%,#7a7c7f 100%);padding:56px 0 66px;text-align:center;overflow:hidden;position:relative}
.hx-pop-stage{position:relative;display:flex;justify-content:center;padding-top:14px}
.hx-pop-sticker{position:absolute;z-index:3;left:calc(50% - min(470px,76vw)/2 - 14px);top:-10px;transform:rotate(-9deg);background:#111;color:#fff;padding:10px 14px;box-shadow:5px 5px 0 rgba(0,0,0,.42);display:flex;flex-direction:column;text-align:left;line-height:.98;max-width:236px}
.hx-pop-sticker b{color:#ffc800;font-size:19px;font-weight:900;letter-spacing:-.02em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hx-pop-sticker span{color:#fff;font-size:12.5px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hx-pop-sticker em{color:#ffc800;font-style:normal;font-size:22px;font-weight:900;letter-spacing:-.02em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hx-pop-dev{position:relative;width:min(470px,76vw);aspect-ratio:1.2/1;border-radius:22px;background:linear-gradient(160deg,#ffd41c,#ffc400 58%,#efb200);box-shadow:inset 0 -8px 0 rgba(0,0,0,.1),inset 0 2px 0 rgba(255,255,255,.4),0 36px 60px -26px rgba(0,0,0,.55);transform:rotate(-2deg)}
.hx-pop-scr{position:absolute;left:5.5%;top:7.5%;width:63%;height:52%;background:#242424;border-radius:12px;border:5px solid #1b1b1b;display:grid;place-items:center}
.hx-pop-bub{position:relative;background:#d9d9d9;color:#333;font-weight:800;font-size:clamp(20px,3vw,34px);padding:7px 16px 8px;border-radius:12px;letter-spacing:-.02em;max-width:88%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hx-pop-bub::after{content:"";position:absolute;left:26px;bottom:-9px;border:9px solid transparent;border-top-color:#d9d9d9;border-bottom:0}
.hx-pop-dpad{position:absolute;left:16%;bottom:12%;width:84px;height:84px}
.hx-pop-dpad i{position:absolute;background:#f1b400;border-radius:9px;box-shadow:inset 0 2px 0 rgba(255,255,255,.4),0 3px 0 rgba(0,0,0,.18)}
.hx-pop-dpad i:first-child{left:50%;top:0;width:28px;height:84px;transform:translateX(-50%)}
.hx-pop-dpad i:last-child{top:50%;left:0;width:84px;height:28px;transform:translateY(-50%)}
.hx-pop-ab{position:absolute;right:24%;bottom:14%;display:flex;gap:12px}
.hx-pop-ab span{width:42px;height:42px;border-radius:50%;background:#f1b400;box-shadow:inset 0 2px 0 rgba(255,255,255,.45),0 3px 0 rgba(0,0,0,.18);display:grid;place-items:center;color:#b08400;font-weight:800;font-size:16px}
.hx-pop-spk{position:absolute;right:6.5%;top:12%;width:24px;height:66px;background-image:radial-gradient(#2c2c2c 1.6px,transparent 1.8px);background-size:7px 7px}
.hx-pop-crank{position:absolute;right:-30px;top:34%;width:30px;height:112px;border-radius:8px;background:linear-gradient(90deg,#ededed,#9c9c9c);box-shadow:0 3px 0 rgba(0,0,0,.2)}
.hx-pop-crank::after{content:"";position:absolute;right:-12px;top:12px;width:20px;height:20px;border-radius:50%;background:#f1b400;border:2px solid #d59e00}
.hx-pop-screw{position:absolute;width:14px;height:14px;border-radius:50%;background:#d9a200;box-shadow:inset 0 1px 2px rgba(0,0,0,.55)}
.hx-pop-screw.tl{left:10px;top:10px}.hx-pop-screw.tr{right:10px;top:10px}.hx-pop-screw.bl{left:10px;bottom:10px}.hx-pop-screw.br{right:10px;bottom:10px}
.hx-pop-ft{margin-top:36px}
.hx-pop h1{font-size:clamp(27px,3.6vw,46px);font-weight:800;color:#fff;line-height:1.14;letter-spacing:-.035em;max-width:880px;margin:0 auto;text-shadow:0 2px 18px rgba(0,0,0,.22)}
.hx-pop h1 em{font-style:normal}
.hx-pop .hx-s{color:rgba(255,255,255,.9);margin:12px auto 0;max-width:620px;font-size:15px;line-height:1.6}
.hx-pop .btns{justify-content:center;margin-top:22px}
.hx-pop .btn{background:#111;color:#fff;border-radius:999px;padding:13px 24px;font-size:14.5px}
.hx-pop .btn.ghost{background:rgba(255,255,255,.14);color:#fff;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.8)}
.hx-pop-trust{display:flex;justify-content:center;flex-wrap:wrap;gap:10px 26px;margin-top:24px;color:rgba(255,255,255,.9);font-size:12.5px}
.hx-pop-trust b{color:#fff;font-weight:800;font-size:15px;margin-right:5px}
@media(max-width:760px){.hx-pop{padding-top:44px}.hx-pop-sticker{left:2%;top:-6px;padding:7px 10px;max-width:180px}.hx-pop-sticker b{font-size:15px}.hx-pop-sticker em{font-size:18px}.hx-pop-crank{right:-22px;width:22px;height:84px}.hx-pop-ab{right:20%}.hx-pop-ab span{width:34px;height:34px;font-size:13px}.hx-pop-dpad{width:66px;height:66px}.hx-pop-dpad i:first-child{width:22px;height:66px}.hx-pop-dpad i:last-child{width:66px;height:22px}}`;
    return {
      nav: 'ov',
      css: css,
      html: '<section class="hx hx-pop"><div class="hx-pop-stage">' +
        '<div class="hx-pop-sticker" data-rv><b>' + esc(clip(trustV(D, 0, D.headline || D.name), 16)) + '</b><span>' + esc(clip(trustL(D, 0, D.ui.about), 18)) + '</span><em>' + esc(clip(D.phone || D.ctaLabel, 14)) + '</em><span>' + esc(clip(regs(D, 2) || D.short || D.name, 18)) + '</span></div>' +
        '<div class="hx-pop-dev" data-rv style="--i:1"><div class="hx-pop-scr"><div class="hx-pop-bub">' + esc(bubble) + '.</div></div>' +
        '<div class="hx-pop-dpad" aria-hidden="true"><i></i><i></i></div>' +
        '<div class="hx-pop-ab" aria-hidden="true"><span>A</span><span>B</span></div>' +
        '<div class="hx-pop-spk" aria-hidden="true"></div><div class="hx-pop-crank" aria-hidden="true"></div>' +
        '<i class="hx-pop-screw tl"></i><i class="hx-pop-screw tr"></i><i class="hx-pop-screw bl"></i><i class="hx-pop-screw br"></i></div></div>' +
        '<div class="wrap hx-pop-ft"><h1 data-rv style="--i:1">' + hp(D) + '</h1>' +
        (D.sub ? '<p class="hx-s" data-rv style="--i:1">' + esc(clip(D.sub, 96)) + '</p>' : '') +
        '<div class="btns" data-rv style="--i:2">' + ctaBtn(D) + ghostBtn(D, '#services', D.ui.services) + '</div>' +
        (trust ? '<div class="hx-pop-trust" data-rv style="--i:2">' + trust + '</div>' : '') + '</div></section>'
    };
  };

  /* =====================================================================
   * 20. Polestar — 블랙 공지 바 · 화이트 헤더 · 프리미엄 풀블리드 · 절제
   * ===================================================================== */
  S.heroes.premium = function (D, T) {
    var has = hasImg(D);
    var specs = D.trust.slice(0, 3).map(function (t) { return '<div><small>' + esc(t.label) + '</small><b>' + esc(t.value) + '</b></div>'; }).join('');
    var css = `
.hx-pol{position:relative;height:calc(100svh - 96px);min-height:580px;color:#fff;overflow:hidden;background:linear-gradient(160deg,#1c1f24,#0c0d0f)}
.hx-pol .hx-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.hx-pol::before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.34) 0%,transparent 26%,transparent 60%,rgba(0,0,0,.5) 100%),linear-gradient(90deg,rgba(0,0,0,.46) 0%,rgba(0,0,0,.1) 46%,transparent 68%);z-index:1}
.hx-pol-tx{position:absolute;left:clamp(22px,4.4vw,60px);top:clamp(36px,7vh,78px);z-index:2;max-width:560px}
.hx-pol-tx h1{font-size:clamp(21px,2.5vw,33px);font-weight:400;letter-spacing:-.01em;line-height:1.32;text-shadow:0 1px 12px rgba(0,0,0,.45)}
.hx-pol-tx .hx-s{font-size:14px;opacity:.88;margin-top:10px;max-width:470px;line-height:1.65;text-shadow:0 1px 10px rgba(0,0,0,.45)}
.hx-pol-ey{display:block;font-size:11px;letter-spacing:.18em;text-transform:uppercase;opacity:.78;margin-bottom:10px}
.hx-pol .btns{margin-top:22px;gap:6px}
.hx-pol .btn{background:transparent;color:#fff;box-shadow:inset 0 0 0 1px rgba(255,255,255,.78);font-weight:400;font-size:12.5px;padding:11px 18px;border-radius:0}
.hx-pol .btn:hover{background:#fff;color:#111}
.hx-pol-play{position:absolute;right:clamp(20px,2.6vw,36px);bottom:78px;z-index:2;width:32px;height:32px;border-radius:50%;border:1.2px solid rgba(255,255,255,.8);display:grid;place-items:center;font-size:10px;color:#fff}
.hx-pol-specs{position:absolute;left:clamp(22px,4.4vw,60px);bottom:26px;z-index:2;display:flex;gap:34px;flex-wrap:wrap}
.hx-pol-specs small{display:block;font-size:10.5px;letter-spacing:.12em;text-transform:uppercase;opacity:.68}
.hx-pol-specs b{display:block;font-size:15px;font-weight:500;margin-top:3px}
@media(max-width:760px){.hx-pol{height:74svh;min-height:480px}.hx-pol-tx{top:28px}.hx-pol-specs{gap:18px;bottom:18px}.hx-pol-specs b{font-size:13px}.hx-pol-play{bottom:18px}}`;
    return {
      nav: { k: 'solid', ann: 'black' },
      css: '.nav.solid{background:#fff;color:#111;border-bottom:1px solid #e7e7e7;padding:16px 28px}\n.nav.solid .brand{font-weight:500;letter-spacing:.01em;font-size:20px}\n.nav.solid .brand .mk{display:none}\n.nav.solid .nav-l{font-size:12.5px;gap:22px;margin-left:auto;margin-right:16px}\n.nav.solid .nav-cta{background:#111;color:#fff;border-radius:0;font-size:12px;font-weight:500;padding:8px 14px}\n' + css,
      html: '<section class="hx hx-pol">' + (has ? '<img class="gd hx-bg" src="' + esc(D.heroPhoto) + '" alt="' + esc(D.name) + '">' : '') +
        '<div class="hx-pol-tx"><span class="hx-pol-ey" data-rv>' + esc(trustV(D, 0, regs(D, 2)) + (trustL(D, 0) ? ' · ' + trustL(D, 0) : '')) + '</span>' +
        '<h1 data-rv style="--i:1">' + esc(D.headline || D.name) + '</h1>' +
        (D.sub ? '<p class="hx-s" data-rv style="--i:1">' + esc(clip(D.sub, 86)) + '</p>' : '') +
        '<div class="btns" data-rv style="--i:2"><a class="btn" href="' + esc(D.ctaHref) + '">' + esc(clip(D.ctaLabel, 16)) + ' →</a>' + ghostBtn(D, '#services', D.ui.services + ' →') + '</div></div>' +
        '<span class="hx-pol-play" aria-hidden="true">❚❚</span>' +
        (specs ? '<div class="hx-pol-specs" data-rv style="--i:2">' + specs + '</div>' : '') + '</section>'
    };
  };

  /* =====================================================================
   * 21. Bruno Simon — 보랏빛 등각 그리드 · 네온 링 · 3D 씬
   * ===================================================================== */
  S.heroes.neon = function (D, T) {
    var xuri = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48'%3E%3Cpath d='M17 17L31 31M31 17L17 31' stroke='%235867ff' stroke-width='3.4' stroke-linecap='round'/%3E%3C/svg%3E\")";
    var css = `
.hx-neon{position:relative;height:100svh;min-height:620px;overflow:hidden;color:#fff;display:flex;align-items:flex-end;background:linear-gradient(180deg,#141243 0%,#1e1150 38%,#34105c 64%,#26093f 100%)}
.hx-neon-sky{position:absolute;inset:0;background:radial-gradient(56% 40% at 50% 42%,rgba(150,80,255,.3),transparent 72%)}
.hx-neon-horizon{position:absolute;left:0;right:0;top:31%;height:36%;background:linear-gradient(180deg,transparent,rgba(120,60,220,.2) 40%,transparent);pointer-events:none}
.hx-neon-plane{position:absolute;left:-40%;right:-40%;top:32%;height:130%;transform:perspective(720px) rotateX(66deg);transform-origin:50% 0;background-image:${xuri},linear-gradient(rgba(80,92,255,.3) 1px,transparent 1px),linear-gradient(90deg,rgba(80,92,255,.3) 1px,transparent 1px);background-size:52px 52px,262px 262px,262px 262px;background-position:center top;opacity:.9;-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 24%,#000 78%,transparent 100%);mask-image:linear-gradient(180deg,transparent 0,#000 24%,#000 78%,transparent 100%)}
.hx-neon-ring{position:absolute;left:50%;top:46%;width:min(52vw,540px);height:min(52vw,540px);border-radius:50%;border:5px solid #f6eeff;box-shadow:0 0 24px #d0a6ff,0 0 80px #9a5bff,inset 0 0 30px #b06bff;animation:hx-ring 16s linear infinite}
.hx-neon-ring::after{content:"";position:absolute;left:6%;top:60%;width:28px;height:28px;background:#1b1246;border:2px solid #c9a8ff;transform:translateZ(6px);box-shadow:0 0 14px #9a5bff}
@keyframes hx-ring{from{transform:translate(-50%,-50%) rotateX(66deg) rotateZ(0)}to{transform:translate(-50%,-50%) rotateX(66deg) rotateZ(360deg)}}
.hx-neon-tx{position:absolute;left:clamp(20px,4vw,56px);bottom:46px;z-index:3;max-width:600px;text-shadow:0 2px 24px rgba(10,4,30,.7)}
.hx-neon-tag{font-family:var(--mono);font-size:11px;letter-spacing:.2em;text-transform:uppercase;opacity:.82}
.hx-neon h1{font-size:clamp(32px,4.6vw,64px);font-weight:800;line-height:1.06;margin-top:10px;text-shadow:0 0 34px rgba(180,120,255,.55)}
.hx-neon h1 em{font-style:normal;color:#d9b8ff}
.hx-neon .hx-s{color:#d6ccf4;margin-top:14px;font-size:clamp(14.5px,1.35vw,17.5px);max-width:520px;line-height:1.6}
.hx-neon .btns{margin-top:20px}
.hx-neon .btn{background:#fff;color:#1a1040;border-radius:999px;padding:12px 22px;font-size:14px}
.hx-neon .btn.ghost{background:rgba(20,10,50,.4);color:#fff;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.7)}
.hx-neon-hint{position:absolute;right:clamp(20px,3vw,40px);bottom:82px;z-index:3;display:flex;align-items:center;gap:10px;font-family:var(--mono);font-size:11px;letter-spacing:.16em;text-transform:uppercase;opacity:.8}
.hx-neon-hint i{width:34px;height:1px;background:currentColor}
@media(max-width:760px){.hx-neon-ring{width:78vw;height:78vw;top:40%}.hx-neon-plane{left:-120%;right:-120%}.hx-neon-hint{display:none}.hx-neon-tx{bottom:30px}}`;
    return {
      nav: 'none',
      css: css,
      html: '<section class="hx hx-neon"><div class="hx-neon-sky" aria-hidden="true"></div><div class="hx-neon-horizon" aria-hidden="true"></div><div class="hx-neon-plane" aria-hidden="true"></div><div class="hx-neon-ring" aria-hidden="true"></div>' +
        '<div class="hx-neon-tx"><span class="hx-neon-tag" data-rv>' + esc(D.ui.about) + ' — ' + esc(D.short || D.name) + '</span>' +
        '<h1 data-rv style="--i:1">' + hp(D) + '</h1>' +
        (D.sub ? '<p class="hx-s" data-rv style="--i:1">' + esc(clip(D.sub, 96)) + '</p>' : '') +
        '<div class="btns" data-rv style="--i:2">' + ctaBtn(D) + ghostBtn(D, '#services', D.ui.services) + '</div></div>' +
        '<div class="hx-neon-hint" data-rv><span>DRAG</span><i></i><span>EXPLORE</span></div></section>'
    };
  };

  /* =====================================================================
   * 22. Pentagram — 초대형 잘린 타이포 · 괄호 문장 드롭다운 · 페이지 점
   * ===================================================================== */
  S.heroes.cut = function (D, T) {
    var reg = D.regions[0] || D.ui.about;
    var svc = D.services[0] ? D.services[0].title : D.ui.services;
    var rot = D.services.length > 1 ? D.services.map(function (s) { return s.title; }) : [svc, D.ui.services, reg];
    var rot2 = D.regions.length > 1 ? D.regions : [reg, D.ui.about, D.name];
    var safe = function (o) { return JSON.stringify(o).replace(/</g, '\\u003c'); };
    var js = "(function(){var a=" + safe(rot) + ",b=" + safe(rot2) + ",i=0,x=document.getElementById('hx-p1'),y=document.getElementById('hx-p2');if(!x||!y)return;setInterval(function(){i++;x.style.opacity=0;y.style.opacity=0;setTimeout(function(){x.textContent=a[i%a.length];y.textContent=b[i%b.length];x.style.opacity=1;y.style.opacity=1;},320);},2600);})();";
    var dots = ''; for (var k = 0; k < 12; k++) dots += '<i' + (k === 3 ? ' class="on"' : '') + '></i>';
    var css = `
.hx-pent{background:var(--bg);padding:16px 0 58px;overflow:hidden}
.hx-pent-panel{position:relative;margin:6px clamp(12px,4.7vw,60px) 0;height:min(78vh,680px);min-height:460px;background:var(--ac);overflow:hidden;color:#a9ccff}
.hx-pent-giant{position:absolute;left:-1.6%;top:50%;transform:translateY(-50%);font-size:clamp(140px,30vw,460px);font-weight:900;font-style:italic;letter-spacing:-.06em;line-height:.8;color:#9fc7ff;white-space:nowrap;margin:0}
.hx-pent-pill{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:inline-flex;align-items:center;gap:6px;background:#e6f0ff;color:#0f22d6;padding:8px 12px;border-radius:4px;font-size:clamp(11.5px,1.05vw,14.5px);font-weight:600;white-space:nowrap;box-shadow:0 14px 34px -10px rgba(0,0,0,.4);max-width:92%;z-index:2}
.hx-pent-pill b{background:#f8fbff;padding:2px 8px;border-radius:3px;font-weight:700;transition:opacity .3s;max-width:180px;overflow:hidden;text-overflow:ellipsis}
.hx-pent-pill i{font-style:normal;margin-left:2px;font-size:.85em}
.hx-pent-cap{position:absolute;left:22px;bottom:18px;z-index:2;max-width:60%}
.hx-pent-cap b{display:block;font-size:12px;font-weight:700;color:#e9f1ff}
.hx-pent-cap span{display:block;font-size:11.5px;line-height:1.5;color:#c7dbff;margin-top:2px}
.hx-pent-dots{position:absolute;right:24px;bottom:20px;display:flex;gap:6px;z-index:2}
.hx-pent-dots i{width:10px;height:10px;border-radius:50%;background:rgba(255,255,255,.4)}
.hx-pent-dots i.on{background:#fff}
.hx-pent-foot{display:flex;justify-content:space-between;align-items:flex-end;gap:20px;flex-wrap:wrap;margin-top:22px}
.hx-pent-foot p{color:var(--mut);font-size:14.5px;max-width:660px;line-height:1.6}
.hx-pent-foot .btns{margin-top:0}
.hx-pent-foot .btn{border-radius:999px;padding:12px 22px;font-size:14px}
@media(max-width:760px){.hx-pent-panel{height:62vh;min-height:400px}.hx-pent-giant{font-size:40vw}.hx-pent-cap{max-width:78%}.hx-pent-pill{font-size:10.5px;padding:6px 8px;gap:4px}.hx-pent-pill b{padding:1px 5px;max-width:96px}}`;
    return {
      nav: 'minimal',
      css: '.nav.minimal{background:var(--bg);border-bottom:0;padding:16px clamp(16px,4.7vw,60px) 10px}\n.nav.minimal .brand{font-family:Georgia,\'Times New Roman\',serif;font-weight:700;font-size:19px;letter-spacing:-.01em}\n.nav.minimal .brand .mk{display:none}\n.nav.minimal .nav-l{font-size:12.5px;gap:22px}\n.nav.minimal .nav-cta{background:var(--fg);color:var(--bg);border-radius:0;font-size:12px;padding:8px 14px}\n' + css,
      html: '<section class="hx hx-pent"><div class="hx-pent-panel" data-rv><h1 class="hx-pent-giant">' + esc(D.short || D.name) + '</h1>' +
        '<div class="hx-pent-pill">We design <b id="hx-p1">' + esc(clip(svc, 18)) + '</b> for <b id="hx-p2">' + esc(clip(reg, 12)) + '</b><i>▾</i></div>' +
        '<div class="hx-pent-cap"><b>' + esc(D.name) + '</b><span>' + esc(clip(D.headline || D.summary || D.sub, 96)) + '</span></div>' +
        '<div class="hx-pent-dots" aria-hidden="true">' + dots + '</div></div>' +
        '<div class="wrap hx-pent-foot"><p data-rv>' + esc(clip(D.sub || D.summary, 130)) + '</p><div class="btns" data-rv style="--i:1">' + ctaBtn(D) + ghostBtn(D, '#works', D.ui.works) + '</div></div></section>',
      js: js
    };
  };

  /* =====================================================================
   * 23. Poolsuite — 레트로 데스크톱 · Mac OS 창 1개 + 하단 독
   * ===================================================================== */
  S.heroes.retro = function (D, T) {
    var has = hasImg(D);
    var hs = [6, 13, 18, 9, 15, 7, 16, 10, 12, 5, 14, 8, 11, 6, 13, 9, 17, 7];
    var wave = hs.map(function (h) { return '<i style="height:' + h + 'px"></i>'; }).join('');
    var dock = [
      ['▶', D.ui.services], ['▤', D.ui.about], ['◉', D.ui.works], ['✦', D.ui.process],
      ['✉', D.ui.contact], ['◫', D.ui.faq], ['⌂', D.regions[0] || D.ui.about], ['♫', clip(trustV(D, 0, D.name), 7)]
    ].map(function (d, i) {
      return '<a href="#' + ['services', 'about', 'works', 'process', 'contact', 'faq', 'about', 'contact'][i] + '"><i>' + d[0] + '</i>' + esc(clip(d[1], 8)) + '</a>';
    }).join('');
    var css = `
.hx-pool{position:relative;min-height:100svh;background:linear-gradient(180deg,#fae2e8 0%,#f5d2dc 62%,#efc4d1 100%);overflow:hidden;padding:56px 16px 76px;display:flex;flex-direction:column;align-items:center}
.hx-pool-menu{position:absolute;left:12px;top:10px;display:flex;gap:6px;font-family:var(--mono);font-size:10.5px;z-index:4;flex-wrap:wrap}
.hx-pool-mb{display:inline-flex;align-items:center;gap:6px;background:#f7f7f7;border:1px solid #111;padding:4px 9px;color:#111;letter-spacing:.03em;text-transform:uppercase}
.hx-pool-mb i{font-style:normal;background:#111;color:#fff;width:15px;height:15px;display:grid;place-items:center;font-size:9px}
.hx-pool-clock{position:absolute;right:12px;top:10px;display:flex;gap:6px;font-family:var(--mono);font-size:10.5px;z-index:4}
.hx-pool-clock span{background:#f7f7f7;border:1px solid #111;padding:4px 9px;color:#111}
.hx-pool-clock i{width:22px;height:22px;border-radius:50%;border:1px solid #111;background:#fff;display:grid;place-items:center;font-style:normal;font-size:10px}
.hx-pool-win{width:min(440px,90vw);background:#ececec;border:2px solid #111;border-radius:4px 4px 2px 2px;box-shadow:4px 4px 0 rgba(0,0,0,.75);overflow:hidden;margin:6px auto 0;animation:hx-fl 9s ease-in-out infinite}
.hx-pool-title{display:flex;align-items:center;gap:6px;padding:4px 6px;border-bottom:2px solid #111;background:repeating-linear-gradient(0deg,#f5f5f5 0 2px,#dedede 2px 4px);font-family:var(--mono);font-size:10.5px;color:#111}
.hx-pool-title i{width:14px;height:14px;border:1.5px solid #111;background:#fff;flex:none}
.hx-pool-title span{margin-left:6px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hx-pool-title b{margin-left:auto;margin-right:4px;font-family:var(--font);font-weight:800;letter-spacing:.02em;white-space:nowrap}
.hx-pool-screen{position:relative;width:100%;aspect-ratio:4/3.15;background:#333;overflow:hidden;border-bottom:2px solid #111}
.hx-pool-screen img,.hx-pool-screen .noimg{width:100%;height:100%;object-fit:cover;filter:var(--img-fx)}
.hx-pool-screen::after{content:"";position:absolute;inset:0;pointer-events:none;background:var(--img-scrim);mix-blend-mode:var(--img-blend);z-index:1}
.hx-pool-wm{z-index:2}
.hx-pool-wm{position:absolute;left:10px;top:8px;color:#fff;font-weight:800;font-size:13px;letter-spacing:.08em;text-shadow:0 1px 6px rgba(0,0,0,.65);text-transform:uppercase}
.hx-pool-info{padding:8px 10px 6px;background:#f1f1f1;color:#111}
.hx-pool-h1{font-size:13.5px;font-weight:800;line-height:1.32;letter-spacing:-.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hx-pool-info small{display:block;font-size:10.5px;color:#444;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hx-pool-ctl{display:flex;align-items:center;gap:4px;margin-top:8px;border-top:1px solid #c6c6c6;padding-top:6px}
.hx-pool-wave{flex:1;height:18px;display:flex;align-items:flex-end;gap:2px;overflow:hidden}
.hx-pool-wave i{flex:1;max-width:7px;background:#333;opacity:.72}
.hx-pool-btn{width:25px;height:21px;border:1.5px solid #111;background:#e3e3e3;display:grid;place-items:center;font-size:9px;color:#111;flex:none}
.hx-pool-btn.on{background:#8fd8ea}
.hx-pool-status{display:flex;align-items:center;gap:8px;padding:5px 10px;border-top:1.5px solid #111;background:#f1f1f1;font-family:var(--mono);font-size:9.5px;color:#111}
.hx-pool-status b{margin-left:auto;border:1px solid #111;background:#fff;padding:1px 8px;min-width:44px;text-align:right;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hx-pool-dock{display:flex;background:#ececec;border:1.5px solid #111;border-radius:3px;margin-top:32px;box-shadow:3px 3px 0 rgba(0,0,0,.55);max-width:94vw;animation:hx-fl 9s ease-in-out infinite;animation-delay:-4s}
.hx-pool-dock a{display:flex;flex-direction:column;align-items:center;gap:5px;padding:9px 11px;font-size:8.5px;color:#111;border-left:1px solid #111;min-width:0;white-space:nowrap}
.hx-pool-dock a:first-child{border-left:0}
.hx-pool-dock a i{width:26px;height:26px;border:1.5px solid #111;border-radius:4px;background:#fff;display:grid;place-items:center;font-style:normal;font-size:12px}
.hx-pool-cta{margin-top:30px;text-align:center;max-width:580px}
.hx-pool-cta p{font-size:14px;color:#4a2a33;line-height:1.6}
.hx-pool-cta .btns{justify-content:center;margin-top:14px}
.hx-pool-cta .btn{background:#111;color:#fff;border:2px solid #111;border-radius:3px;box-shadow:3px 3px 0 rgba(0,0,0,.35);font-family:var(--mono);font-size:11.5px;padding:10px 16px;text-transform:uppercase;letter-spacing:.04em}
.hx-pool-cta .btn.ghost{background:#f6f6f6;color:#111}
@media(max-width:640px){.hx-pool{padding:68px 8px 54px}.hx-pool-dock{flex-wrap:wrap;justify-content:center}.hx-pool-dock a:nth-child(n+5){border-top:1px solid #111}.hx-pool-menu{left:6px;top:6px}.hx-pool-clock{right:6px;top:6px}.hx-pool-clock span:first-child{display:none}.hx-pool-dock a{padding:7px 8px}}`;
    return {
      nav: 'none',
      css: css,
      html: '<section class="hx hx-pool"><div class="hx-pool-menu"><a class="hx-pool-mb" href="#about"><i>✕</i>' + esc(clip(D.ui.about, 10)) + ' / ' + esc(clip(D.ctaLabel, 10)) + '</a><a class="hx-pool-mb" href="' + esc(D.ctaHref) + '">' + esc(D.phone || D.email || D.ui.contact) + '</a></div>' +
        '<div class="hx-pool-clock"><span id="pt-date">—</span><span id="pt-clock">--:--</span><i>◉</i></div>' +
        '<div class="hx-pool-win" data-drag data-rv><div class="hx-pool-title"><i></i><i></i><span>' + esc(D.name) + '</span><b>' + esc(D.short || D.name) + '</b></div>' +
        '<div class="hx-pool-screen">' + photoDiv(D, 0, '') + '<span class="hx-pool-wm">' + esc(D.short || D.name) + '</span></div>' +
        '<div class="hx-pool-info"><h1 class="hx-pool-h1">' + esc(clip(D.headline || D.name, 46)) + '</h1><small>' + esc(clip(D.sub || D.summary, 52)) + '</small>' +
        '<div class="hx-pool-ctl"><span class="hx-pool-wave" aria-hidden="true">' + wave + '</span><span class="hx-pool-btn on">▶</span><span class="hx-pool-btn">■</span><span class="hx-pool-btn">⏭</span><span class="hx-pool-btn">♫</span></div></div>' +
        '<div class="hx-pool-status"><span>Channel ' + esc(clip(D.name, 16)) + ' ON AIR</span><span>Shift ▾</span><b>' + esc(clip(D.phone || trustV(D, 0, '00'), 12)) + '</b></div></div>' +
        '<div class="hx-pool-dock" data-rv style="--i:1">' + dock + '</div>' +
        '<div class="hx-pool-cta" data-rv style="--i:2"><p>' + esc(clip(D.summary || D.sub, 120)) + '</p><div class="btns">' + ctaBtn(D) + ghostBtn(D, '#works', D.ui.works) + '</div></div></section>'
    };
  };

  /* =====================================================================
   * 24. Obys Agency — 스위스 그리드 · 거대 워드마크 · 아카이브 리스트 · 중앙 사진 열
   * ===================================================================== */
  S.heroes.swiss = function (D, T) {
    var items = [];
    D.services.forEach(function (s) { items.push({ t: s.title, role: (D.regions[0] || D.ui.services) }); });
    D.regions.forEach(function (r) { items.push({ t: r, role: D.ui.about }); });
    if (!items.length) items.push({ t: D.name, role: D.ui.about });
    items = items.slice(0, 10);
    var list = items.map(function (it, i) {
      return '<li class="' + (i === 0 ? 'on' : '') + '" data-role="' + esc(it.role) + '">' + esc(it.t) + '</li>';
    }).join('');
    var cats = JSON.stringify(items.map(function (x) { return x.t; })).replace(/</g, '\\u003c');
    var roles = JSON.stringify(items.map(function (x) { return x.role; })).replace(/</g, '\\u003c');
    var js = "(function(){var a=" + cats + ",b=" + roles + ",els=[].slice.call(document.querySelectorAll('.hx-obys-list li')),c=document.querySelector('.hx-obys-cat'),r=document.querySelector('.hx-obys-role'),n=document.querySelector('.hx-obys-num'),i=0;if(!els.length)return;function go(){i=(i+1)%els.length;els.forEach(function(e,k){e.classList.toggle('on',k===i)});if(c)c.textContent=a[i];if(r)r.textContent=b[i];if(n)n.textContent=('0'+(i+1)).slice(-2);}els.forEach(function(e,k){e.addEventListener('click',function(){i=(k-1+els.length)%els.length;go();})});setInterval(go,2800);function clk(){var z=document.getElementById('ob-clock');if(!z)return;var d=new Date(Date.now()+(9*60+60)*60000);z.textContent=String(d.getUTCHours()).padStart(2,'0')+':'+String(d.getUTCMinutes()).padStart(2,'0');}clk();setInterval(clk,20000);})();";
    var css = `
.hx-obys{background:var(--bg);padding:6px 0 0;overflow:hidden}
.hx-obys-top{display:flex;justify-content:space-between;align-items:flex-start;gap:20px;padding-top:4px}
.hx-obys-wm{font-size:clamp(64px,11.5vw,182px);font-weight:600;letter-spacing:-.065em;line-height:.78;margin-left:-.03em}
.hx-obys-wm sup{font-size:.15em;vertical-align:top;margin-left:.05em}
.hx-obys-nav{display:flex;gap:26px;font-size:12.5px;padding-top:10px;white-space:nowrap}
.hx-obys-nav a:hover{text-decoration:underline}
.hx-obys-grid{display:grid;grid-template-columns:1fr .92fr 1fr;gap:clamp(16px,2.8vw,36px);margin-top:30px;align-items:start}
.hx-obys-list{min-width:0}
.hx-obys-list ul{display:grid;gap:0}
.hx-obys-list li{font-size:12.5px;color:#b5b5b5;line-height:1.8;cursor:pointer;transition:color .25s,font-size .25s;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hx-obys-list li.on{color:var(--fg);font-size:16px;font-weight:600;line-height:1.5}
.hx-obys-meta{display:flex;justify-content:space-between;gap:12px;margin-top:30px;font-size:12.5px;padding-right:8%}
.hx-obys-cat{font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hx-obys-role{color:var(--mut);white-space:nowrap}
.hx-obys-col{position:relative;display:flex;flex-direction:column;align-items:center;gap:12px;padding-top:2px}
.hx-obys-phwrap{position:relative;width:72%;display:flex;justify-content:center}
.hx-obys-ph{position:relative;width:72%;aspect-ratio:4/4.9;overflow:hidden;background:var(--card)}
.hx-obys-phwrap .hx-obys-ph{width:100%}
.hx-obys-ph img,.hx-obys-ph.noimg{width:100%;height:100%;object-fit:cover;filter:var(--img-fx)}
.hx-obys-ph::after{content:"";position:absolute;inset:0;pointer-events:none;background:var(--img-scrim);mix-blend-mode:var(--img-blend);z-index:1}
.hx-obys-ph.b{aspect-ratio:4/4.2;opacity:.88}
.hx-obys-ph.c{aspect-ratio:4/3.2;opacity:.8}
.hx-obys-br{position:absolute;top:50%;width:62px;height:124px;background:var(--fg);z-index:2}
.hx-obys-br.l{left:-46px;border-radius:0 124px 124px 0;transform:translateY(-50%)}
.hx-obys-br.r{right:-46px;border-radius:124px 0 0 124px;transform:translateY(-50%)}
.hx-obys-desc{padding-top:2px;min-width:0}
.hx-obys-desc p{font-size:13px;line-height:1.68;max-width:290px;color:var(--fg)}
.hx-obys-desc dl{margin-top:26px;font-size:12.5px}
.hx-obys-desc dt{font-weight:700}
.hx-obys-desc dd{color:var(--mut);margin-bottom:14px;word-break:break-word}
.hx-obys-desc dd a{text-decoration:underline}
.hx-obys-num{text-align:right;font-family:var(--mono);font-size:12px;color:var(--mut);margin-top:28px}
.hx-obys-foot{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;padding:30px 0 18px;font-size:11.5px;color:var(--mut)}
@media(max-width:860px){.hx-obys-top{flex-direction:column;gap:12px}.hx-obys-nav{gap:16px;font-size:11.5px}.hx-obys-grid{grid-template-columns:1fr}.hx-obys-list{order:2}.hx-obys-list ul{display:flex;flex-wrap:wrap;gap:4px 14px}.hx-obys-list li,.hx-obys-list li.on{font-size:12.5px;line-height:1.4}.hx-obys-col{order:1;flex-direction:row;flex-wrap:wrap;justify-content:center}.hx-obys-phwrap{width:100%}.hx-obys-ph,.hx-obys-ph.b{width:46%;aspect-ratio:4/4.6}.hx-obys-ph.c{display:none}.hx-obys-br{display:none}.hx-obys-desc{order:3}.hx-obys-meta{display:none}.hx-obys-desc p{max-width:none}}`;
    return {
      nav: 'none',
      css: css,
      html: '<section class="hx hx-obys"><div class="wrap hx-obys-top"><h1 class="hx-obys-wm" data-rv>' + esc(D.short || D.name) + '<sup>®</sup></h1>' +
        '<nav class="hx-obys-nav"><a href="#about">' + esc(D.ui.about) + '</a><a href="#services">' + esc(D.ui.services) + '</a><span>CET <b id="ob-clock">--:--</b></span><a href="#contact">' + esc(D.ui.contact) + '</a></nav></div>' +
        '<div class="wrap hx-obys-grid"><aside class="hx-obys-list" data-rv><ul>' + list + '</ul>' +
        '<div class="hx-obys-meta"><span class="hx-obys-cat">' + esc(items[0].t) + '</span><span class="hx-obys-role">' + esc(items[0].role) + '</span></div></aside>' +
        '<div class="hx-obys-col" data-rv style="--i:1"><div class="hx-obys-phwrap"><i class="hx-obys-br l" aria-hidden="true"></i><div class="hx-obys-ph a">' + photoDiv(D, 0, '') + '</div><i class="hx-obys-br r" aria-hidden="true"></i></div>' +
        '<div class="hx-obys-ph b">' + photoDiv(D, 1, '') + '</div>' + '<div class="hx-obys-ph c">' + photoDiv(D, 2, '') + '</div></div>' +
        '<aside class="hx-obys-desc" data-rv style="--i:2"><p>' + esc(clip(D.summary || D.sub || '', 190)) + '</p>' +
        '<dl><dt>' + esc(D.ui.contact) + '</dt><dd><a href="' + esc(D.ctaHref) + '">' + esc(D.phone || D.email || D.ctaLabel) + '</a></dd>' +
        '<dt>' + esc(D.ui.services) + '</dt><dd>' + esc(D.services.slice(0, 3).map(function (s) { return s.title; }).join(' · ') || D.ui.services) + '</dd></dl>' +
        '<div class="hx-obys-num">01</div></aside></div>' +
        '<div class="wrap hx-obys-foot"><span>Vertical, Horizontal, Grid</span><span>© ' + new Date().getFullYear() + ' ' + esc(D.name) + '</span></div>' +
        '<div data-extra-js>' + '</div></section>',
      js: js
    };
  };
})();
