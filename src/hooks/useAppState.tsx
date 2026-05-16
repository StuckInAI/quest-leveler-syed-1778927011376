import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { AppState, Character, Task, TaskDifficulty, ItemCategory, ToastMessage } from '@/types';
import { loadState, saveState } from '@/lib/storage';
import { applyXp, coinsForDifficulty, xpForDifficulty, xpToNextLevel } from '@/lib/leveling';
import { getItemById } from '@/lib/shop';
import { randomEncouragement, randomLevelUp } from '@/lib/messages';

type NewTaskInput = {
  title: string;
  notes?: string;
  difficulty: TaskDifficulty;
  deadline?: string;
  extensionDays: number;
};

type Ctx = {
  state: AppState;
  toasts: ToastMessage[];
  xpNeeded: number;
  setCharacterName: (name: string) => void;
  addTask: (input: NewTaskInput) => void;
  updateTask: (id: string, patch: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  completeTask: (id: string) => void;
  uncompleteTask: (id: string) => void;
  buyItem: (itemId: string) => { ok: boolean; message: string };
  equipItem: (itemId: string) => void;
  unequipCategory: (category: ItemCategory) => void;
  resetAll: () => void;
};

const DEFAULT_STATE: AppState = {
  character: {
    name: 'Little Friend',
    level: 1,
    xp: 0,
    coins: 30,
    ownedItems: [],
    equipped: {},
  },
  tasks: [],
};

const AppStateContext = createContext<Ctx | null>(null);

function uid(): string {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(() => loadState() ?? DEFAULT_STATE);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    saveState(state);
  }, [state]);

  const pushToast = useCallback((text: string, icon?: string) => {
    const t: ToastMessage = { id: uid(), text, icon };
    setToasts((cur) => [...cur, t]);
    setTimeout(() => {
      setToasts((cur) => cur.filter((x) => x.id !== t.id));
    }, 3200);
  }, []);

  const setCharacterName = useCallback((name: string) => {
    setState((s) => ({ ...s, character: { ...s.character, name: name.trim() || 'Little Friend' } }));
  }, []);

  const addTask = useCallback((input: NewTaskInput) => {
    const task: Task = {
      id: uid(),
      title: input.title.trim(),
      notes: input.notes?.trim() || undefined,
      difficulty: input.difficulty,
      deadline: input.deadline || undefined,
      extensionDays: Math.max(0, Math.floor(input.extensionDays || 0)),
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setState((s) => ({ ...s, tasks: [task, ...s.tasks] }));
    pushToast('Quest added to your journal!', '📓');
  }, [pushToast]);

  const updateTask = useCallback((id: string, patch: Partial<Task>) => {
    setState((s) => ({ ...s, tasks: s.tasks.map((t) => (t.id === id ? { ...t, ...patch } : t)) }));
  }, []);

  const deleteTask = useCallback((id: string) => {
    setState((s) => ({ ...s, tasks: s.tasks.filter((t) => t.id !== id) }));
    pushToast('Task gently removed.', '🍃');
  }, [pushToast]);

  const completeTask = useCallback((id: string) => {
    setState((s) => {
      const task = s.tasks.find((t) => t.id === id);
      if (!task || task.completed) return s;
      const xpGain = xpForDifficulty(task.difficulty);
      const coinGain = coinsForDifficulty(task.difficulty);
      const result = applyXp(s.character.level, s.character.xp, xpGain);
      const newChar: Character = {
        ...s.character,
        level: result.level,
        xp: result.xp,
        coins: s.character.coins + coinGain,
      };
      // Toast async
      setTimeout(() => {
        pushToast(`${randomEncouragement()}  +${xpGain} XP  +${coinGain}🪙`, '✨');
        if (result.levelsGained > 0) {
          setTimeout(() => pushToast(randomLevelUp(), '🎉'), 400);
        }
      }, 0);
      return {
        ...s,
        character: newChar,
        tasks: s.tasks.map((t) => (t.id === id ? { ...t, completed: true, completedAt: new Date().toISOString() } : t)),
      };
    });
  }, [pushToast]);

  const uncompleteTask = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      tasks: s.tasks.map((t) => (t.id === id ? { ...t, completed: false, completedAt: undefined } : t)),
    }));
  }, []);

  const buyItem = useCallback((itemId: string): { ok: boolean; message: string } => {
    const item = getItemById(itemId);
    if (!item) return { ok: false, message: 'Item not found.' };
    let result = { ok: false, message: '' };
    setState((s) => {
      if (s.character.ownedItems.includes(itemId)) {
        result = { ok: false, message: 'You already own this!' };
        return s;
      }
      if (s.character.coins < item.price) {
        result = { ok: false, message: `You need ${item.price - s.character.coins} more coins.` };
        return s;
      }
      result = { ok: true, message: `${item.name} is yours! ${item.emoji}` };
      const newEquipped = { ...s.character.equipped, [item.category]: item.id };
      return {
        ...s,
        character: {
          ...s.character,
          coins: s.character.coins - item.price,
          ownedItems: [...s.character.ownedItems, itemId],
          equipped: newEquipped,
        },
      };
    });
    setTimeout(() => {
      if (result.ok) pushToast(result.message, '🛒');
      else pushToast(result.message, '💫');
    }, 0);
    return result;
  }, [pushToast]);

  const equipItem = useCallback((itemId: string) => {
    const item = getItemById(itemId);
    if (!item) return;
    setState((s) => {
      if (!s.character.ownedItems.includes(itemId)) return s;
      return {
        ...s,
        character: {
          ...s.character,
          equipped: { ...s.character.equipped, [item.category]: itemId },
        },
      };
    });
  }, []);

  const unequipCategory = useCallback((category: ItemCategory) => {
    setState((s) => {
      const next = { ...s.character.equipped };
      delete next[category];
      return { ...s, character: { ...s.character, equipped: next } };
    });
  }, []);

  const resetAll = useCallback(() => {
    setState(DEFAULT_STATE);
    pushToast('A fresh new beginning. 🌱', '🌸');
  }, [pushToast]);

  const xpNeeded = useMemo(() => xpToNextLevel(state.character.level), [state.character.level]);

  const value: Ctx = {
    state,
    toasts,
    xpNeeded,
    setCharacterName,
    addTask,
    updateTask,
    deleteTask,
    completeTask,
    uncompleteTask,
    buyItem,
    equipItem,
    unequipCategory,
    resetAll,
  };

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState(): Ctx {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used inside AppStateProvider');
  return ctx;
}
