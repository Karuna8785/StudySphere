import React, { createContext, useState, useEffect, useMemo, useCallback } from 'react';
import type {
  AuthState,
  StudentUser,
  StudyDocument,
  DocumentSummary,
  AssistantThread,
  QuizAttempt,
  Flashcard,
  SpacedRepetitionRating,
  ExamGoal,
  SubjectPriority,
  StudySession,
  GamificationState,
  AppNotification,
  ModuleId,
  StudyPreferences,
  AnalyticsSnapshot,
  Badge,
  Milestone,
  WeeklyReport,
} from '../types';
import { SAMPLE_DOCUMENTS, SAMPLE_EXAMS, SAMPLE_PRIORITIES } from '../data/sampleMaterials';
import { loadFromStorage, saveToStorage } from '../utils/storage';
import { generateId } from '../utils/idGenerator';
import { toISODate } from '../utils/dateUtils';
import { hashPassword } from '../utils/authHelpers';
import { generateDocumentSummary } from '../services/summaryEngine';
import { generateFlashcardsFromDocument, applySpacedRepetition } from '../services/flashcardEngine';
import { generateAutomatedStudyPlan } from '../services/plannerEngine';
import { computeAnalyticsSnapshot } from '../services/analyticsEngine';
import { recordStudyActivity, evaluateBadges, evaluateMilestones } from '../services/gamificationEngine';
import { buildSmartNotifications, buildWeeklyReport } from '../services/notificationEngine';

export interface ToastMessage {
  id: string;
  title: string;
  type: 'info' | 'success' | 'warning';
}

interface StudySphereContextValue {
  activeModule: ModuleId;
  setActiveModule: (module: ModuleId) => void;
  currentUser: StudentUser | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string, institution: string, gradeOrMajor: string) => Promise<{ ok: boolean; error?: string }>;
  loginDemo: () => void;
  logout: () => void;
  resetPasswordByEmail: (email: string, newPassword: string) => Promise<boolean>;
  updateProfile: (updates: Partial<Pick<StudentUser, 'name' | 'institution' | 'gradeOrMajor' | 'bio' | 'avatarColor'>>) => void;
  updatePreferences: (prefs: Partial<StudyPreferences>) => void;
  documents: StudyDocument[];
  addDocument: (doc: StudyDocument) => void;
  deleteDocument: (id: string) => void;
  toggleDocumentCompleted: (id: string) => void;
  summaries: Record<string, DocumentSummary>;
  generateSummary: (docId: string, detailLevel?: 'concise' | 'detailed') => DocumentSummary | null;
  threads: Record<string, AssistantThread>;
  appendChatMessage: (docId: string, role: 'user' | 'assistant', content: string, citations?: AssistantThread['messages'][number]['citations']) => void;
  quizAttempts: QuizAttempt[];
  recordQuizAttempt: (attempt: QuizAttempt) => void;
  flashcards: Flashcard[];
  generateFlashcardsForDoc: (docId: string) => number;
  addCustomFlashcard: (docId: string, subject: string, front: string, back: string) => void;
  rateFlashcard: (cardId: string, rating: SpacedRepetitionRating) => void;
  exams: ExamGoal[];
  addExamGoal: (exam: Omit<ExamGoal, 'id'>) => void;
  deleteExamGoal: (id: string) => void;
  priorities: SubjectPriority[];
  upsertSubjectPriority: (item: SubjectPriority) => void;
  studySessions: StudySession[];
  regenerateStudyPlan: (dailyMinutes: number, days?: number) => void;
  toggleSessionCompleted: (sessionId: string) => void;
  gamification: GamificationState;
  badges: Badge[];
  milestones: Milestone[];
  analytics: AnalyticsSnapshot;
  notifications: AppNotification[];
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  weeklyReport: WeeklyReport;
  toasts: ToastMessage[];
  pushToast: (title: string, type?: ToastMessage['type']) => void;
  dismissToast: (id: string) => void;
}

export const StudySphereContext = createContext<StudySphereContextValue | null>(null);

const DEMO_USER: StudentUser = {
  id: 'user-demo-1',
  name: 'Karuna Sharma',
  email: 'karuna@studysphere.edu',
  passwordHash: 'demo-hash',
  institution: 'StudySphere University',
  gradeOrMajor: 'B.S. Computer Science & Biology',
  bio: 'Preparing for midterms with AI summaries, spaced repetition, and daily study streaks.',
  avatarColor: '#4B2C35',
  createdAt: new Date(Date.now() - 86400000 * 14).toISOString(),
  preferences: {
    dailyGoalMinutes: 90,
    preferredDifficulty: 'medium',
    reminderEnabled: true,
    reminderTime: '18:00',
  },
};

export function StudySphereProvider({ children }: { children: React.ReactNode }) {
  const [activeModule, setActiveModule] = useState<ModuleId>('dashboard');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const pushToast = useCallback((title: string, type: ToastMessage['type'] = 'success') => {
    const id = generateId('toast');
    setToasts((prev) => [...prev, { id, title, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const [auth, setAuth] = useState<AuthState>(() =>
    loadFromStorage<AuthState>('ss_auth', {
      currentUserId: DEMO_USER.id,
      users: [DEMO_USER],
    }),
  );

  const [documents, setDocuments] = useState<StudyDocument[]>(() =>
    loadFromStorage<StudyDocument[]>('ss_documents', SAMPLE_DOCUMENTS),
  );

  const [summaries, setSummaries] = useState<Record<string, DocumentSummary>>(() =>
    loadFromStorage<Record<string, DocumentSummary>>('ss_summaries', {}),
  );

  const [threads, setThreads] = useState<Record<string, AssistantThread>>(() =>
    loadFromStorage<Record<string, AssistantThread>>('ss_threads', {}),
  );

  const [quizAttempts, setQuizAttempts] = useState<QuizAttempt[]>(() =>
    loadFromStorage<QuizAttempt[]>('ss_quizzes', [
      {
        id: 'attempt-seed-1',
        documentId: 'doc-bio-101',
        documentTitle: 'Cellular Respiration & ATP Synthesis',
        subject: 'Biology',
        difficulty: 'medium',
        questions: [],
        userAnswers: {},
        score: 4,
        totalQuestions: 5,
        percentage: 80,
        durationSeconds: 185,
        completedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
      },
      {
        id: 'attempt-seed-2',
        documentId: 'doc-cs-201',
        documentTitle: 'Data Structures: Trees, Graphs & Complexity',
        subject: 'Computer Science',
        difficulty: 'medium',
        questions: [],
        userAnswers: {},
        score: 3,
        totalQuestions: 5,
        percentage: 60,
        durationSeconds: 210,
        completedAt: new Date(Date.now() - 86400000).toISOString(),
      },
    ]),
  );

  const [flashcards, setFlashcards] = useState<Flashcard[]>(() =>
    loadFromStorage<Flashcard[]>(
      'ss_flashcards',
      SAMPLE_DOCUMENTS.flatMap((d) => generateFlashcardsFromDocument(d)),
    ),
  );

  const [exams, setExams] = useState<ExamGoal[]>(() =>
    loadFromStorage<ExamGoal[]>('ss_exams', SAMPLE_EXAMS),
  );

  const [priorities, setPriorities] = useState<SubjectPriority[]>(() =>
    loadFromStorage<SubjectPriority[]>('ss_priorities', SAMPLE_PRIORITIES),
  );

  const [studySessions, setStudySessions] = useState<StudySession[]>(() =>
    loadFromStorage<StudySession[]>('ss_sessions', []),
  );

  const [gamification, setGamification] = useState<GamificationState>(() =>
    loadFromStorage<GamificationState>('ss_gamification', {
      points: 240,
      currentStreak: 4,
      longestStreak: 6,
      lastActiveDate: toISODate(),
      activeDates: [toISODate()],
      totalStudyMinutes: 145,
    }),
  );

  const [notifications, setNotifications] = useState<AppNotification[]>(() =>
    loadFromStorage<AppNotification[]>('ss_notifications', []),
  );

  useEffect(() => {
    if (studySessions.length === 0 && documents.length > 0) {
      setStudySessions(generateAutomatedStudyPlan(exams, priorities, documents, 90, 7));
    }
  }, [studySessions.length, documents, exams, priorities]);

  useEffect(() => {
    if (notifications.length === 0) {
      setNotifications(buildSmartNotifications(exams, flashcards, gamification.currentStreak));
    }
  }, [notifications.length, exams, flashcards, gamification.currentStreak]);

  useEffect(() => saveToStorage('ss_auth', auth), [auth]);
  useEffect(() => saveToStorage('ss_documents', documents), [documents]);
  useEffect(() => saveToStorage('ss_summaries', summaries), [summaries]);
  useEffect(() => saveToStorage('ss_threads', threads), [threads]);
  useEffect(() => saveToStorage('ss_quizzes', quizAttempts), [quizAttempts]);
  useEffect(() => saveToStorage('ss_flashcards', flashcards), [flashcards]);
  useEffect(() => saveToStorage('ss_exams', exams), [exams]);
  useEffect(() => saveToStorage('ss_priorities', priorities), [priorities]);
  useEffect(() => saveToStorage('ss_sessions', studySessions), [studySessions]);
  useEffect(() => saveToStorage('ss_gamification', gamification), [gamification]);
  useEffect(() => saveToStorage('ss_notifications', notifications), [notifications]);

  const currentUser = useMemo(
    () => auth.users.find((u) => u.id === auth.currentUserId) ?? null,
    [auth],
  );

  const awardXP = useCallback(
    (points: number, minutes = 5, reason?: string) => {
      setGamification((prev) => recordStudyActivity(prev, points, minutes));
      if (reason) {
        pushToast(`${reason} (+${points} XP)`, 'success');
      }
    },
    [pushToast],
  );

  const login = async (email: string, password: string): Promise<boolean> => {
    const hash = await hashPassword(password);
    const user = auth.users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.passwordHash === hash,
    );
    if (!user) return false;
    setAuth((prev) => ({ ...prev, currentUserId: user.id }));
    pushToast(`Welcome back, ${user.name}!`, 'success');
    return true;
  };

  const register = async (
    name: string,
    email: string,
    password: string,
    institution: string,
    gradeOrMajor: string,
  ): Promise<{ ok: boolean; error?: string }> => {
    const exists = auth.users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase());
    if (exists) {
      return { ok: false, error: 'An account with this email already exists.' };
    }
    const passwordHash = await hashPassword(password);
    const newUser: StudentUser = {
      id: generateId('user'),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      passwordHash,
      institution: institution.trim(),
      gradeOrMajor: gradeOrMajor.trim(),
      bio: 'Excited to master my courses with StudySphere.',
      avatarColor: '#4B2C35',
      createdAt: new Date().toISOString(),
      preferences: {
        dailyGoalMinutes: 60,
        preferredDifficulty: 'medium',
        reminderEnabled: true,
        reminderTime: '18:00',
      },
    };
    setAuth((prev) => ({
      currentUserId: newUser.id,
      users: [...prev.users, newUser],
    }));
    pushToast('Account created! Welcome to StudySphere.', 'success');
    return { ok: true };
  };

  const loginDemo = () => {
    const hasDemo = auth.users.some((u) => u.id === DEMO_USER.id);
    setAuth((prev) => ({
      currentUserId: DEMO_USER.id,
      users: hasDemo ? prev.users : [DEMO_USER, ...prev.users],
    }));
    pushToast('Signed in as Demo Student', 'info');
  };

  const logout = () => {
    setAuth((prev) => ({ ...prev, currentUserId: null }));
  };

  const resetPasswordByEmail = async (email: string, newPassword: string): Promise<boolean> => {
    const target = auth.users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
    if (!target) return false;
    const newHash = await hashPassword(newPassword);
    setAuth((prev) => ({
      ...prev,
      users: prev.users.map((u) => (u.id === target.id ? { ...u, passwordHash: newHash } : u)),
    }));
    pushToast('Password updated successfully!', 'success');
    return true;
  };

  const updateProfile = (
    updates: Partial<Pick<StudentUser, 'name' | 'institution' | 'gradeOrMajor' | 'bio' | 'avatarColor'>>,
  ) => {
    if (!currentUser) return;
    setAuth((prev) => ({
      ...prev,
      users: prev.users.map((u) => (u.id === currentUser.id ? { ...u, ...updates } : u)),
    }));
    pushToast('Profile saved', 'success');
  };

  const updatePreferences = (prefs: Partial<StudyPreferences>) => {
    if (!currentUser) return;
    setAuth((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === currentUser.id ? { ...u, preferences: { ...u.preferences, ...prefs } } : u,
      ),
    }));
    pushToast('Preferences updated', 'success');
  };

  const addDocument = (doc: StudyDocument) => {
    setDocuments((prev) => [doc, ...prev]);
    awardXP(25, 10, `Uploaded "${doc.title}"`);
  };

  const deleteDocument = (id: string) => {
    setDocuments((prev) => prev.filter((d) => d.id !== id));
    pushToast('Document removed', 'info');
  };

  const toggleDocumentCompleted = (id: string) => {
    setDocuments((prev) =>
      prev.map((d) => (d.id === id ? { ...d, completed: !d.completed } : d)),
    );
    awardXP(15, 15, 'Topic progress updated');
  };

  const generateSummary = (docId: string, detailLevel: 'concise' | 'detailed' = 'detailed') => {
    const doc = documents.find((d) => d.id === docId);
    if (!doc) return null;
    const summary = generateDocumentSummary(doc, detailLevel);
    setSummaries((prev) => ({ ...prev, [docId]: summary }));
    awardXP(20, 5, 'AI Summary generated');
    return summary;
  };

  const appendChatMessage = (
    docId: string,
    role: 'user' | 'assistant',
    content: string,
    citations?: AssistantThread['messages'][number]['citations'],
  ) => {
    setThreads((prev) => {
      const existing = prev[docId] ?? { documentId: docId, messages: [] };
      return {
        ...prev,
        [docId]: {
          documentId: docId,
          messages: [
            ...existing.messages,
            {
              id: generateId('msg'),
              role,
              content,
              timestamp: new Date().toISOString(),
              citations,
            },
          ],
        },
      };
    });
    if (role === 'assistant') {
      awardXP(10, 3);
    }
  };

  const recordQuizAttempt = (attempt: QuizAttempt) => {
    setQuizAttempts((prev) => [attempt, ...prev]);
    const bonus = attempt.percentage >= 80 ? 50 : 30;
    awardXP(bonus, Math.max(5, Math.round(attempt.durationSeconds / 60)), `Quiz completed (${attempt.percentage}%)`);
  };

  const generateFlashcardsForDoc = (docId: string): number => {
    const doc = documents.find((d) => d.id === docId);
    if (!doc) return 0;
    const generated = generateFlashcardsFromDocument(doc);
    setFlashcards((prev) => [...generated, ...prev]);
    awardXP(20, 5, `Generated ${generated.length} flashcards`);
    return generated.length;
  };

  const addCustomFlashcard = (docId: string, subject: string, front: string, back: string) => {
    const card: Flashcard = {
      id: generateId('fc'),
      documentId: docId,
      subject,
      front,
      back,
      easeFactor: 2.5,
      intervalDays: 0,
      repetitions: 0,
      nextReviewDate: toISODate(),
      mastered: false,
    };
    setFlashcards((prev) => [card, ...prev]);
    awardXP(10, 2, 'Custom flashcard created');
  };

  const rateFlashcard = (cardId: string, rating: SpacedRepetitionRating) => {
    setFlashcards((prev) =>
      prev.map((c) => (c.id === cardId ? applySpacedRepetition(c, rating) : c)),
    );
    awardXP(rating === 'easy' || rating === 'good' ? 12 : 6, 2);
  };

  const addExamGoal = (exam: Omit<ExamGoal, 'id'>) => {
    setExams((prev) => [...prev, { ...exam, id: generateId('exam') }]);
    pushToast(`Exam "${exam.examTitle}" added`, 'success');
  };

  const deleteExamGoal = (id: string) => {
    setExams((prev) => prev.filter((e) => e.id !== id));
  };

  const upsertSubjectPriority = (item: SubjectPriority) => {
    setPriorities((prev) => {
      const exists = prev.some((p) => p.subject === item.subject);
      return exists
        ? prev.map((p) => (p.subject === item.subject ? item : p))
        : [...prev, item];
    });
    pushToast(`Updated priority for ${item.subject}`, 'info');
  };

  const regenerateStudyPlan = (dailyMinutes: number, days = 7) => {
    const plan = generateAutomatedStudyPlan(exams, priorities, documents, dailyMinutes, days);
    setStudySessions(plan);
    awardXP(15, 5, 'Personalized study schedule generated');
  };

  const toggleSessionCompleted = (sessionId: string) => {
    setStudySessions((prev) =>
      prev.map((s) => (s.id === sessionId ? { ...s, completed: !s.completed } : s)),
    );
    awardXP(20, 25, 'Study session completed');
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const analytics = useMemo(
    () =>
      computeAnalyticsSnapshot(
        documents,
        quizAttempts,
        flashcards,
        gamification.totalStudyMinutes,
      ),
    [documents, quizAttempts, flashcards, gamification.totalStudyMinutes],
  );

  const badges = useMemo(
    () =>
      evaluateBadges({
        documentsCount: documents.length,
        quizzesCount: quizAttempts.length,
        highScoreQuizzes: quizAttempts.filter((a) => a.percentage >= 85).length,
        masteredFlashcards: flashcards.filter((c) => c.mastered).length,
        currentStreak: gamification.currentStreak,
        points: gamification.points,
      }),
    [documents.length, quizAttempts, flashcards, gamification],
  );

  const milestones = useMemo(
    () => evaluateMilestones(gamification.points),
    [gamification.points],
  );

  const weeklyReport = useMemo(
    () =>
      buildWeeklyReport(
        quizAttempts,
        flashcards,
        analytics,
        gamification.currentStreak,
      ),
    [quizAttempts, flashcards, analytics, gamification.currentStreak],
  );

  return (
    <StudySphereContext.Provider
      value={{
        activeModule,
        setActiveModule,
        currentUser,
        login,
        register,
        loginDemo,
        logout,
        resetPasswordByEmail,
        updateProfile,
        updatePreferences,
        documents,
        addDocument,
        deleteDocument,
        toggleDocumentCompleted,
        summaries,
        generateSummary,
        threads,
        appendChatMessage,
        quizAttempts,
        recordQuizAttempt,
        flashcards,
        generateFlashcardsForDoc,
        addCustomFlashcard,
        rateFlashcard,
        exams,
        addExamGoal,
        deleteExamGoal,
        priorities,
        upsertSubjectPriority,
        studySessions,
        regenerateStudyPlan,
        toggleSessionCompleted,
        gamification,
        badges,
        milestones,
        analytics,
        notifications,
        markNotificationRead,
        markAllNotificationsRead,
        weeklyReport,
        toasts,
        pushToast,
        dismissToast,
      }}
    >
      {children}
    </StudySphereContext.Provider>
  );
}
