// 세계관 책. 한 줄이 한 쪽이고, 두 쪽이 한 펼침이다. 글은 여기에서 고친다.
const PLACES = [
  { n: '대전', x: 50, y: 17, pic: 'place_palace', p: ['임금이 계신 곳. 요즘은 문이 닫혀 있는 날이 더 많다.', '임금은 두 아들을 잃은 뒤로 셋째의 이름을 잘 부르지 않는다. 미워서가 아니라 무서워서라고, 오래 모신 상궁이 말했다.'] },
  { n: '동궁전', x: 78, y: 34, pic: 'bg_yard', p: ['세자가 사는 곳. 해가 먼저 드는 동쪽에 있다.', '일하는 사람이 자주 바뀐다. 오래 있으면 무언가를 보게 되기 때문이다. 마당의 매화나무는 첫째 세자가 심었다.'] },
  { n: '서고', x: 80, y: 48, pic: 'bg_library', p: ['동궁전 안쪽의 책 창고이자 내가 일하는 곳.', '밤이면 세자가 여기 숨어 상소를 쓴다. 들키지 않으려고 촛불을 하나만 켜는데, 그 하나가 창밖에서 아주 잘 보인다.'] },
  { n: '승정원', x: 46, y: 43, pic: 'bg_archive', p: ['임금에게 가는 글이 모두 모이는 곳. 심재현의 자리다.', '여기서 사라진 글은 처음부터 없던 글이 된다. 겨울이 아닌데도 화로가 늘 따뜻하다.'] },
  { n: '수라간', x: 19, y: 35, p: ['궁의 부엌. 소문이 가장 먼저 익는 곳이다.', '떡은 여기서 직접 받은 것만 먹는다. 문 앞에 놓여 있는 떡은 여기서 보낸 것이 아니다.'] },
  { n: '필사의 처소', x: 68, y: 62, pic: 'bg_room', p: ['내가 눈을 뜬 방. 작은 책상과 이불 한 채가 전부다.', '앞서 이 방을 쓰던 사람의 짐이 그대로 남아 있다. 왜 두고 갔는지는 아무도 말해 주지 않는다.'] },
  { n: '사헌부', x: 24, y: 85, pic: 'bg_office', p: ['관리의 잘못을 캐고 벌하는 곳. 궁 담장 밖에 있다. 윤서하의 자리다.', '불려 가면 물 한 잔을 먼저 준다. 잔을 드는 손을 보려고 주는 물이다.'] },
];
const h3 = t => `<h3>${t}</h3>`, ps = (...a) => a.map(t => `<p>${t}</p>`).join(''), dl = a => `<dl>${a.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>`;
const LIVES = {
  prince: [
    h3('자라 온 길') + ps('셋째로 태어나 아무도 기대하지 않았다. 덕분에 연을 날리고 나무에 오르며 컸다. 글은 큰형이, 활은 작은형이 가르쳐 주었다.', '큰형이 죽고 작은형이 세자가 되었다. 작은형도 죽자 자리는 그에게 왔다. 책봉되던 날, 그는 웃지도 울지도 않았다고 한다.', '그다음 날부터 망나니가 되었다.'),
    h3('숨기는 것') + ps('형들이 병으로 죽었다고 믿지 않는다. 자기가 왕이 되려 하면 다음은 아우 차례라고 생각한다. 그래서 쫓겨나기로 했다.', '글공부를 자다 듣는 척하지만 사실은 다 듣는다. 다만 맞춤법만은 정말로 약하다.') + h3('나와의 사이') + ps('비밀을 들킨 첫 사람이 나다. 처음에는 감시하려고 곁에 두었다. 요즘은 고칠 글이 없는 날에도 서고에 온다.'),
  ],
  seoha: [
    h3('자라 온 길') + ps('아버지도 사헌부 관리였다. 둘째 세자의 죽음을 다시 조사하자고 청한 뒤 벼슬을 잃었고, 끝까지 그 까닭을 말하지 않았다.', '그는 아버지가 남긴 갓끈을 매고 같은 관청에 들어갔다. 어린 나이에 높이 올랐지만 함께 밥을 먹는 사람은 없다.', '비가 오면 일찍 일을 접는다. 빗소리가 나면 사람들이 거짓말을 크게 하기 때문이라고 한다.'),
    h3('숨기는 것') + ps('상소의 범인을 이미 짐작하고 있다. 다만 그 답을 적는 순간 한 사람이 죽는다는 것도 안다. 그래서 수첩이 비어 있다.') + h3('나와의 사이') + ps('나를 증인이라고 부른다. 증인은 함부로 해칠 수 없기 때문이다. 심문을 핑계로 자주 부르는데, 묻는 말이 점점 사건과 멀어진다. 밥은 먹었는지, 잠은 잤는지.'),
  ],
  jaehyun: [
    h3('자라 온 길') + ps('몰락한 집안에서 태어나 남의 편지를 대신 써 주며 컸다. 사랑 편지도, 빚 독촉도, 이별도 썼다. 글 한 장이 사람을 살리고 죽이는 것을 일찍 배웠다.', '과거에 붙은 뒤로는 막힘이 없었다. 임금이 가장 믿는 신하이고, 조정이 가장 어려워하는 사람이다.', '그가 언성을 높이는 것을 본 사람은 없다. 웃는 얼굴로 자리를 권하면 다들 앉는다.'),
    h3('숨기는 것') + ps('태운 상소를 전부 외우고 있다. 누가 언제 무엇을 썼는지 머릿속에 그대로 있다. 세자를 지키는 것인지 붙잡아 두는 것인지는 본인도 대답을 미룬다.') + h3('나와의 사이') + ps('내 말투가 이 나라 사람 같지 않다는 것을 가장 먼저 알아챘다. 묻지 않고 웃기만 한다. 언젠가 쓸 비밀이라서인지, 지켜 주려는 것인지 알 수 없다.'),
  ],
};
const art = (n, alt) => HAVE.includes(n) ? `<img class="full" src="${A(n)}" alt="${alt}">` : '';
const SCENE = { prince: 'prince_night', seoha: 'seoha_ask', jaehyun: 'jaehyun_fire' };
const WORLD = [
  { c: '여는 글', p: [
    art('place_palace', '해 질 녘의 궁') + `<div class="wtitle"><img src="${A('logo')}" alt="조선시대에서 살아남기"></div>`,
    `<p class="big">사흘 뒤, 동궁전에서 한 사람이 죽는다. 기록에 이름은 없고 이렇게만 적혀 있다.<br>‘새로 온 필사.’</p>` + ps('보고서를 쓰다 잠깐 불이 나간 사이, 나는 조선의 궁에서 눈을 떴다. 내가 바로 그 새로 온 필사다.', '살아남으려면 이 나라가 어떤 곳인지부터 알아야 한다. 아래에서 궁금한 곳을 누르거나 한 장씩 넘겨 보면 된다.') + '<div class="toc" id="wtoc"></div>' ] },
  { c: '나라와 왕실', p: [
    h3('내가 알던 조선이 아니다') + ps('궁의 모습도, 벼슬 이름도 역사책과 닮았다. 그런데 임금의 이름이 다르고 세자의 이름이 다르다. 닮았지만 다른 나라다.', '그래서 외운 역사는 반만 쓸모가 있다. 큰일은 비슷하게 일어나는데, 누가 그 일을 겪는지가 다르다.', '하나만은 똑같다. 이 나라에서도 글이 칼보다 무섭다. 이름이 적히면 살고, 지워지면 없던 사람이 된다.'),
    h3('오래 살지 못하는 자리') + ps('십 년 사이에 세자 두 명이 죽었다. 두 번 다 병이라고 적혔다.') + dl([['임금', '두 아들을 잃고 말수가 줄었다. 셋째를 볼 때면 먼저 눈을 돌린다.'], ['첫째 세자', '글을 사랑한 사람. 동궁전의 매화나무를 심었다.'], ['둘째 세자', '활을 잘 쏘던 사람. 감기 한 번 앓은 적이 없었다.'], ['셋째 이겸', '지금의 세자. 소문난 망나니.'], ['막내 대군', '열두 살. 셋째 형이 세상에서 가장 멋지다고 믿는다.']]) ] },
  { c: '궁 안 지도', p: ['<div class="map" id="map"></div>', '<div class="place" id="place"></div>'] },
  { c: '상소 사건', p: [
    h3('세자를 폐하라는 상소') + `<ol class="time">${[['열 해 전 겨울', '첫째 세자가 죽었다. 병석에 누운 지 며칠 되지 않아서였다.'], ['네 해 전 여름', '둘째 세자가 죽었다. 약을 올리던 의원은 고향으로 돌아갔다는데, 고향에서는 온 적이 없다고 한다.'], ['그해 가을', '이겸이 세자가 되었다. 이튿날부터 글공부 자리가 비었다.'], ['올봄', '이름 없는 상소가 올라왔다. 세자를 폐하라는 글이었다. 상소는 임금에게 닿기 전에 사라졌다.'], ['지난달', '같은 글씨의 상소가 두 번 더 올라왔고 역시 사라졌다. 소문만 남아 사헌부에 범인을 찾으라는 명이 내려졌다.'], ['오늘 밤', '동궁전에 새 필사가 왔다.']].map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ol>`,
    (HAVE.includes('item_petition') ? `<img class="thing" src="${A('item_petition')}" alt="불에 탄 폐세자 상소">` : '') + `<p class="hand">세자는 덕이 없으니<br>부디 폐하소서</p>` ] },
  { p: [ h3('궁에서 아는 것') + ps('세자를 미워하는 누군가가 상소를 쓴다. 범인은 글씨를 숨길 줄 모르는 사람이다.') + h3('나만 아는 것') + ps('상소를 쓴 사람은 세자 본인이다. 쫓겨나려고 스스로 썼다.') + h3('아무도 모르는 것') + ps('상소를 불에 쬐면 다른 글씨가 떠오른다. 세자의 글씨가 아니다. 누가, 누구에게 보내는 글인지는 아직 모른다.'), art('bg_archive', '승정원 화로에서 타는 상소') ] },
  ...PEOPLE.flatMap(x => [
    { c: x.n, p: [`<img class="full" src="${A(x.k)}" alt="${x.n}">`, `<h2>${x.n}</h2><p class="role">${x.r}</p><p class="big">${x.h}</p>` + ps(...x.b) + dl(x.f) + `<p class="quote">“${x.q}”</p>`] },
    ...(HAVE.includes(SCENE[x.k]) ? [{ p: [LIVES[x.k][0], art(SCENE[x.k], x.n)] }, { p: [art('hand_' + x.k, x.n), LIVES[x.k][1]] }] : [{ p: LIVES[x.k] }]),
  ]),
  { c: '세 사람 사이', p: [
    h3('세자와 윤서하') + ps('쫓기는 사람과 쫓는 사람. 세자는 윤서하가 오면 일부러 술 냄새를 풍기고, 윤서하는 그 술이 옷에만 묻었다는 것을 안다. 둘 다 모르는 척한다.') + h3('세자와 심재현') + ps('세자는 상소를 없애는 사람이 심재현인 줄 모른다. 심재현은 세자가 또 썼다는 보고를 받으면 한숨을 쉬고 화로에 불을 넣는다.') + h3('윤서하와 심재현') + ps('서로를 가장 의심한다. 윤서하는 증거가 재가 되는 곳을 알고, 심재현은 윤서하의 아버지가 왜 물러났는지 안다. 만나면 아주 공손하게 싸운다.'),
    h3('그리고 나') + ps('세자에게 나는 비밀을 아는 사람이다. 윤서하에게는 거짓말이 서툰 증인이고, 심재현에게는 처음 보는 말투를 쓰는 필사다.', '세 사람이 원하는 것은 서로 다르다. 세자는 쫓겨나고 싶고, 윤서하는 밝히고 싶고, 심재현은 덮어 두고 싶다.', '그런데 셋 다 나에게 같은 말을 했다. 밤에는 혼자 다니지 말라고.') ] },
  { c: '필사로 살아남기', p: [
    h3('동궁전 필사가 하는 일') + ps('책과 글을 옮겨 적고, 낡은 글을 새 종이에 살려 낸다. 누구의 글씨든 가까이서 보는 자리라 비밀도 가장 먼저 보게 된다.', '내가 가진 것은 배터리가 얼마 남지 않은 휴대폰, 반쯤 쓰다 만 보고서의 기억, 그리고 맞춤법이다. 마지막 것이 가장 쓸모 있을 줄은 몰랐다.') + '<div class="btns"><button class="go" id="wplay">사흘 밤 살아 보기</button></div>',
    h3('필사의 수칙') + `<ol class="rules">${GUIDE.find(g => g.l).l.map(t => `<li>${t}</li>`).join('')}</ol>` ] },
];

const world = $('#world'), wide = matchMedia('(min-width:900px)'); let wi = 0, side = 0, turning = false, spot = 1;
const FLAT = () => wide.matches ? WORLD.length : WORLD.length * 2;
const pageAt = i => { const s = WORLD[wide.matches ? i : i >> 1]; return wide.matches ? s.p : [s.p[i & 1]]; };
const chapter = () => { let k = wide.matches ? wi : wi >> 1; while (!WORLD[k].c) k--; return k; };
const sheet = (html, cls) => `<div class="page ${cls} ${html.startsWith('<img class="full"') ? 'pict' : ''}"><div class="in">${html}</div></div>`;
function wire() {
  const toc = $('#wtoc'); if (toc) { toc.innerHTML = WORLD.map((s, i) => s.c && i ? `<button data-c="${i}">${s.c}</button>` : '').join(''); }
  world.querySelectorAll('[data-c]').forEach(b => b.onclick = () => turn(wide.matches ? +b.dataset.c : +b.dataset.c * 2));
  const m = $('#map'); if (m) {
    if (HAVE.includes('world_map')) { m.classList.add('pic'); m.style.backgroundImage = `url(${A('world_map')})`; }
    m.innerHTML = PLACES.map((p, i) => `<button data-s="${i}" style="left:${p.x}%;top:${p.y}%" aria-pressed="${i === spot}">${p.n}</button>`).join('');
    m.querySelectorAll('button').forEach(b => b.onclick = () => { spot = +b.dataset.s; m.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); wide.matches ? place() : turn(wi + 1); });
  }
  place(); const g = $('#wplay'); if (g) g.onclick = () => { world.close(); $('#gate') ? $('#enter').click() : $('#re')?.click(); };
}
function place() { const o = $('#place'); if (!o) return; const p = PLACES[spot]; o.innerHTML = (p.pic && HAVE.includes(p.pic) ? `<img src="${A(p.pic)}" alt="${p.n}">` : '') + `<h2>${p.n}</h2>` + ps(...p.p) + '<p class="tip">지도에서 다른 곳을 누르면 바뀐다.</p>'; }
function paint() {
  const [a, b] = pageAt(wi); $('#spread').innerHTML = b === undefined ? sheet(a, 'one') : sheet(a, 'left') + sheet(b, 'right'); wire();
  $('#wprev').disabled = wi === 0; $('#wnext').disabled = wi === FLAT() - 1; const c = chapter();
  world.querySelectorAll('.wtabs button').forEach(b => { const on = +b.dataset.c === c; b.setAttribute('aria-current', on); if (on && b.parentNode.scrollWidth > b.parentNode.clientWidth) b.parentNode.scrollTo({ left: b.offsetLeft - b.parentNode.clientWidth / 2 + b.offsetWidth / 2, behavior: 'smooth' }); });
}
async function turn(to) {
  if (turning || to === wi || to < 0 || to >= FLAT()) return; const fwd = to > wi, box = $('#spread'), old = [...box.children]; turning = true;
  if (calm) { wi = to; paint(); turning = false; return; }
  if (!wide.matches) { await old[0].animate([{ transform: 'none', opacity: 1 }, { transform: `translateX(${fwd ? -40 : 40}px)`, opacity: 0 }], { duration: 160, easing: 'ease-in' }).finished; wi = to; paint(); box.firstChild.animate([{ transform: `translateX(${fwd ? 40 : -40}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 220, easing: 'ease-out' }); turning = false; return; }
  // 넘어가는 종이: 앞면은 지금 쪽, 뒷면은 새 쪽
  const leaf = document.createElement('div'); leaf.className = 'leaf ' + (fwd ? 'fwd' : 'bwd'); const front = old[fwd ? 1 : 0].cloneNode(true), stay = old[fwd ? 0 : 1].cloneNode(true); front.querySelectorAll('[id]').forEach(e => e.removeAttribute('id')); stay.querySelectorAll('[id]').forEach(e => e.removeAttribute('id'));
  wi = to; paint(); const back = box.children[fwd ? 0 : 1].cloneNode(true); back.querySelectorAll('[id]').forEach(e => e.removeAttribute('id')); front.classList.add('front'); back.classList.add('back'); stay.classList.add('stay'); leaf.append(front, back); box.append(stay, leaf);
  await leaf.animate([{ transform: 'rotateY(0)' }, { transform: `rotateY(${fwd ? -180 : 180}deg)` }], { duration: 720, easing: 'cubic-bezier(.45,.05,.3,1)', fill: 'forwards' }).finished.catch(() => {}); leaf.remove(); stay.remove(); turning = false;
}
function openWorld() {
  wi = 0; world.innerHTML = `<div class="wbar"><nav class="wtabs">${WORLD.map((s, i) => s.c ? `<button data-c="${i}">${s.c}</button>` : '').join('')}</nav><button class="x" id="wx">닫기</button></div><div class="wbody"><button class="arrow" id="wprev">이전</button><div class="spread" id="spread"></div><button class="arrow" id="wnext">다음</button></div>`;
  $('#wx').onclick = () => world.close(); $('#wprev').onclick = () => turn(wi - 1); $('#wnext').onclick = () => turn(wi + 1); world.showModal(); paint(); $('#wnext').focus({ preventScroll: true });
}
addEventListener('keydown', e => { if (!world.open) return; if (e.key === 'ArrowRight') turn(wi + 1); if (e.key === 'ArrowLeft') turn(wi - 1); });
let tx = 0, ty = 0; world.addEventListener('touchstart', e => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true }); world.addEventListener('touchend', e => { if (e.target.closest('.wtabs')) return; const x = e.changedTouches[0].clientX - tx, y = e.changedTouches[0].clientY - ty; if (Math.abs(x) > 60 && Math.abs(x) > Math.abs(y) * 1.6) turn(wi + (x < 0 ? 1 : -1)); });
wide.addEventListener('change', () => { if (!world.open) return; wi = wide.matches ? wi >> 1 : wi * 2; paint(); });
$('#seeworld').onclick = openWorld;
