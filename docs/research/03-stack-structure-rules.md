# 3. 기술 스택 · 폴더 구조 · 기존 md 규칙 · 재사용 코드

> **업데이트 (2026-12-01):** 스택은 React + Vite + TypeScript 로 확정, 구현 완료.
> 실제 폴더 구조와 규칙은 루트 `CLAUDE.md`, 구현 내역은 `05-implementation-notes.md` 참고.
> 아래는 구현 전 조사 당시 기록.

## 3-1. 로컬 프로젝트 현황

- 경로: `C:\Users\YUHAN\Downloads\chat web`
- 조사 시점 상태: **빈 폴더** (숨김 파일 포함 0개, git 저장소 아님)
  - `package.json`, 소스 코드, 설정 파일 없음
  - `CLAUDE.md`, `README.md`, `AGENTS.md` 등 **기존 md 규칙 파일 없음**
  - 이 조사로 생성된 파일만 `docs/research/` 아래 존재

## 3-2. 기술 스택

| 항목 | 상태 |
|------|------|
| 프레임워크 | 미정 (코드 없음) |
| 스타일링 | 미정 |
| 패키지 매니저 | 미정 |
| Figma MCP 기본 출력 | React + Tailwind (참고용일 뿐, 프로젝트 스택으로 변환 필요) |

### 제안 (승인 필요)
- 후보 A: **React + Vite + TypeScript + CSS 변수(토큰)** — 디자인 토큰을 `:root` CSS 변수로 1:1 매핑, 컴포넌트 단위 구현
- 후보 B: 순수 HTML/CSS/JS — 정적 시안 재현 목적일 때
- 아이콘: `lucide-react`(또는 lucide 정적 SVG) 사용 가능성 높음 — 단 Figma SVG와 동일 여부 검증 필요
- 차트: 직접 SVG 또는 경량 라이브러리(Recharts 등) — 미결정

## 3-3. 제안 폴더 구조 (승인 필요, 미생성)

```
chat web/
├─ docs/research/            # 본 조사 문서 (생성됨)
├─ public/
│  └─ fonts/                 # Asta Sans (라이선스 확인 후)
├─ src/
│  ├─ assets/icons/ logo.svg # Figma에서 다운로드한 SVG
│  ├─ styles/tokens.css      # 컬러/타이포/간격 토큰
│  ├─ components/
│  │  ├─ Button/ IconButton/ Dropdown/ PromptCard/
│  │  ├─ StatusIndicator/ ThemeToggle/ ChatComposer/ SearchBar/
│  │  ├─ Keyword/ GraphCard/ ChatBubble/ AIMessageHeader/
│  │  ├─ ThinkingStep/ ChartOptionCard/ EmptyState/
│  │  └─ layout/ (Sidebar, SystemControls, AppShell)
│  └─ pages/ Home(AImain) / Search / Chat
└─ CLAUDE.md                 # (선택) 프로젝트 규칙 신규 작성
```

## 3-4. 기존 md 규칙

- 로컬: 없음
- Figma 파일 내 문서/설명 텍스트 프레임: 없음 (Figma 코멘트는 미조회)
- 따라서 **코딩 컨벤션·네이밍·커밋 규칙 등은 새로 정해야 함**

## 3-5. 재사용 가능한 코드 / 자산

| 대상 | 재사용 여부 |
|------|-------------|
| 로컬 기존 코드 | 없음 |
| Code Connect 매핑 | 확인 안 됨 (로컬 컴포넌트 없음 → 매핑 대상 없음) |
| Figma 컴포넌트 세트 | 재사용 단위로 그대로 코드 컴포넌트화 가능 (Button, IconButton, Dropdown 등 01 문서 1-4 참고) |
| Figma 변수 | `tokens.css`로 그대로 변환 가능 (이름 체계 `Group/Role/Variant`) |
| 반복 패턴 | 사이드바·System Controls·Disclaimer가 4개 화면 공통 → AppShell 레이아웃으로 1회 구현. 4열 카드 행 3곳 공통 |
