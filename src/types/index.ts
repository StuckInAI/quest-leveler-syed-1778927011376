export type TaskDifficulty = 'easy' | 'medium' | 'hard';

export type Task = {
  id: string;
  title: string;
  notes?: string;
  difficulty: TaskDifficulty;
  deadline?: string; // ISO date
  extensionDays: number;
  completed: boolean;
  completedAt?: string;
  createdAt: string;
};

export type ItemCategory = 'outfit' | 'hat' | 'accessory' | 'decor' | 'background';

export type ShopItem = {
  id: string;
  name: string;
  emoji: string;
  category: ItemCategory;
  price: number;
  description: string;
};

export type CharacterEquipped = {
  outfit?: string;
  hat?: string;
  accessory?: string;
  decor?: string;
  background?: string;
};

export type Character = {
  name: string;
  level: number;
  xp: number;
  coins: number;
  ownedItems: string[];
  equipped: CharacterEquipped;
};

export type AppState = {
  character: Character;
  tasks: Task[];
};

export type ToastMessage = {
  id: string;
  text: string;
  icon?: string;
};
