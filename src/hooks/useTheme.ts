import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

/** 便捷 hook：获取当前主题和 toggleTheme 方法 */
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
