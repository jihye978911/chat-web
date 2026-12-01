import { useEffect, useRef, useState } from 'react';
import { Button } from '../components/Button/Button';
import { CardGrid } from '../components/CardGrid/CardGrid';
import { ChatComposer } from '../components/ChatComposer/ChatComposer';
import { AIMessageHeader } from '../components/chat/AIMessageHeader';
import { ChartOptionCard } from '../components/chat/ChartOptionCard';
import { ChatBubble } from '../components/chat/ChatBubble';
import { ThinkingStep } from '../components/chat/ThinkingStep';
import type { ChatTurn } from '../data/mock';
import { Disclaimer } from '../layout/CenteredPage';
import styles from './ChatPage.module.css';

type ChatPageProps = {
  turns: ChatTurn[];
  scope: string;
  onScopeChange: (scope: string) => void;
  onSend: (text: string) => void;
  onRetry: (aiTurnId: string) => void;
  engineConnected: boolean;
};

/** Figma: light/ChatList-CreditReport (11:426) */
export function ChatPage({ turns, scope, onScopeChange, onSend, onRetry, engineConnected }: ChatPageProps) {
  const [draft, setDraft] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [turns]);

  return (
    <div className={styles.page}>
      <div ref={scrollRef} className={styles.scroll}>
        <div className={styles.conversation}>
          {turns.map((turn) =>
            turn.role === 'user' ? (
              <ChatBubble key={turn.id} message={turn.text} />
            ) : (
              <article key={turn.id} className={styles.aiTurn}>
                <AIMessageHeader meta={turn.meta} />
                <ThinkingStep status={turn.status === 'done' ? 'done' : 'active'} label={turn.step} />
                {turn.status === 'done' && (
                  <>
                    <p className={`${styles.answer} t-body`}>{turn.answer}</p>
                    {turn.charts && (
                      <section className={styles.suggestions}>
                        <p className={`${styles.suggestionsLabel} t-caption`}>{turn.chartsLabel}</p>
                        <CardGrid variant="chart">
                          {turn.charts.map((c) => (
                            <ChartOptionCard key={c.title} option={c} onSelect={(opt) => onSend(`'${opt.title}' ${opt.subtitle.split(' · ')[0]}로 보고서 만들어줘`)} />
                          ))}
                        </CardGrid>
                      </section>
                    )}
                    <div className={styles.actions}>
                      <Button variant="ghost" iconLeft="refresh-cw" onClick={() => onRetry(turn.id)}>
                        다시 답변 받기
                      </Button>
                      {/* ⚠ 표 보기 화면은 시안 없음 */}
                      <Button variant="ghost" iconLeft="file-text">
                        데이터 표로 보기
                      </Button>
                    </div>
                  </>
                )}
              </article>
            ),
          )}
        </div>
      </div>

      <div className={styles.composer}>
        <ChatComposer
          value={draft}
          onChange={setDraft}
          onSubmit={(text) => {
            onSend(text);
            setDraft('');
          }}
          scope={scope}
          onScopeChange={onScopeChange}
          disabled={!engineConnected}
        />
        <Disclaimer className={styles.disclaimer} />
      </div>
    </div>
  );
}
