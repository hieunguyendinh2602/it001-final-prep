import { useEffect, useState } from 'react';
import {
  CalendarCheck,
  BookOpen,
  Code2,
  Zap,
  ShieldCheck,
  Sun,
  Moon,
  TerminalSquare,
} from 'lucide-react';
import type { TabId } from './types/curriculum';
import { wecodeProblems } from './data/wecodeProblems';
import { useProgress } from './hooks/useProgress';
import { RoadmapTab } from './components/RoadmapTab';
import { TheoryTab } from './components/TheoryTab';
import { PracticeTab } from './components/PracticeTab';
import { QuickReviewTab } from './components/QuickReviewTab';
import { SummaryTab } from './components/SummaryTab';

const TABS: { id: TabId; label: string; icon: typeof CalendarCheck }[] = [
  { id: 'roadmap', label: 'Lộ trình 14 ngày', icon: CalendarCheck },
  { id: 'theory', label: 'Lý thuyết & Compiler', icon: BookOpen },
  { id: 'practice', label: 'Bài tập Wecode', icon: Code2 },
  { id: 'review', label: 'Ôn tập nhanh', icon: Zap },
  { id: 'summary', label: 'Tóm tắt & Tránh mất điểm', icon: ShieldCheck },
];

export function App() {
  const [activeTab, setActiveTab] = useState<TabId>('roadmap');
  const [selectedChapterId, setSelectedChapterId] = useState<string>('ch1-3');
  const [selectedProblemId, setSelectedProblemId] = useState<string>(wecodeProblems[0].id);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem('it001_theme') === 'dark';
    } catch {
      return false;
    }
  });

  const {
    progress,
    toggleTask,
    markProblemSolved,
    toggleChapterReviewed,
    saveSolution,
    exportProgress,
    importProgress,
    resetProgress,
  } = useProgress();

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.classList.add('dark');
    else root.classList.remove('dark');
    try {
      window.localStorage.setItem('it001_theme', darkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [darkMode]);

  const handleJumpToTheory = (chapterId: string) => {
    setSelectedChapterId(chapterId);
    setActiveTab('theory');
  };

  const handleJumpToProblem = (problemId: string) => {
    setSelectedProblemId(problemId);
    setActiveTab('practice');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-sm">
              <TerminalSquare className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-bold leading-tight text-slate-900 dark:text-white">
                IT001 UIT · Ôn Thi Cuối Kỳ C++
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Lộ trình mất gốc 14 ngày · Chuẩn Courses &amp; Wecode (wecode-cpp-style-guide)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
              {progress.solvedProblemIds.length}/{wecodeProblems.length} bài AC
            </span>
            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              aria-label={darkMode ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 transition-colors cursor-pointer"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
              {darkMode ? 'Sáng' : 'Tối'}
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 overflow-x-auto">
          <nav className="flex items-center gap-1 pb-2" aria-label="Điều hướng chính">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {activeTab === 'roadmap' && (
          <RoadmapTab
            progress={progress}
            totalProblems={wecodeProblems.length}
            onToggleTask={toggleTask}
            onExport={exportProgress}
            onImport={importProgress}
            onReset={resetProgress}
            onJumpToTheory={handleJumpToTheory}
            onJumpToProblem={handleJumpToProblem}
            onJumpToReview={() => setActiveTab('review')}
          />
        )}

        {activeTab === 'theory' && (
          <TheoryTab
            selectedChapterId={selectedChapterId}
            onSelectChapter={setSelectedChapterId}
          />
        )}

        {activeTab === 'practice' && (
          <PracticeTab
            selectedProblemId={selectedProblemId}
            onSelectProblem={setSelectedProblemId}
            progress={progress}
            onSaveSolution={saveSolution}
            onMarkSolved={markProblemSolved}
          />
        )}

        {activeTab === 'review' && (
          <QuickReviewTab
            progress={progress}
            onToggleReviewed={toggleChapterReviewed}
            onJumpToTheory={handleJumpToTheory}
          />
        )}

        {activeTab === 'summary' && <SummaryTab />}
      </main>
    </div>
  );
}

export default App;
