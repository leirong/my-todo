/**
 * 主题上下文。
 *
 * 通过 data-theme 属性切换 CSS 自定义属性（亮/暗）。
 * 初始值优先级：localStorage > 系统偏好 > 默认 light。
 */
import { createContext, useCallback, useEffect, useState, type ReactNode } from 'react';
import type { Theme } from '../types/todo';
import { storage } from '../services/storage';

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
}

export const ThemeContext = createContext<ThemeContextValue | null>(null);

/** 读取初始主题：先查 localStorage，再检测系统偏好 */
function getInitialTheme(): Theme {
  const stored = storage.getTheme();
  if (stored) return stored;
  if (window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark';
  return 'light';
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  // 同步到 DOM 和 localStorage
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    storage.setTheme(theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
