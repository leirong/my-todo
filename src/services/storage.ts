/**
 * LocalStorage 持久化服务。
 *
 * 所有 key 以 "my-todo:" 为前缀避免冲突。
 * 读写均 try/catch 包裹——在隐私模式或存储已满时不会崩溃。
 * 组件不应直接调用 localStorage，统一通过此模块或 Context。
 */
import type { Locale, Theme, Todo } from '../types/todo';

/** localStorage key 常量 */
const KEYS = {
  todos: 'my-todo:todos',
  theme: 'my-todo:theme',
  locale: 'my-todo:locale',
} as const;

/** 类型安全的读取，失败时返回 fallback */
function get<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

/** 类型安全的写入，失败时仅 warn 不抛错 */
function set<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.warn(`Failed to write to localStorage [${key}]:`, e);
  }
}

export const storage = {
  getTodos: (): Todo[] => get<Todo[]>(KEYS.todos, []),
  setTodos: (todos: Todo[]): void => set(KEYS.todos, todos),

  getTheme: (): Theme | null => get<Theme | null>(KEYS.theme, null),
  setTheme: (theme: Theme): void => set(KEYS.theme, theme),

  getLocale: (): Locale | null => get<Locale | null>(KEYS.locale, null),
  setLocale: (locale: Locale): void => set(KEYS.locale, locale),
};
