import { useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { DOMAIN_OPTIONS } from '../../data/mock';
import { cx } from '../../utils/cx';
import { Button } from '../Button/Button';
import { Dropdown } from '../Dropdown/Dropdown';
import { IconButton } from '../IconButton/IconButton';
import styles from './ChatComposer.module.css';

export const COMPOSER_MAX_LENGTH = 1000;

type ChatComposerProps = {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (value: string) => void;
  scope: string;
  onScopeChange: (scope: string) => void;
  /** 엔진 오프라인 등 */
  disabled?: boolean;
  textareaRef?: React.Ref<HTMLTextAreaElement>;
};

/**
 * Figma: Chat Composer (3:1034)
 * Empty: placeholder + Send 비활성 / Focused: 브랜드 보더 / Filled: Send 활성 / Disabled: 엔진 오프라인
 */
export function ChatComposer({
  value,
  onChange,
  onSubmit,
  scope,
  onScopeChange,
  disabled,
  textareaRef,
}: ChatComposerProps) {
  const [focused, setFocused] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const imageRef = useRef<HTMLInputElement>(null);
  const canSend = !disabled && value.trim().length > 0;

  const submit = (e?: FormEvent) => {
    e?.preventDefault();
    if (canSend) onSubmit(value.trim());
  };

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      submit();
    }
  };

  return (
    <form
      className={cx(
        styles.box,
        (focused || value.length > 0) && !disabled && styles.active,
        disabled && styles.disabled,
      )}
      onSubmit={submit}
    >
      <div className={styles.topRow}>
        <textarea
          ref={textareaRef}
          className={cx(styles.input, 't-body')}
          placeholder="무엇이든 물어보세요...."
          aria-label="질문 입력"
          value={value}
          maxLength={COMPOSER_MAX_LENGTH}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onKeyDown={onKeyDown}
        />
        <Dropdown
          ariaLabel="검색 범위"
          icon="layers"
          value={scope}
          options={DOMAIN_OPTIONS}
          onChange={onScopeChange}
          disabled={disabled}
        />
      </div>

      <div className={styles.bottomRow}>
        <div className={styles.actions}>
          <Button variant="ghost" iconLeft="circle-plus" disabled={disabled} onClick={() => fileRef.current?.click()}>
            파일 첨부
          </Button>
          <Button variant="ghost" iconLeft="image" disabled={disabled} onClick={() => imageRef.current?.click()}>
            이미지 첨부
          </Button>
          {/* ⚠ 첨부 후 UI는 시안 없음 — 파일 선택만 연결 */}
          <input ref={fileRef} type="file" hidden />
          <input ref={imageRef} type="file" accept="image/*" hidden />
        </div>
        <div className={styles.send}>
          <span className={cx(styles.counter, 't-body')} aria-live="polite">
            {value.length}/{COMPOSER_MAX_LENGTH}
          </span>
          <IconButton type="submit" icon="arrow-right" label="전송" variant="primary" size="medium" disabled={!canSend} />
        </div>
      </div>
    </form>
  );
}
