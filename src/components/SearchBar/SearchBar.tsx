import { useState, type FormEvent } from 'react';
import { CATEGORY_OPTIONS, FILTER_OPTIONS } from '../../data/mock';
import { cx } from '../../utils/cx';
import { Button } from '../Button/Button';
import { Dropdown } from '../Dropdown/Dropdown';
import { Icon } from '../Icon/Icon';
import styles from './SearchBar.module.css';

type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (value: string) => void;
  category: string;
  onCategoryChange: (value: string) => void;
  filter: string;
  onFilterChange: (value: string) => void;
};

/**
 * Figma: Search Bar (5:325) — Default=빈 상태, Filled=검색어 입력(Border/Brand/Primary)
 */
export function SearchBar({
  value,
  onChange,
  onSubmit,
  category,
  onCategoryChange,
  filter,
  onFilterChange,
}: SearchBarProps) {
  const [focused, setFocused] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (value.trim()) onSubmit(value.trim());
  };

  return (
    <form role="search" className={cx(styles.bar, (focused || value) && styles.filled)} onSubmit={submit}>
      <Icon name="search" className={styles.searchIcon} />
      <input
        type="search"
        className={cx(styles.input, 't-body')}
        placeholder="검색어를 입력하세요"
        aria-label="검색어"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      />
      <div className={styles.controls}>
        <Dropdown
          ariaLabel="카테고리"
          icon="layers"
          value={category}
          options={CATEGORY_OPTIONS}
          onChange={onCategoryChange}
        />
        <Dropdown
          ariaLabel="검색 필터"
          label={filter === FILTER_OPTIONS[0] ? '검색 필터' : filter}
          value={filter}
          options={FILTER_OPTIONS}
          onChange={onFilterChange}
        />
        <Button type="submit" variant="primary" size="medium">
          검색
        </Button>
      </div>
    </form>
  );
}
