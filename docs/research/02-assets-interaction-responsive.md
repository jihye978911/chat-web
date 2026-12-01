# 2. 이미지 · 아이콘 · 인터랙션 · 반응형

## 2-1. 이미지 / 에셋

| 항목 | 내용 |
|------|------|
| 비트맵 이미지 | **없음** (사진/일러스트 PNG·JPG 사용 안 함) |
| 로고 | SVG 벡터 그룹 1종 (34×34 검정 rounded 박스 안 흰 심볼) |
| 상태 도트 | 7px ellipse (SVG로 export 됨, CSS로 대체 가능) |
| Theme Toggle | 화면에서는 통째로 SVG 1장으로 export 됨 → 실제로는 컴포넌트로 구현해야 함 |
| 차트 | Chart Option Card 안 막대/선/파이/도넛은 벡터 도형 → 정적 이미지가 아니라 데이터 기반 렌더링 대상 |
| 에셋 URL | Figma MCP 임시 URL(7일 만료). 구현 시 로컬로 다운로드 필요 |
| 프레임 밖 Vector 1~7 | 손글씨 낙서 → 구현 대상 아님 |

## 2-2. 아이콘

`AImain Components > Icons`(3:804) 에 15종 정의. 이름이 Lucide 아이콘 명명과 일치함(추정).

| 아이콘 | 크기 | 사용처 |
|--------|------|--------|
| book-open | 14 | 사이드바 "가이드" |
| message-square | 14 | 사이드바 "채팅 목록" |
| search | 14 | 사이드바 "검색", Search Bar, Empty State |
| activity | 14 | 프롬프트/그래프 카드 |
| file-text | 14 | 카드, "데이터 표로 보기" |
| trending-up | 14 | 카드 |
| shield-check | 14 | 카드 |
| refresh-cw | 14 | "추천 질문 새로고침", "다시 답변 받기", "검색 조건 초기화" |
| layers | 14 | Scope/카테고리 드롭다운 |
| chevron-down | 14 | 드롭다운 |
| circle-plus | 14 | 파일 첨부 |
| image | 14 | 이미지 첨부 |
| arrow-right | 14 | 전송 |
| sun / moon | 16 | Theme Toggle |

- Stroke 토큰: `Stroke/Icon/Default` 1, `Stroke/Icon/Large` 1.5
- 색상: 기본 Foreground/Neutral/Secondary, Primary 버튼 위 흰색, Disabled 회색

## 2-3. 인터랙션 (컴포넌트 Variant에서 도출)

| 대상 | 상태 | 확인된 시각 변화 |
|------|------|-----------------|
| Button / Icon Button | Default → Hover → Pressed → Disabled | Primary: `#5b3fe8`→`#4d36c0`→`#3f2d99`, Disabled `#eaeaea`/`#b8bbbc`. Secondary/Ghost: 투명/`#f4f6f9`→`#ebeef3`→`#dae3ef` |
| Icon Button (Ghost) | Selected | `Surface/Brand/Subtle` 배경 — 사이드바 현재 페이지 표시 (Search 화면=검색, ChatList 화면=채팅 목록) |
| Dropdown | Hover/Pressed/Open/Disabled | Open: 브랜드 subtle 배경 + 브랜드 텍스트 + chevron 위로 |
| Prompt Card | Hover/Pressed | Hover: 보더 진해짐, Pressed: 배경 `#f4f6f9`/`#eef` 계열 |
| Chat Composer | Empty/Focused/Filled/Disabled | Focused·Filled: 보더 `Border/Brand/Primary`. Empty/Focused: Send 비활성(회색). Filled: Send 활성(브랜드) + 카운터 "21/1000" |
| Search Bar | Default/Filled | Filled: 브랜드 보더 |
| Theme Toggle | Light/Dark × 4 state | 노브 위치 좌/우, sun/moon |
| Status Indicator | Connected/Disconnected | 녹색 "분석 엔진 연결됨" / 회색 "분석 엔진 연결 끊김" |
| Thinking Step | Done/Active/Pending | 도트 녹색/브랜드/회색, 텍스트 진하기 차이 |

### 화면 흐름 (추정 — 프로토타입 연결 정보 미확인)
- 사이드바: 가이드 / 채팅 목록 / 검색 화면 전환
- AImain: 프롬프트 카드 클릭 → 질문 입력 또는 즉시 전송 → ChatList 화면
- "추천 질문 새로고침" → 카드 4개 교체
- Search: 검색어 입력 → 결과 / 결과 없음(Search-Empty) → "검색 조건 초기화", 추천 키워드 클릭
- ChatList: "이 그래프로 만들기", "다시 답변 받기", "데이터 표로 보기"
- 입력 최대 1000자 카운터

> 애니메이션/트랜지션(duration, easing), 프로토타입 링크, 포커스 링, 로딩 상태(Active Thinking 중 화면)는 **확인되지 않음**.

## 2-4. 반응형

| 항목 | 상태 |
|------|------|
| 디자인된 브레이크포인트 | **1440 데스크톱 1종만 존재** |
| 태블릿/모바일 시안 | 없음 |
| 유추 가능한 규칙 | 사이드바 76 고정 + 콘텐츠 756 고정폭 중앙 정렬, 카드는 `flex:1` 4열 |
| 결정 필요 | 756 미만 폭에서 카드 열 수(2열/1열?), 사이드바 축소·하단탭 전환 여부, 세로 높이 짧을 때 중앙정렬 유지 여부, System Controls 위치 |
