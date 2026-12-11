import { useStudySphere } from '../../hooks/useStudySphere';
import { NotificationsFeed } from './NotificationsFeed';
import { WeeklyReportCard } from './WeeklyReportCard';
import { ReportExporter } from './ReportExporter';

export function NotificationsReportsPage() {
  const {
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    setActiveModule,
    weeklyReport,
  } = useStudySphere();

  return (
    <div className="animate-fade-up" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <WeeklyReportCard report={weeklyReport} />
      <ReportExporter />
      <NotificationsFeed
        notifications={notifications}
        onMarkRead={markNotificationRead}
        onMarkAllRead={markAllNotificationsRead}
        onNavigate={setActiveModule}
      />
    </div>
  );
}
