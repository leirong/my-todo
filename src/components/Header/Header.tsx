/** 顶部导航栏：Logo + 搜索 + 主题切换 + 语言切换 */
import { useI18n } from '../../hooks/useI18n';
import { SearchBar } from '../SearchBar/SearchBar';
import { ThemeToggle } from '../ThemeToggle/ThemeToggle';
import { LangToggle } from '../LangToggle/LangToggle';
import styles from './Header.module.scss';

export function Header() {
  const { t } = useI18n();

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <h1 className={styles.title}>
          <svg
            className={styles.logo}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M9 11l3 3L22 4" />
            <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
          </svg>
          {t('app.title')}
        </h1>
        <div className={styles.controls}>
          <SearchBar />
          <ThemeToggle />
          <LangToggle />
        </div>
      </div>
    </header>
  );
}
