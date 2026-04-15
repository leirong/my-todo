/**
 * 待办事项状态管理。
 *
 * 使用 useReducer 实现纯函数状态更新，副作用（localStorage 持久化）
 * 在 Provider 的 useEffect 中处理。
 *
 * LOAD_TODOS 采用替换（非追加）语义，在 React StrictMode 双挂载时幂等。
 */
import {
  createContext,
  useEffect,
  useReducer,
  type Dispatch,
  type ReactNode,
} from 'react';
import { type Todo, type TodoAction, type TodoState } from '../types/todo';
import { generateId } from '../utils/id';
import { storage } from '../services/storage';

interface TodoContextValue {
  state: TodoState;
  dispatch: Dispatch<TodoAction>;
}

export const TodoContext = createContext<TodoContextValue | null>(null);

const initialState: TodoState = {
  todos: [],
  searchQuery: '',
};

/** 纯函数 reducer，处理所有待办操作 */
function todoReducer(state: TodoState, action: TodoAction): TodoState {
  switch (action.type) {
    case 'ADD_TODO': {
      const now = Date.now();
      const newTodo: Todo = {
        id: generateId(),
        text: action.payload.text,
        completed: false,
        priority: action.payload.priority,
        createdAt: now,
        updatedAt: now,
      };
      return { ...state, todos: [...state.todos, newTodo] };
    }

    case 'EDIT_TODO':
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload.id
            ? {
                ...todo,
                text: action.payload.text,
                priority: action.payload.priority,
                updatedAt: Date.now(),
              }
            : todo,
        ),
      };

    case 'DELETE_TODO':
      return {
        ...state,
        todos: state.todos.filter((todo) => todo.id !== action.payload.id),
      };

    case 'TOGGLE_TODO':
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload.id
            ? { ...todo, completed: !todo.completed, updatedAt: Date.now() }
            : todo,
        ),
      };

    case 'SET_SEARCH':
      return { ...state, searchQuery: action.payload.query };

    case 'LOAD_TODOS':
      // 替换语义：StrictMode 双挂载安全
      return { ...state, todos: action.payload.todos };

    default:
      return state;
  }
}

export function TodoProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(todoReducer, initialState);

  // 挂载时从 localStorage 恢复数据
  useEffect(() => {
    const todos = storage.getTodos();
    if (todos.length > 0) {
      dispatch({ type: 'LOAD_TODOS', payload: { todos } });
    }
  }, []);

  // todos 变化时自动持久化
  useEffect(() => {
    storage.setTodos(state.todos);
  }, [state.todos]);

  return (
    <TodoContext.Provider value={{ state, dispatch }}>
      {children}
    </TodoContext.Provider>
  );
}
