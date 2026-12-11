import { useState } from 'react';
import { CheckCircle2, Circle, Eye, EyeOff, ArrowRight, Zap } from 'lucide-react';
import { quickReviewItems } from '../data/reviewAndSummaryData';
import type { UserProgress } from '../types/curriculum';

interface QuickReviewTabProps {
  progress: UserProgress;
  onToggleReviewed: (chapterId: string) => void;
  onJumpToTheory: (chapterId: string) => void;
}

export function QuickReviewTab({
  progress,
  onToggleReviewed,
  onJumpToTheory,
}: QuickReviewTabProps) {
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [revealedQuiz, setRevealedQuiz] = useState<Record<string, boolean>>({});

  return (
    <div className="space-y-6">
      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            <Zap className="w-3.5 h-3.5" />
            Rà soát nhanh theo chương & Trace Code đề thi thật
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 mt-1">
            Ôn tập nhanh từng chương ({progress.reviewedChapterIds.length}/{quickReviewItems.length} đã thuộc)
          </h2>
        </div>
        <div className="text-xs text-slate-600 dark:text-slate-400 max-w-md">
          Đọc nhanh cú pháp cốt lõi, tự đoán kết quả câu Trace Code trích từ đề cuối kỳ UIT, rồi đánh dấu đã thuộc để theo dõi.
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {quickReviewItems.map((item) => {
          const reviewed = progress.reviewedChapterIds.includes(item.chapterId);
          const shown = !!revealedQuiz[item.id];

          return (
            <div
              key={item.id}
              className={`p-5 rounded-2xl bg-white dark:bg-slate-900 border shadow-sm space-y-4 flex flex-col justify-between ${
                reviewed
                  ? 'border-emerald-300 dark:border-emerald-800/80'
                  : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                    {item.chapterLabel}
                  </h3>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onJumpToTheory(item.chapterId)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/60 cursor-pointer"
                    >
                      Bài gốc <ArrowRight className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleReviewed(item.chapterId)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                        reviewed
                          ? 'bg-emerald-100 dark:bg-emerald-950 border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300'
                          : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {reviewed ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" /> Đã ôn
                        </>
                      ) : (
                        <>
                          <Circle className="w-3.5 h-3.5" /> Đánh dấu đã ôn
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Must-know syntax */}
                <div className="space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Mẫu code phải thuộc
                  </div>
                  {item.mustKnowSyntax.map((s, i) => (
                    <div
                      key={i}
                      className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 text-xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-1 mb-1">
                        <span className="font-semibold text-slate-800 dark:text-slate-200">
                          {s.label}
                        </span>
                        <span className="text-slate-500 dark:text-slate-400">{s.note}</span>
                      </div>
                      <code className="block text-blue-700 dark:text-blue-300 font-semibold">
                        {s.code}
                      </code>
                    </div>
                  ))}
                </div>

                {/* Trace checklist */}
                <div className="space-y-1">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Checklist khi trace trên giấy
                  </div>
                  <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-300">
                    {item.traceChecklist.map((c, i) => (
                      <li key={i}>• {c}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Mini-Quiz */}
              <div className="p-3.5 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900/60 space-y-2.5">
                <div className="text-xs font-bold text-indigo-900 dark:text-indigo-200">
                  Test nhanh (Đề CK UIT): {item.miniQuiz.question}
                </div>
                <pre className="p-2.5 rounded-lg bg-slate-950 text-slate-100 text-xs overflow-x-auto">
                  <code>{item.miniQuiz.code}</code>
                </pre>
                <div className="flex flex-wrap gap-2">
                  <input
                    type="text"
                    aria-label={`Đáp án của bạn cho ${item.chapterLabel}`}
                    value={quizAnswers[item.id] ?? ''}
                    onChange={(e) =>
                      setQuizAnswers((prev) => ({ ...prev, [item.id]: e.target.value }))
                    }
                    placeholder="Gõ kết quả bạn đoán..."
                    className="flex-1 min-w-[160px] px-3 py-1.5 rounded-lg text-xs font-mono bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setRevealedQuiz((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-700 cursor-pointer"
                  >
                    {shown ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    {shown ? 'Ẩn đáp án' : 'Xem đáp án'}
                  </button>
                </div>
                {shown && (
                  <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-800 text-xs space-y-1">
                    <div>
                      <span className="font-bold text-emerald-700 dark:text-emerald-400">
                        Đáp án chuẩn:{' '}
                      </span>
                      <code className="font-bold text-slate-900 dark:text-white">
                        {item.miniQuiz.answer}
                      </code>
                    </div>
                    <p className="text-slate-700 dark:text-slate-300">{item.miniQuiz.explanation}</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
