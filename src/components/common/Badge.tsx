/** 优先级徽标胶囊。根据优先级自动着色（红/琥珀/绿）。 */
import { Priority } from '../../types/todo';
import { useI18n } from '../../hooks/useI18n';
import { cn } from '../../utils/cn';
import styles from './Badge.module.scss';

interface BadgeProps {
  /** 待办优先级，决定徽标颜色和文案 */
  priority: Priority;
  /** 额外的 CSS 类名 */
  className?: string;
}

const priorityLabels = {
  [Priority.High]: 'priority.high',
  [Priority.Medium]: 'priority.medium',
  [Priority.Low]: 'priority.low',
} as const;

const priorityClasses = {
  [Priority.High]: 'high',
  [Priority.Medium]: 'medium',
  [Priority.Low]: 'low',
} as const;

export function Badge({ priority, className }: BadgeProps) {
  const { t } = useI18n();

  return (
    <span className={cn(styles.badge, styles[priorityClasses[priority]], className)}>
      {t(priorityLabels[priority])}
    </span>
  );
}
