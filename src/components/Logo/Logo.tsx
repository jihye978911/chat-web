import logoMark from '../../assets/logo-mark.svg';
import styles from './Logo.module.css';

/** Figma: Logo (3:1033) — 34×34, Radius/12, Surface/Inverse/Primary */
export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <button type="button" className={styles.logo} onClick={onClick} aria-label="홈으로">
      <img src={logoMark} alt="" className={styles.mark} />
    </button>
  );
}
