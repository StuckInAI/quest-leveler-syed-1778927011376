import { Check, Lock } from 'lucide-react';
import type { ShopItem } from '@/types';
import { useAppState } from '@/hooks/useAppState';
import styles from './ShopItemCard.module.css';
import clsx from 'clsx';

type ShopItemCardProps = { item: ShopItem };

export default function ShopItemCard({ item }: ShopItemCardProps) {
  const { state, buyItem, equipItem } = useAppState();
  const owned = state.character.ownedItems.includes(item.id);
  const equipped = state.character.equipped[item.category] === item.id;
  const canAfford = state.character.coins >= item.price;

  return (
    <div className={clsx(styles.card, owned && styles.owned, equipped && styles.equipped)}>
      <div className={styles.preview}>
        <span className={styles.emoji}>{item.emoji}</span>
        {equipped && <span className={styles.equippedTag}>Wearing</span>}
      </div>
      <div className={styles.body}>
        <h4 className={styles.name}>{item.name}</h4>
        <p className={styles.desc}>{item.description}</p>
        <div className={styles.row}>
          {owned ? (
            equipped ? (
              <span className={clsx(styles.btn, styles.btnGhost)}>
                <Check size={14} /> Equipped
              </span>
            ) : (
              <button className={clsx(styles.btn, styles.btnEquip)} onClick={() => equipItem(item.id)}>
                Wear it
              </button>
            )
          ) : (
            <button
              className={clsx(styles.btn, styles.btnBuy, !canAfford && styles.btnDisabled)}
              onClick={() => buyItem(item.id)}
              disabled={!canAfford}
            >
              {!canAfford && <Lock size={14} />}
              <span>{item.price} 🪙</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
