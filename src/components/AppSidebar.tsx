import { useState } from 'react';
import {
  Bookmark,
  BookOpen,
  CalendarCheck,
  ChevronsLeft,
  ChevronsRight,
  Clock,
  Code2,
  Monitor,
  Moon,
  Search,
  ShieldCheck,
  Sun,
  TerminalSquare,
  Zap,
} from 'lucide-react';
import type { TabId } from '../types/curriculum';
import type { ThemeMode, UiSettings } from '../hooks/useUiSettings';
import { getDaysUntilExam } from '../hooks/useUiSettings';
import { UiCustomizer } from './UiCustomizer';

interface AppSidebarProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  settings: UiSettings;
  onUpdateSettings: (patch: Partial<UiSettings>) => void;
  onResetSettings: () => void;
  onOpenSearch: () => void;
  onOpenBookmarks: () => void;
  bookmarkCount: number;
  solvedCount: number;
  totalProblems: number;
  roadmapPercent: number;
}

const NAV_ITEMS: { id: TabId; label: string; shortLabel: string; icon: typeof CalendarCheck }[] = [
  { id: 'roadmap', label: 'Lộ trình 14 ngày', shortLabel: 'Lộ trình', icon: CalendarCheck },
  { id: 'theory', label: 'Lý thuyết & Compiler', shortLabel: 'Lý thuyết', icon: BookOpen },
  { id: 'practice', label: 'Bài tập Wecode', shortLabel: 'Bài tập', icon: Code2 },
  { id: 'review', label: 'Ôn tập nhanh', shortLabel: 'Ôn nhanh', icon: Zap },
  { id: 'summary', label: 'Tóm tắt & Tránh mất điểm', shortLabel: 'Tóm tắt', icon: ShieldCheck },
];

const THEME_MODES: { id: ThemeMode; label: string; icon: typeof Sun }[] = [
  { id: 'light', label: 'Sáng', icon: Sun },
  { id: 'dark', label: 'Tối', icon: Moon },
  { id: 'system', label: 'Hệ thống', icon: Monitor },
];

export function AppSidebar({
  activeTab,
  onSelectTab,
  settings,
  onUpdateSettings,
  onResetSettings,
  onOpenSearch,
  onOpenBookmarks,
  bookmarkCount,
  solvedCount,
  totalProblems,
  roadmapPercent,
}: AppSidebarProps) {
  const [editingDate, setEditingDate] = useState(false);
  const collapsed = settings.navSidebarCollapsed;
  const daysLeft = getDaysUntilExam(settings.examDate);

  const countdownLabel =
    daysLeft === null
      ? 'Đặt ngày thi'
      : daysLeft > 0
      ? `Ôn CK: còn ${daysLeft} ngày`
      : daysLeft === 0
      ? 'Hôm nay thi CK!'
      : `Đã qua ${Math.abs(daysLeft)} ngày`;

  return (
    <aside
      className={`hidden lg:flex lg:flex-col lg:sticky lg:top-0 lg:h-dvh shrink-0 glass-surface-strong !border-y-0 !border-l-0 rounded-none transition-[width] duration-200 z-30 ${
        collapsed ? 'w-[76px] p-2.5' : 'w-64 p-3.5'
      }`}
    >
      {/* Top Brand + Collapse toggle */}
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200/70 dark:border-slate-700/50">
        {!collapsed && (
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-xl accent-bg text-white flex items-center justify-center shadow-sm shrink-0">
              <TerminalSquare className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-bold leading-tight text-slate-900 dark:text-white truncate">
                IT001 UIT
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                Ôn cuối kỳ C++
              </div>
            </div>
          </div>
        )}
        <button
          type="button"
          onClick={() => onUpdateSettings({ navSidebarCollapsed: !collapsed })}
          aria-label={collapsed ? 'Mở rộng thanh điều hướng' : 'Thu gọn thanh điều hướng'}
          title={collapsed ? 'Mở rộng sidebar' : 'Thu gọn sidebar'}
          className={`inline-flex items-center justify-center min-h-[36px] min-w-[36px] rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800/80 transition-colors cursor-pointer ${
            collapsed ? 'mx-auto' : ''
          }`}
        >
          {collapsed ? <ChevronsRight className="w-4 h-4" /> : <ChevronsLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Exam Countdown */}
      {!collapsed && (
        <div className="mt-3 rounded-xl border border-slate-200/80 dark:border-slate-700/60 bg-white/60 dark:bg-[#0e1832]/80 p-2.5 space-y-2">
          <button
            type="button"
            onClick={() => setEditingDate((v) => !v)}
            className="w-full flex items-center justify-between gap-2 text-left text-xs font-semibold text-slate-800 dark:text-slate-100 cursor-pointer"
          >
            <span className="inline-flex items-center gap-1.5 min-w-0 truncate">
              <Clock className="w-3.5 h-3.5 accent-text shrink-0" />
              <span className="truncate">{countdownLabel}</span>
            </span>
            <span className="text-[10px] font-medium accent-text shrink-0">
              {editingDate ? 'Đóng' : 'Đổi'}
            </span>
          </button>
          {editingDate && (
            <input
              type="date"
              aria-label="Chọn ngày thi cuối kỳ IT001"
              value={settings.examDate}
              onChange={(e) => onUpdateSettings({ examDate: e.target.value })}
              className="w-full px-2 py-1.5 rounded-lg text-xs font-mono bg-white dark:bg-[#070e22] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100"
            />
          )}
        </div>
      )}

      {/* Search trigger */}
      <button
        type="button"
        onClick={onOpenSearch}
        aria-label="Tìm kiếm nhanh (Ctrl K)"
        title="Tìm kiếm nhanh (Ctrl K)"
        className={`mt-2.5 flex items-center rounded-xl border border-slate-200/80 dark:border-slate-700/60 bg-white/60 dark:bg-[#0e1832]/80 hover:border-blue-400 dark:hover:border-sky-500/60 text-xs text-slate-500 dark:text-slate-400 transition-colors cursor-pointer ${
          collapsed ? 'justify-center min-h-[40px] w-full' : 'justify-between min-h-[38px] px-3 py-1.5 w-full'
        }`}
      >
        <span className="inline-flex items-center gap-2">
          <Search className="w-3.5 h-3.5 shrink-0" />
          {!collapsed && <span>Tìm nhanh...</span>}
        </span>
        {!collapsed && (
          <kbd className="rounded border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 text-[10px] font-mono">
            Ctrl K
          </kbd>
        )}
      </button>

      {/* Progress summary */}
      {!collapsed && (
        <div className="mt-2.5 rounded-xl border border-slate-200/80 dark:border-slate-700/60 bg-white/60 dark:bg-[#0e1832]/80 p-2.5">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-medium text-slate-600 dark:text-slate-300">Tiến độ 14 ngày</span>
            <span className="font-mono font-bold accent-text">{roadmapPercent}%</span>
          </div>
          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <div
              className="h-full rounded-full accent-bg transition-all duration-300"
              style={{ width: `${roadmapPercent}%` }}
            />
          </div>
          <div className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">
            Wecode:{' '}
            <span className="font-mono font-semibold text-emerald-600 dark:text-emerald-400">
              {solvedCount}/{totalProblems} AC
            </span>
          </div>
        </div>
      )}

      {/* Main navigation */}
      <nav aria-label="Điều hướng chính" className="mt-3 flex-1 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              title={collapsed ? item.label : undefined}
              className={`flex w-full min-h-[42px] items-center rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                collapsed ? 'justify-center px-2' : 'gap-2.5 px-3'
              } ${
                active
                  ? 'accent-soft-bg accent-text border border-blue-200/70 dark:border-sky-500/30'
                  : 'text-slate-600 dark:text-slate-300 border border-transparent hover:bg-white/60 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </button>
          );
        })}

        <button
          type="button"
          onClick={onOpenBookmarks}
          title={collapsed ? `Đã lưu (${bookmarkCount})` : undefined}
          className={`flex w-full min-h-[42px] items-center rounded-xl text-sm font-semibold transition-colors cursor-pointer text-slate-600 dark:text-slate-300 border border-transparent hover:bg-white/60 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-white ${
            collapsed ? 'justify-center px-2 relative' : 'justify-between px-3'
          }`}
        >
          <span className="inline-flex items-center gap-2.5 min-w-0">
            <Bookmark className="w-4 h-4 shrink-0 text-amber-500" />
            {!collapsed && <span className="truncate">Đã lưu</span>}
          </span>
          {!collapsed ? (
            <span className="rounded-full bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 px-2 py-0.5 text-[11px] font-mono font-bold">
              {bookmarkCount}
            </span>
          ) : (
            bookmarkCount > 0 && (
              <span className="absolute top-1.5 right-2 h-2 w-2 rounded-full bg-amber-500" />
            )
          )}
        </button>
      </nav>

      {/* Footer: UiCustomizer + 3-way theme mode */}
      <div className="mt-3 pt-3 border-t border-slate-200/70 dark:border-slate-700/50 space-y-2">
        <UiCustomizer
          settings={settings}
          onUpdate={onUpdateSettings}
          onReset={onResetSettings}
          placement="up"
          compact={collapsed}
          label="Tùy chỉnh Glass"
        />

        {collapsed ? (
          <button
            type="button"
            onClick={() => {
              const order: ThemeMode[] = ['light', 'dark', 'system'];
              const next = order[(order.indexOf(settings.themeMode) + 1) % order.length];
              onUpdateSettings({ themeMode: next });
            }}
            aria-label="Đổi chế độ Sáng / Tối / Hệ thống"
            title={`Chế độ: ${THEME_MODES.find((m) => m.id === settings.themeMode)?.label}`}
            className="flex w-full min-h-[40px] items-center justify-center rounded-xl border border-slate-200/80 dark:border-slate-700/70 bg-white/70 dark:bg-slate-800/70 text-slate-700 dark:text-slate-200 cursor-pointer"
          >
            {settings.themeMode === 'light' ? (
              <Sun className="w-4 h-4 text-amber-500" />
            ) : settings.themeMode === 'dark' ? (
              <Moon className="w-4 h-4 text-sky-400" />
            ) : (
              <Monitor className="w-4 h-4 text-slate-400" />
            )}
          </button>
        ) : (
          <div
            role="group"
            aria-label="Chọn giao diện sáng tối"
            className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-[#070e22]/80 border border-slate-200/60 dark:border-slate-800"
          >
            {THEME_MODES.map((m) => {
              const Icon = m.icon;
              const active = settings.themeMode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onUpdateSettings({ themeMode: m.id })}
                  className={`inline-flex items-center justify-center gap-1 min-h-[34px] rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-white dark:bg-[#162244] text-slate-900 dark:text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{m.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </aside>
  );
}
