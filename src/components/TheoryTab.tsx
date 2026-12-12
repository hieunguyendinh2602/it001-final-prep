import { AlertTriangle, BookOpen, CheckCircle2, GraduationCap } from 'lucide-react';
import { theoryChapters } from '../data/theoryChapters';
import { CppSandbox } from './CppSandbox';

interface TheoryTabProps {
  selectedChapterId: string;
  onSelectChapter: (chapterId: string) => void;
}

export function TheoryTab({ selectedChapterId, onSelectChapter }: TheoryTabProps) {
  const chapter = theoryChapters.find((c) => c.id === selectedChapterId) ?? theoryChapters[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6">
      {/* Mobile Horizontal Chapter Selector */}
      <div className="lg:hidden space-y-2">
        <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
          {theoryChapters.map((c) => {
            const active = c.id === chapter.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => onSelectChapter(c.id)}
                className={`shrink-0 min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  active
                    ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800'
                }`}
              >
                {c.chapterNumber}
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop Chapter Sidebar */}
      <aside className="hidden lg:block lg:col-span-3 space-y-2">
        <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 sticky top-28">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-2 mb-2">
            Giáo trình IT001.R18 UIT
          </h2>
          <nav className="space-y-1">
            {theoryChapters.map((c) => {
              const active = c.id === chapter.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onSelectChapter(c.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg transition-colors cursor-pointer ${
                    active
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <div className="text-[11px] font-semibold opacity-80">{c.chapterNumber}</div>
                  <div className="text-sm font-semibold leading-snug mt-0.5">{c.title}</div>
                </button>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <section className="lg:col-span-9 space-y-6">
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300">
              {chapter.chapterNumber}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
              <GraduationCap className="w-3.5 h-3.5" />
              {chapter.examWeight}
            </span>
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">{chapter.title}</h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{chapter.summary}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Tài liệu gốc Courses UIT: <span className="font-mono">{chapter.uitCourseRef}</span>
          </p>
        </div>

        {/* Concepts */}
        <div className="space-y-4">
          {chapter.concepts.map((concept) => (
            <div
              key={concept.id}
              className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3"
            >
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                {concept.heading}
              </h3>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {concept.plainExplanation}
              </p>
              <ul className="space-y-2 pt-1">
                {concept.keyPoints.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              {concept.trapWarning && (
                <div className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 text-xs text-red-900 dark:text-red-200 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-red-600 dark:text-red-400" />
                  <span>
                    <strong>Cảnh báo bẫy thi:</strong> {concept.trapWarning}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Interactive Examples */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            Ví dụ thực hành & Trình biên dịch C++ trực tiếp
          </h3>
          {chapter.examples.map((ex) => (
            <div key={ex.id} className="space-y-2">
              <p className="text-xs text-slate-600 dark:text-slate-400">
                <strong>Mục tiêu:</strong> {ex.goal} · <strong>Ghi chú phòng thi:</strong> {ex.examNote}
              </p>
              <CppSandbox
                key={ex.id}
                title={ex.title}
                initialCode={ex.code}
                initialInput={ex.defaultInput}
                annotatedLines={ex.lines}
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
