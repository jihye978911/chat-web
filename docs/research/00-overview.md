# 조사 개요 (Figma → 구현 사전 조사)

- 조사일: 2026-12-01
- 대상: Figma 파일 `장지혜` (fileKey `kF2u98AdJDA2juji5ddXfl`), 페이지 `UI Design` (node `0:1`)
- 상태: 조사 완료 → 스택 승인(React+Vite+TS) → **4개 화면 구현 완료** (05 문서 참고)

## 원본 요청 (프롬프트)

> 위 피그마 링크에서 디자인화면과 토큰, 이미지, 폰트 및 기존 md 규칙을 확인해.
> 1. 레이아웃 그리드, 그리드, 컬러, 폰트, 컴포넌트를 분석해줘.
> 2. 이미지, 아이콘 인터랙션, 반응형 요구사항을 확인해줘.
> 3. 기술 스택, 폴더구조, 기존 md 규칙과 재사용 코드 확인해줘.
> 4. 확인된 사실과 누락정보, 위험요소를 표로 정리해줘.
> 5. 조사 결과를 로컬 md 파일에 각각 기록해줘.
> 6. 구현 코드는 수정하지 말고 조사 결과를 보고한 뒤 승인을 기다려.

## 문서 목록

| # | 파일 | 내용 |
|---|------|------|
| 1 | [01-layout-color-font-components.md](01-layout-color-font-components.md) | 레이아웃 그리드, 컬러, 폰트, 컴포넌트 |
| 2 | [02-assets-interaction-responsive.md](02-assets-interaction-responsive.md) | 이미지, 아이콘, 인터랙션, 반응형 |
| 3 | [03-stack-structure-rules.md](03-stack-structure-rules.md) | 기술 스택, 폴더 구조, 기존 md 규칙, 재사용 코드 |
| 4 | [04-facts-gaps-risks.md](04-facts-gaps-risks.md) | 확인된 사실 / 누락 정보 / 위험 요소 표 |
| 5 | [05-implementation-notes.md](05-implementation-notes.md) | 구현 범위, 실측 검증, 임시 결정 목록 |
| 7 | [07-dark-mode-variables.md](07-dark-mode-variables.md) | 다크모드 변수 표 (Light/Dark 제안 값, 신규 변수, 대비) |
| 6 | [../verification/verification-report.md](../verification/verification-report.md) | Figma 대비 검증 보고서 (Pass/Fail/Warning/Not tested/N/A) |

## Figma 페이지 구성 (최상위 노드)

| Node | 이름 | 종류 | 크기 |
|------|------|------|------|
| 3:125 | light/AImain | 화면 (AI 메인/홈) | 1440×1024 |
| 6:300 | light/Search | 화면 (검색 기본) | 1440×1024 |
| 7:368 | light/Search-Empty | 화면 (검색 결과 없음) | 1440×1024 |
| 11:426 | light/ChatList-CreditReport | 화면 (대화 + 그래프 제안) | 1440×1024 |
| 3:803 | AImain Components | 컴포넌트 시트 | 964×2756 |
| 5:325 | Search Bar | 컴포넌트 세트 | 796×164 |
| 10:414 | Chat Components | 컴포넌트 시트 | 874×598 |
| 12:570~576 | Vector 1~7 | 프레임 밖 손글씨 낙서 (UI 아님) | — |
