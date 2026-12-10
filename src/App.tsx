import { useState } from 'react';
import { StudySphereProvider } from './context/StudySphereContext';
import { useStudySphere } from './hooks/useStudySphere';
import { Sidebar, Topbar, DashboardOverview, ToastContainer } from './components';
import { AuthScreen } from './modules/auth/AuthScreen';
import { StudentProfilePage } from './modules/auth/StudentProfilePage';
import { DocumentsPage } from './modules/documents/DocumentsPage';
import { SummaryPage } from './modules/summary/SummaryPage';
import { AssistantPage } from './modules/assistant/AssistantPage';
import { QuizPage } from './modules/quiz/QuizPage';
import { FlashcardsPage } from './modules/flashcards/FlashcardsPage';
import { PlannerPage } from './modules/planner/PlannerPage';
import { AnalyticsPage } from './modules/analytics/AnalyticsPage';
import { GamificationPage } from './modules/gamification/GamificationPage';
import { NotificationsReportsPage } from './modules/notifications/NotificationsReportsPage';

function StudySphereAppShell() {
  const { currentUser, activeModule } = useStudySphere();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!currentUser) {
    return <AuthScreen />;
  }

  return (
    <div className="app-shell">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="main-area">
        <Topbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        <main className="page-content">
          {activeModule === 'dashboard' && <DashboardOverview />}
          {activeModule === 'documents' && <DocumentsPage />}
          {activeModule === 'summary' && <SummaryPage />}
          {activeModule === 'assistant' && <AssistantPage />}
          {activeModule === 'quiz' && <QuizPage />}
          {activeModule === 'flashcards' && <FlashcardsPage />}
          {activeModule === 'planner' && <PlannerPage />}
          {activeModule === 'analytics' && <AnalyticsPage />}
          {activeModule === 'gamification' && <GamificationPage />}
          {activeModule === 'notifications' && <NotificationsReportsPage />}
          {activeModule === 'profile' && <StudentProfilePage />}
        </main>
      </div>
      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <StudySphereProvider>
      <StudySphereAppShell />
    </StudySphereProvider>
  );
}
