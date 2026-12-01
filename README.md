# chat-web

Figma 시안(`장지혜 / UI Design`)을 구현한 분석 어시스턴트 웹 UI입니다.

- 스택: React 18 + Vite 5 + TypeScript, CSS Modules + CSS 변수(디자인 토큰)
- 화면: AI 홈, 검색, 검색 결과 없음, 채팅(그래프 제안) — 4개
- 데이터: 목업(`src/data/mock.ts`). 실제 분석 엔진 API는 아직 연결되지 않음
- 배포: https://jihye978911.github.io/chat-web/ — `main`에 푸시하면 GitHub Actions(`.github/workflows/deploy.yml`)가 빌드해 GitHub Pages에 자동 배포

## 실행

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # 타입 체크 + 프로덕션 빌드
```

## 문서

| 문서 | 내용 |
|------|------|
| [CLAUDE.md](CLAUDE.md) | 프로젝트 규칙 (토큰 사용, 폴더 구조, 반응형) |
| [docs/research/](docs/research/00-overview.md) | Figma 조사, 구현 노트, 다크모드 변수 제안 |
| [docs/verification/verification-report.md](docs/verification/verification-report.md) | Figma 대비 검증 보고서 (Pass/Fail/Warning/Not tested/N/A) |

## 남은 작업

- 서브페이지(채팅 목록, 가이드, 그래프 전체 보기, 데이터 표로 보기): Figma 시안 대기
- 다크모드: 원본 `Semantic` 변수 라이브러리에 Dark 모드 추가 예정 (라이브러리 파일 링크 필요)
