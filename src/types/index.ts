export * from './auth';
export * from './documents';
export * from './summary';
export * from './assistant';
export * from './quiz';
export * from './flashcards';
export * from './planner';
export * from './analytics';
export * from './gamification';
export * from './notifications';

export type ModuleId =
  | 'dashboard'
  | 'documents'
  | 'summary'
  | 'assistant'
  | 'quiz'
  | 'flashcards'
  | 'planner'
  | 'analytics'
  | 'gamification'
  | 'notifications'
  | 'profile';
