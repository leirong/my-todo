/** CSS conic-gradient 圆环进度条，中心显示百分比数字。 */
import { useI18n } from '../../hooks/useI18n';
import styles from './ProgressRing.module.scss';

interface ProgressRingProps {
  /** 完成百分比（0–100），驱动圆环填充角度和中心数字 */
  percentage: number;
}

export function ProgressRing({ percentage }: ProgressRingProps) {
  const { t } = useI18n();

  return (
    <div className={styles.wrapper}>
      <div className={styles.label}>{t('dashboard.completionRate')}</div>
      <div
        className={styles.ring}
        style={
          { '--progress': `${percentage}%` } as React.CSSProperties
        }
      >
        <span className={styles.percentage}>{percentage}%</span>
      </div>
    </div>
  );
}
