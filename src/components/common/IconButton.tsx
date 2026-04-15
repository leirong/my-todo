/** 图标按钮（无文字）。必须传 label 作为 aria-label 保证无障碍。 */
import type { ButtonHTMLAttributes } from 'react';
import { cn } from '../../utils/cn';
import styles from './IconButton.module.scss';

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** 无障碍标签，渲染为 aria-label 和 title */
  label: string;
  /** 按钮尺寸：sm 紧凑 / md 默认 */
  size?: 'sm' | 'md';
}

export function IconButton({
  label,
  size = 'md',
  className,
  children,
  ...props
}: IconButtonProps) {
  return (
    <button
      className={cn(styles.iconButton, styles[size], className)}
      aria-label={label}
      title={label}
      {...props}
    >
      {children}
    </button>
  );
}
