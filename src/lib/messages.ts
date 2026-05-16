const ENCOURAGEMENT = [
  'You did it! 🌸',
  'One step closer — so proud of you!',
  'That was lovely. Take a breath.',
  'Tiny wins are still wins. ✨',
  'Your character beams with joy!',
  'A gentle cheer for you. 🍵',
  'You’re doing wonderfully.',
  'Keep going, sweet adventurer!',
];

const LEVEL_UP = [
  'Level up! You’re glowing! ✨',
  'A new chapter begins!',
  'You’ve grown! 🌱',
  'Hooray! Onwards and upwards!',
];

export function randomEncouragement(): string {
  return ENCOURAGEMENT[Math.floor(Math.random() * ENCOURAGEMENT.length)];
}

export function randomLevelUp(): string {
  return LEVEL_UP[Math.floor(Math.random() * LEVEL_UP.length)];
}
