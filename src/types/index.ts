export type ScreenType =
  | 'landing'
  | 'auth'
  | 'dashboard'
  | 'chat'
  | 'notes'
  | 'pdf'
  | 'graph'
  | 'revision'
  | 'practice'
  | 'analytics'
  | 'achievements'
  | 'settings'
  | 'profile';

export interface UserProgress {
  name: string;
  avatar: string;
  level: number;
  xp: number;
  xpNextLevel: number;
  coins: number;
  streak: number;
  studyTimeToday: number; // in minutes
  studyGoalMinutes: number;
  consistencyScore: number; // 0 to 100
  learningVelocity: number; // topics per week
  examCountdownDays: number;
  burnoutRisk: 'low' | 'moderate' | 'high';
  readinessPercentage: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  codeSnippet?: {
    language: string;
    code: string;
  };
  mathExpr?: string;
  suggestions?: string[];
}

export interface Note {
  id: string;
  title: string;
  content: string;
  lastUpdated: string;
  category: 'Physics' | 'Math' | 'Computer Science' | 'General';
  isFavorite: boolean;
  sketchData?: string; // Data URL for canvas drawings
}

export interface StudyFile {
  id: string;
  name: string;
  size: string;
  uploadDate: string;
  summary?: string;
  extractedConcepts?: string[];
}

export interface KnowledgeNode {
  id: string;
  label: string;
  x: number;
  y: number;
  connections: string[];
  type: 'core' | 'sub' | 'leaf';
  category: 'Physics' | 'Math' | 'Computer Science' | 'General';
  status: 'mastered' | 'learning' | 'locked';
}

export interface Flashcard {
  id: string;
  question: string;
  answer: string;
  subject: string;
  difficulty: 'easy' | 'medium' | 'hard';
  box: number; // 1 to 5 for spaced repetition
  nextReview: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number; // index of option
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  userAnswer?: number;
  isCorrect?: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  xpReward: number;
  coinReward: number;
  unlocked: boolean;
  unlockedAt?: string;
  progress: number; // 0 to 100
}
