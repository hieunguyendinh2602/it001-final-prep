import { useEffect, useState } from 'react';
import {
  Bookmark,
  Clock,
  Pause,
  Play,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Trophy,
  Send,
} from 'lucide-react';
import { mockExamSets } from '../data/mockExamsData';
import type { BookmarkItem, ExamScoreRecord, UserProgress } from '../types/curriculum';

interface MockExamPanelProps {
  progress: UserProgress;
  onSaveScore: (examId: string, record: ExamScoreRecord) => void;
  onToggleBookmark: (item: BookmarkItem) => void;
}

function normalizeAnswer(val: string): string {
  return val.trim().replace(/\s+/g, ' ').toLowerCase();
}

function formatTime(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function MockExamPanel({ progress, onSaveScore, onToggleBookmark }: MockExamPanelProps) {
  const [selectedExamId, setSelectedExamId] = useState<string>(mockExamSets[0].id);
  const exam = mockExamSets.find((e) => e.id === selectedExamId) ?? mockExamSets[0];

  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [secondsLeft, setSecondsLeft] = useState<number>(exam.durationMinutes * 60);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);

  const handleSelectExam = (id: string) => {
    const nextExam = mockExamSets.find((e) => e.id === id) ?? mockExamSets[0];
    setSelectedExamId(nextExam.id);
    setAnswers({});
    setSubmitted(false);
    setSecondsLeft(nextExam.durationMinutes * 60);
    setTimerRunning(false);
  };

  useEffect(() => {
    if (!timerRunning || submitted) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, submitted]);

  const totalPoints = exam.questions.reduce((acc, q) => acc + q.points, 0);

  const checkQuestion = (qId: string): boolean => {
    const q = exam.questions.find((item) => item.id === qId);
    if (!q) return false;
    const userRaw = answers[qId] ?? '';
    if (!userRaw.trim()) return false;
    const userNorm = normalizeAnswer(userRaw);
    const userCompact = userNorm.replace(/\s+/g, '');
    return q.acceptedAnswers.some((acc) => {
      const accNorm = normalizeAnswer(acc);
      return userNorm === accNorm || userCompact === accNorm.replace(/\s+/g, '');
    });
  };

  const correctCount = exam.questions.filter((q) => checkQuestion(q.id)).length;
  const rawEarned = exam.questions.reduce(
    (acc, q) => acc + (checkQuestion(q.id) ? q.points : 0),
    0
  );
  const scoreOutOf10 = totalPoints > 0 ? Math.round((rawEarned / totalPoints) * 100) / 10 : 0;

  const handleSubmit = () => {
    setSubmitted(true);
    setTimerRunning(false);
    onSaveScore(exam.id, {
      score: scoreOutOf10,
      total: 10,
      correctCount,
      totalQuestions: exam.questions.length,
      date: new Date().toLocaleDateString('vi-VN'),
    });
  };

  const handleRetry = () => {
    setAnswers({});
    setSubmitted(false);
    setSecondsLeft(exam.durationMinutes * 60);
    setTimerRunning(false);
  };

  const answeredCount = exam.questions.filter((q) => (answers[q.id] ?? '').trim().length > 0).length;
  const savedScore = progress.examScores?.[exam.id];

  return (
    <div className="space-y-5">
      {/* Exam Selector & Timer Bar */}
      <div className="glass-surface rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {mockExamSets.map((set) => {
              const active = set.id === exam.id;
              const prevScore = progress.examScores?.[set.id];
              return (
                <button
                  key={set.id}
                  type="button"
                  onClick={() => handleSelectExam(set.id)}
                  className={`min-h-[44px] px-4 py-2 rounded-xl text-left text-xs font-semibold border transition-colors cursor-pointer ${
                    active
                      ? 'accent-bg text-white border-transparent shadow-sm'
                      : 'bg-white/70 dark:bg-slate-800/70 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-800'
                  }`}
                >
                  <div>{set.title}</div>
                  {prevScore && (
                    <div className={`text-[11px] font-medium ${active ? 'text-white/85' : 'text-emerald-600 dark:text-emerald-400'}`}>
                      Gần nhất: {prevScore.score}/10 ({prevScore.correctCount}/{prevScore.totalQuestions})
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 dark:bg-slate-950 text-white font-mono text-sm font-bold">
              <Clock className="w-4 h-4 text-amber-400" />
              {formatTime(secondsLeft)}
            </div>
            {!submitted && (
              <button
                type="button"
                onClick={() => setTimerRunning((r) => !r)}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 cursor-pointer"
              >
                {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {timerRunning ? 'Tạm dừng' : 'Bắt đầu giờ'}
              </button>
            )}
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 rounded-xl text-xs font-semibold border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Làm lại
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300">
          <span>
            {exam.subtitle} · Nguồn: <span className="font-mono">{exam.sourcePdf}</span>
          </span>
          <span className="font-semibold">
            Đã trả lời: {answeredCount}/{exam.questions.length} câu
          </span>
        </div>

        {submitted && (
          <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                <Trophy className="w-5 h-5" />
              </div>
              <div>
                <div className="text-base font-bold text-emerald-900 dark:text-emerald-200">
                  Kết quả: {scoreOutOf10} / 10 điểm
                </div>
                <div className="text-xs text-emerald-800 dark:text-emerald-300">
                  Đúng {correctCount}/{exam.questions.length} câu · Xem giải thích chi tiết ở từng câu bên dưới.
                </div>
              </div>
            </div>
            {savedScore && (
              <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                Đã lưu tiến trình ({savedScore.date})
              </span>
            )}
          </div>
        )}
      </div>

      {/* Question Cards */}
      <div className="space-y-4">
        {exam.questions.map((q) => {
          const isCorrect = submitted ? checkQuestion(q.id) : false;
          const userVal = answers[q.id] ?? '';

          return (
            <div
              key={q.id}
              className={`glass-surface rounded-2xl p-4 sm:p-5 space-y-3 ${
                submitted
                  ? isCorrect
                    ? '!border-emerald-400 dark:!border-emerald-700'
                    : '!border-red-400 dark:!border-red-700'
                  : ''
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold accent-soft-bg accent-text">
                    {q.numberLabel}
                  </span>
                  <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {q.kind === 'choice'
                      ? 'Trắc nghiệm'
                      : q.kind === 'fill'
                      ? 'Điền khuyết'
                      : 'Trace code'}{' '}
                    · {q.points}đ
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onToggleBookmark({
                        id: `exam:${exam.id}:${q.id}`,
                        kind: 'exam',
                        targetId: exam.id,
                        parentId: q.id,
                        title: `${exam.title} · ${q.numberLabel}`,
                        badge: 'Đề thi thử',
                      })
                    }
                    aria-label={`Lưu ${q.numberLabel}`}
                    aria-pressed={(progress.bookmarks ?? []).some((b) => b.id === `exam:${exam.id}:${q.id}`)}
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer ${
                      (progress.bookmarks ?? []).some((b) => b.id === `exam:${exam.id}:${q.id}`)
                        ? 'bg-amber-100 dark:bg-amber-950/70 border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-300'
                        : 'border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Bookmark
                      className={`w-3.5 h-3.5 ${
                        (progress.bookmarks ?? []).some((b) => b.id === `exam:${exam.id}:${q.id}`)
                          ? 'fill-current'
                          : ''
                      }`}
                    />
                  </button>
                  {submitted && (
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-bold ${
                        isCorrect
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-red-600 dark:text-red-400'
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" /> Đúng
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4" /> Chưa đúng
                        </>
                      )}
                    </span>
                  )}
                </div>
              </div>

              <p className="theory-prose font-medium text-slate-900 dark:text-slate-100">
                {q.prompt}
              </p>

              {q.code && (
                <pre className="p-3.5 rounded-xl bg-slate-950 text-slate-100 text-xs sm:text-[13px] overflow-x-auto leading-relaxed">
                  <code>{q.code}</code>
                </pre>
              )}

              {q.options ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt) => {
                    const selected = userVal === opt.key;
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        disabled={submitted}
                        onClick={() =>
                          setAnswers((prev) => ({ ...prev, [q.id]: opt.key }))
                        }
                        className={`min-h-[44px] px-3.5 py-2 rounded-xl text-left text-xs sm:text-sm font-medium border transition-colors cursor-pointer disabled:cursor-default ${
                          selected
                            ? 'accent-bg text-white border-transparent'
                            : 'bg-white/70 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-800'
                        }`}
                      >
                        <strong>{opt.key}.</strong> {opt.label}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <input
                  type="text"
                  disabled={submitted}
                  aria-label={`Đáp án ${q.numberLabel}`}
                  value={userVal}
                  onChange={(e) =>
                    setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
                  }
                  placeholder={q.placeholder ?? 'Nhập đáp án của bạn...'}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl text-sm font-mono bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-75"
                />
              )}

              {submitted && (
                <div className="p-3.5 rounded-xl bg-slate-100/90 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs space-y-1">
                  <div>
                    <span className="font-bold text-emerald-700 dark:text-emerald-400">
                      Đáp án chuẩn:{' '}
                    </span>
                    <code className="font-bold text-slate-900 dark:text-white">
                      {q.displayAnswer}
                    </code>
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                    <strong>Giải thích:</strong> {q.explanation}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom Submit Action */}
      {!submitted && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleSubmit}
            className="inline-flex items-center gap-2 min-h-[48px] px-6 py-3 rounded-2xl text-sm font-bold accent-bg text-white shadow-lg transition-colors cursor-pointer"
          >
            <Send className="w-4 h-4" />
            Nộp bài &amp; Chấm điểm tự động ({answeredCount}/{exam.questions.length})
          </button>
        </div>
      )}
    </div>
  );
}
