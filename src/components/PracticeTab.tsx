import { useState } from 'react';
import {
  Bookmark,
  Play,
  CheckCheck,
  Lightbulb,
  Eye,
  EyeOff,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Ban,
  Sparkles,
  RotateCcw,
  Copy,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';
import { wecodeProblems } from '../data/wecodeProblems';
import type { BookmarkItem, UserProgress } from '../types/curriculum';
import { compileAndRunCpp, type CompileRunResult, normalizeJudgeOutput } from '../utils/cppRunner';
import { analyzeCppStyle } from '../utils/styleChecker';

interface PracticeTabProps {
  selectedProblemId: string;
  onSelectProblem: (id: string) => void;
  progress: UserProgress;
  onSaveSolution: (problemId: string, code: string) => void;
  onMarkSolved: (problemId: string, solved: boolean) => void;
  onToggleBookmark: (item: BookmarkItem) => void;
  sidebarCollapsed: boolean;
  onToggleSidebar: () => void;
}

interface JudgeTestResult {
  id: string;
  label: string;
  passed: boolean;
  actual: string;
  expected: string;
  error?: string;
}

export function PracticeTab({
  selectedProblemId,
  onSelectProblem,
  progress,
  onSaveSolution,
  onMarkSolved,
  onToggleBookmark,
  sidebarCollapsed,
  onToggleSidebar,
}: PracticeTabProps) {
  const problem = wecodeProblems.find((p) => p.id === selectedProblemId) ?? wecodeProblems[0];

  const [chapterFilter, setChapterFilter] = useState<string>('all');
  const [code, setCode] = useState<string>(
    progress.userSolutions[problem.id] ?? problem.starterCode
  );
  const [customInput, setCustomInput] = useState<string>(problem.testCases[0]?.input ?? '');
  const [customResult, setCustomResult] = useState<CompileRunResult | null>(null);
  const [judgeResults, setJudgeResults] = useState<JudgeTestResult[] | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [prevProblemId, setPrevProblemId] = useState<string>(problem.id);
  const [revealedHints, setRevealedHints] = useState<number>(0);
  const [showSolution, setShowSolution] = useState(false);

  if (prevProblemId !== problem.id) {
    setPrevProblemId(problem.id);
    setCode(progress.userSolutions[problem.id] ?? problem.starterCode);
    setCustomInput(problem.testCases[0]?.input ?? '');
    setCustomResult(null);
    setJudgeResults(null);
    setRevealedHints(0);
    setShowSolution(false);
  }

  const handleCodeChange = (next: string) => {
    setCode(next);
    onSaveSolution(problem.id, next);
  };

  const styleReport = analyzeCppStyle(code, problem.bannedKeywords);

  const handleRunCustom = async () => {
    if (styleReport.hasBannedViolations) return;
    setIsRunning(true);
    setJudgeResults(null);
    const res = await compileAndRunCpp(code, customInput);
    setCustomResult(res);
    setIsRunning(false);
  };

  const handleSubmitJudge = async () => {
    if (styleReport.hasBannedViolations) return;
    setIsRunning(true);
    setCustomResult(null);
    const results: JudgeTestResult[] = [];
    for (const tc of problem.testCases) {
      const res = await compileAndRunCpp(code, tc.input);
      const actualNorm = normalizeJudgeOutput(res.stdout);
      const expectedNorm = normalizeJudgeOutput(tc.expectedOutput);
      const passed = res.ok && actualNorm === expectedNorm;
      results.push({
        id: tc.id,
        label: tc.label,
        passed,
        actual: actualNorm,
        expected: expectedNorm,
        error: res.networkError || res.compilerError || res.stderr || undefined,
      });
    }
    setJudgeResults(results);
    setIsRunning(false);
    if (results.length > 0 && results.every((r) => r.passed)) {
      onMarkSolved(problem.id, true);
    }
  };

  const filteredProblems = wecodeProblems.filter(
    (p) => chapterFilter === 'all' || p.chapterId === chapterFilter
  );

  const currentIndex = filteredProblems.findIndex((p) => p.id === problem.id);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6">
      {/* Mobile / Collapsed Tablet Compact Problem Picker */}
      <div
        className={`${
          sidebarCollapsed ? 'block lg:col-span-12' : 'lg:hidden'
        } p-3.5 rounded-2xl glass-surface space-y-2.5`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {sidebarCollapsed && (
              <button
                type="button"
                onClick={onToggleSidebar}
                aria-label="Mở danh sách bài tập"
                className="hidden lg:inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-semibold border border-slate-300/80 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80 text-slate-800 dark:text-slate-100 hover:bg-white dark:hover:bg-slate-700 cursor-pointer"
              >
                <PanelLeftOpen className="w-4 h-4 accent-text" />
                Mở danh sách
              </button>
            )}
            <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
              Chọn bài ({filteredProblems.length} bài)
            </span>
          </div>
          <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            {progress.solvedProblemIds.length}/{wecodeProblems.length} AC
          </span>
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <select
            aria-label="Chọn bài tập trên di động"
            value={problem.id}
            onChange={(e) => onSelectProblem(e.target.value)}
            className="flex-1 min-w-0 w-full min-h-[44px] px-3 py-2 rounded-xl text-sm font-medium bg-white/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100"
          >
            {filteredProblems.map((p) => (
              <option key={p.id} value={p.id}>
                {progress.solvedProblemIds.includes(p.id) ? '[AC] ' : ''}
                {p.wecodeId} — {p.title}
              </option>
            ))}
          </select>
          <div className="grid grid-cols-2 sm:flex gap-2 shrink-0">
            <button
              type="button"
              disabled={currentIndex <= 0}
              onClick={() =>
                currentIndex > 0 && onSelectProblem(filteredProblems[currentIndex - 1].id)
              }
              className="min-h-[44px] px-3 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer whitespace-nowrap"
            >
              ← Bài trước
            </button>
            <button
              type="button"
              disabled={currentIndex < 0 || currentIndex >= filteredProblems.length - 1}
              onClick={() =>
                currentIndex >= 0 &&
                currentIndex < filteredProblems.length - 1 &&
                onSelectProblem(filteredProblems[currentIndex + 1].id)
              }
              className="min-h-[44px] px-3 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer whitespace-nowrap"
            >
              Bài tiếp →
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Problem List Sidebar */}
      {!sidebarCollapsed && (
        <aside className="hidden lg:block lg:col-span-4 space-y-3">
          <div className="p-4 rounded-2xl glass-surface space-y-3 sticky top-28">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Ngân hàng bài tập
              </h2>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  {progress.solvedProblemIds.length}/{wecodeProblems.length} AC
                </span>
                <button
                  type="button"
                  onClick={onToggleSidebar}
                  aria-label="Thu gọn danh sách bài tập"
                  title="Thu gọn danh sách (tối ưu máy tính bảng)"
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-700/70 transition-colors cursor-pointer"
                >
                  <PanelLeftClose className="w-4 h-4" />
                  Gọn
                </button>
              </div>
            </div>

          <select
            aria-label="Lọc theo chương"
            value={chapterFilter}
            onChange={(e) => setChapterFilter(e.target.value)}
            className="w-full px-3 py-2 rounded-lg text-xs font-medium bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
          >
            <option value="all">Tất cả chương ({wecodeProblems.length} bài trọng tâm)</option>
            <option value="ch4">Chương 4: Rẽ nhánh & Vòng lặp</option>
            <option value="ch5">Chương 5: Hàm & Đệ quy</option>
            <option value="ch6">Chương 6: Mảng & Chuỗi</option>
            <option value="ch7">Chương 7: Struct & Phân số</option>
            <option value="ch8">Chương 8: Con trỏ & Cấp phát động</option>
          </select>

          <div className="space-y-1.5 max-h-[540px] overflow-y-auto pr-1">
            {filteredProblems.map((p) => {
              const active = p.id === problem.id;
              const solved = progress.solvedProblemIds.includes(p.id);
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onSelectProblem(p.id)}
                  className={`w-full text-left p-3 rounded-xl border transition-colors cursor-pointer ${
                    active
                      ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-400 dark:border-blue-700'
                      : 'bg-slate-50/70 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      {p.wecodeId}
                    </span>
                    {solved ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5" /> AC
                      </span>
                    ) : (
                      <span className="text-[11px] font-medium text-amber-600 dark:text-amber-400">
                        {p.difficulty}
                      </span>
                    )}
                  </div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 mt-1 leading-snug">
                    {p.title}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </aside>
      )}

      {/* Main Problem & Solution Area */}
      <section className={`${sidebarCollapsed ? 'lg:col-span-12' : 'lg:col-span-8'} space-y-5`}>
        {/* Statement Card */}
        <div className="p-5 rounded-2xl glass-surface space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-xs font-medium text-blue-600 dark:text-blue-400">
                {problem.source} · Tần suất thi: {problem.examYield}
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                {problem.title}
              </h2>
            </div>
            <div className="flex items-center gap-2">
              {(() => {
                const bId = `problem:${problem.id}`;
                const saved = (progress.bookmarks ?? []).some((b) => b.id === bId);
                return (
                  <button
                    type="button"
                    aria-pressed={saved}
                    aria-label={saved ? `Bỏ lưu ${problem.title}` : `Lưu bài ${problem.title}`}
                    onClick={() =>
                      onToggleBookmark({
                        id: bId,
                        kind: 'problem',
                        targetId: problem.id,
                        title: problem.title,
                        badge: problem.wecodeId,
                      })
                    }
                    className={`inline-flex items-center gap-1 min-h-[34px] px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                      saved
                        ? 'bg-amber-100 dark:bg-amber-950/70 border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-300'
                        : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${saved ? 'fill-current' : ''}`} />
                    <span className="hidden sm:inline">{saved ? 'Đã lưu' : 'Lưu'}</span>
                  </button>
                );
              })()}
              <button
                type="button"
                onClick={() =>
                  onMarkSolved(problem.id, !progress.solvedProblemIds.includes(problem.id))
                }
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  progress.solvedProblemIds.includes(problem.id)
                    ? 'bg-emerald-100 dark:bg-emerald-950 border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300'
                    : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {progress.solvedProblemIds.includes(problem.id) ? 'Đã hoàn thành (AC)' : 'Đánh dấu đã làm'}
              </button>
            </div>
          </div>

          <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
            {problem.statement}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800">
              <div className="font-bold text-slate-800 dark:text-slate-200 mb-1">Input</div>
              <p className="text-slate-600 dark:text-slate-300">{problem.inputFormat}</p>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800">
              <div className="font-bold text-slate-800 dark:text-slate-200 mb-1">Output</div>
              <p className="text-slate-600 dark:text-slate-300">{problem.outputFormat}</p>
            </div>
          </div>

          {problem.bannedKeywords.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 text-xs">
              <span className="inline-flex items-center gap-1 font-bold text-red-700 dark:text-red-300">
                <Ban className="w-3.5 h-3.5" /> Từ khóa / ký hiệu CẤM (kể cả trong comment):
              </span>
              {problem.bannedKeywords.map((kw) => (
                <code
                  key={kw}
                  className="px-2 py-0.5 rounded bg-red-100 dark:bg-red-900/70 text-red-800 dark:text-red-200 font-semibold"
                >
                  {kw}
                </code>
              ))}
            </div>
          )}
        </div>

        {/* Code Editor & Judge */}
        <div className="rounded-2xl glass-surface overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800">
            <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Ô lời giải của bạn (C++ · Tự động lưu nháp)
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleCodeChange(problem.starterCode)}
                className="inline-flex items-center gap-1 min-h-[44px] sm:min-h-0 px-3 sm:px-2.5 py-2 sm:py-1.5 rounded-lg text-xs font-medium border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Khôi phục khung
              </button>
              <button
                type="button"
                onClick={handleRunCustom}
                disabled={isRunning || styleReport.hasBannedViolations}
                className="inline-flex items-center gap-1 min-h-[44px] sm:min-h-0 px-3.5 sm:px-3 py-2 sm:py-1.5 rounded-lg text-xs font-semibold bg-slate-800 dark:bg-slate-700 text-white hover:bg-slate-900 disabled:opacity-50 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" />
                Chạy thử
              </button>
              <button
                type="button"
                onClick={handleSubmitJudge}
                disabled={isRunning || styleReport.hasBannedViolations}
                className="inline-flex items-center gap-1 min-h-[44px] sm:min-h-0 px-4 sm:px-3.5 py-2 sm:py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-700 disabled:opacity-50 cursor-pointer"
              >
                <CheckCheck className="w-3.5 h-3.5" />
                {isRunning ? 'Đang chấm...' : `Chấm ${problem.testCases.length} Test Case`}
              </button>
            </div>
          </div>

          <textarea
            aria-label="Ô viết lời giải C++"
            value={code}
            onChange={(e) => handleCodeChange(e.target.value)}
            spellCheck={false}
            rows={14}
            className="code-editor w-full p-4 text-[13px] leading-relaxed bg-slate-950 text-slate-100 focus:outline-none resize-y"
          />

          <div className="p-4 space-y-3 border-t border-slate-200 dark:border-slate-800">
            {/* Banned keyword & style feedback */}
            {styleReport.bannedMatches.length > 0 && (
              <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 text-xs text-red-800 dark:text-red-200 space-y-1">
                <div className="font-bold flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  Bị chặn nộp bài (Vi phạm từ khóa cấm):
                </div>
                {styleReport.bannedMatches.map((m, idx) => (
                  <p key={idx}>• Dòng {m.line}: {m.message}</p>
                ))}
              </div>
            )}

            {styleReport.styleHints.length > 0 && (
              <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 text-xs text-amber-900 dark:text-amber-200 space-y-1">
                <div className="font-bold flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 shrink-0" />
                  Nhận xét theo wecode-cpp-style-guide:
                </div>
                {styleReport.styleHints.slice(0, 4).map((h, idx) => (
                  <p key={idx}>• Dòng {h.line}: {h.message}</p>
                ))}
              </div>
            )}

            {/* Custom stdin box */}
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                Input thử nghiệm (khi bấm "Chạy thử"):
              </label>
              <textarea
                aria-label="Input thử nghiệm"
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
                rows={2}
                className="code-editor w-full px-3 py-2 rounded-lg text-xs bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100"
              />
            </div>

            {customResult && (
              <div className="p-3 rounded-xl bg-slate-900 text-slate-100 text-xs space-y-1.5">
                <div className="font-semibold text-slate-400">
                  Kết quả chạy thử ({customResult.durationMs} ms):
                </div>
                {customResult.networkError && (
                  <p className="text-red-300">{customResult.networkError}</p>
                )}
                {customResult.compilerError && (
                  <pre className="text-red-300 whitespace-pre-wrap">{customResult.compilerError}</pre>
                )}
                <pre className="text-emerald-300 whitespace-pre-wrap">
                  {customResult.stdout || '(Không có output)'}
                </pre>
              </div>
            )}

            {judgeResults && (
              <div className="space-y-2">
                <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  Kết quả chấm tự động: {judgeResults.filter((r) => r.passed).length}/
                  {judgeResults.length} test đạt
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {judgeResults.map((r) => (
                    <div
                      key={r.id}
                      className={`p-3 rounded-xl border text-xs space-y-1 ${
                        r.passed
                          ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900'
                          : 'bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-900'
                      }`}
                    >
                      <div className="flex items-center justify-between font-bold">
                        <span>{r.label}</span>
                        {r.passed ? (
                          <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
                            <CheckCircle2 className="w-3.5 h-3.5" /> PASS
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-red-700 dark:text-red-400">
                            <XCircle className="w-3.5 h-3.5" /> FAIL
                          </span>
                        )}
                      </div>
                      {!r.passed && (
                        <div className="space-y-1 font-mono text-[11px]">
                          {r.error ? (
                            <p className="text-red-700 dark:text-red-300 whitespace-pre-wrap">{r.error}</p>
                          ) : (
                            <>
                              <p className="text-slate-700 dark:text-slate-300">
                                Kỳ vọng: <span className="font-semibold">{r.expected}</span>
                              </p>
                              <p className="text-red-700 dark:text-red-300">
                                Bạn in: <span className="font-semibold">{r.actual || '(rỗng)'}</span>
                              </p>
                            </>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Hints & Sample Solution */}
        <div className="p-5 rounded-2xl glass-surface space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() =>
                setRevealedHints((h) => (h < problem.hints.length ? h + 1 : h))
              }
              disabled={revealedHints >= problem.hints.length}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200 hover:bg-amber-200 disabled:opacity-50 cursor-pointer"
            >
              <Lightbulb className="w-3.5 h-3.5" />
              Xem gợi ý ({revealedHints}/{problem.hints.length})
            </button>

            <button
              type="button"
              onClick={() => setShowSolution((s) => !s)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-100 dark:bg-blue-950/70 text-blue-800 dark:text-blue-200 hover:bg-blue-200 cursor-pointer"
            >
              {showSolution ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              {showSolution ? 'Ẩn lời giải mẫu' : 'Xem lời giải mẫu (wecode-cpp-style-guide)'}
            </button>
          </div>

          {revealedHints > 0 && (
            <ul className="space-y-1.5 p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/70 dark:border-amber-900/40 text-xs text-slate-800 dark:text-slate-200">
              {problem.hints.slice(0, revealedHints).map((hint, i) => (
                <li key={i}>
                  <strong>Gợi ý {i + 1}:</strong> {hint}
                </li>
              ))}
            </ul>
          )}

          {showSolution && (
            <div className="space-y-4 pt-2 border-t border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  Bài mẫu chuẩn phong cách wecode-cpp-style-guide
                </h3>
                <button
                  type="button"
                  onClick={() => handleCodeChange(problem.solutionCode)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  Chép vào ô bài làm
                </button>
              </div>
              <pre className="p-4 rounded-xl bg-slate-950 text-slate-100 text-xs overflow-x-auto leading-relaxed">
                <code>{problem.solutionCode}</code>
              </pre>

              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Chú thích từng dòng (Vì sao viết vậy?)
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {problem.annotatedLines.map((line, i) => (
                    <div
                      key={i}
                      className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs"
                    >
                      <code className="block text-blue-700 dark:text-blue-300 font-semibold mb-1 break-all">
                        {line.code}
                      </code>
                      <p className="text-slate-700 dark:text-slate-300">{line.why}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-red-50/70 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 text-xs text-red-900 dark:text-red-200 space-y-1">
                <div className="font-bold">Lỗi dễ mất điểm oan ở bài này:</div>
                {problem.commonTraps.map((t, i) => (
                  <p key={i}>• {t}</p>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
