import {
  LayoutDashboard,
  FileUp,
  Sparkles,
  MessageSquareText,
  HelpCircle,
  Layers,
  CalendarClock,
  BarChart3,
  Flame,
  Bell,
  UserCircle2,
  GraduationCap,
} from 'lucide-react';
import type { ModuleId } from '../../types';
import { useStudySphere } from '../../hooks/useStudySphere';

const NAV_ITEMS: { id: ModuleId; label: string; icon: React.ReactNode }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
  { id: 'documents', label: 'Smart Documents', icon: <FileUp size={18} /> },
  { id: 'summary', label: 'AI Summaries', icon: <Sparkles size={18} /> },
  { id: 'assistant', label: 'AI Study Assistant', icon: <MessageSquareText size={18} /> },
  { id: 'quiz', label: 'AI Quiz Generator', icon: <HelpCircle size={18} /> },
  { id: 'flashcards', label: 'Smart Flashcards', icon: <Layers size={18} /> },
  { id: 'planner', label: 'Study Planner', icon: <CalendarClock size={18} /> },
  { id: 'analytics', label: 'Learning Analytics', icon: <BarChart3 size={18} /> },
  { id: 'gamification', label: 'Streaks & Badges', icon: <Flame size={18} /> },
  { id: 'notifications', label: 'Notifications & Reports', icon: <Bell size={18} /> },
  { id: 'profile', label: 'Student Profile', icon: <UserCircle2 size={18} /> },
];

export function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { activeModule, setActiveModule, gamification, notifications } = useStudySphere();
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <aside className={`sidebar ${open ? 'open' : ''}`}>
      <div className="sidebar-brand">
        <div className="sidebar-logo">
          <GraduationCap size={22} />
        </div>
        <div>
          <div style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--color-blush)' }}>
            StudySphere
          </div>
          <div style={{ fontSize: '0.73rem', opacity: 0.78 }}>AI Learning Companion</div>
        </div>
      </div>

      <nav className="sidebar-nav">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${activeModule === item.id ? 'active' : ''}`}
            onClick={() => {
              setActiveModule(item.id);
              onClose();
            }}
          >
            {item.icon}
            <span style={{ flex: 1 }}>{item.label}</span>
            {item.id === 'notifications' && unreadCount > 0 && (
              <span
                style={{
                  background: activeModule === item.id ? 'var(--color-plum)' : 'var(--color-blush)',
                  color: activeModule === item.id ? 'var(--color-blush)' : 'var(--color-plum)',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  padding: '0.1rem 0.45rem',
                  borderRadius: '999px',
                }}
              >
                {unreadCount}
              </span>
            )}
          </button>
        ))}
      </nav>

      <div
        style={{
          padding: '0.85rem',
          borderRadius: 'var(--radius-md)',
          background: 'rgba(247, 213, 220, 0.12)',
          border: '1px solid rgba(247, 213, 220, 0.2)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.82rem' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: 'var(--color-blush)' }}>
            <Flame size={15} /> {gamification.currentStreak}-day streak
          </span>
          <strong style={{ color: 'var(--color-blush)' }}>{gamification.points} XP</strong>
        </div>
      </div>
    </aside>
  );
}
