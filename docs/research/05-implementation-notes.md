# 5. 구현 노트 (React + Vite + TS)

- 구현일: 2026-12-01
- 선택된 스택: **React 18 + Vite 5 + TypeScript + CSS Modules + CSS 변수 토큰** (사용자 승인)
- 환경: Node.js LTS를 winget으로 설치 (v26.14.0 / npm 11.21.3)
- 프로젝트 규칙: 루트 [`CLAUDE.md`](../../CLAUDE.md)

## 구현 범위

| Figma 화면 | 구현 | 비고 |
|------------|------|------|
| light/AImain (3:125) | `pages/HomePage.tsx` | 질문 카드 클릭 → 입력창 채움 → 전송 시 채팅 화면으로 이동 |
| light/Search (6:300) | `pages/SearchPage.tsx` (기본 상태) | 인기 키워드/추천 키워드 클릭 → 즉시 검색 |
| light/Search-Empty (7:368) | `pages/SearchPage.tsx` (결과 0건) | "검색 조건 초기화" → 기본 상태 |
| light/ChatList-CreditReport (11:426) | `pages/ChatPage.tsx` | 시안 대화를 초기 데이터로 표시 |

| Figma 컴포넌트 | 코드 |
|----------------|------|
| Button (3:820) | `components/Button` |
| Icon Button (3:917) | `components/IconButton` |
| Dropdown (3:970) | `components/Dropdown` |
| Prompt Card (3:991) / Graph Card | `components/PromptCard` (공용) |
| Status Indicator (3:1001) | `components/StatusIndicator` (+ `StatusDot`) |
| Theme Toggle (3:1008) | `components/ThemeToggle` (상태별 Figma SVG 사용) |
| Logo (3:1033) | `components/Logo` |
| Chat Composer (3:1034) | `components/ChatComposer` |
| Search Bar (5:325) | `components/SearchBar` |
| Chat Bubble / AI Message Header / Thinking Step / Chart Option Card (10:414) | `components/chat/*` |
| Empty State (7:503) | `components/EmptyState` |
| Keyword chip | `Button variant="secondary"` 재사용 |

## 검증 결과 (1440×1024, 브라우저 실측 vs Figma)

| 화면 | 항목 | Figma | 구현 |
|------|------|-------|------|
| AImain | 콘텐츠 x / y | 380 / 245 | 380 / 248 (세로 중앙 정렬로 3px 차이) |
| AImain | 카드 폭 | 181.5 | 181.5 |
| AImain | Disclaimer y | 790 | 793 |
| AImain | System Controls x,y | 1265, 20 | 1265, 20 |
| Search-Empty | 제목 y / 검색바 y | 185 / 295 | 185 / 295 |
| Search-Empty | Disclaimer y | 822 | 821 |
| ChatList | 말풍선 y / AI 턴 y / 입력창 y / Disclaimer y | 257 / 335 / 803 / 981 | 257 / 335 / 803 / 981 |

- Asta Sans(Google Fonts) 로딩 확인. 빌드(`tsc --noEmit && vite build`) 통과, 콘솔 에러 없음.
- 375px 모바일에서 가로 스크롤 없음 확인.

> **검증 (2026-12-01):** 상세 결과는 [`docs/verification/verification-report.md`](../verification/verification-report.md).
> 아래 실측표는 구현 직후 값이며, 검증 후 AI 홈은 Figma와 Δ 0으로 맞춰짐.

## 서브페이지 (시안 대기 — 2026-12-01 결정)

Figma에는 화면 4개만 있어 서브페이지는 **디자이너 시안이 추가될 때까지 구현 보류**.

| 서브페이지 | 진입점 | 현재 동작 |
|-----------|--------|-----------|
| 채팅 목록 (대화 히스토리) | 사이드바 "채팅 목록" | 샘플 대화 1개로 바로 이동 |
| 가이드 | 사이드바 "가이드" | 동작 없음 |
| 그래프 전체 보기 | 검색 화면 "전체 보기" | 동작 없음 |
| 데이터 표로 보기 | 채팅 답변 "데이터 표로 보기" | 동작 없음 |

## 임시 결정 (시안 없음 → 확인 필요)

| # | 항목 | 현재 구현 |
|---|------|-----------|
| 1 | Dark 테마 색상 | `tokens.css`의 `[data-theme='dark']` 임시 팔레트. 차트 SVG는 Light 색 그대로 |
| 2 | 반응형 | 콘텐츠 756 최대폭 / 질문·그래프 카드 4→2열(≤720) / **차트 카드 최소 181px 자동 열 (승인 2026-12-01)** / 사이드바→하단 탭바(≤600) / 검색바 컨트롤 줄바꿈(≤600) |
| 3 | 드롭다운 펼침 메뉴 | 토큰(흰 배경·보더·r12·Elevation)으로 구성. 옵션 목록도 임시. 아래 공간이 부족하면 위로 펼침 |
| 12 | AI 홈 세로 위치 | **Figma 좌표에 맞춤 — 중앙에서 14.5px 아래 (승인 2026-12-01)** |
| 4 | AI 응답 | 목업: 1.2초 "데이터 불러오기"(Active) 후 고정 문구로 완료 |
| 5 | "이 그래프로 만들기" | 해당 그래프로 보고서를 요청하는 메시지를 전송 |
| 6 | 가이드 메뉴, 데이터 표로 보기, 전체 보기 | 버튼만 배치 (목적지 화면 없음) |
| 7 | 파일/이미지 첨부 | 파일 선택 창만 열림. 첨부 후 UI 없음 |
| 8 | 추천 질문 새로고침 | 2번째 세트는 임시 문구 |
| 9 | 검색 | 목업: "최근에 만든 그래프" 제목에 검색어가 포함되면 결과로 표시 |
| 10 | AImain 전송 버튼 색 | 화면 시안은 빈 상태에서도 보라색이지만, 컴포넌트 규칙(Empty=비활성)을 따름 — **회색 유지 승인 (2026-12-01)** |
| 11 | 애니메이션 | 상태 전환 150ms ease 공통 적용 |
