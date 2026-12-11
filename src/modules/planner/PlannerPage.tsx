import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { useStudySphere } from '../../hooks/useStudySphere';
import { Card, Button } from '../../components';
import { ExamGoalsPanel } from './ExamGoalsPanel';
import { SubjectPrioritiesPanel } from './SubjectPrioritiesPanel';
import { AutomatedScheduleGrid } from './AutomatedScheduleGrid';

export function PlannerPage() {
  const { currentUser, studySessions, regenerateStudyPlan, toggleSessionCompleted } = useStudySphere();
  const [dailyMinutes, setDailyMinutes] = useState(currentUser?.preferences.dailyGoalMinutes ?? 90);

  return (
    <div className="animate-fade-up" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <Card variant="blush">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.85rem' }}>
          <div>
            <h3>Automated Schedule Generator</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Balances upcoming exam countdowns, subject priorities, and your daily study target.
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Daily Target (min):</label>
            <input
              type="number"
              min={30}
              max={480}
              className="input"
              style={{ width: 95 }}
              value={dailyMinutes}
              onChange={(e) => setDailyMinutes(Number(e.target.value))}
            />
            <Button onClick={() => regenerateStudyPlan(dailyMinutes, 7)}>
              <Sparkles size={15} /> Generate Plan
            </Button>
          </div>
        </div>
      </Card>

      <div className="grid-2">
        <ExamGoalsPanel />
        <SubjectPrioritiesPanel />
      </div>

      <AutomatedScheduleGrid sessions={studySessions} onToggle={toggleSessionCompleted} />
    </div>
  );
}
