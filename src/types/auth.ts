export interface StudyPreferences {
  dailyGoalMinutes: number;
  preferredDifficulty: 'easy' | 'medium' | 'hard';
  reminderEnabled: boolean;
  reminderTime: string;
  geminiApiKey?: string;
}

export interface StudentUser {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  institution: string;
  gradeOrMajor: string;
  bio: string;
  avatarColor: string;
  createdAt: string;
  preferences: StudyPreferences;
}

export interface AuthState {
  currentUserId: string | null;
  users: StudentUser[];
}
