/** 语言切换按钮。在 EN / CN 之间切换。 */
import { useI18n } from '../../hooks/useI18n';
import styles from './LangToggle.module.scss';

export function LangToggle() {
  const { locale, setLocale } = useI18n();

  const toggle = () => {
    setLocale(locale === 'en' ? 'zh' : 'en');
  };

  return (
    <button className={styles.toggle} onClick={toggle} aria-label="Switch language">
      <span className={styles.label}>{locale === 'en' ? 'EN' : 'CN'}</span>
    </button>
  );
}
