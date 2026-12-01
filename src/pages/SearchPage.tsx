import { useState } from 'react';
import { Button } from '../components/Button/Button';
import { CardGrid } from '../components/CardGrid/CardGrid';
import { EmptyState } from '../components/EmptyState/EmptyState';
import { PromptCard } from '../components/PromptCard/PromptCard';
import { SearchBar } from '../components/SearchBar/SearchBar';
import {
  CATEGORY_OPTIONS,
  FILTER_OPTIONS,
  POPULAR_KEYWORDS,
  POPULAR_KEYWORDS_UPDATED_AT,
  RECENT_GRAPHS,
  SUGGESTED_KEYWORDS,
  type RecentGraph,
} from '../data/mock';
import { CenteredPage } from '../layout/CenteredPage';
import styles from './SearchPage.module.css';

/** 목업 검색: 검색어의 모든 단어가 최근 그래프 제목에 포함되면 결과로 본다 */
function searchGraphs(query: string): RecentGraph[] {
  const tokens = query.trim().split(/\s+/).filter(Boolean);
  return RECENT_GRAPHS.filter((g) => tokens.every((t) => g.title.includes(t)));
}

/** Figma: light/Search (6:300), light/Search-Empty (7:368) */
export function SearchPage() {
  const [query, setQuery] = useState('');
  const [submitted, setSubmitted] = useState<string | null>(null);
  const [category, setCategory] = useState<string>(CATEGORY_OPTIONS[0]);
  const [filter, setFilter] = useState<string>(FILTER_OPTIONS[0]);

  const runSearch = (q: string) => {
    setQuery(q);
    setSubmitted(q);
  };
  const reset = () => {
    setQuery('');
    setSubmitted(null);
    setCategory(CATEGORY_OPTIONS[0]);
    setFilter(FILTER_OPTIONS[0]);
  };

  const results = submitted ? searchGraphs(submitted) : [];

  return (
    <CenteredPage>
      <h1 className={`${styles.heading} t-h1`}>무엇을 찾고 계신가요?</h1>
      <p className={`${styles.subtext} t-body`}>
        카테고리와 검색 필터를 선택하고
        <br />
        찾고 싶은 키워드를 입력해 보세요
      </p>

      <div className={styles.search}>
        <SearchBar
          value={query}
          onChange={setQuery}
          onSubmit={runSearch}
          category={category}
          onCategoryChange={setCategory}
          filter={filter}
          onFilterChange={setFilter}
        />
      </div>

      {submitted === null ? (
        <>
          <section className={styles.section} aria-labelledby="popular-title">
            <header className={`${styles.sectionHeader} t-caption`}>
              <h2 id="popular-title" className={styles.sectionLabel}>
                인기 키워드
              </h2>
              <span className={styles.sectionMeta}>{POPULAR_KEYWORDS_UPDATED_AT}</span>
            </header>
            <KeywordBox keywords={POPULAR_KEYWORDS.map((k, i) => ({ text: `${i + 1}  ${k}`, value: k }))} onPick={runSearch} />
          </section>

          <section className={styles.section} aria-labelledby="recent-title">
            <header className={styles.sectionHeader}>
              <h2 id="recent-title" className={`${styles.sectionLabel} t-caption`}>
                최근에 만든 그래프
              </h2>
              <Button variant="ghost">전체 보기</Button>
            </header>
            <CardGrid>
              {RECENT_GRAPHS.map((g) => (
                <PromptCard key={g.title} label={`${g.title}\n${g.meta}`} icon={g.icon} />
              ))}
            </CardGrid>
          </section>
        </>
      ) : (
        <>
          <section className={styles.section} aria-labelledby="result-title" aria-live="polite">
            <header className={`${styles.sectionHeader} t-caption`}>
              <h2 id="result-title" className={styles.sectionLabel}>
                '{submitted}' 검색 결과
              </h2>
              <span className={styles.sectionMeta}>{results.length}건</span>
            </header>
            {results.length > 0 ? (
              <CardGrid>
                {results.map((g) => (
                  <PromptCard key={g.title} label={`${g.title}\n${g.meta}`} icon={g.icon} />
                ))}
              </CardGrid>
            ) : (
              <EmptyState
                title="검색 결과가 없어요"
                description={
                  '검색어의 철자를 확인하거나 다른 키워드로 검색해 보세요.\n카테고리와 검색 필터를 전체로 바꾸면 더 많은 결과를 볼 수 있어요.'
                }
                actionLabel="검색 조건 초기화"
                onAction={reset}
              />
            )}
          </section>

          {results.length === 0 && (
            <section className={styles.section} aria-labelledby="suggest-title">
              <h2 id="suggest-title" className={`${styles.sectionLabel} t-caption`}>
                이런 키워드로 검색해 보세요
              </h2>
              <KeywordBox keywords={SUGGESTED_KEYWORDS.map((k) => ({ text: k, value: k }))} onPick={runSearch} />
            </section>
          )}
        </>
      )}
    </CenteredPage>
  );
}

function KeywordBox({
  keywords,
  onPick,
}: {
  keywords: Array<{ text: string; value: string }>;
  onPick: (value: string) => void;
}) {
  return (
    <div className={styles.keywordBox}>
      {keywords.map((k) => (
        <Button key={k.value} variant="secondary" onClick={() => onPick(k.value)}>
          {k.text}
        </Button>
      ))}
    </div>
  );
}
