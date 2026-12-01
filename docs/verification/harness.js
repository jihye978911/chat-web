/*
 * 검증용 측정 스크립트 (브라우저에서 주입해 실행, 앱 코드 아님)
 * Figma 프레임 좌표(1440×1024 기준)와 실제 DOM 위치/크기를 비교한다.
 * 판정: |Δ| ≤ 1px → PASS, ≤ 4px → WARNING, 그 외 → FAIL
 */
(function () {
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const byText = (sel, t, i = 0) => $$(sel).filter((e) => e.textContent.trim().startsWith(t))[i];
  const round = (n) => Math.round(n * 10) / 10;

  function measure(el, mode) {
    if (!el) return null;
    const b = el.getBoundingClientRect();
    if (mode === 'text') {
      const r = document.createRange();
      r.selectNodeContents(el);
      const t = r.getBoundingClientRect();
      // 패딩을 뺀 콘텐츠 박스 기준 (Figma 텍스트 레이어와 동일 기준)
      const s = getComputedStyle(el);
      const pt = parseFloat(s.paddingTop) || 0;
      const pb = parseFloat(s.paddingBottom) || 0;
      return [round(t.x), round(b.y + pt), round(t.width), round(b.height - pt - pb)];
    }
    return [round(b.x), round(b.y), round(b.width), round(b.height)];
  }

  function judge(name, el, exp, mode, keys = [0, 1, 2, 3]) {
    const act = measure(el, mode);
    if (!act) return { name, verdict: 'FAIL', note: '요소 없음', exp };
    const d = keys.map((k) => round(act[k] - exp[k]));
    const max = Math.max(...d.map(Math.abs));
    const verdict = max <= 1 ? 'PASS' : max <= 4 ? 'WARNING' : 'FAIL';
    return { name, verdict, exp: exp.join(','), act: act.join(','), delta: d.join(',') };
  }

  const nav = (label) => document.querySelector(`aside button[aria-label^="${label}"]`);
  const common = () => [
    judge('Sidebar', document.querySelector('aside'), [0, 0, 76, 1024]),
    judge('Logo', document.querySelector('aside button[aria-label="홈으로"]'), [20.5, 25, 34, 34]),
    judge('Nav 가이드', nav('가이드'), [23.5, 74, 28, 28]),
    judge('Nav 채팅 목록', nav('채팅 목록'), [23.5, 117, 28, 28]),
    judge('Nav 검색', nav('검색'), [23.5, 160, 28, 28]),
    judge('Engine Status', document.querySelector('[role=status]'), [1265, 25, 95, 18]),
    judge('Theme Toggle', document.querySelector('button[role=switch]'), [1370, 20, 60, 28]),
  ];

  const pages = {
    aimain() {
      const cards = $$('section[aria-label="추천 질문"] button');
      const form = document.querySelector('form');
      const fb = (t) => byText('form button', t);
      return [
        ...common(),
        judge('Content(H1 top)', document.querySelector('h1'), [380, 245, 756, 56]),
        judge('"안녕하세요,"', byText('h1 span span', '안녕하세요'), [380, 245, 129, 28], 'text', [0, 2]),
        judge('"이승연님"', byText('h1 span span', '이승연'), [519, 245, 96, 28], 'text', [0, 2]),
        judge('"무엇이 궁금하신가요?"', byText('h1 > span', '무엇이'), [380, 273, 240, 28], 'text', [0, 1, 2]),
        judge('Subtext', byText('p', '자주 쓰는'), [380, 316, 151, 42], 'text'),
        ...cards.map((c, i) => judge(`Prompt Card ${i + 1}`, c, [380 + i * 191.5, 383, 181.5, 112])),
        judge('Card1 라벨', cards[0]?.querySelector('span'), [396, 399, 149.5, 36], undefined, [0, 1, 3]),
        judge('Card1 아이콘', cards[0]?.querySelector('span + span'), [396, 465, 14, 14]),
        judge('추천 질문 새로고침', byText('button', '추천 질문'), [380, 515, 135, 28]),
        judge('Chat Composer', form, [380, 578, 756, 158]),
        judge('Scope 드롭다운', form?.querySelector('button[aria-haspopup]'), [995, 599, 120, 32]),
        judge('파일 첨부', fb('파일 첨부'), [406, 685, 87, 28]),
        judge('이미지 첨부', fb('이미지 첨부'), [503, 685, 98, 28]),
        judge('Counter', byText('form span', '0/1000'), [1028, 688.5, 45, 21], 'text', [0, 2]),
        judge('Send', form?.querySelector('button[type=submit]'), [1083, 683, 32, 32]),
        judge('Disclaimer', byText('p', 'AI가'), [661, 790, 196, 18], 'text'),
      ];
    },
    search() {
      const chips = $$('section')[0] ? $$('button', $$('section')[0]) : [];
      const cards = $$('section')[1] ? $$('section')[1].querySelectorAll('div > button') : [];
      const chipX = [396, 498, 601, 690, 783, 887, 991, 396];
      const chipW = [92, 93, 79, 83, 94, 94, 104, 82];
      return [
        ...common(),
        judge('H1', document.querySelector('h1'), [380, 217, 245, 28], 'text'),
        judge('Subtext', byText('p', '카테고리와'), [380, 260, 177, 42], 'text'),
        judge('Search Bar', document.querySelector('form[role=search]'), [380, 327, 756, 52]),
        judge('인기 키워드 라벨', byText('h2', '인기 키워드'), [380, 414, 55, 18], 'text'),
        judge('기준 시각', byText('span', '오늘 09:00'), [1056, 414, 80, 18], 'text'),
        judge('Keywords 박스', chips[0]?.parentElement, [380, 447, 756, 98]),
        ...chips.map((c, i) => judge(`Keyword ${i + 1}`, c, [chipX[i], i < 7 ? 463 : 501, chipW[i], 28])),
        judge('최근 그래프 라벨', byText('h2', '최근에 만든'), [380, 585, 89, 18], 'text'),
        judge('전체 보기', byText('button', '전체 보기'), [1068, 580, 68, 28]),
        ...[...cards].map((c, i) => judge(`Graph Card ${i + 1}`, c, [380 + i * 191.5, 623, 181.5, 112])),
        judge('Disclaimer', byText('p', 'AI가'), [661, 790, 196, 18], 'text'),
      ];
    },
    searchEmpty() {
      const sec = $$('section');
      const chips = sec[1] ? $$('button', sec[1]) : [];
      const chipX = [396, 485, 563, 667, 756];
      const chipW = [79, 68, 94, 79, 68];
      return [
        ...common(),
        judge('H1', document.querySelector('h1'), [380, 185, 245, 28], 'text'),
        judge('Search Bar', document.querySelector('form[role=search]'), [380, 295, 756, 52]),
        judge('결과 라벨', byText('h2', "'"), [380, 382, 155, 18], 'text'),
        judge('0건', byText('span', '0건'), [1118, 382, 18, 18], 'text'),
        judge('Empty State', sec[0]?.querySelector('div'), [380, 415, 756, 224]),
        judge('Icon Badge', sec[0]?.querySelector('div > span'), [742, 451, 32, 32]),
        judge('Empty 제목', byText('p', '검색 결과가'), [707.5, 498, 101, 21], 'text'),
        judge('Empty 설명', byText('p', '검색어의 철자'), [602.5, 524, 311, 36], 'text'),
        judge('검색 조건 초기화', byText('button', '검색 조건'), [696, 575, 124, 28]),
        judge('추천 키워드 라벨', byText('h2', '이런 키워드'), [380, 674, 133, 18], 'text'),
        judge('추천 키워드 박스', chips[0]?.parentElement, [380, 707, 756, 60]),
        ...chips.map((c, i) => judge(`Suggested ${i + 1}`, c, [chipX[i], 723, chipW[i], 28])),
        judge('Disclaimer', byText('p', 'AI가'), [661, 822, 196, 18], 'text'),
      ];
    },
    chat() {
      const ai = document.querySelector('article');
      const charts = ai ? $$('article', ai) : [];
      return [
        ...common(),
        judge('User Bubble', byText('p', '최근 6개월 월별'), [804, 257, 332, 43]),
        judge('AI Turn', ai, [380, 335, 756, 433]),
        judge('AI Header', ai?.firstElementChild, [380, 335, 190, 18], undefined, [0, 1, 3]),
        judge('Thinking Step', ai?.children[1], [380, 368, 131, 18], undefined, [0, 1, 3]),
        judge('Answer', byText('p', '최근 6개월(6월'), [380, 401, 756, 42]),
        judge('그래프 제안 라벨', byText('p', '이런 그래프로'), [380, 458, 180, 18], 'text'),
        ...charts.map((c, i) => judge(`Chart Card ${i + 1}`, c, [380 + i * 191.5, 486, 181.5, 239])),
        judge('다시 답변 받기', byText('button', '다시 답변'), [380, 740, 113, 28]),
        judge('데이터 표로 보기', byText('button', '데이터 표로'), [503, 740, 124, 28]),
        judge('Chat Composer', document.querySelector('form'), [380, 803, 756, 158]),
        judge('Disclaimer', byText('p', 'AI가'), [661, 981, 196, 18], 'text'),
      ];
    },
  };

  window.__verify = (page) => pages[page]();
})();
