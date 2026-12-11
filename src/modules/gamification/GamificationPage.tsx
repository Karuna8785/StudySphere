import { Flame, Trophy } from 'lucide-react';
import { useStudySphere } from '../../hooks/useStudySphere';
import { Card, Badge } from '../../components';
import { StreakHeatmap } from './StreakHeatmap';
import { BadgesShowcase } from './BadgesShowcase';
import { MilestonesTracker } from './MilestonesTracker';

export function GamificationPage() {
  const { gamification, badges, milestones } = useStudySphere();
  const level = Math.floor(gamification.points / 150) + 1;

  return (
    <div className="animate-fade-up" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <Card variant="plum">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
          <div>
            <Badge>Level {level} Scholar</Badge>
            <h2 style={{ color: 'var(--color-blush)', marginTop: '0.4rem' }}>
              {gamification.points} Learning Points (XP)
            </h2>
            <p style={{ opacity: 0.85, fontSize: '0.88rem' }}>
              Current Streak: {gamification.currentStreak} days • Longest Streak: {gamification.longestStreak} days
            </p>
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <div style={{ textAlign: 'center' }}>
              <Flame size={28} color="var(--color-blush)" />
              <div style={{ fontWeight: 800 }}>{gamification.currentStreak}d</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <Trophy size={28} color="var(--color-blush)" />
              <div style={{ fontWeight: 800 }}>{badges.filter((b) => b.unlocked).length}/{badges.length}</div>
            </div>
          </div>
        </div>
      </Card>

      <StreakHeatmap activeDates={gamification.activeDates} />
      <BadgesShowcase badges={badges} />
      <MilestonesTracker milestones={milestones} points={gamification.points} />
    </div>
  );
}
