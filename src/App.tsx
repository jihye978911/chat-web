import { useEffect, useRef, useState } from 'react';
import type { ThemeMode } from './components/ThemeToggle/ThemeToggle';
import { DOMAIN_OPTIONS, SAMPLE_CONVERSATION, USER_NAME, type ChatTurn } from './data/mock';
import { AppShell, type Page } from './layout/AppShell';
import { ChatPage } from './pages/ChatPage';
import { HomePage } from './pages/HomePage';
import { SearchPage } from './pages/SearchPage';

const MOCK_THINKING_MS = 1200;

function formatTime(date: Date): string {
  const h = date.getHours();
  const m = String(date.getMinutes()).padStart(2, '0');
  return `${h < 12 ? '오전' : '오후'} ${h % 12 === 0 ? 12 : h % 12}:${m}`;
}

export default function App() {
  const [page, setPage] = useState<Page>('home');
  const [theme, setTheme] = useState<ThemeMode>('light');
  const [scope, setScope] = useState<string>(DOMAIN_OPTIONS[0]);
  const [turns, setTurns] = useState<ChatTurn[]>(SAMPLE_CONVERSATION);
  const timers = useRef<number[]>([]);
  const engineConnected = true; // ⚠ 실제 엔진 상태 API 미정 — 목업

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  /** ⚠ 목업 응답: 실제 분석 엔진 API가 정해지면 교체 */
  const answer = (aiId: string, question: string) => {
    const t = window.setTimeout(() => {
      setTurns((prev) =>
        prev.map((turn) =>
          turn.id === aiId && turn.role === 'ai'
            ? {
                ...turn,
                status: 'done',
                meta: `답변 완료 · ${formatTime(new Date())}`,
                step: '분석 완료',
                answer: `'${question}'에 대한 요청을 받았어요.\n(목업 응답) 분석 엔진이 연결되면 실제 결과가 여기에 표시됩니다.`,
              }
            : turn,
        ),
      );
    }, MOCK_THINKING_MS);
    timers.current.push(t);
  };

  const send = (text: string) => {
    const id = `${Date.now()}`;
    const aiId = `a-${id}`;
    setTurns((prev) => [
      ...prev,
      { id: `u-${id}`, role: 'user', text },
      { id: aiId, role: 'ai', status: 'thinking', meta: '답변 중', step: '데이터 불러오기', answer: '' },
    ]);
    setPage('chat');
    answer(aiId, text);
  };

  const retry = (aiId: string) => {
    const idx = turns.findIndex((t) => t.id === aiId);
    const question = [...turns.slice(0, idx)].reverse().find((t) => t.role === 'user');
    setTurns((prev) =>
      prev.map((t) =>
        t.id === aiId && t.role === 'ai' ? { ...t, status: 'thinking', meta: '답변 중', step: '데이터 불러오기' } : t,
      ),
    );
    const original = turns[idx];
    // 시안 대화(차트 포함)는 다시 받아도 같은 결과를 보여준다
    if (original?.role === 'ai' && original.charts) {
      const t = window.setTimeout(() => {
        setTurns((prev) => prev.map((x) => (x.id === aiId ? { ...original, meta: `답변 완료 · ${formatTime(new Date())}` } : x)));
      }, MOCK_THINKING_MS);
      timers.current.push(t);
    } else {
      answer(aiId, question?.role === 'user' ? question.text : '');
    }
  };

  return (
    <AppShell page={page} onNavigate={setPage} theme={theme} onThemeChange={setTheme} engineConnected={engineConnected}>
      {page === 'home' && (
        <HomePage
          userName={USER_NAME}
          scope={scope}
          onScopeChange={setScope}
          onSend={send}
          engineConnected={engineConnected}
        />
      )}
      {page === 'search' && <SearchPage />}
      {page === 'chat' && (
        <ChatPage
          turns={turns}
          scope={scope}
          onScopeChange={setScope}
          onSend={send}
          onRetry={retry}
          engineConnected={engineConnected}
        />
      )}
    </AppShell>
  );
}
