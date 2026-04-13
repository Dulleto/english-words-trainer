export type CardType = "word" | "phrase";
export type QuizMode = "flashcards" | "typing" | "multiple" | "situation";
export type Direction = "en-ru" | "ru-en";
export type FilterType = "all" | CardType;
export type SrsLevel = 0 | 1 | 2 | 3 | 4 | 5;
export type CardState = "new" | "learning" | "known";
export type ReviewResult = "again" | "hard" | "easy";
export type AppTab = "today" | "training" | "add" | "dictionary";
export type SessionPreset = "today" | "review" | "new" | "mistakes";
export type AuthMode = "signin" | "signup";

export type VocabularyItem = {
  id: string;
  type: CardType;
  front: string;
  back: string;
  example: string;
  example2: string;
  situation: string;
  category: string;
  srsLevel: SrsLevel;
  state: CardState;
  dueAt: number;
  mistakes: number;
  hits: number;
  lastReviewedAt: number | null;
  source: "default" | "user";
  easeFactor: number;
  consecutiveCorrect: number;
  averageResponseMs: number;
};

export type FeedbackState = {
  ok: boolean;
  expected: string;
  userAnswer?: string;
  smartLabel?: string;
} | null;

export type ScoreState = {
  correct: number;
  wrong: number;
};

export type StudyStats = {
  streakDays: number;
  totalStudyDays: number;
  lastStudyDate: string | null;
  studyDates: string[];
  dailyGoal: number;
  todayMistakeIds: string[];
};

export type TestResult = {
  name: string;
  passed: boolean;
};

export type ExportPayload = {
  version: number;
  exportedAt: string;
  items: VocabularyItem[];
  topics: string[];
  stats: StudyStats;
};

export type SmartResult = {
  result: ReviewResult;
  label: string;
};

export type CloudPayload = {
  items: VocabularyItem[];
  topics: string[];
  stats: StudyStats;
  updated_at?: string;
};

export type LocalSnapshot = {
  items: VocabularyItem[];
  topics: string[];
  stats: StudyStats;
};

export type SessionFilters = {
  sessionPreset: SessionPreset;
  filter: FilterType;
  categoryFilter: string;
  onlyDue: boolean;
  onlyHard: boolean;
  mode: QuizMode;
  dailyGoal: number;
  todayMistakeIds: string[];
};
