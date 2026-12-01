import { useState } from 'react';
import darkDefault from '../../assets/theme-toggle/dark-default.svg';
import darkDisabled from '../../assets/theme-toggle/dark-disabled.svg';
import darkHover from '../../assets/theme-toggle/dark-hover.svg';
import darkPressed from '../../assets/theme-toggle/dark-pressed.svg';
import lightDefault from '../../assets/theme-toggle/light-default.svg';
import lightDisabled from '../../assets/theme-toggle/light-disabled.svg';
import lightHover from '../../assets/theme-toggle/light-hover.svg';
import lightPressed from '../../assets/theme-toggle/light-pressed.svg';
import styles from './ThemeToggle.module.css';

export type ThemeMode = 'light' | 'dark';
type VisualState = 'default' | 'hover' | 'pressed';

const ART: Record<ThemeMode, Record<VisualState | 'disabled', string>> = {
  light: { default: lightDefault, hover: lightHover, pressed: lightPressed, disabled: lightDisabled },
  dark: { default: darkDefault, hover: darkHover, pressed: darkPressed, disabled: darkDisabled },
};

type ThemeToggleProps = {
  mode: ThemeMode;
  onChange: (mode: ThemeMode) => void;
  disabled?: boolean;
};

/**
 * Figma: Theme Toggle (3:1008) — Mode(Light/Dark) × State(4).
 * Figma가 상태별 완성 SVG로 내보내므로 상태에 맞는 SVG를 그대로 표시한다.
 */
export function ThemeToggle({ mode, onChange, disabled }: ThemeToggleProps) {
  const [visual, setVisual] = useState<VisualState>('default');
  const src = disabled ? ART[mode].disabled : ART[mode][visual];

  return (
    <button
      type="button"
      role="switch"
      aria-checked={mode === 'dark'}
      aria-label="다크 모드"
      className={styles.toggle}
      disabled={disabled}
      onClick={() => onChange(mode === 'light' ? 'dark' : 'light')}
      onPointerEnter={() => setVisual('hover')}
      onPointerLeave={() => setVisual('default')}
      onPointerDown={() => setVisual('pressed')}
      onPointerUp={() => setVisual('hover')}
    >
      <img src={src} alt="" className={disabled ? styles.artDisabled : styles.art} />
    </button>
  );
}
