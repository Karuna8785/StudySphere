import { useState } from 'react';
import type { QuizQuestion } from '../../types';
import { Card, Button, Badge, ProgressBar } from '../../components';

interface QuizRunnerProps {
  questions: QuizQuestion[];
  onFinish: (answers: Record<string, string>, durationSeconds: number) => void;
}

export function QuizRunner({ questions, onFinish }: QuizRunnerProps) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [startedAt] = useState(() => Date.now());

  const current = questions[index];
  const isLast = index === questions.length - 1;

  const setAnswer = (val: string) => {
    setAnswers((prev) => ({ ...prev, [current.id]: val }));
  };

  const handleNext = () => {
    if (isLast) {
      const duration = Math.max(10, Math.round((Date.now() - startedAt) / 1000));
      onFinish(answers, duration);
    } else {
      setIndex((i) => i + 1);
    }
  };

  return (
    <Card>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
        <Badge variant="plum">
          Question {index + 1} of {questions.length}
        </Badge>
        <Badge>{current.type.toUpperCase()} • {current.difficulty}</Badge>
      </div>

      <ProgressBar value={index + 1} max={questions.length} />

      <h3 style={{ marginTop: '1.15rem', marginBottom: '1rem', fontSize: '1.1rem' }}>
        {current.prompt}
      </h3>

      {current.options ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          {current.options.map((opt) => {
            const selected = answers[current.id] === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => setAnswer(opt)}
                style={{
                  textAlign: 'left',
                  padding: '0.85rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  border: selected
                    ? '2px solid var(--color-plum)'
                    : '1.5px solid var(--color-blush-border)',
                  background: selected ? 'var(--color-blush)' : '#fff',
                  fontWeight: selected ? 700 : 500,
                }}
              >
                {opt}
              </button>
            );
          })}
        </div>
      ) : (
        <div>
          <label className="label">Your Short Answer</label>
          <input
            className="input"
            value={answers[current.id] ?? ''}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Type the key term or answer..."
          />
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.25rem' }}>
        <Button
          variant="secondary"
          disabled={index === 0}
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
        >
          Previous
        </Button>
        <Button onClick={handleNext}>{isLast ? 'Submit Quiz' : 'Next Question'}</Button>
      </div>
    </Card>
  );
}
