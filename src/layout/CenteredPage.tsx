import type { ReactNode } from 'react';
import styles from './CenteredPage.module.css';

/**
 * AImain / Search 화면 공통 레이아웃.
 * 콘텐츠(756) + Disclaimer 블록을 메인 영역 가운데(가로·세로)에 둔다.
 */
type CenteredPageProps = {
  children: ReactNode;
  /**
   * 세로 중앙에서 아래로 내릴 거리(px).
   * Figma AImain은 블록이 중앙보다 14.5px 아래에 있음 (승인 2026-12-01: Figma 좌표에 맞춤)
   */
  offsetY?: number;
};

export function CenteredPage({ children, offsetY = 0 }: CenteredPageProps) {
  return (
    <div className={styles.page} style={offsetY ? ({ '--center-offset': `${offsetY * 2}px` } as React.CSSProperties) : undefined}>
      <div className={styles.content}>{children}</div>
      <Disclaimer className={styles.disclaimer} />
    </div>
  );
}

export function Disclaimer({ className }: { className?: string }) {
  return <p className={`${className ?? ''} ${styles.disclaimerText} t-caption`}>AI가 부정확한 정보를 제공할 수 있습니다.</p>;
}
