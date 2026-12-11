import { Bell, CheckCheck } from 'lucide-react';
import type { AppNotification, ModuleId } from '../../types';
import { Card, Button, Badge } from '../../components';

export function NotificationsFeed({
  notifications,
  onMarkRead,
  onMarkAllRead,
  onNavigate,
}: {
  notifications: AppNotification[];
  onMarkRead: (id: string) => void;
  onMarkAllRead: () => void;
  onNavigate: (mod: ModuleId) => void;
}) {
  return (
    <Card>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          <Bell size={18} /> Study Reminders & Alerts
        </h3>
        <Button size="sm" variant="secondary" onClick={onMarkAllRead}>
          <CheckCheck size={14} /> Mark all read
        </Button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {notifications.map((n) => (
          <div
            key={n.id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.75rem 0.95rem',
              borderRadius: 'var(--radius-md)',
              background: n.read ? '#fff' : 'var(--color-blush-light)',
              border: '1px solid var(--color-blush-border)',
            }}
          >
            <div>
              <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'center' }}>
                <strong>{n.title}</strong>
                <Badge variant={n.category === 'exam' ? 'danger' : 'plum'}>{n.category}</Badge>
              </div>
              <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                {n.message}
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.45rem' }}>
              {n.actionModule && (
                <Button size="sm" variant="secondary" onClick={() => onNavigate(n.actionModule as ModuleId)}>
                  Open
                </Button>
              )}
              {!n.read && (
                <Button size="sm" variant="ghost" onClick={() => onMarkRead(n.id)}>
                  Done
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
