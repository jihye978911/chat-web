# chat-web 프로젝트 규칙

Figma `장지혜 / UI Design`(fileKey `kF2u98AdJDA2juji5ddXfl`)을 구현한 분석 어시스턴트 웹 UI.
조사 문서: `docs/research/` (00~05).

## 스택
- React 18 + Vite 5 + TypeScript (strict)
- 스타일: **CSS Modules + CSS 변수(디자인 토큰)**. Tailwind/CSS-in-JS 사용 안 함.
- 외부 UI/아이콘/차트 라이브러리 없음. 아이콘·차트 그래픽은 Figma에서 내려받은 SVG.

## 명령
- `npm run dev` — 개발 서버 (http://localhost:5173)
- `npm run build` — 타입체크(`tsc --noEmit`) + 프로덕션 빌드
- `npm run typecheck`

## 폴더
```
src/
  assets/        Figma SVG (icons/, charts/, theme-toggle/, logo-mark.svg) — 직접 수정 금지
  styles/        tokens.css(토큰), global.css(리셋·텍스트 스타일 .t-h1/.t-body/.t-label/.t-caption)
  components/    재사용 컴포넌트 (컴포넌트명/컴포넌트명.tsx + .module.css)
  layout/        AppShell(사이드바·시스템 컨트롤), CenteredPage
  pages/         HomePage(AImain), SearchPage(Search/Search-Empty), ChatPage(ChatList)
  data/mock.ts   목업 데이터 (Figma 문구) — API 연동 시 교체
  utils/
```

## 코딩 규칙
1. **색·간격·크기·폰트는 반드시 `tokens.css` 변수 사용.** 하드코딩 금지 (Figma에 토큰이 없는 값만 예외, 주석으로 근거 표기).
2. 토큰 이름은 Figma 변수 `Group/Role/Variant` → `--group-role-variant`.
3. 텍스트는 Figma Text Style 클래스(`t-h1`, `t-body`, `t-label`, `t-caption`)로 지정.
4. 새 UI를 만들기 전에 `components/`의 기존 컴포넌트(Button, IconButton, Dropdown, PromptCard, CardGrid …)로 조합 가능한지 먼저 확인.
5. 아이콘은 `<Icon name="..." />` 로만 사용 (SVG mask + `currentColor`). 새 아이콘은 Figma Icons 프레임(3:804)에서 받아 `assets/icons/`에 추가.
6. Hover/Pressed/Disabled 등 Figma Variant 상태는 CSS 의사 클래스(`:hover`, `:active`, `:disabled`)나 modifier 클래스로 표현.
7. 시안이 없는 부분을 임의로 만들 때는 코드에 `⚠` 주석을 달고 `docs/research/05-implementation-notes.md`의 "임시 결정"에 기록.
8. 컴포넌트 상단 JSDoc에 대응하는 Figma 노드명/ID를 적는다.
9. 접근성: 아이콘 전용 버튼은 `label` 필수, 토글은 `role="switch"`, 입력은 `aria-label`.

## 반응형 (임시 규칙 — Figma는 1440 데스크톱만 존재)
- 콘텐츠: `max-width: 756px`, 좌우 패딩 20px
- 질문·그래프 카드 행: 4열 → `≤720px` 2열
- 차트 카드 행(`CardGrid variant="chart"`): 최소 181px 자동 열 (1440에서 4열, 768에서 3열, 375에서 1열)
- 사이드바: `≤600px`에서 하단 탭바(56px)로 전환
- 검색바 컨트롤: `≤600px`에서 줄바꿈

## 검증
- 검증 보고서: `docs/verification/verification-report.md`
- 검증 스크립트(브라우저 주입용, 앱 코드 아님): `docs/verification/harness.js`(Figma 좌표 실측), `interaction-tests.js`, `clip-check.js`
- 화면을 바꾸면 위 스크립트로 다시 검증하고, **측정하지 않은 항목은 PASS로 기록하지 않는다.**
