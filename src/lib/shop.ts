import type { ShopItem } from '@/types';

export const SHOP_ITEMS: ShopItem[] = [
  // Outfits
  { id: 'outfit-cozy-sweater', name: 'Cozy Sweater', emoji: '🧶', category: 'outfit', price: 40, description: 'Soft, warm, perfect for chilly mornings.' },
  { id: 'outfit-overalls', name: 'Garden Overalls', emoji: '👗', category: 'outfit', price: 60, description: 'Ready for a day of tending to little plants.' },
  { id: 'outfit-raincoat', name: 'Yellow Raincoat', emoji: '🧥', category: 'outfit', price: 80, description: 'Splash through puddles in style.' },
  { id: 'outfit-pajamas', name: 'Star Pajamas', emoji: '🌟', category: 'outfit', price: 120, description: 'For the coziest rest days.' },

  // Hats
  { id: 'hat-beanie', name: 'Knit Beanie', emoji: '🧢', category: 'hat', price: 30, description: 'A little hug for your head.' },
  { id: 'hat-strawhat', name: 'Straw Hat', emoji: '🎩', category: 'hat', price: 55, description: 'Summer breeze approved.' },
  { id: 'hat-flower', name: 'Flower Crown', emoji: '🌸', category: 'hat', price: 90, description: 'You’re blooming today!' },
  { id: 'hat-mushroom', name: 'Mushroom Cap', emoji: '🍄', category: 'hat', price: 150, description: 'A whimsical woodland favorite.' },

  // Accessories
  { id: 'acc-scarf', name: 'Fluffy Scarf', emoji: '🧣', category: 'accessory', price: 35, description: 'Warm and gentle.' },
  { id: 'acc-glasses', name: 'Round Glasses', emoji: '👓', category: 'accessory', price: 50, description: 'For thoughtful tea-time reading.' },
  { id: 'acc-bow', name: 'Pink Bow', emoji: '🎀', category: 'accessory', price: 45, description: 'Just a little sweetness.' },
  { id: 'acc-butterfly', name: 'Butterfly Friend', emoji: '🦋', category: 'accessory', price: 110, description: 'A tiny pal that flits beside you.' },

  // Decor
  { id: 'decor-plant', name: 'Tiny Plant', emoji: '🪴', category: 'decor', price: 25, description: 'A little green friend.' },
  { id: 'decor-candle', name: 'Warm Candle', emoji: '🕯️', category: 'decor', price: 40, description: 'Soft flickering glow.' },
  { id: 'decor-teacup', name: 'Steaming Teacup', emoji: '🍵', category: 'decor', price: 35, description: 'Always the right temperature.' },
  { id: 'decor-cake', name: 'Strawberry Cake', emoji: '🍰', category: 'decor', price: 70, description: 'A reward for being you.' },

  // Backgrounds
  { id: 'bg-meadow', name: 'Sunny Meadow', emoji: '🌼', category: 'background', price: 100, description: 'Gentle wind through tall grass.' },
  { id: 'bg-cottage', name: 'Cottage Window', emoji: '🏡', category: 'background', price: 140, description: 'Home is wherever you are.' },
  { id: 'bg-night', name: 'Starry Night', emoji: '🌌', category: 'background', price: 180, description: 'The whole sky is rooting for you.' },
  { id: 'bg-beach', name: 'Quiet Beach', emoji: '🏖️', category: 'background', price: 160, description: 'Listen — the waves are saying hi.' },
];

export function getItemById(id: string | undefined): ShopItem | undefined {
  if (!id) return undefined;
  return SHOP_ITEMS.find((i) => i.id === id);
}
