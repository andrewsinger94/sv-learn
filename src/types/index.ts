export type ModuleCategory =
  | 'hdl_fundamentals'
  | 'verilog_core'
  | 'foundations'
  | 'rtl_modeling'
  | 'oop_verification'
  | 'constrained_random'
  | 'assertions_sva'
  | 'functional_coverage'
  | 'uvm_basics';

export interface LessonSection {
  id: string;
  title: string;
  explanation: string;
  codeSnippet?: string;
  codeCaption?: string;
  keyTakeaways?: string[];
  timingDiagram?: {
    clock: string[];
    signals: { name: string; values: (string | number)[] }[];
    annotation: string;
  };
}

export interface Lesson {
  id: string;
  moduleId: string;
  title: string;
  subtitle: string;
  durationMinutes: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  sections: LessonSection[];
  summary: string;
  quickCheckQuestion?: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export interface Module {
  id: string;
  category: ModuleCategory;
  title: string;
  description: string;
  icon: string;
  color: string;
  lessons: Lesson[];
}

export interface QuizQuestion {
  id: string;
  topicId: string;
  topicTitle: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  question: string;
  codeSnippet?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ReferenceItem {
  id: string;
  category: 'Datatypes' | 'Keywords' | 'System Tasks' | 'Operators' | 'Directives' | 'UVM Macros';
  name: string;
  syntax: string;
  description: string;
  example: string;
  standard: 'IEEE 1800-2017' | 'UVM 1.2';
}

export interface UserProgress {
  completedLessonIds: string[];
  quizScores: Record<string, { score: number; total: number; completedAt: string }>;
  bookmarkedLessonIds: string[];
  bookmarkedReferenceIds: string[];
  streakDays: number;
  lastActiveDate: string;
}
