import { useAppState } from '@/hooks/useAppState';
import { getItemById } from '@/lib/shop';
import styles from './Character.module.css';
import clsx from 'clsx';

type CharacterProps = {
  size?: 'sm' | 'md' | 'lg';
  showName?: boolean;
  mood?: 'happy' | 'thinking' | 'celebrate';
};

export default function Character({ size = 'md', showName = false, mood = 'happy' }: CharacterProps) {
  const { state } = useAppState();
  const { character } = state;
  const eq = character.equipped;

  const bg = getItemById(eq.background);
  const outfit = getItemById(eq.outfit);
  const hat = getItemById(eq.hat);
  const accessory = getItemById(eq.accessory);
  const decor = getItemById(eq.decor);

  return (
    <div className={clsx(styles.scene, styles[size])}>
      <div className={styles.backdrop}>
        {bg ? (
          <div className={styles.bgItem}>
            <span className={styles.bgEmoji}>{bg.emoji}</span>
            <span className={styles.bgEmoji}>{bg.emoji}</span>
            <span className={styles.bgEmoji}>{bg.emoji}</span>
          </div>
        ) : (
          <div className={styles.defaultBg}>
            <span className={styles.cloud} style={{ left: '10%', top: '15%' }}>☁️</span>
            <span className={styles.cloud} style={{ left: '70%', top: '25%' }}>☁️</span>
            <span className={styles.sun}>☀️</span>
          </div>
        )}
      </div>

      <div className={styles.stage}>
        {decor && (
          <div className={styles.decor} title={decor.name}>{decor.emoji}</div>
        )}

        <div className={clsx(styles.character, mood === 'celebrate' && styles.celebrate)}>
          {hat && <div className={styles.hat}>{hat.emoji}</div>}
          <div className={styles.face}>
            <div className={styles.eyes}>
              <span className={styles.eye}>{mood === 'thinking' ? '•' : '●'}</span>
              <span className={styles.eye}>{mood === 'thinking' ? '•' : '●'}</span>
            </div>
            <div className={styles.cheeks}>
              <span className={styles.cheek} />
              <span className={styles.cheek} />
            </div>
            <div className={styles.mouth}>{mood === 'celebrate' ? '◡' : mood === 'thinking' ? '·' : '‿'}</div>
          </div>
          <div className={styles.body}>
            {outfit ? <span className={styles.outfit}>{outfit.emoji}</span> : <span className={styles.outfitDefault} />}
          </div>
          {accessory && <div className={styles.accessory}>{accessory.emoji}</div>}
          <div className={styles.shadow} />
        </div>

        {mood === 'celebrate' && (
          <>
            <span className={clsx(styles.sparkle, styles.s1)}>✨</span>
            <span className={clsx(styles.sparkle, styles.s2)}>✨</span>
            <span className={clsx(styles.sparkle, styles.s3)}>🌟</span>
          </>
        )}
      </div>

      {showName && <div className={styles.nameTag}>{character.name}</div>}
    </div>
  );
}
