import { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  CalendarCheck,
  Code2,
  Monitor,
  Moon,
  Search,
  ShieldCheck,
  Sun,
  TerminalSquare,
  Zap,
} from 'lucide-react';
import type { BookmarkItem, TabId } from './types/curriculum';
import { wecodeProblems } from './data/wecodeProblems';
import { roadmapDays } from './data/roadmapData';
import { useProgress } from './hooks/useProgress';
import { getDaysUntilExam, type ThemeMode, useUiSettings } from './hooks/useUiSettings';
import { AppSidebar } from './components/AppSidebar';
import { CommandSearch } from './components/CommandSearch';
import { BookmarksModal } from './components/BookmarksModal';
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
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [bookmarksOpen, setBookmarksOpen] = useState<boolean>(false);

  const { settings, updateSettings, resetUiSettings } = useUiSettings();

  const {
    progress,
    toggleTask,
    markProblemSolved,
    toggleChapterReviewed,
    saveSolution,
    saveExamScore,
    toggleBookmark,
    exportProgress,
    importProgress,
    resetProgress,
  } = useProgress();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const totalTasks = useMemo(
    () => roadmapDays.reduce((acc, d) => acc + d.tasks.length, 0),
    []
  );
  const roadmapPercent = useMemo(() => {
    if (!totalTasks) return 0;
    return Math.min(100, Math.round((progress.completedTaskIds.length / totalTasks) * 100));
  }, [progress.completedTaskIds.length, totalTasks]);

  const bookmarks = progress.bookmarks ?? [];
  const daysLeft = getDaysUntilExam(settings.examDate);

  const handleJumpToTheory = (chapterId: string) => {
    setSelectedChapterId(chapterId);
    setActiveTab('theory');
  };

  const handleJumpToProblem = (problemId: string) => {
    setSelectedProblemId(problemId);
    setActiveTab('practice');
  };

  const handleSearchNavigate = (tab: TabId, targetId?: string) => {
    if (tab === 'theory' && targetId) setSelectedChapterId(targetId);
    if (tab === 'practice' && targetId) setSelectedProblemId(targetId);
    setActiveTab(tab);
  };

  const handleBookmarkJump = (item: BookmarkItem) => {
    if (item.kind === 'concept') {
      setSelectedChapterId(item.targetId);
      setActiveTab('theory');
    } else if (item.kind === 'problem') {
      setSelectedProblemId(item.targetId);
      setActiveTab('practice');
    } else {
      setActiveTab('review');
    }
  };

  const cycleTheme = () => {
    const order: ThemeMode[] = ['light', 'dark', 'system'];
    const next = order[(order.indexOf(settings.themeMode) + 1) % order.length];
    updateSettings({ themeMode: next });
  };

  return (
    <div className="min-h-dvh flex flex-col lg:flex-row text-slate-900 dark:text-[#e8f0ff] transition-colors">
      {/* Desktop Collapsible App-Shell Sidebar */}
      <AppSidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        settings={settings}
        onUpdateSettings={updateSettings}
        onResetSettings={resetUiSettings}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenBookmarks={() => setBookmarksOpen(true)}
        bookmarkCount={bookmarks.length}
        solvedCount={progress.solvedProblemIds.length}
        totalProblems={wecodeProblems.length}
        roadmapPercent={roadmapPercent}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        {/* Compact Mobile / Tablet Top Bar */}
        <header className="lg:hidden sticky top-0 z-30 glass-surface-strong !border-x-0 !border-t-0 rounded-none">
          <div className="px-3.5 sm:px-5 py-2.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-8 h-8 rounded-xl accent-bg text-white flex items-center justify-center shadow-sm shrink-0">
                <TerminalSquare className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <h1 className="text-sm font-bold leading-tight text-slate-900 dark:text-white truncate">
                  IT001 UIT
                </h1>
                {daysLeft !== null && (
                  <p className="text-[11px] font-medium accent-text truncate">
                    {daysLeft > 0 ? `Còn ${daysLeft} ngày thi CK` : daysLeft === 0 ? 'Hôm nay thi CK' : 'Đã qua ngày thi'}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Tìm kiếm nhanh"
                className="inline-flex items-center justify-center min-w-[38px] min-h-[38px] rounded-xl border border-slate-200/80 dark:border-slate-700/80 bg-white/70 dark:bg-slate-800/70 text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                <Search className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setBookmarksOpen(true)}
                aria-label="Mở danh sách đã lưu"
                className="relative inline-flex items-center justify-center min-w-[38px] min-h-[38px] rounded-xl border border-slate-200/80 dark:border-slate-700/80 bg-white/70 dark:bg-slate-800/70 text-amber-500 cursor-pointer"
              >
                <Bookmark className="w-4 h-4" />
                {bookmarks.length > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-amber-500 text-white text-[10px] font-bold flex items-center justify-center">
                    {bookmarks.length}
                  </span>
                )}
              </button>
              <UiCustomizer
                settings={settings}
                onUpdate={updateSettings}
                onReset={resetUiSettings}
                placement="down"
              />
              <button
                type="button"
                onClick={cycleTheme}
                aria-label="Đổi chế độ Sáng / Tối / Hệ thống"
                className="inline-flex items-center justify-center min-w-[38px] min-h-[38px] rounded-xl border border-slate-200/80 dark:border-slate-700/80 bg-white/70 dark:bg-slate-800/70 text-slate-800 dark:text-slate-100 cursor-pointer"
              >
                {settings.themeMode === 'light' ? (
                  <Sun className="w-4 h-4 text-amber-500" />
                ) : settings.themeMode === 'dark' ? (
                  <Moon className="w-4 h-4 text-sky-400" />
                ) : (
                  <Monitor className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Tablet Horizontal Nav */}
          <div className="hidden sm:block px-5 overflow-x-auto">
            <nav className="flex items-center gap-1 pb-2" aria-label="Điều hướng máy tính bảng">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? 'accent-bg text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-white/60 dark:hover:bg-slate-800/70'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{tab.shortLabel}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </header>

        {/* Main Content */}
        <main className="mx-auto w-full max-w-6xl flex-1 px-3.5 sm:px-6 lg:px-8 py-4 sm:py-6 pb-24 sm:pb-10">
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
              bookmarks={bookmarks}
              onToggleBookmark={toggleBookmark}
            />
          )}

          {activeTab === 'practice' && (
            <PracticeTab
              selectedProblemId={selectedProblemId}
              onSelectProblem={setSelectedProblemId}
              progress={progress}
              onSaveSolution={saveSolution}
              onMarkSolved={markProblemSolved}
              onToggleBookmark={toggleBookmark}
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
              onToggleBookmark={toggleBookmark}
            />
          )}

          {activeTab === 'summary' && <SummaryTab />}
        </main>
      </div>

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

      <CommandSearch
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={handleSearchNavigate}
      />

      <BookmarksModal
        open={bookmarksOpen}
        bookmarks={bookmarks}
        onClose={() => setBookmarksOpen(false)}
        onRemove={toggleBookmark}
        onJump={handleBookmarkJump}
      />
    </div>
  );
}

export default App;
