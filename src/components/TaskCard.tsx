import { Check, Trash2, Undo2, Calendar, Sparkles } from 'lucide-react';
import type { Task } from '@/types';
import { useAppState } from '@/hooks/useAppState';
import { formatDate, getDeadlineInfo } from '@/lib/deadline';
import { coinsForDifficulty, xpForDifficulty } from '@/lib/leveling';
import styles from './TaskCard.module.css';
import clsx from 'clsx';

type TaskCardProps = { task: Task };

const DIFFICULTY_LABEL: Record<Task['difficulty'], string> = {
  easy: 'Easy',
  medium: 'Medium',
  hard: 'Hard',
};

export default function TaskCard({ task }: TaskCardProps) {
  const { completeTask, uncompleteTask, deleteTask } = useAppState();
  const info = getDeadlineInfo(task.deadline, task.extensionDays);

  return (
    <div className={clsx(styles.card, task.completed && styles.done, styles[`tone_${info.tone}`])}>
      <button
        className={clsx(styles.check, task.completed && styles.checked)}
        onClick={() => (task.completed ? uncompleteTask(task.id) : completeTask(task.id))}
        aria-label={task.completed ? 'Mark incomplete' : 'Complete quest'}
        title={task.completed ? 'Mark incomplete' : 'Complete quest'}
      >
        {task.completed ? <Check size={18} /> : <span className={styles.checkInner} />}
      </button>

      <div className={styles.body}>
        <div className={styles.titleRow}>
          <h3 className={styles.title}>{task.title}</h3>
          <span className={clsx(styles.badge, styles[`diff_${task.difficulty}`])}>
            {DIFFICULTY_LABEL[task.difficulty]}
          </span>
        </div>
        {task.notes && <p className={styles.notes}>{task.notes}</p>}
        <div className={styles.meta}>
          {task.deadline ? (
            <span className={styles.metaItem}>
              <Calendar size={14} />
              <span>
                Due {formatDate(task.deadline)}
                {task.extensionDays > 0 && (
                  <span className={styles.extension}> +{task.extensionDays}d grace</span>
                )}
              </span>
            </span>
          ) : (
            <span className={styles.metaItem}>
              <Calendar size={14} /> <span>No deadline</span>
            </span>
          )}
          <span className={styles.metaItem}>
            <Sparkles size={14} />
            <span>+{xpForDifficulty(task.difficulty)} XP · +{coinsForDifficulty(task.difficulty)} 🪙</span>
          </span>
        </div>
        <div className={clsx(styles.deadlineNote, styles[`note_${info.tone}`])}>{info.label}</div>
      </div>

      <div className={styles.actions}>
        {task.completed && (
          <button className={styles.iconBtn} onClick={() => uncompleteTask(task.id)} title="Undo" aria-label="Undo">
            <Undo2 size={16} />
          </button>
        )}
        <button className={styles.iconBtn} onClick={() => deleteTask(task.id)} title="Delete" aria-label="Delete">
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}
