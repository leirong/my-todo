/**
 * 空状态组件。
 * isSearchEmpty=false: 无任何待办（剪贴板插画）
 * isSearchEmpty=true:  搜索无匹配（放大镜×插画）
 */
import { useI18n } from '../../hooks/useI18n';
import styles from './EmptyState.module.scss';

interface EmptyStateProps {
  /** 是否为搜索无结果状态；false 显示无待办插画，true 显示搜索无匹配插画 */
  isSearchEmpty?: boolean;
}

export function EmptyState({ isSearchEmpty = false }: EmptyStateProps) {
  const { t } = useI18n();

  return (
    <div className={styles.empty}>
      <svg
        className={styles.illustration}
        viewBox="0 0 120 120"
        fill="none"
      >
        {isSearchEmpty ? (
          // Search empty illustration
          <>
            <circle cx="60" cy="52" r="28" stroke="var(--color-text-tertiary)" strokeWidth="2" strokeDasharray="4 4" />
            <line x1="80" y1="73" x2="95" y2="88" stroke="var(--color-text-tertiary)" strokeWidth="2" strokeLinecap="round" />
            <line x1="52" y1="48" x2="68" y2="56" stroke="var(--color-text-tertiary)" strokeWidth="2" strokeLinecap="round" />
            <line x1="68" y1="48" x2="52" y2="56" stroke="var(--color-text-tertiary)" strokeWidth="2" strokeLinecap="round" />
          </>
        ) : (
          // Empty clipboard illustration
          <>
            <rect x="35" y="20" width="50" height="68" rx="6" stroke="var(--color-text-tertiary)" strokeWidth="2" />
            <rect x="48" y="14" width="24" height="12" rx="4" stroke="var(--color-text-tertiary)" strokeWidth="2" fill="var(--color-bg-secondary)" />
            <line x1="48" y1="42" x2="72" y2="42" stroke="var(--color-text-tertiary)" strokeWidth="2" strokeLinecap="round" strokeDasharray="4 4" />
            <line x1="48" y1="54" x2="68" y2="54" stroke="var(--color-text-tertiary)" strokeWidth="2" strokeLinecap="round" strokeDasharray="4 4" />
            <line x1="48" y1="66" x2="64" y2="66" stroke="var(--color-text-tertiary)" strokeWidth="2" strokeLinecap="round" strokeDasharray="4 4" />
            <circle cx="80" cy="78" r="16" fill="var(--color-bg-secondary)" stroke="var(--color-accent)" strokeWidth="2" />
            <path d="M74 78l4 4 8-8" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}
      </svg>
      <h3 className={styles.title}>
        {isSearchEmpty ? t('empty.noResults') : t('empty.title')}
      </h3>
      <p className={styles.description}>
        {isSearchEmpty ? t('empty.noResultsDescription') : t('empty.description')}
      </p>
    </div>
  );
}
