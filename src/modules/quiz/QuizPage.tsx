import { useState } from 'react';
import { HelpCircle } from 'lucide-react';
import type { QuizConfig, QuizQuestion, QuizAttempt } from '../../types';
import { useStudySphere } from '../../hooks/useStudySphere';
import { Card, Badge, EmptyState } from '../../components';
import { QuizConfigurator } from './QuizConfigurator';
import { QuizRunner } from './QuizRunner';
import { QuizResultsView } from './QuizResultsView';
import { generateQuizFromDocument, evaluateAnswer } from '../../services/quizEngine';
import { generateId } from '../../utils/idGenerator';
import { formatShortDate } from '../../utils/dateUtils';

export function QuizPage() {
  const { documents, currentUser, quizAttempts, recordQuizAttempt } = useStudySphere();
  const [activeQuestions, setActiveQuestions] = useState<QuizQuestion[] | null>(null);
  const [activeConfig, setActiveConfig] = useState<QuizConfig | null>(null);
  const [latestAttempt, setLatestAttempt] = useState<QuizAttempt | null>(null);

  if (documents.length === 0) {
    return (
      <EmptyState
        icon={<HelpCircle size={24} />}
        title="Upload study materials first"
        description="Once you upload a PDF or notes, StudySphere can generate MCQs, True/False, and Short-Answer quizzes."
      />
    );
  }

  const handleStart = (config: QuizConfig) => {
    const doc = documents.find((d) => d.id === config.documentId) ?? documents[0];
    const questions = generateQuizFromDocument(doc, config);
    setActiveConfig(config);
    setActiveQuestions(questions);
    setLatestAttempt(null);
  };

  const handleFinish = (answers: Record<string, string>, durationSeconds: number) => {
    if (!activeQuestions || !activeConfig) return;
    const doc = documents.find((d) => d.id === activeConfig.documentId) ?? documents[0];
    const score = activeQuestions.filter((q) => evaluateAnswer(q, answers[q.id] ?? '')).length;
    const percentage = Math.round((score / Math.max(activeQuestions.length, 1)) * 100);

    const attempt: QuizAttempt = {
      id: generateId('quiz'),
      documentId: doc.id,
      documentTitle: doc.title,
      subject: doc.subject,
      difficulty: activeConfig.difficulty,
      questions: activeQuestions,
      userAnswers: answers,
      score,
      totalQuestions: activeQuestions.length,
      percentage,
      durationSeconds,
      completedAt: new Date().toISOString(),
    };

    recordQuizAttempt(attempt);
    setActiveQuestions(null);
    setLatestAttempt(attempt);
  };

  return (
    <div className="animate-fade-up" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {activeQuestions ? (
        <QuizRunner questions={activeQuestions} onFinish={handleFinish} />
      ) : latestAttempt ? (
        <QuizResultsView attempt={latestAttempt} onRetake={() => setLatestAttempt(null)} />
      ) : (
        <>
          <QuizConfigurator
            documents={documents}
            defaultDifficulty={currentUser?.preferences.preferredDifficulty ?? 'medium'}
            onStart={handleStart}
          />

          <Card>
            <h3 style={{ marginBottom: '0.85rem' }}>Recent Quiz History</h3>
            {quizAttempts.length === 0 ? (
              <p style={{ color: 'var(--text-secondary)' }}>No quiz attempts yet.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {quizAttempts.slice(0, 6).map((a) => (
                  <div
                    key={a.id}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '0.7rem 0.9rem',
                      borderRadius: 'var(--radius-md)',
                      background: 'var(--color-blush-light)',
                      border: '1px solid var(--color-blush-border)',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 600 }}>{a.documentTitle}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        {a.subject} • {a.difficulty} • {formatShortDate(a.completedAt)}
                      </div>
                    </div>
                    <Badge variant={a.percentage >= 75 ? 'success' : 'warning'}>
                      {a.percentage}% ({a.score}/{a.totalQuestions})
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </>
      )}
    </div>
  );
}
