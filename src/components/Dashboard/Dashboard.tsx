/**
 * 统计数据看板。
 * 移动端默认折叠（手风琴），平板以上始终展开。
 * 无待办时不渲染。
 */
import { useMemo, useState } from 'react';
import { useTodos } from '../../hooks/useTodos';
import { useI18n } from '../../hooks/useI18n';
import { computeStats } from '../../utils/stats';
import { StatCard } from './StatCard';
import { ProgressRing } from './ProgressRing';
import { PriorityBar } from './PriorityBar';
import { cn } from '../../utils/cn';
import styles from './Dashboard.module.scss';

export function Dashboard() {
  const { state } = useTodos();
  const { t } = useI18n();
  const [collapsed, setCollapsed] = useState(true);

  const stats = useMemo(() => computeStats(state.todos), [state.todos]);

  if (state.todos.length === 0) return null;

  return (
    <div className={styles.dashboard}>
      <button
        className={styles.header}
        onClick={() => setCollapsed((c) => !c)}
      >
        <h2 className={styles.title}>{t('dashboard.title')}</h2>
        <svg
          className={cn(styles.chevron, !collapsed && styles.open)}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      <div className={cn(styles.content, !collapsed && styles.expanded)}>
        <div className={styles.cards}>
          <StatCard value={stats.total} label={t('dashboard.total')} color="neutral" />
          <StatCard value={stats.completed} label={t('dashboard.completed')} color="success" />
          <StatCard value={stats.pending} label={t('dashboard.pending')} color="warning" />
        </div>
        <div className={styles.charts}>
          <ProgressRing percentage={stats.completionRate} />
          <PriorityBar distribution={stats.priorityDistribution} total={stats.total} />
        </div>
      </div>
    </div>
  );
}
