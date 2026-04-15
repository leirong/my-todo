import { useEffect, useState } from 'react';

/**
 * 对快速变化的值进行防抖处理。
 * 值停止变化 delay 毫秒后才更新返回值。
 * 用于搜索输入——避免每次按键都触发过滤。
 */
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
