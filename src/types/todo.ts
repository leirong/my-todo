/**
 * 待办事项优先级。数值越小优先级越高，用于排序。
 * 使用 const 对象 + 同名 type（而非 enum）以兼容 TS 6 的 erasableSyntaxOnly。
 */
export const Priority = {
  High: 0,
  Medium: 1,
  Low: 2,
} as const;

export type Priority = (typeof Priority)[keyof typeof Priority];

/** 单条待办事项 */
export interface Todo {
  id: string;           // crypto.randomUUID() 生成
  text: string;         // 待办内容
  completed: boolean;   // 是否已完成
  priority: Priority;   // 优先级
  createdAt: number;    // 创建时间戳 (ms)
  updatedAt: number;    // 最后修改时间戳 (ms)
}

/** TodoContext 管理的全局状态 */
export interface TodoState {
  todos: Todo[];
  searchQuery: string;  // 搜索关键词（空字符串 = 不过滤）
}

/** TodoContext reducer 的 action 联合类型 */
export type TodoAction =
  | { type: 'ADD_TODO'; payload: { text: string; priority: Priority } }
  | { type: 'EDIT_TODO'; payload: { id: string; text: string; priority: Priority } }
  | { type: 'DELETE_TODO'; payload: { id: string } }
  | { type: 'TOGGLE_TODO'; payload: { id: string } }
  | { type: 'SET_SEARCH'; payload: { query: string } }
  | { type: 'LOAD_TODOS'; payload: { todos: Todo[] } };

/** 由 computeStats() 计算得出的统计数据 */
export interface TodoStats {
  total: number;
  completed: number;
  pending: number;
  completionRate: number;                       // 0-100 整数百分比
  priorityDistribution: Record<Priority, number>;   // 各优先级数量
  completedByPriority: Record<Priority, number>;    // 各优先级已完成数量
}

export type Theme = 'light' | 'dark';
export type Locale = 'en' | 'zh';
