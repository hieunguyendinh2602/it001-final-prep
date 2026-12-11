import { useRef, useState } from 'react';
import {
  CheckCircle2,
  Circle,
  Clock,
  Download,
  Upload,
  RotateCcw,
  ArrowRight,
  Target,
  BookOpen,
  Code2,
  Award,
} from 'lucide-react';
import { roadmapDays } from '../data/roadmapData';
import type { UserProgress } from '../types/curriculum';

interface RoadmapTabProps {
  progress: UserProgress;
  totalProblems: number;
  onToggleTask: (taskId: string) => void;
  onExport: () => string;
  onImport: (json: string) => boolean;
  onReset: () => void;
  onJumpToTheory: (chapterId: string) => void;
  onJumpToProblem: (problemId: string) => void;
  onJumpToReview: () => void;
}

export function RoadmapTab({
  progress,
  totalProblems,
  onToggleTask,
  onExport,
  onImport,
  onReset,
  onJumpToTheory,
  onJumpToProblem,
  onJumpToReview,
}: RoadmapTabProps) {
  const [weekFilter, setWeekFilter] = useState<'all' | 1 | 2>('all');
  const [importStatus, setImportStatus] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const totalTasks = roadmapDays.reduce((acc, d) => acc + d.tasks.length, 0);
  const doneTasks = roadmapDays.reduce(
    (acc, d) => acc + d.tasks.filter((t) => progress.completedTaskIds.includes(t.id)).length,
    0
  );
  const taskPercent = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;

  const filteredDays = roadmapDays.filter((d) => weekFilter === 'all' || d.week === weekFilter);

  const handleDownloadJson = () => {
    const blob = new Blob([onExport()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'it001-uit-progress.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const ok = onImport(text);
    setImportStatus(ok ? 'Đã khôi phục tiến trình thành công.' : 'File JSON không hợp lệ.');
    e.target.value = '';
  };

  return (
    <div className="space-y-6">
      {/* Top Progress Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                <Target className="w-3.5 h-3.5" />
                Lộ trình 14 ngày · Mất gốc → Ăn điểm cuối kỳ IT001
              </span>
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 mt-1">
                Tiến độ ôn thi của bạn
              </h2>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{taskPercent}%</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {doneTasks}/{totalTasks} nhiệm vụ
              </div>
            </div>
          </div>

          <div className="w-full h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-blue-600 dark:bg-blue-500 transition-all duration-300"
              style={{ width: `${taskPercent}%` }}
            />
          </div>

          <div className="grid grid-cols-3 gap-3 pt-1">
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800">
              <div className="text-xs text-slate-500 dark:text-slate-400">Nhiệm vụ lộ trình</div>
              <div className="text-lg font-bold text-slate-900 dark:text-slate-100">
                {doneTasks}/{totalTasks}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800">
              <div className="text-xs text-slate-500 dark:text-slate-400">Bài Wecode AC</div>
              <div className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
                {progress.solvedProblemIds.length}/{totalProblems}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800">
              <div className="text-xs text-slate-500 dark:text-slate-400">Chương đã ôn</div>
              <div className="text-lg font-bold text-indigo-600 dark:text-indigo-400">
                {progress.reviewedChapterIds.length}/6
              </div>
            </div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-4">
          <div className="space-y-1.5">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Lưu & Sao lưu tiến trình
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Mọi bài đã giải, code bạn gõ và checklist ngày học được tự động lưu trên trình duyệt. Bạn có thể tải file sao lưu khi đổi máy.
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleDownloadJson}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Xuất JSON
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 transition-colors cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                Nhập JSON
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>
            <button
              type="button"
              onClick={() => {
                if (window.confirm('Bạn có chắc muốn đặt lại toàn bộ tiến trình ôn tập?')) {
                  onReset();
                }
              }}
              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-red-200 dark:border-red-900/60 text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Đặt lại tiến trình
            </button>
            {importStatus && (
              <p className="text-xs text-blue-600 dark:text-blue-400 font-medium">{importStatus}</p>
            )}
          </div>
        </div>
      </div>

      {/* Week Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl p-1 bg-slate-200/70 dark:bg-slate-800">
          {[
            { id: 'all' as const, label: 'Tất cả 14 ngày' },
            { id: 1 as const, label: 'Tuần 1: Lấy gốc & Hàm / Đệ quy' },
            { id: 2 as const, label: 'Tuần 2: Mảng, Chuỗi, Struct, Con trỏ' },
          ].map((tab) => (
            <button
              key={String(tab.id)}
              type="button"
              onClick={() => setWeekFilter(tab.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                weekFilter === tab.id
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredDays.map((day) => {
          const dayDoneCount = day.tasks.filter((t) =>
            progress.completedTaskIds.includes(t.id)
          ).length;
          const allDone = dayDoneCount === day.tasks.length;

          return (
            <div
              key={day.day}
              className={`p-5 rounded-2xl border transition-colors bg-white dark:bg-slate-900 shadow-sm space-y-4 ${
                allDone
                  ? 'border-emerald-300 dark:border-emerald-800/80'
                  : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                        allDone
                          ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                          : 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300'
                      }`}
                    >
                      Ngày {day.day} · Tuần {day.week}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                      <Clock className="w-3.5 h-3.5" />
                      ~{day.estimatedMinutes} phút
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                    {day.title}
                  </h3>
                </div>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 shrink-0">
                  {dayDoneCount}/{day.tasks.length}
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-900/50 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2">
                <Award className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
                <span>
                  <strong>Mục tiêu điểm:</strong> {day.examGoal}
                </span>
              </div>

              <ul className="space-y-2">
                {day.tasks.map((task) => {
                  const checked = progress.completedTaskIds.includes(task.id);
                  return (
                    <li
                      key={task.id}
                      className="flex items-start justify-between gap-2 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
                    >
                      <button
                        type="button"
                        onClick={() => onToggleTask(task.id)}
                        className="flex items-start gap-2.5 text-left flex-1 cursor-pointer"
                      >
                        {checked ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        ) : (
                          <Circle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                        )}
                        <span
                          className={`text-sm leading-snug ${
                            checked
                              ? 'line-through text-slate-400 dark:text-slate-500'
                              : 'text-slate-700 dark:text-slate-200'
                          }`}
                        >
                          {task.label}
                        </span>
                      </button>

                      {task.targetId && (
                        <button
                          type="button"
                          onClick={() =>
                            task.kind === 'theory'
                              ? onJumpToTheory(task.targetId!)
                              : onJumpToProblem(task.targetId!)
                          }
                          className="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-semibold text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/60 transition-colors cursor-pointer"
                        >
                          {task.kind === 'theory' ? (
                            <>
                              <BookOpen className="w-3 h-3" /> Lý thuyết
                            </>
                          ) : (
                            <>
                              <Code2 className="w-3 h-3" /> Giải bài
                            </>
                          )}
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      )}
                      {!task.targetId && (
                        <button
                          type="button"
                          onClick={onJumpToReview}
                          className="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 transition-colors cursor-pointer"
                        >
                          Ôn tập <ArrowRight className="w-3 h-3" />
                        </button>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
