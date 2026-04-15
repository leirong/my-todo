/**
 * 新增待办表单。
 * 包含文本输入框和三个优先级切换按钮（高/中/低）。
 * 提交后自动清空输入框，默认优先级为"中"。
 */
import { useState } from 'react';
import { Priority } from '../../types/todo';
import { useTodos } from '../../hooks/useTodos';
import { useI18n } from '../../hooks/useI18n';
import { Button } from '../common/Button';
import { cn } from '../../utils/cn';
import styles from './TodoInput.module.scss';

const priorities = [
  { value: Priority.High, key: 'priority.high' as const, cls: 'high' },
  { value: Priority.Medium, key: 'priority.medium' as const, cls: 'medium' },
  { value: Priority.Low, key: 'priority.low' as const, cls: 'low' },
];

export function TodoInput() {
  const { dispatch } = useTodos();
  const { t } = useI18n();
  const [text, setText] = useState('');
  const [priority, setPriority] = useState<Priority>(Priority.Medium);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    dispatch({ type: 'ADD_TODO', payload: { text: trimmed, priority } });
    setText('');
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.inputRow}>
        <input
          type="text"
          className={styles.textInput}
          placeholder={t('input.placeholder')}
          value={text}
          onChange={(e) => setText(e.target.value)}
          autoComplete="off"
        />
        <Button type="submit" size="md" disabled={!text.trim()}>
          {t('input.add')}
        </Button>
      </div>
      <div className={styles.priorityRow}>
        {priorities.map((p) => (
          <button
            key={p.value}
            type="button"
            className={cn(
              styles.priorityPill,
              styles[p.cls],
              priority === p.value && styles.active,
            )}
            onClick={() => setPriority(p.value)}
          >
            {t(p.key)}
          </button>
        ))}
      </div>
    </form>
  );
}
