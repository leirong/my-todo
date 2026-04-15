/**
 * 轻量级 className 拼接工具，替代 classnames 库。
 * 过滤掉 falsy 值后用空格连接。
 *
 * @example cn(styles.btn, isActive && styles.active, className)
 */
export function cn(
  ...args: (string | undefined | null | false)[]
): string {
  return args.filter(Boolean).join(' ');
}
