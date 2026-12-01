/**
 * 목업 데이터 — Figma 시안의 문구를 그대로 옮긴 값.
 * 실제 API가 정해지면 이 파일을 대체한다.
 */
import type { IconName } from '../components/Icon/Icon';

export const USER_NAME = '이승연';

export const DOMAIN_OPTIONS = ['전체 도메인', '설비', '생산', '품질', '안전', '자재'] as const;
export const CATEGORY_OPTIONS = ['전체 카테고리', '그래프', '보고서', '작업일지', '정비 이력'] as const;
export const FILTER_OPTIONS = ['전체 기간', '최근 7일', '최근 30일', '최근 6개월'] as const;

export type Prompt = { label: string; icon: IconName };

/** 추천 질문 세트. 첫 세트가 Figma(AImain) 시안, 나머지는 새로고침용 임시 문구 */
export const PROMPT_SETS: Prompt[][] = [
  [
    { label: '설비 이상 징후 원인과\n조치 이력 찾아줘', icon: 'activity' },
    { label: '이번 주 현장 작업일지\n요약해줘', icon: 'file-text' },
    { label: '자재 입출고 데이터에서\n이상 패턴 분석해줘', icon: 'trending-up' },
    { label: '안전 점검 체크리스트\n초안 작성해줘', icon: 'shield-check' },
  ],
  [
    { label: '라인별 불량률 추이를\n그래프로 보여줘', icon: 'trending-up' },
    { label: '지난달 정비 이력\n정리해줘', icon: 'file-text' },
    { label: '냉각수 온도 이상 구간\n찾아줘', icon: 'activity' },
    { label: '이번 달 안전 점검\n미이행 항목 알려줘', icon: 'shield-check' },
  ],
];

export const POPULAR_KEYWORDS = [
  '설비 가동률',
  '불량률 추이',
  '작업일지',
  '안전 점검',
  '자재 입출고',
  '냉각수 온도',
  '라인별 생산량',
  '정비 이력',
];
export const POPULAR_KEYWORDS_UPDATED_AT = '오늘 09:00 기준';

export type RecentGraph = { title: string; meta: string; icon: IconName };

export const RECENT_GRAPHS: RecentGraph[] = [
  { title: '설비별 월간 가동률 추이', meta: '11월 28일 · 선 그래프', icon: 'trending-up' },
  { title: '라인별 불량률 비교', meta: '11월 27일 · 막대 그래프', icon: 'activity' },
  { title: '자재 입출고 현황', meta: '11월 25일 · 막대 그래프', icon: 'file-text' },
  { title: '안전 점검 이행률', meta: '11월 21일 · 선 그래프', icon: 'shield-check' },
];

/** Figma(Search-Empty) 시안의 추천 키워드 */
export const SUGGESTED_KEYWORDS = ['냉각수 펌프', '펌프 진동', '설비 진동 이력', '냉각수 온도', '정비 이력'];

export type ChartOption =
  | {
      type: 'bar';
      title: string;
      subtitle: string;
      bars: Array<{ label: string; height: number; highlight?: boolean }>;
    }
  | { type: 'line'; title: string; subtitle: string; axis: [string, string] }
  | { type: 'pie' | 'donut'; title: string; subtitle: string; legend: [string, string, string] };

export const CREDIT_CHART_OPTIONS: ChartOption[] = [
  {
    type: 'bar',
    title: '월별 사용량 비교',
    subtitle: '막대 그래프 · 6~11월',
    bars: [
      { label: '6', height: 49 },
      { label: '7', height: 58 },
      { label: '8', height: 63 },
      { label: '9', height: 55 },
      { label: '10', height: 80, highlight: true },
      { label: '11', height: 72 },
    ],
  },
  { type: 'line', title: '누적 사용 추이', subtitle: '선 그래프 · 평균 대비', axis: ['6월', '누적 24,600'] },
  { type: 'pie', title: '기능별 사용 비중', subtitle: '파이 그래프 · 6개월 합계', legend: ['분석 46%', '보고서 32%', '검색 22%'] },
  { type: 'donut', title: '팀별 사용 비중', subtitle: '도넛 그래프 · 6개월 합계', legend: ['생산 41%', '품질 34%', '설비 25%'] },
];

export type ChatTurn =
  | { id: string; role: 'user'; text: string }
  | {
      id: string;
      role: 'ai';
      status: 'thinking' | 'done';
      meta: string;
      step: string;
      answer: string;
      chartsLabel?: string;
      charts?: ChartOption[];
    };

/** Figma(ChatList-CreditReport) 시안의 대화 */
export const SAMPLE_CONVERSATION: ChatTurn[] = [
  { id: 'u-sample', role: 'user', text: '최근 6개월 월별 크레딧 사용량 데이터로 보고서 만들어줘' },
  {
    id: 'a-sample',
    role: 'ai',
    status: 'done',
    meta: '답변 완료 · 오후 6:42',
    step: '분석 완료 · 4단계 · 6초',
    answer:
      '최근 6개월(6월~11월) 크레딧 사용량을 정리했어요. 총 24,600 크레딧을 사용했고, 10월이 5,200 크레딧으로 가장 많았어요.\n보고서에 넣을 그래프 형태를 골라 주시면 선택한 그래프로 보고서를 만들어 드릴게요.',
    chartsLabel: '이런 그래프로 보고서를 만들 수 있어요',
    charts: CREDIT_CHART_OPTIONS,
  },
];
