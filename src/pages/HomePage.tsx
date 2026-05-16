import { Link } from 'react-router-dom';
import { Sparkles, ListChecks, ShoppingBag } from 'lucide-react';
import { useAppState } from '@/hooks/useAppState';
import Character from '@/components/Character';
import { xpToNextLevel } from '@/lib/leveling';
import { getDeadlineInfo } from '@/lib/deadline';
import styles from './HomePage.module.css';

function greetingForHour(hour: number): string {
  if (hour < 5) return 'Hello, night owl';
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  if (hour < 21) return 'Good evening';
  return 'Hello, sleepy star';
}

export default function HomePage() {
  const { state } = useAppState();
  const { character, tasks } = state;
  const xpNeeded = xpToNextLevel(character.level);
  const xpPct = Math.min(100, (character.xp / xpNeeded) * 100);

  const open = tasks.filter((t) => !t.completed);
  const done = tasks.filter((t) => t.completed);
  const doneToday = done.filter((t) => {
    if (!t.completedAt) return false;
    const c = new Date(t.completedAt);
    const today = new Date();
    return c.toDateString() === today.toDateString();
  });

  const next = open
    .filter((t) => t.deadline)
    .sort((a, b) => new Date(a.deadline!).getTime() - new Date(b.deadline!).getTime())[0];
  const nextInfo = next ? getDeadlineInfo(next.deadline, next.extensionDays) : null;

  const hour = new Date().getHours();
  const greeting = greetingForHour(hour);

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroText}>
          <p className={styles.greeting}>{greeting},</p>
          <h1 className={styles.name}>{character.name} 🌸</h1>
          <p className={styles.subtitle}>Every tiny step matters. What feels good today?</p>

          <div className={styles.statsRow}>
            <div className={styles.statCard}>
              <span className={styles.statLabel}>Level</span>
              <span className={styles.statValue}>{character.level}</span>
              <div className={styles.miniBar}><div className={styles.miniFill} style={{ width: `${xpPct}%` }} /></div>
              <span className={styles.statSub}>{character.xp}/{xpNeeded} XP</span>
            </div>
            <div className={styles.statCard}>
              <span className={styles.statLabel}>Coins</span>
              <span className={styles.statValue}>{character.coins} 🪙</span>
              <span className={styles.statSub}>Spend in the shop!</span>
            </div>
            <div className={styles.statCard}>
              <span className={styles.statLabel}>Done today</span>
              <span className={styles.statValue}>{doneToday.length}</span>
              <span className={styles.statSub}>{doneToday.length === 0 ? 'a fresh start 🌱' : 'so proud of you!'}</span>
            </div>
          </div>
        </div>

        <div className={styles.heroCharacter}>
          <Character size="lg" showName mood={doneToday.length > 0 ? 'celebrate' : 'happy'} />
        </div>
      </section>

      <section className={styles.actions}>
        <Link to="/tasks" className={styles.actionCard}>
          <div className={styles.actionIcon} style={{ background: 'var(--color-mint)' }}><ListChecks size={24} /></div>
          <div>
            <h3>Today’s quests</h3>
            <p>{open.length} open · {done.length} completed</p>
          </div>
        </Link>
        <Link to="/shop" className={styles.actionCard}>
          <div className={styles.actionIcon} style={{ background: 'var(--color-butter)' }}><ShoppingBag size={24} /></div>
          <div>
            <h3>Cozy Shop</h3>
            <p>Spend your coins on cute things</p>
          </div>
        </Link>
        <Link to="/wardrobe" className={styles.actionCard}>
          <div className={styles.actionIcon} style={{ background: 'var(--color-rose)' }}><Sparkles size={24} /></div>
          <div>
            <h3>Wardrobe</h3>
            <p>Dress up your little friend</p>
          </div>
        </Link>
      </section>

      {next && nextInfo && (
        <section className={styles.upcoming}>
          <h3 className={styles.upcomingHeading}>🌸 Coming up gently</h3>
          <div className={styles.upcomingCard}>
            <div className={styles.upcomingTitle}>{next.title}</div>
            <div className={styles.upcomingNote}>{nextInfo.label}</div>
          </div>
        </section>
      )}

      {tasks.length === 0 && (
        <section className={styles.empty}>
          <h3>Your journal is empty 🌱</h3>
          <p>Add your first quest — something small and kind to yourself.</p>
          <Link to="/tasks" className={styles.emptyBtn}>Start a quest</Link>
        </section>
      )}
    </div>
  );
}
