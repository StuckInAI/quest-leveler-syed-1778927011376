import type { TaskDifficulty } from '@/types';

export function xpForDifficulty(d: TaskDifficulty): number {
  switch (d) {
    case 'easy': return 10;
    case 'medium': return 25;
    case 'hard': return 50;
  }
}

export function coinsForDifficulty(d: TaskDifficulty): number {
  switch (d) {
    case 'easy': return 5;
    case 'medium': return 12;
    case 'hard': return 25;
  }
}

/** XP required to advance from level L to L+1 */
export function xpToNextLevel(level: number): number {
  return 50 + level * 30;
}

/** Apply XP gain, returning new level/xp and number of levels gained */
export function applyXp(level: number, xp: number, gained: number): { level: number; xp: number; levelsGained: number } {
  let newLevel = level;
  let newXp = xp + gained;
  let levelsGained = 0;
  while (newXp >= xpToNextLevel(newLevel)) {
    newXp -= xpToNextLevel(newLevel);
    newLevel += 1;
    levelsGained += 1;
  }
  return { level: newLevel, xp: newXp, levelsGained };
}
