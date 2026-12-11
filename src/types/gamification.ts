export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
  progress: number;
  target: number;
}

export interface Milestone {
  id: string;
  title: string;
  pointsRequired: number;
  rewardText: string;
  reached: boolean;
}

export interface GamificationState {
  points: number;
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string;
  activeDates: string[];
  totalStudyMinutes: number;
}
