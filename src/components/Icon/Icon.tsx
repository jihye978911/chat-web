import activity from '../../assets/icons/activity.svg';
import arrowRight from '../../assets/icons/arrow-right.svg';
import bookOpen from '../../assets/icons/book-open.svg';
import chevronDown from '../../assets/icons/chevron-down.svg';
import circlePlus from '../../assets/icons/circle-plus.svg';
import fileText from '../../assets/icons/file-text.svg';
import image from '../../assets/icons/image.svg';
import layers from '../../assets/icons/layers.svg';
import messageSquare from '../../assets/icons/message-square.svg';
import moon from '../../assets/icons/moon.svg';
import refreshCw from '../../assets/icons/refresh-cw.svg';
import search from '../../assets/icons/search.svg';
import shieldCheck from '../../assets/icons/shield-check.svg';
import sun from '../../assets/icons/sun.svg';
import trendingUp from '../../assets/icons/trending-up.svg';
import { cx } from '../../utils/cx';
import styles from './Icon.module.css';

const ICONS = {
  'activity': activity,
  'arrow-right': arrowRight,
  'book-open': bookOpen,
  'chevron-down': chevronDown,
  'circle-plus': circlePlus,
  'file-text': fileText,
  'image': image,
  'layers': layers,
  'message-square': messageSquare,
  'moon': moon,
  'refresh-cw': refreshCw,
  'search': search,
  'shield-check': shieldCheck,
  'sun': sun,
  'trending-up': trendingUp,
} as const;

export type IconName = keyof typeof ICONS;

type IconProps = {
  name: IconName;
  /** 14 (Size/Icon/Default) | 16 (Size/Icon/Large) */
  size?: 14 | 16;
  className?: string;
};

/**
 * Figma Icons(3:804)에서 내려받은 SVG를 mask로 사용해
 * 색상은 `currentColor`(Foreground 토큰)를 따르도록 한다.
 */
export function Icon({ name, size = 14, className }: IconProps) {
  const url = `url("${ICONS[name]}")`;
  return (
    <span
      aria-hidden="true"
      className={cx(styles.icon, className)}
      style={{ width: size, height: size, WebkitMaskImage: url, maskImage: url }}
    />
  );
}
