const A = n => `img/${n}.webp`, SND = n => `snd/${n}.mp3`;
const $ = s => document.querySelector(s), play = $('#play'), card = $('#card'), book = $('#book');
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, store = { get: k => { try { return JSON.parse(localStorage['joseon_' + k]); } catch { return null; } }, set: (k, v) => { try { localStorage['joseon_' + k] = JSON.stringify(v); } catch {} } };
let st = { name: '', sus: 0, aff: { 세자: 0, 윤서하: 0, 심재현: 0 }, alibi: '', met: '' }, died = store.get('died') || {}, tries = 0;
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// 이름에 맞는 조사
const bat = w => { const c = w.charCodeAt(w.length - 1) - 0xac00; return c >= 0 && c < 11172 && c % 28 > 0; };
const fill = t => esc(t).replace(/\{이름\}(?:\{([^/}]+)\/([^}]+)\})?/g, (_, a, b) => esc(st.name) + (a ? (bat(st.name) ? a : b) : '')).replace(/\{그\}/g, esc(st.met || '그 사람'));
const wait = ms => new Promise(r => setTimeout(r, ms));

/* 소리 */
let muted = true; const snd = {}; const tune = n => snd[n] ||= Object.assign(new Audio(SND(n)), { preload: 'auto' });
function fx(n, v = .5) { if (muted) return; const a = tune(n); a.volume = v; a.currentTime = 0; a.play().catch(() => {}); }
function sound(on) { muted = !on; $('#mute').textContent = on ? '소리 켬' : '소리 끔'; $('#mute').setAttribute('aria-pressed', on); const b = tune(BGM ? 'bgm' : 'wind'); b.loop = true; b.volume = BGM ? .4 : .22; on ? b.play().catch(() => {}) : Object.values(snd).forEach(a => a.pause()); }
$('#mute').onclick = () => sound(muted);

/* 화면 */
const TONE = { 세자: '#1b2c74', 윤서하: '#12525c', 심재현: '#63173f' };
function scene(bg, who, pic) {
  const b = $('#bg'), has = HAVE.includes(bg); b.classList.toggle('pic', has); b.style.backgroundImage = has ? `url(${A(bg)})` : '';
  document.documentElement.style.setProperty('--tone', TONE[who] || '#1b2350'); const c = $('#cast'), n = pic && HAVE.includes(pic) ? pic : WHO[who];
  if (n) { c.style.backgroundImage = `url(${A(n)})`; c.classList.add('on'); } else c.classList.remove('on');
}
function hud() {
  $('#sus').hidden = false; $('#susbar').innerHTML = [0, 1, 2, 3, 4].map(i => `<img src="${A('petal')}" alt="" class="${st.sus > i * 20 ? 'on' : ''}">`).join('');
  $('#sustxt').textContent = st.sus < 25 ? '태연함' : st.sus < 50 ? '수상함' : st.sus < 75 ? '눈에 띔' : '발각 직전'; $('#dn').textContent = Object.keys(died).length;
}
class Dead { constructor(k) { this.k = k; } }
function suspect(n) { if (!n) return; st.sus += n; hud(); fx('heart', .5); if (st.sus >= 100) throw new Dead('suspect'); }

/* 말 */
function until(btn, key = true) { return new Promise(r => { const done = () => { removeEventListener('keydown', k); r(); }; const k = e => { if (key && !book.open && (e.key === ' ' || e.key === 'Enter') && !e.target.closest?.('button,input,a')) { e.preventDefault(); done(); } }; addEventListener('keydown', k); btn.onclick = done; }); }
async function say(lines) {
  document.body.classList.remove('wide');
  for (const l of lines) {
    const [who, t] = Array.isArray(l) ? l : ['', l], full = fill(t);
    play.innerHTML = `<div class="name">${who === '?' ? '문밖의 목소리' : who}</div><p class="line ${who ? 'say' : ''}"></p><button class="next">다음</button>`;
    const p = play.querySelector('.line'), b = play.querySelector('.next'); let skip = calm, over = false; const txt = new DOMParser().parseFromString(full, 'text/html').body.textContent;
    const go = until(b).then(() => { if (!over) { skip = true; return until(b); } });
    for (let i = 1; i <= txt.length && !skip; i++) { p.textContent = txt.slice(0, i); await wait(24); }
    p.textContent = txt; over = true; if (!b.matches(':focus')) b.focus({ preventScroll: true }); await go;
  }
}
function choose(list, o = {}) {
  return new Promise(res => {
    play.querySelector('.next')?.remove(); if (o.q) play.innerHTML = `<div class="ask"><h2>${o.q}</h2></div>`;
    let t; if (o.time && !calm) { const bar = document.createElement('div'); bar.className = 'timer'; play.append(bar); const an = bar.animate([{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }], { duration: o.time * 1000, fill: 'forwards' }); const tick = setInterval(() => book.open ? an.pause() : an.playState === 'paused' && an.play(), 200); an.onfinish = () => { clearInterval(tick); end(null); }; t = () => { clearInterval(tick); an.onfinish = null; an.cancel(); }; }
    const d = document.createElement('div'); d.className = 'choices'; const end = c => { t?.(); d.querySelectorAll('button').forEach(b => b.disabled = true); res(c); };
    list.forEach(c => { const b = document.createElement('button'); b.textContent = c.t; b.onclick = () => end(c); d.append(b); }); play.append(d);
  });
}
async function pick(lead, list, o = {}) {
  await say(lead); const c = await choose(list, o);
  if (!c) { await say(['아무 말도 하지 못했다. 침묵이 길어질수록 눈빛이 가늘어진다.']); suspect(20); return null; }
  if (c.die) throw new Dead(c.die); for (const k in c.a || {}) st.aff[k] += c.a[k]; if (c.r) { hud(); try { suspect(c.s); } catch (e) { await say(c.r); throw e; } await say(c.r); } return c;
}
async function dayCard(a, b) { fx('steps', .4); play.innerHTML = ''; card.hidden = false; card.innerHTML = `<div class="dayc"><h1>${a}</h1><p>${b}</p></div>`; await wait(calm ? 900 : 2100); card.hidden = true; $('#day').textContent = a; }

/* 고비 */
async function gMatch() {
  document.body.classList.add('wide');
  play.innerHTML = `<div class="match"><h2>${T.matchQ}</h2><div class="target hj strip" style="font-family:'East Sea Dokdo'">${T.petition}</div><div class="hands">${T.hands.map((h, i) => `<button class="hj c${i % 3 + 1}" data-i="${i}"><b style="font-family:'${h.f}'">${h.t}</b><span>${h.n}</span></button>`).join('')}</div><p class="hint" role="status">‘부디’와 ‘소서’를 견주어 보면 쉽다.</p></div>`;
  await new Promise((ok, no) => play.querySelectorAll('.hands button').forEach(b => b.onclick = () => { const h = T.hands[b.dataset.i]; if (h.ok) return ok(); b.classList.add('no'); b.disabled = true; play.querySelector('.hint').textContent = h.no; try { suspect(10); } catch (e) { no(e); } }));
}
async function gSpell() {
  document.body.classList.add('wide'); let left = T.spell.filter(Array.isArray).length, n = 0;
  play.innerHTML = `<div class="spell"><h2>${T.spellQ}</h2><p class="sheet hj wsheet">${T.spell.map(x => Array.isArray(x) ? `<button data-ok="${x[1]}">${x[0]}</button>` : x.split(/(\s+)/).map(w => w.trim() ? `<button>${w}</button>` : w).join('')).join('')}</p><p class="hint" role="status">남은 곳 ${left}</p></div>`;
  const hint = play.querySelector('.hint');
  await new Promise(ok => play.querySelectorAll('.sheet button').forEach(b => b.onclick = () => {
    if (b.classList.contains('fix')) return; if (b.dataset.ok) { b.textContent = b.dataset.ok; b.classList.add('fix'); hint.textContent = --left ? `남은 곳 ${left}` : '이제 읽을 만하다.'; if (!left) setTimeout(ok, 1100); }
    else { b.classList.remove('bad'); void b.offsetWidth; b.classList.add('bad'); const l = T.spellNo[n++ % T.spellNo.length][0]; hint.textContent = l[0] + ': ' + l[1]; }
  })); if (!n) st.aff.세자++;
}
function noise(w, h, seed) { // 종이가 불규칙하게 타게 하는 무늬
  const o = new Float32Array(w * h); let s = seed; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let k = 0, c = 5, a = .5; k < 5; k++, c *= 2, a /= 2) { const g = Array.from({ length: (c + 2) * (c * 2 + 3) }, R); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const u = x / w * c, v = y / h * c * 1.33, i = u | 0, j = v | 0, f = (u - i) ** 2 * (3 - 2 * (u - i)), e = (v - j) ** 2 * (3 - 2 * (v - j)), q = c + 2, p = j * q + i; o[y * w + x] += a * ((g[p] * (1 - f) + g[p + 1] * f) * (1 - e) + (g[p + q] * (1 - f) + g[p + q + 1] * f) * e); } } return o;
}
async function gBurn() {
  document.body.classList.add('wide'); play.innerHTML = `<div class="burn"><h2>${T.burnQ}</h2><canvas width="360" height="480" tabindex="0" role="button" aria-label="꾹 눌러 상소 태우기"></canvas><p class="hint" role="status">누르고 있는 동안만 탄다.</p></div>`;
  const c = play.querySelector('canvas'), g = c.getContext('2d'), W = 360, H = 480, N = noise(W, H, 77), F = noise(W, H, 31); let p = 0, hold = false; await document.fonts.load("50px 'East Sea Dokdo'").catch(() => {});
  const layer = fn => { const k = Object.assign(document.createElement('canvas'), { width: W, height: H }), x = k.getContext('2d', { willReadFrequently: true }); fn(x); return x.getImageData(0, 0, W, H).data; }, text = (x, t, f, col, y0, lh) => { x.font = f; x.fillStyle = col; x.textAlign = 'center'; t.split('\n').forEach((l, i) => x.fillText(l, W / 2, y0 + i * lh)); };
  const base = layer(x => { x.fillStyle = '#e8dcc0'; x.fillRect(0, 0, W, H); text(x, T.burnText, "50px 'East Sea Dokdo'", '#1d1712', 190, 62); }), hid = layer(x => text(x, T.hidden, "500 29px Hahmlet,serif", '#a3121f', 312, 41));
  const fld = new Float32Array(W * H); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const d = Math.max(Math.abs(x / W - .5), Math.abs(y / H - .5) * 1.0) * 2; fld[y * W + x] = (1 - d) * .8 + N[y * W + x] * .42; }
  const im = g.createImageData(W, H), D = im.data; function draw() {
    const fr = p * .52 + .04, show = Math.max(0, Math.min(1, (p - .35) / .4));
    for (let i = 0, k = 0; i < fld.length; i++, k += 4) { const e = fld[i] - fr; if (e < 0) { D[k + 3] = 0; continue; } const t = 1 - (F[i] - .5) * .22, ch = e < .09 ? (1 - e / .09) ** 1.4 : 0, h = hid[k + 3] / 255 * show, fire = p > 0 && e < .013 ? 1 - e / .013 : 0; let q = [base[k], base[k + 1], base[k + 2]]; const hc = [163, 18, 31], cc = [22, 11, 8], fc = [255, 176, 70]; for (let m = 0; m < 3; m++) { let v = q[m] * t; v = v * (1 - h) + hc[m] * h; v = v * (1 - ch * .94) + cc[m] * ch * .94; D[k + m] = v * (1 - fire) + fc[m] * fire; } D[k + 3] = 255; } g.putImageData(im, 0, 0);
  } draw(); const on = e => { e.preventDefault(); hold = true; c.focus(); }, off = () => hold = false; c.onpointerdown = on; addEventListener('pointerup', off); addEventListener('pointercancel', off); c.oncontextmenu = e => e.preventDefault(); c.onkeydown = e => (e.key === ' ' || e.key === 'Enter') && on(e); c.onkeyup = off; c.onblur = off;
  const hint = play.querySelector('.hint'); await new Promise(ok => { let last = performance.now(); (function f(t) { const dt = Math.min(250, t - last) / 1000; last = t; if (hold && !book.open) { p = Math.min(1, p + dt / 4.6); draw(); if (p > .4) hint.textContent = '……글씨가 하나 더 있다.'; } p >= 1 ? ok() : requestAnimationFrame(f); })(last); });
  removeEventListener('pointerup', off); removeEventListener('pointercancel', off); fx('heart', .7); hint.innerHTML = '급히 불을 껐다. <button class="next">종이를 읽는다</button>'; await until(hint.querySelector('button'), false);
}

/* 차례 */
const PLAY = [
  async () => { scene('bg_room'); $('#day').textContent = '늦은 밤'; await say(T.prologue.slice(0, 3)); fx('knock', .7); await say(T.prologue.slice(3)); play.innerHTML = `<form class="ask"><h2>명부에 적을 이름</h2><input maxlength="8" autocomplete="off" placeholder="이름" aria-label="이름" value="${esc(store.get('name') || '')}"><button class="go">이름을 댄다</button></form>`; play.querySelector('input').focus(); await new Promise(r => play.querySelector('form').onsubmit = e => { e.preventDefault(); st.name = play.querySelector('input').value.trim() || '무명'; store.set('name', st.name); r(); }); await say(T.named); },
  async () => { await dayCard('첫째 날', T.goal); hud(); scene('bg_yard'); await pick(T.maid1, T.maid1c, { time: 14 }); await pick(T.maid2, T.maid2c, { time: 14 }); },
  async () => { await dayCard('첫째 날 밤', '동궁전 서고'); scene('bg_library'); await say(T.match0); await gMatch(); await say(T.match1); },
  async () => { fx('door', .5); scene('bg_library', '세자', 'prince_night'); await pick(T.prince1, T.prince1c); await say(T.prince2); await gSpell(); await say(T.prince3); },
  async () => { await dayCard('둘째 날', '사헌부'); scene('bg_office', '윤서하', 'seoha_ask'); await say(T.seoha0); st.alibi = (await pick(T.seoha1, T.alibi))?.k; await pick(T.seoha2, T.seoha2c, { time: 14 }); await pick(T.seoha3, T.seoha3c, { time: 14 }); await say(T.seoha4); const c = await choose(Object.entries(T.seoha4c).map(([k, t]) => ({ k, t })), { time: 10 }); if (!c || c.k !== st.alibi) throw new Dead('lie'); st.aff.윤서하++; await say(T.seoha5); },
  async () => { await dayCard('둘째 날 밤', '승정원'); scene('bg_archive', '심재현', 'jaehyun_fire'); await pick(T.jae0, T.jae0c); await say(T.jae1); await gBurn(); await pick(T.jae2, T.jae2c); },
  async () => { await dayCard('셋째 날', '기록 속의 그날'); scene('bg_yard'); await say(T.day3); const c = await choose(T.day3c); if (c.die) throw new Dead(c.die); st.aff[c.k] += 2; scene({ 세자: 'bg_library', 윤서하: 'bg_office', 심재현: 'bg_archive' }[c.k], c.k); await say(T.visit[c.k]); },
  async () => { await dayCard('셋째 날 밤', '발소리가 들린다'); scene('bg_night'); fx('steps', .8); await say(T.night3); fx('heart', .8); const c = await choose(T.night3c, { time: 15, q: T.night3Q }); if (!c || c.die) throw new Dead('alone'); st.met = c.k; if (st.aff[c.k] < 3) throw new Dead('stranger'); scene('bg_night', c.k, 'hand_' + WHO[c.k]); await say(T.end[c.k].l); scene('bg_dawn'); await say(T.epilogue); },
];
async function dead(k) {
  tries++; died[k] = 1; store.set('died', died); hud(); fx('door', .7); const d = DEATHS[k]; play.innerHTML = ''; $('#cast').classList.remove('on'); card.hidden = false; card.scrollTop = 0;
  card.innerHTML = `<div class="death"><div class="rec hj tall"><small>${$('#day').textContent}</small><br>${fill(d.t)}</div><div><h2>${d.n}</h2><p>${d.tip}<br>죽은 까닭 ${Object.keys(died).length} / ${Object.keys(DEATHS).length}</p><div class="btns"><button class="go" id="again">방금 전으로</button><button class="go sub" id="first">첫째 날부터</button></div></div></div>`;
  return new Promise(r => { $('#again').onclick = () => r(0); $('#first').onclick = () => r(1); $('#again').focus({ preventScroll: true }); }).then(v => { card.hidden = true; return v; });
}
async function run(i = 0) {
  while (i < PLAY.length) { const snap = JSON.stringify(st); try { await PLAY[i](); i++; } catch (e) { if (!(e instanceof Dead)) throw e; const a = await dead(e.k); st = JSON.parse(snap); if (a) { i = 1; st = { ...st, sus: 0, aff: { 세자: 0, 윤서하: 0, 심재현: 0 }, alibi: '', met: '' }; } else if (st.sus > 60) st.sus = 60; hud(); } }
  await finish();
}
async function finish() {
  const e = T.end[st.met], n = WHO[st.met]; store.set('alive', 1); play.innerHTML = ''; card.hidden = false; card.scrollTop = 0; $('#day').textContent = '넷째 날 아침';
  card.innerHTML = `<div class="fin"><canvas id="proof" width="900" height="1350" aria-label="생존 증서"></canvas><div><h2>${e.h}</h2><blockquote>${e.q}</blockquote><dl><dt>이름</dt><dd>${esc(st.name)}</dd><dt>손을 잡은 사람</dt><dd>${st.met}</dd><dt>의심</dt><dd>${$('#sustxt').textContent}</dd><dt>죽었다 돌아온 횟수</dt><dd>${tries}번</dd></dl><div class="btns">${CRACK_URL ? `<a class="go" href="${CRACK_URL}" target="_blank" rel="noopener" style="text-decoration:none">크랙에서 이어서 살기</a>` : ''}<button class="go ${CRACK_URL ? 'sub' : ''}" id="save">생존 증서 저장</button><button class="go sub" id="meet">세계관 보기</button><button class="go sub" id="re">다시 살아 보기</button></div></div></div>`;
  proof(n, e); $('#save').onclick = () => $('#proof').toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `조선_생존증서_${st.name}.png`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4e3); });
  $('#meet').onclick = () => openWorld(); $('#re').onclick = () => { card.hidden = true; st = { ...st, sus: 0, aff: { 세자: 0, 윤서하: 0, 심재현: 0 }, alibi: '', met: '' }; tries = 0; run(1); };
}
const pic = s => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = s; });
async function proof(n, e) {
  const c = $('#proof'), g = c.getContext('2d'); const [im, lg] = await Promise.all([pic(A(n)), pic(A('logo')), document.fonts.load('500 40px Hahmlet', '가').catch(() => {}), document.fonts.load("54px 'Yeon Sung'", '사흘').catch(() => {})]);
  g.drawImage(im, 0, 0, 900, 1350); const gr = g.createLinearGradient(0, 640, 0, 1120), t = { prince: '10,14,36', seoha: '5,24,30', jaehyun: '30,5,17' }[n]; gr.addColorStop(0, `rgba(${t},0)`); gr.addColorStop(1, `rgba(${t},.97)`); g.fillStyle = gr; g.fillRect(0, 640, 900, 710);
  g.drawImage(lg, 180, 760, 540, 540 * lg.height / lg.width); g.textAlign = 'center'; g.fillStyle = '#f3e9d2'; g.font = "54px 'Yeon Sung',serif"; g.fillText(`${st.name}, 사흘 밤을 살아남다`, 450, 1130, 800); g.fillStyle = '#e2b86a'; g.font = '500 30px Hahmlet,serif'; g.fillText(e.q, 450, 1195, 800); g.fillStyle = '#b9b3a6'; g.font = '26px Pretendard,sans-serif'; g.fillText(`손을 잡은 사람 ${st.met}   죽었다 돌아온 횟수 ${tries}번`, 450, 1262, 800); const edge = await pic(A('hanji_tall')); if (edge) { g.globalCompositeOperation = 'destination-in'; g.drawImage(edge, 0, 0, 900, 1350); g.globalCompositeOperation = 'source-over'; }
}

/* 책 */
function open(k, sub) {
  let h = '', tabs = ''; if (k === 'people') { const p = PEOPLE.find(x => x.k === sub) || PEOPLE[0]; tabs = PEOPLE.map(x => `<button data-p="${x.k}" aria-pressed="${x === p}">${x.n}</button>`).join(''); h = `<div class="per"><img src="${A(p.k)}" alt="${p.n}"><div><h3>${p.n}</h3><div class="r">${p.r}</div><p class="h">${p.h}</p>${p.b.map(x => `<p>${x}</p>`).join('')}<dl>${p.f.map(x => `<dt>${x[0]}</dt><dd>${x[1]}</dd>`).join('')}</dl><p class="q">“${p.q}”</p></div></div>`; }
  if (k === 'guide') h = `<div class="gui">${GUIDE.map(s => `<section><h3>${s.h}</h3><div>${(s.p || []).map(x => `<p>${x}</p>`).join('')}${s.l ? `<ol>${s.l.map(x => `<li>${x}</li>`).join('')}</ol>` : ''}</div>${s.pic && HAVE.includes(s.pic) ? `<img class="${s.pic.startsWith('item') ? 'item' : ''}" src="${A(s.pic)}" alt="${s.h}">` : ''}</section>`).join('')}</div>`;
  if (k === 'deaths') { const nm = st.name; if (!nm) st.name = '이름 모를 필사'; h = `<div class="dgrid">${Object.entries(DEATHS).map(([x, d]) => died[x] ? `<article class="hj c1"><h3>${d.n}</h3><p>${fill(d.t)}</p><p class="tip">${d.tip}</p></article>` : '<article>아직 이렇게 죽은 적은 없다</article>').join('')}</div>`; st.name = nm; }
  book.innerHTML = `<div class="bar"><h2>${{ people: '인물', guide: '조선살이', deaths: '죽은 까닭' }[k]}</h2>${tabs}<button class="x">닫기</button></div>${h}`; book.querySelector('.x').onclick = () => book.close(); book.querySelectorAll('[data-p]').forEach(b => b.onclick = () => open('people', b.dataset.p)); if (!book.open) book.showModal(); book.scrollTop = 0;
}
document.querySelectorAll('[data-open]').forEach(b => b.onclick = () => open(b.dataset.open)); book.onclick = e => e.target === book && book.close();

/* 꽃잎 */
(async () => { if (calm) return; const c = $('#petals'), g = c.getContext('2d'), im = await pic(A('petal')); if (!im) return; const L = Array.from({ length: 16 }, () => ({ x: Math.random(), y: Math.random(), s: 9 + Math.random() * 13, v: .02 + Math.random() * .035, p: Math.random() * 6 })); const fit = () => { c.width = innerWidth; c.height = innerHeight; }; fit(); addEventListener('resize', fit); let l = 0; (function f(t) { requestAnimationFrame(f); if (t - l < 32) return; const d = Math.min(80, t - l) / 1000; l = t; g.clearRect(0, 0, c.width, c.height); for (const q of L) { q.y += q.v * d * 1.6; q.x += q.v * d * .7; if (q.y > 1.05) { q.y = -.05; q.x = Math.random() * 1.1 - .15; } g.save(); g.translate(q.x * c.width + Math.sin(t / 900 + q.p) * 16, q.y * c.height); g.rotate(t / 1600 + q.p); g.scale(1, .5 + .5 * Math.abs(Math.sin(t / 700 + q.p))); g.globalAlpha = .8; g.drawImage(im, -q.s / 2, -q.s / 2, q.s, q.s * .82); g.restore(); } })(0); })();
$('#dn').textContent = Object.keys(died).length; scene('bg_room');
$('#enter').onclick = () => { $('#gate').classList.add('off'); setTimeout(() => $('#gate').remove(), 1000); sound(true); run(); };
