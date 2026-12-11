import type { SpacedRepetitionRating } from '../../types';
import { Button } from '../../components';

export function SpacedRepetitionControls({
  onRate,
}: {
  onRate: (rating: SpacedRepetitionRating) => void;
}) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.65rem' }}>
      <Button variant="danger" onClick={() => onRate('again')}>
        Again (1d)
      </Button>
      <Button variant="secondary" onClick={() => onRate('hard')}>
        Hard
      </Button>
      <Button onClick={() => onRate('good')}>Good</Button>
      <Button onClick={() => onRate('easy')}>Easy</Button>
    </div>
  );
}
