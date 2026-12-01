# 4. 확인된 사실 · 누락 정보 · 위험 요소

## 4-1. 확인된 사실

| 구분 | 내용 | 근거 |
|------|------|------|
| 화면 | Light 테마 4개: AImain, Search, Search-Empty, ChatList-CreditReport (모두 1440×1024) | metadata |
| 레이아웃 | 사이드바 76px 고정, 콘텐츠 756px 고정·메인 영역 수평 중앙 | 좌표/변수 |
| 카드 그리드 | 4열, gap 10, 카드 181.5px | Auto Layout |
| 간격 | 5 단위 스케일 (5/10/15/20/25/35) | 변수 |
| 컬러 | Neutral/Brand/Success/Gradient 토큰 정의 (Brand `#5b3fe8`) | 변수 |
| 폰트 | Asta Sans 단일 패밀리, 4개 텍스트 스타일 (H1 28 / Body 14 / Label 13 / Caption 12) | 변수 |
| 컴포넌트 | Button·IconButton·Dropdown·PromptCard·Status·ThemeToggle·ChatComposer·SearchBar·ChatBubble·AIMessageHeader·ThinkingStep·ChartOptionCard 등 Variant 정의 | 컴포넌트 시트 |
| 상태 | Hover/Pressed/Disabled/Selected/Focused/Filled/Open 시각 정의 존재 | Variant |
| 아이콘 | 14px 13종 + 16px 2종, Lucide 명명 | Icons 프레임 |
| 이미지 | 비트맵 없음, 로고·아이콘 모두 SVG | design context |
| 로컬 | 빈 폴더, 기존 코드·md 규칙·git 없음 | 파일 조회 |

## 4-2. 누락 정보 (결정/추가 자료 필요)

| # | 항목 | 영향 | 제안 |
|---|------|------|------|
| 1 | 기술 스택 지정 | 전체 구현 방향 | React+Vite+TS+CSS 변수 제안 |
| 2 | Figma Layout Grid 설정 | 정확한 그리드 재현 | 현재는 Auto Layout 역산값 사용 |
| 3 | 반응형 시안 (태블릿/모바일) | 작은 화면 레이아웃 | 브레이크포인트·카드 열 수 규칙 결정 필요 |
| 4 | Dark 테마 화면·토큰 값 | 테마 토글 동작 | Dark 변수 모드 존재 여부 확인 필요 |
| 5 | 프로토타입 연결/애니메이션 | 화면 전환·트랜지션 | 기본값(150~200ms ease) 사용 여부 결정 |
| 6 | "가이드" 화면, 채팅 목록(히스토리) 화면 | 사이드바 2개 메뉴 목적지 없음 | 범위 제외 또는 시안 요청 |
| 7 | 차트 카드 제목 등 일부 텍스트 스타일 | 4개 스타일 외 크기 존재 | 해당 노드 상세 조회 필요 |
| 8 | 드롭다운 펼침 메뉴(옵션 리스트) 디자인 | Open 상태 이후 UI | 시안 요청 |
| 9 | 포커스 링/키보드 접근성 스펙 | 접근성 | 기본 규칙 제정 필요 |
| 10 | 실제 데이터/API (질문 전송, 검색, 엔진 상태) | 동작 범위 | 목업 데이터로 진행 여부 |
| 11 | 로딩/에러 상태 (Thinking Active 화면, 엔진 끊김 시 UI) | 상태 처리 | 시안 요청 또는 임의 설계 |
| 12 | 사용자 이름("이승연님") 동적 여부 | 데이터 바인딩 | props 처리 권장 |
| 13 | Asta Sans 폰트 파일·라이선스 | 웹폰트 로딩 | 배포 경로(Google Fonts 등) 확인 |

## 4-3. 위험 요소

| # | 위험 | 가능성 | 영향 | 대응 |
|---|------|--------|------|------|
| 1 | Figma 에셋 URL 7일 만료 | 높음 | 아이콘·로고 누락 | 구현 시작 시 즉시 로컬 다운로드 |
| 2 | Asta Sans 미로딩 시 대체 폰트로 줄바꿈·폭 변화 | 중 | 레이아웃 깨짐 | 폰트 확보 + fallback(Pretendard 등) 지정 |
| 3 | 고정폭(756/1440) 기반 시안 → 작은 화면에서 overflow | 높음 | 모바일 사용 불가 | 반응형 규칙 사전 합의 |
| 4 | Lucide로 아이콘 대체 시 stroke/형태 불일치 | 중 | 시각 차이 | Figma SVG 우선 사용 |
| 5 | Dark 토큰 부재로 테마 토글 구현 불가/임의값 | 중 | 디자인 불일치 | Dark 시안 확인 후 구현 |
| 6 | 그라디언트 텍스트(background-clip) 브라우저 호환 | 낮음 | 텍스트 안 보임 | `-webkit-` 접두사 + fallback 색 |
| 7 | Theme Toggle이 화면에서 단일 SVG로 export됨 | 중 | 상태 전환 불가 | 컴포넌트로 재구현 |
| 8 | 차트가 정적 벡터 → 데이터 연동 시 별도 구현 필요 | 중 | 작업량 증가 | 차트 방식(직접 SVG vs 라이브러리) 결정 |
| 9 | 기존 규칙/컨벤션 부재 | 중 | 일관성 저하 | CLAUDE.md 등 규칙 문서 신규 작성 |
| 10 | 대비: Tertiary `#a2a4a7` on `#f4f6f9` (Disclaimer, 부제) 저대비 | 중 | 접근성(WCAG AA 미달 가능) | 디자이너와 확인 |
