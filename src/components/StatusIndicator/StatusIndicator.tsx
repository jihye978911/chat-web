import { StatusDot } from '../StatusDot/StatusDot';
import styles from './StatusIndicator.module.css';

/** Figma: Status Indicator (3:1001) — Connected / Disconnected */
export function StatusIndicator({ connected }: { connected: boolean }) {
  return (
    <div className={`${styles.root} t-caption`} role="status">
      <StatusDot tone={connected ? 'success' : 'neutral'} />
      <span>{connected ? '분석 엔진 연결됨' : '분석 엔진 연결 끊김'}</span>
    </div>
  );
}
