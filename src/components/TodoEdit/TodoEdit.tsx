/**
 * 行内编辑表单——替换 TodoItem 的显示内容。
 * 挂载时自动聚焦并全选文本。Escape 取消，Enter 保存。
 */
import { useState, useRef, useEffect } from 'react';
import { Priority, type Todo } from '../../types/todo';
import { useTodos } from '../../hooks/useTodos';
import { useI18n } from '../../hooks/useI18n';
import { Button } from '../common/Button';
import { cn } from '../../utils/cn';
import styles from './TodoEdit.module.scss';

interface TodoEditProps {
  /** 当前编辑的待办数据 */
  todo: Todo;
  /** 取消编辑的回调（Escape 或点击取消） */
  onCancel: () => void;
  /** 保存成功后的回调 */
  onSave: () => void;
}

const priorities = [
  { value: Priority.High, key: 'priority.high' as const, cls: 'high' },
  { value: Priority.Medium, key: 'priority.medium' as const, cls: 'medium' },
  { value: Priority.Low, key: 'priority.low' as const, cls: 'low' },
];

export function TodoEdit({ todo, onCancel, onSave }: TodoEditProps) {
  const { dispatch } = useTodos();
  const { t } = useI18n();
  const [text, setText] = useState(todo.text);
  const [priority, setPriority] = useState<Priority>(todo.priority);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
    inputRef.current?.select();
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    dispatch({
      type: 'EDIT_TODO',
      payload: { id: todo.id, text: trimmed, priority },
    });
    onSave();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') onCancel();
  };

  return (
    <li className={styles.editItem}>
      <form className={styles.form} onSubmit={handleSubmit} onKeyDown={handleKeyDown}>
        <input
          ref={inputRef}
          type="text"
          className={styles.input}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <div className={styles.row}>
          <div className={styles.priorities}>
            {priorities.map((p) => (
              <button
                key={p.value}
                type="button"
                className={cn(
                  styles.pill,
                  styles[p.cls],
                  priority === p.value && styles.active,
                )}
                onClick={() => setPriority(p.value)}
              >
                {t(p.key)}
              </button>
            ))}
          </div>
          <div className={styles.actions}>
            <Button type="button" variant="ghost" size="sm" onClick={onCancel}>
              {t('todo.cancel')}
            </Button>
            <Button type="submit" size="sm" disabled={!text.trim()}>
              {t('todo.save')}
            </Button>
          </div>
        </div>
      </form>
    </li>
  );
}
