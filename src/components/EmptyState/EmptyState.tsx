import { Button } from '../Button/Button';
import { Icon } from '../Icon/Icon';
import styles from './EmptyState.module.css';

type EmptyStateProps = {
  title: string;
  description: string;
  actionLabel: string;
  onAction: () => void;
};

/** Figma: Search-Empty > Empty State (7:503) */
export function EmptyState({ title, description, actionLabel, onAction }: EmptyStateProps) {
  return (
    <div className={styles.box}>
      <span className={styles.badge}>
        <Icon name="search" />
      </span>
      <div className={styles.message}>
        <p className={`${styles.title} t-body`}>{title}</p>
        <p className={`${styles.description} t-caption`}>{description}</p>
      </div>
      <Button variant="secondary" iconLeft="refresh-cw" onClick={onAction}>
        {actionLabel}
      </Button>
    </div>
  );
}
