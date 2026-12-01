import styles from './chat.module.css';

/** Figma: AI Message Header (10:417) — 이름 고정, meta로 상태·시간 */
export function AIMessageHeader({ meta }: { meta: string }) {
  return (
    <div className={`${styles.aiHeader} t-caption`}>
      <span className={styles.aiName}>분석 어시스턴트</span>
      <span className={styles.aiMeta}>{meta}</span>
    </div>
  );
}
