import type { Flashcard } from '../../types';
import { Badge } from '../../components';

export function Flashcard3D({
  card,
  flipped,
  onFlip,
}: {
  card: Flashcard;
  flipped: boolean;
  onFlip: () => void;
}) {
  return (
    <div className="flashcard-scene" onClick={onFlip}>
      <div className={`flashcard-inner ${flipped ? 'flipped' : ''}`}>
        <div className="flashcard-face flashcard-front">
          <Badge variant="plum">{card.subject}</Badge>
          <h2 style={{ marginTop: '1rem', fontSize: '1.35rem' }}>{card.front}</h2>
          <p style={{ marginTop: '1rem', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            Click card to reveal answer
          </p>
        </div>

        <div className="flashcard-face flashcard-back">
          <Badge>Answer</Badge>
          <p style={{ marginTop: '1rem', fontSize: '1.05rem', lineHeight: 1.6, maxWidth: 540 }}>
            {card.back}
          </p>
          <p style={{ marginTop: '1rem', fontSize: '0.78rem', opacity: 0.78 }}>
            Interval: {card.intervalDays}d • Ease: {card.easeFactor}
          </p>
        </div>
      </div>
    </div>
  );
}
