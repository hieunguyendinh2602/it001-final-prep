export type TabId = 'roadmap' | 'theory' | 'practice' | 'review' | 'summary';

export interface AnnotatedLine {
  code: string;
  why: string;
}

export interface DeepDiveNote {
  title: string;
  stepByStepTrace: { step: string; state: string; note: string }[];
  whyThisWorks: string;
  recognizePattern: string[];
}

export interface SlideSnapshot {
  src: string;
  caption: string;
  sourceFile: string;
}

export interface TheoryExample {
  id: string;
  title: string;
  goal: string;
  defaultInput: string;
  code: string;
  lines: AnnotatedLine[];
  examNote: string;
}

export interface SummaryTable {
  title?: string;
  headers: string[];
  rows: string[][];
}

export interface BookmarkItem {
  id: string;
  kind: 'concept' | 'problem' | 'exam';
  targetId: string;
  parentId?: string;
  title: string;
  badge: string;
}

export interface TheoryConcept {
  id: string;
  heading: string;
  plainExplanation: string;
  summaryTable?: SummaryTable;
  keyPoints: string[];
  trapWarning?: string;
  deepDive?: DeepDiveNote;
}

export interface TheoryChapter {
  id: string;
  chapterNumber: string;
  title: string;
  uitCourseRef: string;
  examWeight: string;
  summary: string;
  slideSnapshots?: SlideSnapshot[];
  concepts: TheoryConcept[];
  examples: TheoryExample[];
}

export interface TestCase {
  id: string;
  label: string;
  input: string;
  expectedOutput: string;
}

export interface WecodeProblem {
  id: string;
  wecodeId: string;
  title: string;
  source: string;
  chapterId: string;
  difficulty: 'Cơ bản' | 'Trung bình' | 'Ăn điểm CK';
  examYield: 'Cao' | 'Rất cao';
  statement: string;
  inputFormat: string;
  outputFormat: string;
  bannedKeywords: string[];
  starterCode: string;
  testCases: TestCase[];
  hints: string[];
  solutionCode: string;
  annotatedLines: AnnotatedLine[];
  commonTraps: string[];
}

export interface RoadmapTask {
  id: string;
  label: string;
  kind: 'theory' | 'practice' | 'exam';
  targetId?: string;
}

export interface RoadmapDay {
  day: number;
  week: 1 | 2;
  title: string;
  focusChapterId: string;
  estimatedMinutes: number;
  examGoal: string;
  tasks: RoadmapTask[];
}

export interface QuickReviewItem {
  id: string;
  chapterId: string;
  chapterLabel: string;
  mustKnowSyntax: { label: string; code: string; note: string }[];
  traceChecklist: string[];
  miniQuiz: {
    question: string;
    code: string;
    answer: string;
    explanation: string;
  };
}

export interface AntiMistakeRule {
  id: string;
  category: string;
  title: string;
  wrongWay: string;
  rightWay: string;
  whyLostPoints: string;
}

export interface ChapterCheatSheet {
  chapterId: string;
  chapterLabel: string;
  coreFormulas: string[];
  mustMemorize: string[];
  examPatterns: string[];
}

export interface MockExamQuestion {
  id: string;
  numberLabel: string;
  kind: 'trace' | 'choice' | 'fill' | 'bug';
  points: number;
  prompt: string;
  code?: string;
  options?: { key: string; label: string }[];
  acceptedAnswers: string[];
  placeholder?: string;
  displayAnswer: string;
  explanation: string;
}

export interface MockExamSet {
  id: string;
  title: string;
  subtitle: string;
  durationMinutes: number;
  sourcePdf: string;
  questions: MockExamQuestion[];
}

export interface ExamScoreRecord {
  score: number;
  total: number;
  correctCount: number;
  totalQuestions: number;
  date: string;
}

export interface UserProgress {
  completedTaskIds: string[];
  solvedProblemIds: string[];
  reviewedChapterIds: string[];
  userSolutions: Record<string, string>;
  notes: Record<string, string>;
  examScores?: Record<string, ExamScoreRecord>;
  bookmarks?: BookmarkItem[];
}
