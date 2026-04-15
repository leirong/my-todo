/**
 * 单条待办项。
 *
 * 功能：勾选完成、编辑（切到 TodoEdit）、删除（ConfirmDialog 确认后触发滑出动画）。
 * 删除流程：点击删除 → 弹窗确认 → setIsDeleting(true) → CSS 滑出动画播放 →
 *   onAnimationEnd 触发 dispatch('DELETE_TODO') 真正移除。
 */
import { useState, useCallback } from 'react';
import type { Todo } from '../../types/todo';
import { useTodos } from '../../hooks/useTodos';
import { useI18n } from '../../hooks/useI18n';
import { Badge } from '../common/Badge';
import { IconButton } from '../common/IconButton';
import { ConfirmDialog } from '../common/ConfirmDialog';
import { TodoEdit } from '../TodoEdit/TodoEdit';
import { cn } from '../../utils/cn';
import styles from './TodoItem.module.scss';

interface TodoItemProps {
  /** 待办数据对象 */
  todo: Todo;
}

export function TodoItem({ todo }: TodoItemProps) {
  const { dispatch } = useTodos();
  const { t } = useI18n();
  const [editing, setEditing] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  /** 切换完成状态 */
  const handleToggle = useCallback(() => {
    dispatch({ type: 'TOGGLE_TODO', payload: { id: todo.id } });
  }, [dispatch, todo.id]);

  /** 启动删除动画（实际删除在 animationend 中执行） */
  const handleDelete = useCallback(() => {
    setIsDeleting(true);
  }, []);

  /** 滑出动画结束后真正从 state 中移除 */
  const handleAnimationEnd = useCallback(() => {
    if (isDeleting) {
      dispatch({ type: 'DELETE_TODO', payload: { id: todo.id } });
    }
  }, [isDeleting, dispatch, todo.id]);

  // 编辑模式：替换为行内编辑表单
  if (editing) {
    return (
      <TodoEdit
        todo={todo}
        onCancel={() => setEditing(false)}
        onSave={() => setEditing(false)}
      />
    );
  }

  return (
    <>
      <li
        className={cn(
          styles.item,
          todo.completed && styles.completed,
          isDeleting && styles.deleting,
        )}
        onAnimationEnd={handleAnimationEnd}
      >
        {/* 自定义复选框 */}
        <button
          className={cn(styles.checkbox, todo.completed && styles.checked)}
          onClick={handleToggle}
          aria-label={todo.completed ? 'Mark incomplete' : 'Mark complete'}
        >
          {todo.completed && (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" className={styles.checkmark} />
            </svg>
          )}
        </button>

        {/* 待办文本 */}
        <span className={styles.text}>{todo.text}</span>

        {/* 优先级徽标 */}
        <Badge priority={todo.priority} />

        {/* 操作按钮（桌面端 hover 显示） */}
        <div className={styles.actions}>
          <IconButton label={t('todo.edit')} size="sm" onClick={() => setEditing(true)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          </IconButton>
          <IconButton label={t('todo.delete')} size="sm" onClick={() => setShowConfirm(true)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
            </svg>
          </IconButton>
        </div>
      </li>

      {/* 删除确认弹窗（Portal） */}
      {showConfirm && (
        <ConfirmDialog
          title={t('confirm.deleteTitle')}
          message={t('confirm.deleteMessage')}
          confirmLabel={t('confirm.delete')}
          cancelLabel={t('confirm.cancel')}
          onConfirm={() => {
            setShowConfirm(false);
            handleDelete();
          }}
          onCancel={() => setShowConfirm(false)}
        />
      )}
    </>
  );
}
