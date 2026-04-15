/** 数字指标卡片。大号数字 + 小号标签，支持 neutral / success / warning 配色。 */
import { cn } from '../../utils/cn';
import styles from './StatCard.module.scss';

interface StatCardProps {
  /** 指标数值 */
  value: number;
  /** 指标标签文案 */
  label: string;
  /** 配色方案：neutral 默认灰 / success 绿色 / warning 琥珀色 */
  color?: 'neutral' | 'success' | 'warning';
}

export function StatCard({ value, label, color = 'neutral' }: StatCardProps) {
  return (
    <div className={cn(styles.card, styles[color])}>
      <span className={styles.value}>{value}</span>
      <span className={styles.label}>{label}</span>
    </div>
  );
}
