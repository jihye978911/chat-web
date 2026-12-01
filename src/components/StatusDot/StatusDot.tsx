import { cx } from '../../utils/cx';
import styles from './StatusDot.module.css';

export type DotTone = 'success' | 'brand' | 'neutral';

/** 7px 상태 도트 (Size/Indicator/Default) */
export function StatusDot({ tone }: { tone: DotTone }) {
  return <span aria-hidden="true" className={cx(styles.dot, styles[tone])} />;
}
