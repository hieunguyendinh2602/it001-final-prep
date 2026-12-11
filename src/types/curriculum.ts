export type TabId = 'roadmap' | 'theory' | 'practice' | 'review' | 'summary';

export interface AnnotatedLine {
  code: string;
  why: string;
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

export interface TheoryConcept {
  id: string;
  heading: string;
  plainExplanation: string;
  keyPoints: string[];
  trapWarning?: string;
}

export interface TheoryChapter {
  id: string;
  chapterNumber: string;
  title: string;
  uitCourseRef: string;
  examWeight: string;
  summary: string;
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

export interface UserProgress {
  completedTaskIds: string[];
  solvedProblemIds: string[];
  reviewedChapterIds: string[];
  userSolutions: Record<string, string>;
  notes: Record<string, string>;
}
