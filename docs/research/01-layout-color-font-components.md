# 1. 레이아웃 그리드 · 컬러 · 폰트 · 컴포넌트

출처: `get_metadata`, `get_variable_defs`(3:125, 3:803, 10:414, 11:426), `get_design_context`(3:125), 스크린샷.

## 1-1. 레이아웃 / 그리드

> Figma 레이아웃 그리드(Layout Grid) 설정은 MCP 응답에서 **확인되지 않음**. 아래는 Auto Layout과 좌표로 역산한 값.

| 항목 | 값 | 근거 |
|------|----|------|
| 기준 화면 | 1440 × 1024 (`Size/Screen/*`) | 4개 화면 모두 동일 |
| 사이드바 | 고정 폭 76px (`Size/Sidebar/Width`), 높이 100%, 우측 1px 보더 `#eaeaea` | 3:126 |
| 사이드바 내부 | 세로 Auto Layout, gap 15, padding-top 25, 가운데 정렬 (로고 34 → Nav 아이콘버튼 28×3) | 3:126 |
| 콘텐츠 컬럼 | 폭 756px 고정 (`Size/Content/Width`), x=380 | 메인영역(76~1440) 기준 **수평 중앙**: 76+(1364/2)=758 = 380+378 |
| 콘텐츠 세로 위치 | 화면마다 다름 (AImain top 245, Search 217, Search-Empty 185, ChatList 70) → 세로 중앙 정렬로 추정 | 좌표 |
| 카드 그리드 | 4열, gap 10, 각 181.5px (`flex: 1`) — Prompt Card / Graph Card / Chart Option Card 공통 | 3:167, 6:527, 11:567 |
| 섹션 간격 | padding-top 방식: 15 / 25 / 20 / 35 | Subtext, Prompt Cards, Refresh, Input |
| 상단 우측 System Controls | right 10px?(x=1265, w=165 → 우측여백 10), top 20, gap 20 | 3:236 |
| Disclaimer | 콘텐츠 하단, 가운데 정렬 텍스트 | 3:235 |
| Spacing 스케일 | 5 · 10 · 15 · 20 · 25 · 35 (5 단위) | 변수 |
| Radius | 12 (`Radius/12`), 9999 (`Radius/Full`) | 변수 |
| Elevation | `Elevation/Raised`: 0 1 3 0 `#00000038` | 변수 |

## 1-2. 컬러 토큰 (Light 모드만 확인)

| 그룹 | 토큰 | 값 |
|------|------|----|
| Background | Background/Neutral/Primary | `#f4f6f9` |
| Surface | Surface/Neutral/Primary | `#ffffff` |
| | Surface/Neutral/Secondary | `#f4f6f9` |
| | Surface/Neutral/Hover | `#ebeef3` |
| | Surface/Neutral/Pressed | `#dae3ef` |
| | Surface/Neutral/Disabled | `#eaeaea` |
| | Surface/Neutral/Strong / StrongHover / StrongPressed | `#6a6e72` / `#4d5151` / `#343634` |
| | Surface/Inverse/Primary | `#1c1c1c` |
| | Surface/Brand/Primary / Hover / Pressed | `#5b3fe8` / `#4d36c0` / `#3f2d99` |
| | Surface/Brand/Subtle | `#d6d8f5` |
| Foreground | Foreground/Neutral/Primary | `#1c1c1c` |
| | Foreground/Neutral/Secondary | `#6a6e72` |
| | Foreground/Neutral/Tertiary | `#a2a4a7` |
| | Foreground/Neutral/Disabled | `#b8bbbc` |
| | Foreground/Inverse/Primary / Secondary | `#ffffff` / `#f4f6f9` |
| | Foreground/Brand/Primary | `#5b3fe8` |
| | Foreground/Success/Primary | `#2e7d51` |
| Border | Border/Neutral/Subtle | `#eaeaea` |
| | Border/Neutral/Default | `#dae3ef` |
| | Border/Neutral/Strong | `#c2cddd` |
| | Border/Brand/Primary | `#5b3fe8` |
| Gradient | Gradient/Accent (Start→End) | `#a13d99` → `#5b3fe8` (이름 "이승연님") |
| | Gradient/Brand (Start→Mid→End) | `#1c1c1c` → `#241c52` → `#5b3fe8` ("무엇이 궁금하신가요?") |

- Dark 모드: Theme Toggle 컴포넌트(Mode=Dark)는 있으나 **dark 화면·dark 토큰 값은 확인되지 않음**.

## 1-3. 폰트 / 타이포그래피

| 스타일 | Family | Weight | Size | Line-height | Letter-spacing |
|--------|--------|--------|------|-------------|----------------|
| Head/H1 | Asta Sans | 700 Bold | 28 | 28 | 0 |
| Body/Body1 | Asta Sans | 400 Regular | 14 | 21 | -0.28 (-2%) |
| Label/Label1 | Asta Sans | 400 Regular | 13 | 18.2 | 0 |
| Caption/Caption1 | Asta Sans | 500 Medium | 12 | 18 | 0 |

- 사용 Weight: 400, 500, 700. 폰트 파일은 Figma에서 제공되지 않음(별도 로드 필요).
- 차트 카드 제목(예: "월별 사용량 비교")은 시각적으로 Body보다 크고 굵게 보임 → 해당 스타일 미확인(04 문서 누락 항목).

## 1-4. 컴포넌트 목록 (Variants)

| 컴포넌트 | Variant 축 | 크기 | 비고 |
|----------|-----------|------|------|
| Button | Type(Primary/Secondary/Ghost) × Size(Small 28/Medium 32) × State(Default/Hover/Pressed/Disabled) | h28/h32, pill | 좌 아이콘 + 라벨(Label1), 우 아이콘 슬롯 숨김 |
| Icon Button | Type × Size × State(+Ghost만 Selected) | 28/32 원형 | 사이드바 Nav = Ghost Small, 선택 시 `Surface/Brand/Subtle` 배경 |
| Dropdown (Scope) | State(Default/Hover/Pressed/Open/Disabled) | 120×32 pill | layers 아이콘 + "전체 도메인" + chevron, Open 시 chevron 위·브랜드 배경 |
| Prompt Card | State(Default/Hover/Pressed) | 180×112, r12, padding 15 | 2줄 Caption + 하단 아이콘 |
| Status Indicator | Status(Connected/Disconnected) | — | 7px 도트(녹색/회색) + Caption |
| Theme Toggle | Mode(Light/Dark) × State(4) | 60×28, 노브 22 | sun/moon 아이콘 |
| Logo | — | 34×34, r12, 검정 배경 | 벡터 그룹 |
| Chat Composer | State(Empty/Focused/Filled/Disabled) | 756×158, r12 | Placeholder, Scope 드롭다운, 파일/이미지 첨부, 카운터 0/1000, Send(32 원형) |
| Search Bar | State(Default/Filled) | 756×52 | 검색아이콘 + 입력 + "전체 카테고리" 드롭다운 + "검색 필터" 드롭다운 + 검색 버튼(Primary) |
| Keyword (chip) | — (instance) | h28 pill | 순위 숫자 + 키워드 |
| Graph Card | — (instance) | 181.5×112 | 제목, 날짜·그래프 종류, 아이콘 |
| Chat Bubble | — | 우측 정렬, 보더 박스 | 사용자 메시지 |
| AI Message Header | — | — | "분석 어시스턴트"(Brand) + 상태·시간(Tertiary) |
| Thinking Step | Status(Done/Active/Pending) | — | 도트 색: 녹색 / 브랜드 / 회색 |
| Chart Option Card | Type(Bar/Line/Pie/Donut) | 181×239 | 제목, 부제, 차트, "이 그래프로 만들기" 버튼 |
| Empty State | — | — | 아이콘 배지 32 + 제목 + 설명 + "검색 조건 초기화" 버튼 |
