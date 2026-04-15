/**
 * 优先级分布横条 + 图例。
 * 三色段（红/琥珀/绿）按比例分配宽度，0 计数的段不渲染。
 * 非零段最小宽度 4% 保证可见。
 */
import { Priority } from '../../types/todo';
import { useI18n } from '../../hooks/useI18n';
import styles from './PriorityBar.module.scss';

interface PriorityBarProps {
  /** 各优先级的待办数量分布 */
  distribution: Record<Priority, number>;
  /** 待办总数，用于计算各段百分比 */
  total: number;
}

export function PriorityBar({ distribution, total }: PriorityBarProps) {
  const { t } = useI18n();

  const items = [
    { priority: Priority.High, label: t('priority.high'), cls: 'high', count: distribution[Priority.High] },
    { priority: Priority.Medium, label: t('priority.medium'), cls: 'medium', count: distribution[Priority.Medium] },
    { priority: Priority.Low, label: t('priority.low'), cls: 'low', count: distribution[Priority.Low] },
  ];

  return (
    <div className={styles.wrapper}>
      <div className={styles.label}>{t('dashboard.priorityDistribution')}</div>
      <div className={styles.bar}>
        {items.map((item) => {
          const pct = total > 0 ? (item.count / total) * 100 : 0;
          if (pct === 0) return null;
          return (
            <div
              key={item.priority}
              className={`${styles.segment} ${styles[item.cls]}`}
              style={{ flexBasis: `${Math.max(pct, 4)}%` }}
            />
          );
        })}
        {total === 0 && <div className={styles.emptyBar} />}
      </div>
      <div className={styles.legend}>
        {items.map((item) => (
          <div key={item.priority} className={styles.legendItem}>
            <span className={`${styles.dot} ${styles[item.cls]}`} />
            <span className={styles.legendLabel}>{item.label}</span>
            <span className={styles.legendCount}>{item.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
