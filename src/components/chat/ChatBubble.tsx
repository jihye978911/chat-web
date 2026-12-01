import styles from './chat.module.css';

/** Figma: Chat Bubble (10:415) — 사용자 메시지, 오른쪽 정렬 */
export function ChatBubble({ message }: { message: string }) {
  return (
    <div className={styles.userTurn}>
      <p className={`${styles.bubble} t-body`}>{message}</p>
    </div>
  );
}
