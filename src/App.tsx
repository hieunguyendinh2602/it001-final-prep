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
import { useUiSettings } from './hooks/useUiSettings';
import { UiCustomizer } from './components/UiCustomizer';
import { RoadmapTab } from './components/RoadmapTab';
import { TheoryTab } from './components/TheoryTab';
import { PracticeTab } from './components/PracticeTab';
import { QuickReviewTab } from './components/QuickReviewTab';
import { SummaryTab } from './components/SummaryTab';

const TABS: { id: TabId; label: string; shortLabel: string; icon: typeof CalendarCheck }[] = [
  { id: 'roadmap', label: 'Lộ trình 14 ngày', shortLabel: 'Lộ trình', icon: CalendarCheck },
  { id: 'theory', label: 'Lý thuyết & Compiler', shortLabel: 'Lý thuyết', icon: BookOpen },
  { id: 'practice', label: 'Bài tập Wecode', shortLabel: 'Bài tập', icon: Code2 },
  { id: 'review', label: 'Ôn tập nhanh', shortLabel: 'Ôn nhanh', icon: Zap },
  { id: 'summary', label: 'Tóm tắt & Tránh mất điểm', shortLabel: 'Tóm tắt', icon: ShieldCheck },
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

  const { settings, updateSettings, resetUiSettings } = useUiSettings();

  const {
    progress,
    toggleTask,
    markProblemSolved,
    toggleChapterReviewed,
    saveSolution,
    saveExamScore,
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
    <div className="min-h-screen text-slate-900 dark:text-slate-100 transition-colors">
      {/* Liquid Glass Top Bar */}
      <header className="sticky top-0 z-30 glass-surface-strong !border-x-0 !border-t-0 rounded-none">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl accent-bg text-white flex items-center justify-center shadow-sm shrink-0">
              <TerminalSquare className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h1 className="text-sm sm:text-base lg:text-lg font-bold leading-tight text-slate-900 dark:text-white truncate">
                IT001 UIT · Ôn Thi Cuối Kỳ C++
              </h1>
              <p className="hidden sm:block text-xs text-slate-500 dark:text-slate-400 truncate">
                Lộ trình mất gốc 14 ngày · Chuẩn Courses &amp; Wecode (wecode-cpp-style-guide)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100/90 dark:bg-emerald-950/90 text-emerald-800 dark:text-emerald-300 whitespace-nowrap">
              {progress.solvedProblemIds.length}/{wecodeProblems.length} AC
            </span>
            <UiCustomizer
              settings={settings}
              onUpdate={updateSettings}
              onReset={resetUiSettings}
            />
            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              aria-label={darkMode ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
              className="inline-flex items-center justify-center gap-1.5 min-h-[40px] sm:min-h-0 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-semibold border border-slate-200/80 dark:border-slate-700/80 bg-white/70 dark:bg-slate-800/70 hover:bg-white dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 transition-colors cursor-pointer"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
              <span className="hidden md:inline">{darkMode ? 'Sáng' : 'Tối'}</span>
            </button>
          </div>
        </div>

        {/* Desktop / Tablet Navigation Tabs */}
        <div className="hidden sm:block max-w-7xl mx-auto px-4 sm:px-6 overflow-x-auto">
          <nav className="flex items-center gap-1 pb-2" aria-label="Điều hướng chính">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 lg:gap-2 px-3 lg:px-3.5 py-2 rounded-xl text-xs lg:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'accent-bg text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-white/60 dark:hover:bg-slate-800/70'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="lg:hidden">{tab.shortLabel}</span>
                  <span className="hidden lg:inline">{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-3.5 sm:px-6 py-4 sm:py-6 pb-24 sm:pb-10">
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
            sidebarCollapsed={settings.theorySidebarCollapsed}
            onToggleSidebar={() =>
              updateSettings({ theorySidebarCollapsed: !settings.theorySidebarCollapsed })
            }
          />
        )}

        {activeTab === 'practice' && (
          <PracticeTab
            selectedProblemId={selectedProblemId}
            onSelectProblem={setSelectedProblemId}
            progress={progress}
            onSaveSolution={saveSolution}
            onMarkSolved={markProblemSolved}
            sidebarCollapsed={settings.practiceSidebarCollapsed}
            onToggleSidebar={() =>
              updateSettings({ practiceSidebarCollapsed: !settings.practiceSidebarCollapsed })
            }
          />
        )}

        {activeTab === 'review' && (
          <QuickReviewTab
            progress={progress}
            onToggleReviewed={toggleChapterReviewed}
            onJumpToTheory={handleJumpToTheory}
            onSaveExamScore={saveExamScore}
          />
        )}

        {activeTab === 'summary' && <SummaryTab />}
      </main>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Điều hướng di động"
        className="sm:hidden fixed bottom-0 inset-x-0 z-40 glass-surface-strong !border-x-0 !border-b-0 rounded-none pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-5">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center justify-center gap-1 min-h-[56px] px-1 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'accent-text'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" />
                <span className="truncate max-w-full">{tab.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

export default App;
