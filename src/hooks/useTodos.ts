import { useContext } from 'react';
import { TodoContext } from '../context/TodoContext';

/** 便捷 hook：获取 TodoContext 的 state 和 dispatch */
export function useTodos() {
  const ctx = useContext(TodoContext);
  if (!ctx) throw new Error('useTodos must be used within TodoProvider');
  return ctx;
}
