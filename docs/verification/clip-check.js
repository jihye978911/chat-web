/*
 * 검증용 잘림(clipping)/넘침 검사 (브라우저 주입, 앱 코드 아님)
 * - 문서 가로 스크롤 여부
 * - 뷰포트 밖으로 나간 요소
 * - 내용이 박스보다 넓어 잘리는 요소 (scrollWidth > clientWidth, overflow hidden/clip)
 * - 형제 요소와 겹치는 텍스트 (같은 부모 안 버튼/텍스트 간)
 */
(function () {
  window.__clipCheck = function () {
    const vw = document.documentElement.clientWidth;
    const issues = [];
    const label = (el) =>
      (el.getAttribute('aria-label') || el.textContent.trim().replace(/\s+/g, ' ').slice(0, 24) || el.tagName) +
      ` <${el.tagName.toLowerCase()}>`;
    const all = [...document.querySelectorAll('main *, aside *, body > div *')].filter((el) => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0 && el.id !== '__ov';
    });
    for (const el of all) {
      const r = el.getBoundingClientRect();
      if (r.right > vw + 0.5 || r.left < -0.5) issues.push(`뷰포트 밖: ${label(el)} [${Math.round(r.left)}→${Math.round(r.right)} / vw ${vw}]`);
      const s = getComputedStyle(el);
      const clips = ['hidden', 'clip'].includes(s.overflowX) || ['hidden', 'clip'].includes(s.overflow);
      if (clips && el.scrollWidth > el.clientWidth + 1 && !el.matches('[data-type]')) {
        issues.push(`내용 잘림: ${label(el)} [scroll ${el.scrollWidth} > client ${el.clientWidth}]`);
      }
      if (el.matches('[data-type]') && el.scrollWidth > el.clientWidth + 1) {
        issues.push(`차트 잘림: ${label(el.closest('article'))} [scroll ${el.scrollWidth} > client ${el.clientWidth}]`);
      }
    }
    // 같은 행 버튼끼리 겹침
    const rows = [...document.querySelectorAll('form, header, nav, [class*="actions"], [class*="keywordBox"], [class*="controls"]')];
    for (const row of rows) {
      const kids = [...row.children].filter((k) => k.getBoundingClientRect().width > 0);
      for (let i = 0; i < kids.length - 1; i++) {
        const a = kids[i].getBoundingClientRect();
        const b = kids[i + 1].getBoundingClientRect();
        const sameLine = Math.abs(a.top - b.top) < 4;
        if (sameLine && a.right > b.left + 1) issues.push(`겹침: ${label(kids[i])} ↔ ${label(kids[i + 1])} [${Math.round(a.right - b.left)}px]`);
      }
    }
    return {
      viewport: `${vw}x${document.documentElement.clientHeight}`,
      docHorizontalScroll: document.documentElement.scrollWidth > vw,
      issues: [...new Set(issues)],
    };
  };
})();
