import { Priority, type Todo, type TodoStats } from '../types/todo';

/**
 * 根据待办列表计算仪表盘统计数据。
 * 单次遍历完成所有计数，O(n) 时间复杂度。
 */
export function computeStats(todos: Todo[]): TodoStats {
  const total = todos.length;
  const completed = todos.filter((t) => t.completed).length;
  const pending = total - completed;
  const completionRate = total === 0 ? 0 : Math.round((completed / total) * 100);

  const priorityDistribution = {
    [Priority.High]: 0,
    [Priority.Medium]: 0,
    [Priority.Low]: 0,
  } as Record<Priority, number>;

  const completedByPriority = {
    [Priority.High]: 0,
    [Priority.Medium]: 0,
    [Priority.Low]: 0,
  } as Record<Priority, number>;

  for (const todo of todos) {
    priorityDistribution[todo.priority]++;
    if (todo.completed) {
      completedByPriority[todo.priority]++;
    }
  }

  return {
    total,
    completed,
    pending,
    completionRate,
    priorityDistribution,
    completedByPriority,
  };
}
