import type { ReactNode } from 'react';
import { cx } from '../../utils/cx';
import styles from './CardGrid.module.css';

type CardGridProps = {
  children: ReactNode;
  /**
   * 'fixed'(기본): 4열 → ≤720px 2열 (Prompt/Graph Card)
   * 'chart': 카드 최소 폭 181px 자동 열 (Chart Option Card — 내부 차트가 고정 폭이라 잘림 방지)
   */
  variant?: 'fixed' | 'chart';
};

/** 카드 행 (gap 10, 폭 Fill) */
export function CardGrid({ children, variant = 'fixed' }: CardGridProps) {
  return <div className={cx(styles.grid, variant === 'chart' && styles.chart)}>{children}</div>;
}
