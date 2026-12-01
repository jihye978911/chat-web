import { useEffect, useId, useRef, useState } from 'react';
import { cx } from '../../utils/cx';
import { Icon, type IconName } from '../Icon/Icon';
import styles from './Dropdown.module.css';

type DropdownProps = {
  value: string;
  options: readonly string[];
  onChange: (value: string) => void;
  /** 트리거 라벨 (없으면 value 표시) */
  label?: string;
  icon?: IconName;
  disabled?: boolean;
  ariaLabel: string;
  className?: string;
};

/**
 * Figma: Dropdown (3:970) — Default/Hover/Pressed/Open/Disabled.
 * ⚠ 펼침 메뉴(옵션 리스트)는 Figma 시안이 없어 토큰만으로 구성한 임시 디자인.
 */
export function Dropdown({ value, options, onChange, label, icon, disabled, ariaLabel, className }: DropdownProps) {
  const [open, setOpen] = useState(false);
  const [dropUp, setDropUp] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const toggle = () => {
    if (!open && rootRef.current) {
      // 아래 공간이 메뉴 높이보다 부족하면 위로 펼침 (옵션 32px + 메뉴 패딩·간격)
      const r = rootRef.current.getBoundingClientRect();
      const menuHeight = options.length * 32 + 20;
      const below = window.innerHeight - r.bottom;
      setDropUp(below < menuHeight && r.top > below);
    }
    setOpen((o) => !o);
  };
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={cx(styles.root, className)}>
      <button
        type="button"
        className={cx(styles.trigger, 't-body', open && styles.open)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={`${ariaLabel}: ${value}`}
        disabled={disabled}
        onClick={toggle}
      >
        {icon && <Icon name={icon} />}
        <span className={styles.label}>{label ?? value}</span>
        <Icon name="chevron-down" className={styles.chevron} />
      </button>
      {open && (
        <ul id={listId} role="listbox" className={cx(styles.menu, dropUp && styles.menuUp)} aria-label={ariaLabel}>
          {options.map((opt) => (
            <li key={opt} role="option" aria-selected={opt === value}>
              <button
                type="button"
                className={cx(styles.option, 't-body', opt === value && styles.optionSelected)}
                onClick={() => {
                  onChange(opt);
                  setOpen(false);
                }}
              >
                {opt}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
