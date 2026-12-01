import type { ReactNode } from 'react';
import { IconButton } from '../components/IconButton/IconButton';
import { Logo } from '../components/Logo/Logo';
import { StatusIndicator } from '../components/StatusIndicator/StatusIndicator';
import { ThemeToggle, type ThemeMode } from '../components/ThemeToggle/ThemeToggle';
import styles from './AppShell.module.css';

export type Page = 'home' | 'search' | 'chat';

type AppShellProps = {
  page: Page;
  onNavigate: (page: Page) => void;
  theme: ThemeMode;
  onThemeChange: (mode: ThemeMode) => void;
  engineConnected: boolean;
  children: ReactNode;
};

/** 4개 화면 공통: Sidebar(76) + System Controls(우상단) + 메인 영역 */
export function AppShell({ page, onNavigate, theme, onThemeChange, engineConnected, children }: AppShellProps) {
  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar}>
        <Logo onClick={() => onNavigate('home')} />
        <nav className={styles.nav} aria-label="주요 메뉴">
          {/* ⚠ '가이드' 화면은 시안 없음 — 버튼만 배치 */}
          <IconButton icon="book-open" label="가이드 (준비 중)" />
          <IconButton
            icon="message-square"
            label="채팅 목록"
            selected={page === 'chat'}
            onClick={() => onNavigate('chat')}
          />
          <IconButton icon="search" label="검색" selected={page === 'search'} onClick={() => onNavigate('search')} />
        </nav>
      </aside>

      <div className={styles.systemControls}>
        <StatusIndicator connected={engineConnected} />
        <ThemeToggle mode={theme} onChange={onThemeChange} />
      </div>

      <main className={styles.main}>{children}</main>
    </div>
  );
}
