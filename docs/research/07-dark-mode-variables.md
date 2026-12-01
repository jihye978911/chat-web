# 7. 다크모드 변수 정리 (Figma 작업 전 · 제안)

- 작성일: 2026-12-01
- 상태: **제안 단계 — Figma에는 아직 아무것도 만들지 않음**, 코드도 변경 없음
- 대상: Figma `장지혜 / UI Design` 의 화면 4개 + 컴포넌트 시트 3개

## 0. 요청 프롬프트

> 위 피그마 링크에 있는 디자인 시안들을 다크모드로 만들거야.
> 피그마 작업하기 전에 다크모드에 사용될 변수를 표로 정리해줘. 아직 피그마에는 만들지 마.

## 1. 조사 결과 (읽기 전용 확인)

| 항목 | 결과 |
|------|------|
| 변수 위치 | 이 파일의 로컬 변수는 **0개**. 모든 변수는 **외부 라이브러리 컬렉션 `Semantic`** (remote) 에서 가져옴 |
| `Semantic` 컬렉션 | 변수 71개 (색상 32 + 숫자/폰트 39), **모드: `Light` 1개뿐** → Dark 모드 없음 |
| 색상 바인딩 | 화면·컴포넌트의 단색 칠/선 850개 검사 → 보이는 레이어는 **로고 마크(흰색) 20개 벡터만 변수 미연결**, 나머지는 모두 변수 연결 |
| 숨김 레이어 | 버튼의 숨겨진 Label·Icon R 등 `#6a6e72`/`#ffffff` 미연결 30개 (보이지 않음 → 다크 작업에 영향 없음, 정리 권장) |
| 그라데이션 | 제목 그라데이션 2개("이승연님", "무엇이 궁금하신가요?")의 모든 정지점이 Gradient 변수에 연결됨 |
| 그림자 | Theme Toggle 노브 그림자 색이 `Elevation/Raised/Color` 에 연결됨 |
| 컴포넌트 시트 점선 테두리 | `#9966ff` (Figma 기본 컴포넌트 세트 테두리, 디자인 요소 아님) — 제외 |

## 2. 기존 색상 변수 32개 — Light 값 · Dark 제안 값

> Dark 값은 제안입니다. 원칙: 배경이 가장 어둡고 카드(Surface)가 한 단계 밝음 / 글자 위계(Primary > Secondary > Tertiary > Disabled) 유지 / 브랜드 보라 버튼은 그대로, 어두운 바탕 위 보라 글자·선은 밝게 / Hover는 다크에서 더 밝아지는 방향.

### Background · Surface

| 변수 | Light (현재) | Dark (제안) | 쓰이는 곳 (Figma 실측) |
|------|-------------|-------------|------------------------|
| `Background/Neutral/Primary` | `#f4f6f9` | `#111214` | 화면 4개 전체 배경 |
| `Surface/Neutral/Primary` | `#ffffff` | `#1a1b1f` | 사이드바, 질문·그래프·차트 카드, 검색바, 입력창, 말풍선 (⚠ 토글 노브도 사용 → 3장 참고) |
| `Surface/Neutral/Secondary` | `#f4f6f9` | `#26282d` | 키워드 칩, 범위·카테고리·필터 드롭다운, "이 그래프로 만들기", Empty 아이콘 배지 |
| `Surface/Neutral/Hover` | `#ebeef3` | `#2f3238` | Secondary/Ghost 버튼·아이콘 버튼·드롭다운 Hover |
| `Surface/Neutral/Pressed` | `#dae3ef` | `#3a3e46` | Secondary/Ghost Pressed |
| `Surface/Neutral/Disabled` | `#eaeaea` | `#2a2c30` | 비활성 전송 버튼, Primary 버튼 Disabled, 토글 Disabled |
| `Surface/Neutral/Strong` | `#6a6e72` | `#5c6066` | Theme Toggle 트랙 |
| `Surface/Neutral/StrongHover` | `#4d5151` | `#6b7077` | Theme Toggle Hover |
| `Surface/Neutral/StrongPressed` | `#343634` | `#7a7f86` | Theme Toggle Pressed |
| `Surface/Inverse/Primary` | `#1c1c1c` | `#f4f6f9` | 로고 배경 (반전: 다크에선 밝은 로고 박스) — 4장 결정 필요 |
| `Surface/Brand/Primary` | `#5b3fe8` | `#5b3fe8` (유지) | Primary 버튼, 전송 버튼, 검색 버튼 |
| `Surface/Brand/Hover` | `#4d36c0` | `#6b51f0` | Primary Hover (다크에선 밝아짐) |
| `Surface/Brand/Pressed` | `#3f2d99` | `#4d36c0` | Primary Pressed |
| `Surface/Brand/Subtle` | `#d6d8f5` | `#2e2766` | 사이드바 선택 배경, 드롭다운 Open, 차트 보조 막대·범례 점 |

### Foreground (글자·아이콘)

| 변수 | Light (현재) | Dark (제안) | 쓰이는 곳 |
|------|-------------|-------------|-----------|
| `Foreground/Neutral/Primary` | `#1c1c1c` | `#f1f3f6` | 제목, 차트 카드 제목, 말풍선, 입력된 검색어, Empty 제목 |
| `Foreground/Neutral/Secondary` | `#6a6e72` | `#b4b8bd` | 아이콘 대부분(약 180개), 버튼 라벨, 키워드, 답변 본문, 범례 |
| `Foreground/Neutral/Tertiary` | `#a2a4a7` | `#8f949a` | 부제·설명, 카운터, Disclaimer, 차트 축, 차트 회색 계열 범례 점 |
| `Foreground/Neutral/Disabled` | `#b8bbbc` | `#5a5e64` | 비활성 아이콘·라벨 |
| `Foreground/Inverse/Primary` | `#ffffff` | `#ffffff` (유지) | 보라 버튼 위 글자·아이콘 (검색, 전송 화살표) |
| `Foreground/Inverse/Secondary` | `#f4f6f9` | `#f4f6f9` (유지) | Theme Toggle 해/달 아이콘 (Strong 트랙 위) |
| `Foreground/Brand/Primary` | `#5b3fe8` | `#a594ff` | "분석 어시스턴트" 이름, 선택된 내비 아이콘, 드롭다운 Open 글자, 차트 강조 막대·선·점·범례 |
| `Foreground/Success/Primary` | `#2e7d51` | `#4cc38a` | 엔진 연결 도트, Thinking Done 도트 |

### Border

| 변수 | Light (현재) | Dark (제안) | 쓰이는 곳 |
|------|-------------|-------------|-----------|
| `Border/Neutral/Subtle` | `#eaeaea` | `#24262b` | 사이드바 오른쪽 선, 선 그래프 격자선 |
| `Border/Neutral/Default` | `#dae3ef` | `#33363d` | 카드·입력창·검색바·키워드 박스 테두리 |
| `Border/Neutral/Strong` | `#c2cddd` | `#4a4f58` | 카드 Hover/Pressed 테두리, 토글 테두리 |
| `Border/Brand/Primary` | `#5b3fe8` | `#8b77ff` | 입력창 Focused/Filled, 검색바 Filled |

### Gradient · Elevation

| 변수 | Light (현재) | Dark (제안) | 쓰이는 곳 |
|------|-------------|-------------|-----------|
| `Gradient/Accent/Start` | `#a13d99` | `#e07ad7` | "이승연님" 그라데이션 시작 |
| `Gradient/Accent/End` | `#5b3fe8` | `#a594ff` | "이승연님" 끝 |
| `Gradient/Brand/Start` | `#1c1c1c` | `#f1f3f6` | "무엇이 궁금하신가요?" 시작 (본문 Primary와 같게) |
| `Gradient/Brand/Mid` | `#241c52` | `#c4bbff` | 50% 지점 |
| `Gradient/Brand/End` | `#5b3fe8` | `#a594ff` | 끝 |
| `Elevation/Raised/Color` | `#00000038` (22%) | `#00000080` (50%) | 토글 노브 그림자 (어두운 바탕에선 더 진하게) |

## 3. 새로 만들어야 할 변수 (제안 3개)

| 새 변수 (가칭) | Light | Dark | 이유 |
|----------------|-------|------|------|
| `Surface/Toggle/Knob` | `#ffffff` | `#f1f3f6` | 노브가 지금 `Surface/Neutral/Primary`를 써서, 다크에서 카드색(`#1a1b1f`)으로 바뀌면 트랙 위에서 안 보임 |
| `Foreground/OnInverse/Primary` | `#ffffff` | `#1c1c1c` | 로고 마크(흰색 벡터 20개)가 **변수 미연결** → 로고 배경이 반전되면 마크가 사라짐. 마크를 이 변수에 연결 |
| `Foreground/OnBrand/Primary` *(선택)* | `#ffffff` | `#ffffff` | 지금 `Foreground/Inverse/Primary`가 "보라 버튼 위 글자" 역할. 이름이 역할과 달라 혼동 위험 → 이름 정리 원하면 분리 (안 해도 동작은 같음) |

## 4. 대비 검사 (WCAG, 제안 값 기준)

| 조합 | Light | Dark | 비고 |
|------|------:|-----:|------|
| Primary 글자 / Surface | 17.04 | 15.48 | AA ✔ |
| Primary 글자 / Background | 15.74 | 16.86 | AA ✔ |
| Secondary 글자 / Surface | 5.14 | 8.63 | AA ✔ |
| Secondary 글자 / 칩(Surface Secondary) | 4.75 | 7.40 | AA ✔ |
| Tertiary 글자 / Background | **2.31** | 6.13 | Light는 AA 미달(기존 시안), Dark는 충족 |
| Tertiary 글자 / Surface | **2.50** | 5.63 | 〃 |
| Disabled 글자 / Surface | 1.93 | 2.64 | 비활성 요소는 기준 예외 |
| Brand 글자 / Surface | 6.32 | 6.78 | AA ✔ |
| 선택 내비 아이콘 / Brand Subtle | 4.52 | 5.18 | AA ✔ |
| 흰 글자 / Brand 버튼 | 6.32 | 6.32 | AA ✔ |
| Success 도트 / Background | 4.65 | 8.46 | 비텍스트 3:1 ✔ |
| Border Brand / Surface | 6.32 | 5.06 | 포커스 표시 3:1 ✔ |
| 토글 아이콘 / Strong 트랙 | 4.75 | 5.84 | ✔ |
| 토글 노브(신규 변수) / Strong 트랙 | 5.14 | 5.69 | ✔ |
| 로고 마크(신규 변수) / Inverse 배경 | 17.04 | 15.74 | ✔ |
| 차트 강조 / 보조 막대 | 4.52 | 5.18 | ✔ |
| 차트 보조 막대 / 카드 | 1.40 | 1.31 | Light와 비슷하게 흐림 — 의도된 보조색이지만 확인 필요 |
| 카드 / 배경 경계 | 1.08 | 1.09 | 두 모드 모두 테두리로 구분 (Light와 같은 구조) |

## 5. Figma 작업 전에 정해야 할 것

| # | 결정 사항 | 선택지 | 제안 |
|---|-----------|--------|------|
| 1 | **Dark 모드를 어디에 추가할지** | ① 원본 라이브러리(`Semantic`)에 Dark 모드 추가 ② 이 파일에 로컬 컬렉션을 새로 만들어 복제 | ① — 변수가 외부 라이브러리 소속이라 이 파일에서는 모드를 추가할 수 없음. 라이브러리 파일 편집 권한·링크 필요 |
| 2 | 로고 처리 | ① 다크에서 반전 (밝은 박스 + 검은 마크, 신규 변수 필요) ② 검은 박스 유지 + 테두리 | ① |
| 3 | 다크 화면 만드는 방식 | ① 화면 4개를 복제해 `dark/…` 프레임으로 두고 Dark 모드 지정 ② 기존 프레임만 모드 전환 | ① (Light/Dark 나란히 비교 가능) |
| 4 | 차트 그래픽 | 차트 색이 이미 변수에 연결돼 있어 모드 전환만으로 바뀜 — 추가 작업 없음 | — |
| 5 | 숨김 레이어 미연결 색 30개 | 정리(변수 연결) 또는 그대로 | 그대로 둬도 화면 영향 없음 |

## 6. 결정 기록

| 날짜 | 결정 | 상태 |
|------|------|------|
| 2026-12-01 | #1 Dark 모드는 **원본 라이브러리(`Semantic`)에 추가** | 승인됨 |
| 2026-12-01 | 원본 라이브러리 파일 위치 확인 | **미확인** — 이 파일의 라이브러리 목록(`get_libraries`)에 구독 중인 라이브러리가 없음(커뮤니티 키트만 표시). `Semantic` 변수는 다른 파일에서 복사·연결된 것으로 보임. 라이브러리 파일 링크와 편집 권한 필요 |
| – | #2 로고 처리, #3 다크 화면 방식 | 미정 (제안: 반전 / `dark/…` 프레임 복제) |
