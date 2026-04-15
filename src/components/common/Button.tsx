/** 通用按钮。支持 primary / secondary / ghost / danger 四种变体，sm / md 两种尺寸。 */
import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cn } from '../../utils/cn';
import styles from './Button.module.scss';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** 按钮视觉变体：primary 主要操作 / secondary 次要 / ghost 无背景 / danger 危险操作 */
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  /** 按钮尺寸：sm 紧凑 / md 默认 */
  size?: 'sm' | 'md';
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    { variant = 'primary', size = 'md', className, children, ...props },
    ref,
  ) {
    return (
      <button
        ref={ref}
        className={cn(styles.button, styles[variant], styles[size], className)}
        {...props}
      >
        {children}
      </button>
    );
  },
);
