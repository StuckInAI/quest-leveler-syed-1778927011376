import { useAppState } from '@/hooks/useAppState';
import styles from './ToastStack.module.css';

export default function ToastStack() {
  const { toasts } = useAppState();
  return (
    <div className={styles.stack}>
      {toasts.map((t) => (
        <div key={t.id} className={styles.toast}>
          {t.icon && <span className={styles.icon}>{t.icon}</span>}
          <span>{t.text}</span>
        </div>
      ))}
    </div>
  );
}
