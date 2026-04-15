import type { Todo } from '../types/todo';

/**
 * 待办列表排序。
 *
 * 排序规则（依次比较）：
 *   1. 未完成排在已完成前面
 *   2. 同组内高优先级在前（Priority 数值小 = 优先级高）
 *   3. 同优先级内新创建的在前（createdAt 降序）
 *
 * 返回新数组，不修改原数组。
 */
export function sortTodos(todos: Todo[]): Todo[] {
  return [...todos].sort((a, b) => {
    if (a.completed !== b.completed) {
      return a.completed ? 1 : -1;
    }
    if (a.priority !== b.priority) {
      return a.priority - b.priority;
    }
    return b.createdAt - a.createdAt;
  });
}
