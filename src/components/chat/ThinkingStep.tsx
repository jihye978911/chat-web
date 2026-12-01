import { cx } from '../../utils/cx';
import { StatusDot, type DotTone } from '../StatusDot/StatusDot';
import styles from './chat.module.css';

export type ThinkingStatus = 'done' | 'active' | 'pending';

const TONE: Record<ThinkingStatus, DotTone> = { done: 'success', active: 'brand', pending: 'neutral' };

/** Figma: Thinking Step (10:429) — 완료 후에는 Done 한 줄로 접음 */
export function ThinkingStep({ status, label }: { status: ThinkingStatus; label: string }) {
  return (
    <div className={cx(styles.thinking, styles[`thinking_${status}`], 't-caption')} aria-live="polite">
      <StatusDot tone={TONE[status]} />
      <span>{label}</span>
    </div>
  );
}
