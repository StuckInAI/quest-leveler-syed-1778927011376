import type { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import { Home, ListChecks, ShoppingBag, Shirt, Settings as SettingsIcon } from 'lucide-react';
import { useAppState } from '@/hooks/useAppState';
import { xpToNextLevel } from '@/lib/leveling';
import styles from './Layout.module.css';
import clsx from 'clsx';

type LayoutProps = { children: ReactNode };

export default function Layout({ children }: LayoutProps) {
  const { state } = useAppState();
  const { character } = state;
  const xpNeeded = xpToNextLevel(character.level);
  const xpPct = Math.min(100, (character.xp / xpNeeded) * 100);

  return (
    <div className={styles.shell}>
      <header className={styles.topbar}>
        <div className={styles.brand}>
          <span className={styles.brandEmoji}>🌸</span>
          <span className={styles.brandText}>Cozy Quest</span>
        </div>
        <div className={styles.stats}>
          <div className={styles.statPill} title="Level">
            <span className={styles.statIcon}>✨</span>
            <span>Lv {character.level}</span>
          </div>
          <div className={styles.xpWrap} title={`${character.xp} / ${xpNeeded} XP`}>
            <div className={styles.xpBar}>
              <div className={styles.xpFill} style={{ width: `${xpPct}%` }} />
            </div>
            <span className={styles.xpText}>{character.xp}/{xpNeeded} XP</span>
          </div>
          <div className={clsx(styles.statPill, styles.coinPill)} title="Coins">
            <span className={styles.statIcon}>🪙</span>
            <span>{character.coins}</span>
          </div>
        </div>
      </header>

      <main className={styles.main}>{children}</main>

      <nav className={styles.nav}>
        <NavLink to="/" end className={({ isActive }) => clsx(styles.navItem, isActive && styles.active)}>
          <Home size={20} />
          <span>Home</span>
        </NavLink>
        <NavLink to="/tasks" className={({ isActive }) => clsx(styles.navItem, isActive && styles.active)}>
          <ListChecks size={20} />
          <span>Quests</span>
        </NavLink>
        <NavLink to="/shop" className={({ isActive }) => clsx(styles.navItem, isActive && styles.active)}>
          <ShoppingBag size={20} />
          <span>Shop</span>
        </NavLink>
        <NavLink to="/wardrobe" className={({ isActive }) => clsx(styles.navItem, isActive && styles.active)}>
          <Shirt size={20} />
          <span>Wardrobe</span>
        </NavLink>
        <NavLink to="/settings" className={({ isActive }) => clsx(styles.navItem, isActive && styles.active)}>
          <SettingsIcon size={20} />
          <span>Settings</span>
        </NavLink>
      </nav>
    </div>
  );
}
