import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import type { TaskDifficulty } from '@/types';
import { useAppState } from '@/hooks/useAppState';
import { formatDate } from '@/lib/deadline';
import styles from './NewTaskForm.module.css';
import clsx from 'clsx';

export default function NewTaskForm() {
  const { addTask } = useAppState();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [difficulty, setDifficulty] = useState<TaskDifficulty>('easy');
  const [deadline, setDeadline] = useState('');
  const [extensionDays, setExtensionDays] = useState(0);

  function reset() {
    setTitle(''); setNotes(''); setDifficulty('easy'); setDeadline(''); setExtensionDays(0);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    addTask({ title, notes, difficulty, deadline: deadline || undefined, extensionDays });
    reset();
    setOpen(false);
  }

  let finalDateLabel = '';
  if (deadline) {
    const d = new Date(deadline);
    d.setDate(d.getDate() + extensionDays);
    finalDateLabel = formatDate(d.toISOString());
  }

  if (!open) {
    return (
      <button className={styles.addBtn} onClick={() => setOpen(true)}>
        <Plus size={18} />
        <span>Add a new quest</span>
      </button>
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.header}>
        <h3 className={styles.heading}>✨ New Quest</h3>
        <button type="button" className={styles.closeBtn} onClick={() => { setOpen(false); reset(); }} aria-label="Close">
          <X size={18} />
        </button>
      </div>

      <label className={styles.field}>
        <span className={styles.label}>What would you like to do?</span>
        <input
          className={styles.input}
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Water the houseplants"
          autoFocus
          required
        />
      </label>

      <label className={styles.field}>
        <span className={styles.label}>Notes (optional)</span>
        <textarea
          className={styles.textarea}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Any little reminder to your future self..."
          rows={2}
        />
      </label>

      <div className={styles.row}>
        <div className={styles.field}>
          <span className={styles.label}>How tough is it?</span>
          <div className={styles.pillGroup}>
            {(['easy', 'medium', 'hard'] as TaskDifficulty[]).map((d) => (
              <button
                type="button"
                key={d}
                className={clsx(styles.pill, difficulty === d && styles.pillActive, styles[`pill_${d}`])}
                onClick={() => setDifficulty(d)}
              >
                {d === 'easy' && '🌱 Easy'}
                {d === 'medium' && '🌼 Medium'}
                {d === 'hard' && '🍄 Hard'}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.row}>
        <label className={styles.field}>
          <span className={styles.label}>Official deadline</span>
          <input
            className={styles.input}
            type="date"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
          />
        </label>

        <label className={styles.field}>
          <span className={styles.label}>Cozy grace days</span>
          <input
            className={styles.input}
            type="number"
            min={0}
            max={30}
            value={extensionDays}
            onChange={(e) => setExtensionDays(Math.max(0, parseInt(e.target.value || '0', 10)))}
          />
        </label>
      </div>

      {deadline && (
        <div className={styles.preview}>
          🌸 Final cozy deadline: <strong>{finalDateLabel}</strong>
          {extensionDays > 0 && <span className={styles.previewNote}> ({extensionDays} extra day{extensionDays === 1 ? '' : 's'} of softness)</span>}
        </div>
      )}

      <div className={styles.actions}>
        <button type="button" className={styles.btnSecondary} onClick={() => { setOpen(false); reset(); }}>
          Cancel
        </button>
        <button type="submit" className={styles.btnPrimary}>
          <Plus size={16} /> Add Quest
        </button>
      </div>
    </form>
  );
}
