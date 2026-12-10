import { Menu, Bell, Flame, LogOut, Upload } from 'lucide-react';
import { useStudySphere } from '../../hooks/useStudySphere';
import { Button } from '../ui/Button';

const TITLES: Record<string, string> = {
  dashboard: 'Learning Overview',
  documents: 'Smart Document Upload',
  summary: 'AI Summary Generator',
  assistant: 'AI Study Assistant',
  quiz: 'AI Quiz Generator',
  flashcards: 'Smart Flashcards',
  planner: 'Personalized Study Planner',
  analytics: 'Learning Analytics',
  gamification: 'Streaks & Gamification',
  notifications: 'Notifications & Reports',
  profile: 'Student Profile & Preferences',
};

export function Topbar({ onMenuClick }: { onMenuClick: () => void }) {
  const {
    activeModule,
    setActiveModule,
    currentUser,
    logout,
    gamification,
    notifications,
  } = useStudySphere();

  const unread = notifications.filter((n) => !n.read).length;
  const initials = currentUser?.name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="topbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <button
          className="btn btn-secondary btn-sm mobile-menu-btn"
          onClick={onMenuClick}
          aria-label="Open navigation"
        >
          <Menu size={18} />
        </button>
        <h2 style={{ fontSize: '1.15rem' }}>{TITLES[activeModule] ?? 'StudySphere'}</h2>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
        <Button size="sm" variant="secondary" onClick={() => setActiveModule('documents')}>
          <Upload size={15} /> Upload PDF
        </Button>

        <button
          className="btn btn-ghost btn-sm"
          onClick={() => setActiveModule('gamification')}
          title="Study Streak"
        >
          <Flame size={16} />
          <span>{gamification.currentStreak}d</span>
        </button>

        <button
          className="btn btn-ghost btn-sm"
          onClick={() => setActiveModule('notifications')}
          style={{ position: 'relative' }}
          title="Notifications"
        >
          <Bell size={17} />
          {unread > 0 && (
            <span
              style={{
                position: 'absolute',
                top: 2,
                right: 4,
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: 'var(--color-danger)',
              }}
            />
          )}
        </button>

        <button
          onClick={() => setActiveModule('profile')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.25rem 0.6rem 0.25rem 0.25rem',
            borderRadius: 'var(--radius-full)',
            background: 'var(--color-blush-soft)',
            border: '1px solid var(--color-blush-border)',
          }}
        >
          <span
            style={{
              width: 28,
              height: 28,
              borderRadius: '50%',
              background: currentUser?.avatarColor || 'var(--color-plum)',
              color: 'var(--color-blush)',
              display: 'grid',
              placeItems: 'center',
              fontSize: '0.75rem',
              fontWeight: 700,
            }}
          >
            {initials || 'ST'}
          </span>
          <span style={{ fontSize: '0.84rem', fontWeight: 600 }}>{currentUser?.name.split(' ')[0]}</span>
        </button>

        <button className="btn btn-ghost btn-sm" onClick={logout} title="Sign Out">
          <LogOut size={16} />
        </button>
      </div>
    </header>
  );
}
