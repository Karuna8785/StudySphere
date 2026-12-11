import React, { useState } from 'react';
import type { StudyDocument, QuizConfig, QuestionType, DifficultyLevel } from '../../types';
import { Card, Button } from '../../components';

interface QuizConfiguratorProps {
  documents: StudyDocument[];
  defaultDifficulty: DifficultyLevel;
  onStart: (config: QuizConfig) => void;
}

export function QuizConfigurator({
  documents,
  defaultDifficulty,
  onStart,
}: QuizConfiguratorProps) {
  const [documentId, setDocumentId] = useState(documents[0]?.id ?? '');
  const [difficulty, setDifficulty] = useState<DifficultyLevel>(defaultDifficulty);
  const [count, setCount] = useState(5);
  const [types, setTypes] = useState<QuestionType[]>(['mcq', 'true-false', 'short-answer']);

  const toggleType = (t: QuestionType) => {
    setTypes((prev) =>
      prev.includes(t) ? (prev.length > 1 ? prev.filter((x) => x !== t) : prev) : [...prev, t],
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onStart({ documentId, difficulty, count, questionTypes: types });
  };

  return (
    <Card variant="blush">
      <h3 style={{ marginBottom: '0.85rem' }}>Configure AI Quiz</h3>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div className="grid-3">
          <div>
            <label className="label">Study Document</label>
            <select className="select" value={documentId} onChange={(e) => setDocumentId(e.target.value)}>
              {documents.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.title} ({d.subject})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="label">Difficulty Level</label>
            <select
              className="select"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as DifficultyLevel)}
            >
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>

          <div>
            <label className="label">Question Count</label>
            <input
              type="number"
              min={3}
              max={15}
              className="input"
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
            />
          </div>
        </div>

        <div>
          <label className="label">Question Formats</label>
          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
            {(['mcq', 'true-false', 'short-answer'] as QuestionType[]).map((t) => (
              <button
                key={t}
                type="button"
                className={`btn btn-sm ${types.includes(t) ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => toggleType(t)}
              >
                {t === 'mcq' ? 'Multiple Choice (MCQ)' : t === 'true-false' ? 'True / False' : 'Short Answer'}
              </button>
            ))}
          </div>
        </div>

        <div>
          <Button type="submit">Generate & Start Quiz</Button>
        </div>
      </form>
    </Card>
  );
}
