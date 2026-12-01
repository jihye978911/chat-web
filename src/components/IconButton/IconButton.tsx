import type { ButtonHTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import type { ButtonSize, ButtonVariant } from '../Button/Button';
import { Icon, type IconName } from '../Icon/Icon';
import styles from './IconButton.module.css';

type IconButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  icon: IconName;
  /** 접근성 라벨 (아이콘만 있는 버튼이므로 필수) */
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Ghost 전용 Selected 상태 (사이드바 현재 페이지) */
  selected?: boolean;
};

/** Figma: Icon Button (3:917) — Ghost Small 28 = 사이드바, Primary Medium 32 = 전송 */
export function IconButton({
  icon,
  label,
  variant = 'ghost',
  size = 'small',
  selected,
  className,
  type = 'button',
  ...rest
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      aria-current={selected ? 'page' : undefined}
      className={cx(styles.iconButton, styles[variant], styles[size], selected && styles.selected, className)}
      {...rest}
    >
      <Icon name={icon} />
    </button>
  );
}
