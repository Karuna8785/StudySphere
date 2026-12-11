import { useState, useMemo } from 'react';
import { Layers, Plus, Sparkles } from 'lucide-react';
import { useStudySphere } from '../../hooks/useStudySphere';
import { Card, Button, Badge, ProgressBar, EmptyState } from '../../components';
import { Flashcard3D } from './Flashcard3D';
import { SpacedRepetitionControls } from './SpacedRepetitionControls';
import { CustomCardModal } from './CustomCardModal';
import { toISODate } from '../../utils/dateUtils';

export function FlashcardsPage() {
  const { documents, flashcards, generateFlashcardsForDoc, rateFlashcard } = useStudySphere();
  const [selectedSubject, setSelectedSubject] = useState('ALL');
  const [selectedDocId, setSelectedDocId] = useState(documents[0]?.id ?? '');
  const [flipped, setFlipped] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);

  const today = toISODate();
  const subjects = useMemo(
    () => Array.from(new Set(flashcards.map((c) => c.subject))).sort(),
    [flashcards],
  );

  const deck = useMemo(() => {
    const filtered =
      selectedSubject === 'ALL'
        ? flashcards
        : flashcards.filter((c) => c.subject === selectedSubject);
    const due = filtered.filter((c) => c.nextReviewDate <= today);
    return due.length > 0 ? due : filtered;
  }, [flashcards, selectedSubject, today]);

  const masteredCount = flashcards.filter((c) => c.mastered).length;
  const dueCount = flashcards.filter((c) => c.nextReviewDate <= today).length;
  const currentCard = deck[cardIndex % Math.max(deck.length, 1)];

  return (
    <div className="animate-fade-up" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <Card variant="blush">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.85rem' }}>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <Badge variant="plum">{dueCount} Due Today</Badge>
            <Badge>{masteredCount} / {flashcards.length} Mastered</Badge>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
            {documents.length > 0 && (
              <>
                <select
                  className="select"
                  style={{ width: 210 }}
                  value={selectedDocId}
                  onChange={(e) => setSelectedDocId(e.target.value)}
                >
                  {documents.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.title}
                    </option>
                  ))}
                </select>
                <Button size="sm" onClick={() => generateFlashcardsForDoc(selectedDocId)}>
                  <Sparkles size={14} /> Auto-Generate
                </Button>
              </>
            )}
            <Button size="sm" variant="secondary" onClick={() => setModalOpen(true)}>
              <Plus size={14} /> Custom Card
            </Button>
          </div>
        </div>

        <div style={{ marginTop: '0.85rem' }}>
          <ProgressBar value={masteredCount} max={Math.max(flashcards.length, 1)} label="Spaced Repetition Mastery" />
        </div>
      </Card>

      <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
        <button
          className={`btn btn-sm ${selectedSubject === 'ALL' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => {
            setSelectedSubject('ALL');
            setCardIndex(0);
            setFlipped(false);
          }}
        >
          All Decks ({flashcards.length})
        </button>
        {subjects.map((subj) => (
          <button
            key={subj}
            className={`btn btn-sm ${selectedSubject === subj ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => {
              setSelectedSubject(subj);
              setCardIndex(0);
              setFlipped(false);
            }}
          >
            {subj}
          </button>
        ))}
      </div>

      {!currentCard ? (
        <EmptyState
          icon={<Layers size={24} />}
          title="No flashcards yet"
          description="Auto-generate flashcards from any uploaded document or create custom cards."
        />
      ) : (
        <div style={{ maxWidth: 680, width: '100%', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <Flashcard3D card={currentCard} flipped={flipped} onFlip={() => setFlipped(!flipped)} />
          <SpacedRepetitionControls
            onRate={(rating) => {
              rateFlashcard(currentCard.id, rating);
              setFlipped(false);
              setCardIndex((i) => (i + 1) % Math.max(deck.length, 1));
            }}
          />
        </div>
      )}

      <CustomCardModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
