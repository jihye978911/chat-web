import type { ButtonHTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import { Icon, type IconName } from '../Icon/Icon';
import styles from './PromptCard.module.css';

type PromptCardProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  /** 2줄 텍스트. 줄바꿈은 `\n` 으로 지정 */
  label: string;
  icon: IconName;
};

/**
 * Figma: Prompt Card (3:991) — Default/Hover/Pressed.
 * 검색 화면의 Graph Card도 같은 형태라 이 컴포넌트를 재사용한다.
 */
export function PromptCard({ label, icon, className, type = 'button', ...rest }: PromptCardProps) {
  return (
    <button type={type} className={cx(styles.card, className)} {...rest}>
      <span className={cx(styles.label, 't-caption')}>{label}</span>
      <Icon name={icon} />
    </button>
  );
}
