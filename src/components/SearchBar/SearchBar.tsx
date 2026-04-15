/**
 * 搜索栏。
 *
 * 移动端：图标按钮，点击展开为全宽输入框覆盖 Header。
 * 平板以上：始终内联显示，搜索图标作为装饰前缀。
 * 输入通过 useDebounce(300ms) 延迟后 dispatch SET_SEARCH。
 */
import { useState, useEffect } from 'react';
import { useI18n } from '../../hooks/useI18n';
import { useDebounce } from '../../hooks/useDebounce';
import { useTodos } from '../../hooks/useTodos';
import { cn } from '../../utils/cn';
import styles from './SearchBar.module.scss';

export function SearchBar() {
  const { t } = useI18n();
  const { dispatch } = useTodos();
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);
  const debouncedQuery = useDebounce(query, 300);

  // 防抖后同步到全局搜索状态
  useEffect(() => {
    dispatch({ type: 'SET_SEARCH', payload: { query: debouncedQuery } });
  }, [debouncedQuery, dispatch]);

  return (
    <div className={cn(styles.searchBar, expanded && styles.expanded)}>
      {/* 移动端：切换展开/收起；平板+：纯装饰图标 */}
      <button
        className={styles.searchIcon}
        onClick={() => setExpanded(!expanded)}
        aria-label="Toggle search"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      </button>

      <input
        type="text"
        className={styles.input}
        placeholder={t('header.search.placeholder')}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onBlur={() => {
          if (!query) setExpanded(false);
        }}
      />

      {/* 清除按钮（有输入时显示） */}
      {query && (
        <button
          className={styles.clear}
          onClick={() => {
            setQuery('');
            setExpanded(false);
          }}
          aria-label="Clear search"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      )}
    </div>
  );
}
