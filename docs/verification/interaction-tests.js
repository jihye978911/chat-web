/*
 * 검증용 인터랙션 테스트 (브라우저에서 주입해 실행, 앱 코드 아님)
 * 결과: PASS / FAIL / WARNING — 자동화로 확인 불가한 항목은 여기 넣지 않고 문서에 Not tested로 기록
 */
(function () {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const T = (s, t) => $$(s).find((e) => e.textContent.trim().startsWith(t));
  const nav = (l) => $(`aside button[aria-label^="${l}"]`);
  const setValue = (el, v) => {
    const proto = el.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    Object.getOwnPropertyDescriptor(proto, 'value').set.call(el, v);
    el.dispatchEvent(new Event('input', { bubbles: true }));
  };
  const key = (el, k, opts = {}) =>
    el.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true, ...opts }));
  const color = (el, p) => getComputedStyle(el)[p];
  /** 색상 전환(150ms) 완료 대기 */
  const TRANSITION = 350;
  const BRAND = 'rgb(91, 63, 232)';

  async function run() {
    const results = [];
    const check = (id, name, ok, evidence, warn) =>
      results.push({ id, name, verdict: ok ? (warn ? 'WARNING' : 'PASS') : 'FAIL', evidence });

    // --- 네비게이션 ---
    $('aside button[aria-label="홈으로"]').click();
    await wait(200);
    check('N1', '로고 → 홈(AImain)', !!T('h1', '안녕하세요'), `h1="${$('h1')?.textContent}"`);
    check('N2', '홈에서 사이드바 선택 없음', !$('aside [aria-current="page"]'), `aria-current=${!!$('aside [aria-current]')}`);
    nav('검색').click();
    await wait(200);
    check('N3', '검색 메뉴 → Search 화면 + Selected', !!T('h1', '무엇을 찾고') && nav('검색').getAttribute('aria-current') === 'page' && color(nav('검색'), 'color') === BRAND,
      `h1="${$('h1')?.textContent}", aria-current=${nav('검색').getAttribute('aria-current')}, icon=${color(nav('검색'), 'color')}`);
    nav('채팅 목록').click();
    await wait(300);
    check('N4', '채팅 목록 메뉴 → Chat 화면 + Selected', !!$('article') && nav('채팅 목록').getAttribute('aria-current') === 'page',
      `article=${$$('article').length}, aria-current=${nav('채팅 목록').getAttribute('aria-current')}`);
    const before = location.href + $('main').innerHTML.length;
    nav('가이드').click();
    await wait(200);
    check('N5', '가이드 메뉴', before === location.href + $('main').innerHTML.length, '클릭 시 화면 변화 없음 (목적지 시안 없음 — 의도된 임시 처리)', true);
    check('N6', '깨진 링크(<a href>) 없음', $$('a[href]').length === 0, `a[href] 개수=${$$('a[href]').length} (SPA 버튼 내비게이션)`);

    // --- 홈: 입력 ---
    $('aside button[aria-label="홈으로"]').click();
    await wait(200);
    const ta = () => $('form textarea');
    const send = () => $('form button[type=submit]');
    const form = () => $('form');
    check('I1', '빈 입력 → 전송 비활성', send().disabled, `disabled=${send().disabled}`);
    setValue(ta(), '   ');
    await wait(50);
    check('I2', '공백만 입력 → 전송 비활성', send().disabled, `disabled=${send().disabled}`);
    setValue(ta(), '');
    T('section[aria-label="추천 질문"] button', '설비').click();
    await wait(TRANSITION);
    check('I3', '추천 카드 클릭 → 입력창 채움', ta().value === '설비 이상 징후 원인과 조치 이력 찾아줘', `value="${ta().value}"`);
    check('I4', 'Filled 상태: 브랜드 보더 + 전송 활성', color(form(), 'borderTopColor') === BRAND && !send().disabled && color(send(), 'backgroundColor') === BRAND,
      `border=${color(form(), 'borderTopColor')}, send.disabled=${send().disabled}, send.bg=${color(send(), 'backgroundColor')}`);
    check('I5', '글자 수 카운터 갱신', T('form span', `${ta().value.length}/1000`) !== undefined, `counter="${T('form span', ta().value.length + '/')?.textContent}"`);
    check('I6', 'maxLength=1000', ta().maxLength === 1000, `maxLength=${ta().maxLength}`);
    const ev = new KeyboardEvent('keydown', { key: 'Enter', shiftKey: true, bubbles: true, cancelable: true });
    ta().dispatchEvent(ev);
    check('I7', 'Shift+Enter → 전송 안 함(줄바꿈 허용)', !ev.defaultPrevented && !!T('h1', '안녕하세요'), `defaultPrevented=${ev.defaultPrevented}`);
    const firstSet = $$('section[aria-label="추천 질문"] button').map((b) => b.textContent).join('|');
    T('button', '추천 질문 새로고침').click();
    await wait(100);
    const secondSet = $$('section[aria-label="추천 질문"] button').map((b) => b.textContent).join('|');
    check('I8', '추천 질문 새로고침 → 카드 교체', firstSet !== secondSet && $$('section[aria-label="추천 질문"] button').length === 4, `4장 유지, 내용 변경=${firstSet !== secondSet}`);

    // --- 드롭다운 ---
    const dd = () => $('form button[aria-haspopup]');
    dd().click();
    await wait(TRANSITION);
    check('D1', '드롭다운 열기: Open 스타일 + 메뉴 표시', dd().getAttribute('aria-expanded') === 'true' && !!$('[role=listbox]') && color(dd(), 'color') === BRAND,
      `expanded=${dd().getAttribute('aria-expanded')}, color=${color(dd(), 'color')}, chevron=${getComputedStyle(dd().lastElementChild).transform}`);
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await wait(100);
    check('D2', 'Esc로 닫힘', !$('[role=listbox]'), `listbox=${!!$('[role=listbox]')}`);
    dd().click();
    await wait(100);
    document.body.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
    await wait(100);
    check('D3', '바깥 클릭으로 닫힘', !$('[role=listbox]'), `listbox=${!!$('[role=listbox]')}`);
    dd().click();
    await wait(100);
    T('[role=listbox] button', '품질').click();
    await wait(100);
    check('D4', '옵션 선택 → 라벨 변경·닫힘', dd().textContent.includes('품질') && !$('[role=listbox]'), `label="${dd().textContent}"`);

    // --- 전송 → 채팅 ---
    setValue(ta(), '테스트 질문입니다');
    await wait(50);
    key(ta(), 'Enter');
    await wait(150);
    const lastAi = () => $$('article').filter((a) => a.querySelector('[aria-live]')).pop();
    check('C1', 'Enter 전송 → 채팅 화면 이동 + 사용자 말풍선', !!$('article') && !!T('p', '테스트 질문입니다'), `bubble=${!!T('p', '테스트 질문입니다')}`);
    const thinking = $$('article > div[aria-live]').pop();
    check('C2', '전송 직후 Thinking Active(브랜드 도트)', !!thinking && thinking.textContent.includes('데이터 불러오기') && color(thinking.querySelector('span'), 'backgroundColor') === BRAND,
      `text="${thinking?.textContent}", dot=${thinking && color(thinking.querySelector('span'), 'backgroundColor')}`);
    await wait(1400);
    const done = $$('article > div[aria-live]').pop();
    check('C3', '1.2초 후 Done(녹색 도트) + 답변 표시', done.textContent.includes('분석 완료') && color(done.querySelector('span'), 'backgroundColor') === 'rgb(46, 125, 81)' && !!T('p', "'테스트 질문입니다'"),
      `text="${done.textContent}", dot=${color(done.querySelector('span'), 'backgroundColor')}`);
    check('C4', '전송 후 입력창 비움 + 범위 선택 유지', $('form textarea').value === '' && $('form button[aria-haspopup]').textContent.includes('품질'),
      `value="${$('form textarea').value}", scope="${$('form button[aria-haspopup]').textContent}"`);
    const sc = $('main > div > div');
    check('C5', '새 메시지로 자동 스크롤(맨 아래)', Math.abs(sc.scrollHeight - sc.clientHeight - sc.scrollTop) <= 2, `scrollTop=${sc.scrollTop}, max=${sc.scrollHeight - sc.clientHeight}`);
    const nBefore = $$('p').filter((p) => p.textContent.includes('보고서 만들어줘')).length;
    T('button', '이 그래프로 만들기').click();
    await wait(150);
    check('C6', '"이 그래프로 만들기" → 요청 메시지 전송', $$('p').filter((p) => p.textContent.includes('보고서 만들어줘')).length > nBefore, `마지막 말풍선="${$$('main p').filter((p) => p.textContent.includes('그래프로 보고서')).pop()?.textContent}"`);
    await wait(1400);
    const firstRetry = T('button', '다시 답변 받기');
    firstRetry.click();
    await wait(100);
    const firstAi = $('article');
    check('C7', '다시 답변 받기 → Thinking 상태로 전환', firstAi.textContent.includes('데이터 불러오기'), `firstAi="${firstAi.children[1].textContent}"`);
    await wait(1400);
    check('C8', '시안 대화 재답변 후 차트 4장 유지', firstAi.querySelectorAll('article').length === 4 && firstAi.textContent.includes('분석 완료 · 4단계'), `charts=${firstAi.querySelectorAll('article').length}`);

    // --- 검색 ---
    nav('검색').click();
    await wait(200);
    const bar = () => $('form[role=search]');
    const input = () => $('input[type=search]');
    bar().requestSubmit();
    await wait(100);
    check('S1', '빈 검색어 제출 무시', !!T('h2', '인기 키워드'), `인기 키워드 표시=${!!T('h2', '인기 키워드')}`);
    T('button', '1  설비 가동률').click();
    await wait(150);
    const countText = () => $$('section span').find((s) => /^\d+건$/.test(s.textContent))?.textContent;
    const resultCards = () => $$('section').find((s) => s.querySelector('h2')?.textContent.includes('검색 결과'))?.querySelectorAll('div > button').length ?? 0;
    check('S2', '인기 키워드 클릭 → 검색 실행 + 결과 카드', input().value === '설비 가동률' && countText() === '1건' && resultCards() === 1,
      `value="${input().value}", count="${countText()}", 결과 카드=${resultCards()}`);
    setValue(input(), '냉각수 펌프 진동 이력');
    key(input(), 'Enter');
    bar().requestSubmit();
    await wait(150);
    check('S3', '결과 없음 → Empty State + 추천 키워드', !!T('p', '검색 결과가 없어요') && !!T('h2', '이런 키워드로') && !!T('span', '0건'), `0건=${!!T('span', '0건')}`);
    check('S4', 'Filled 검색바 브랜드 보더', color(bar(), 'borderTopColor') === BRAND, `border=${color(bar(), 'borderTopColor')}`);
    T('button', '펌프 진동').click();
    await wait(150);
    check('S5', '추천 키워드 클릭 → 재검색', input().value === '펌프 진동' && !!T('h2', "'펌프 진동'"), `value="${input().value}"`);
    T('button', '검색 조건 초기화').click();
    await wait(150);
    check('S6', '검색 조건 초기화 → 기본 화면', input().value === '' && !!T('h2', '인기 키워드') && color(bar(), 'borderTopColor') === 'rgb(218, 227, 239)', `value="${input().value}"`);
    const cat = $('form[role=search] button[aria-haspopup]');
    cat.click();
    await wait(100);
    T('[role=listbox] button', '보고서').click();
    await wait(100);
    check('S7', '카테고리 드롭다운 선택', cat.textContent.includes('보고서'), `label="${cat.textContent}"`);

    // --- 테마 ---
    const tg = $('button[role=switch]');
    tg.click();
    await wait(100);
    const darkOk = document.documentElement.dataset.theme === 'dark' && tg.getAttribute('aria-checked') === 'true' && tg.querySelector('img').src.includes('dark-');
    tg.click();
    await wait(100);
    check('T1', '테마 토글 Light↔Dark (상태·SVG 교체)', darkOk && document.documentElement.dataset.theme === 'light' && tg.querySelector('img').src.includes('light-'),
      `dark→light 왕복, img=${tg.querySelector('img').src.split('/').pop()}`);

    // --- 접근성 ---
    const unnamed = $$('button').filter((b) => !(b.getAttribute('aria-label') || b.textContent.trim()));
    check('A1', '모든 버튼에 접근 가능한 이름', unnamed.length === 0, `이름 없는 버튼=${unnamed.length}`);
    return results;
  }

  window.__runInteractionTests = run;
})();
