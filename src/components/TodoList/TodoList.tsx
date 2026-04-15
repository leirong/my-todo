/**
 * 待办列表容器。
 * 负责搜索过滤（大小写不敏感子串匹配）+ 排序后渲染 TodoItem。
 * 空列表和搜索无结果展示不同的 EmptyState。
 */
import { useMemo } from 'react';
import { useTodos } from '../../hooks/useTodos';
import { sortTodos } from '../../utils/sort';
import { TodoItem } from '../TodoItem/TodoItem';
import { EmptyState } from '../EmptyState/EmptyState';
import styles from './TodoList.module.scss';

export function TodoList() {
  const { state } = useTodos();
  const { todos, searchQuery } = state;

  const filteredAndSorted = useMemo(() => {
    let result = todos;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter((t) => t.text.toLowerCase().includes(q));
    }
    return sortTodos(result);
  }, [todos, searchQuery]);

  if (todos.length === 0) {
    return <EmptyState />;
  }

  if (filteredAndSorted.length === 0) {
    return <EmptyState isSearchEmpty />;
  }

  return (
    <ul className={styles.list}>
      {filteredAndSorted.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
}
