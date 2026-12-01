import { useRef, useState } from 'react';
import { Button } from '../components/Button/Button';
import { CardGrid } from '../components/CardGrid/CardGrid';
import { ChatComposer } from '../components/ChatComposer/ChatComposer';
import { PromptCard } from '../components/PromptCard/PromptCard';
import { PROMPT_SETS } from '../data/mock';
import { CenteredPage } from '../layout/CenteredPage';
import styles from './HomePage.module.css';

type HomePageProps = {
  userName: string;
  scope: string;
  onScopeChange: (scope: string) => void;
  onSend: (text: string) => void;
  engineConnected: boolean;
};

/** Figma: light/AImain (3:125) */
export function HomePage({ userName, scope, onScopeChange, onSend, engineConnected }: HomePageProps) {
  const [draft, setDraft] = useState('');
  const [setIndex, setSetIndex] = useState(0);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const prompts = PROMPT_SETS[setIndex];

  return (
    <CenteredPage offsetY={14.5}>
      <h1 className={`${styles.heading} t-h1`}>
        <span className={styles.line1}>
          <span>안녕하세요,</span>
          <span className={styles.accent}>{userName}님</span>
        </span>
        <span className={styles.brand}>무엇이 궁금하신가요?</span>
      </h1>

      <p className={`${styles.subtext} t-body`}>
        자주 쓰는 질문을 선택하거나
        <br />
        직접 질문을 입력해 보세요
      </p>

      <section className={styles.prompts} aria-label="추천 질문">
        <CardGrid>
          {prompts.map((p) => (
            <PromptCard
              key={p.label}
              label={p.label}
              icon={p.icon}
              onClick={() => {
                setDraft(p.label.replace(/\n/g, ' '));
                textareaRef.current?.focus();
              }}
            />
          ))}
        </CardGrid>
      </section>

      <div className={styles.refresh}>
        <Button
          variant="ghost"
          iconLeft="refresh-cw"
          onClick={() => setSetIndex((i) => (i + 1) % PROMPT_SETS.length)}
        >
          추천 질문 새로고침
        </Button>
      </div>

      <div className={styles.input}>
        <ChatComposer
          textareaRef={textareaRef}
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
      </div>
    </CenteredPage>
  );
}
