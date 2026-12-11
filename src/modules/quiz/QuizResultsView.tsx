import { CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import type { QuizAttempt } from '../../types';
import { Card, Button, Badge } from '../../components';
import { evaluateAnswer } from '../../services/quizEngine';

export function QuizResultsView({
  attempt,
  onRetake,
}: {
  attempt: QuizAttempt;
  onRetake: () => void;
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <Card variant="plum">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
          <div>
            <Badge>Quiz Completed</Badge>
            <h2 style={{ color: 'var(--color-blush)', marginTop: '0.4rem' }}>
              Score: {attempt.score} / {attempt.totalQuestions} ({attempt.percentage}%)
            </h2>
            <p style={{ opacity: 0.85, fontSize: '0.88rem' }}>
              {attempt.documentTitle} • {attempt.difficulty} difficulty • {attempt.durationSeconds}s
            </p>
          </div>
          <Button variant="secondary" onClick={onRetake}>
            <RotateCcw size={15} /> New Quiz
          </Button>
        </div>
      </Card>

      {attempt.questions.map((q, idx) => {
        const userAns = attempt.userAnswers[q.id] ?? '';
        const correct = evaluateAnswer(q, userAns);
        return (
          <Card key={q.id}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.75rem' }}>
              <div style={{ fontWeight: 700 }}>
                {idx + 1}. {q.prompt}
              </div>
              {correct ? (
                <Badge variant="success">
                  <CheckCircle2 size={14} /> Correct
                </Badge>
              ) : (
                <Badge variant="danger">
                  <XCircle size={14} /> Needs Review
                </Badge>
              )}
            </div>
            <div style={{ fontSize: '0.86rem', marginTop: '0.5rem', color: 'var(--text-secondary)' }}>
              <strong>Your answer:</strong> {userAns || '—'} | <strong>Correct:</strong> {q.correctAnswer}
            </div>
            <div style={{ fontSize: '0.84rem', marginTop: '0.35rem', color: 'var(--color-plum)' }}>
              {q.explanation}
            </div>
          </Card>
        );
      })}
    </div>
  );
}
