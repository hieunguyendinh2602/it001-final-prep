import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  GraduationCap,
  HelpCircle,
  Image as ImageIcon,
  PanelLeftClose,
  PanelLeftOpen,
  SearchCheck,
  X,
} from 'lucide-react';
import { theoryChapters } from '../data/theoryChapters';
import type { BookmarkItem, SlideSnapshot } from '../types/curriculum';
import { CppSandbox } from './CppSandbox';
import { InlineCodeText } from './InlineCodeText';

interface TheoryTabProps {
  selectedChapterId: string;
  onSelectChapter: (chapterId: string) => void;
  sidebarCollapsed: boolean;
  onToggleSidebar: () => void;
  bookmarks: BookmarkItem[];
  onToggleBookmark: (item: BookmarkItem) => void;
}

export function TheoryTab({
  selectedChapterId,
  onSelectChapter,
  sidebarCollapsed,
  onToggleSidebar,
  bookmarks,
  onToggleBookmark,
}: TheoryTabProps) {
  const chapterIndex = Math.max(
    0,
    theoryChapters.findIndex((c) => c.id === selectedChapterId)
  );
  const chapter = theoryChapters[chapterIndex] ?? theoryChapters[0];
  const prevChapter = chapterIndex > 0 ? theoryChapters[chapterIndex - 1] : null;
  const nextChapter =
    chapterIndex < theoryChapters.length - 1 ? theoryChapters[chapterIndex + 1] : null;
  const [openDeepDives, setOpenDeepDives] = useState<Record<string, boolean>>({});
  const [zoomSlide, setZoomSlide] = useState<SlideSnapshot | null>(null);

  useEffect(() => {
    if (!zoomSlide) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomSlide(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomSlide]);

  const toggleDeepDive = (id: string) => {
    setOpenDeepDives((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6">
      {/* Mobile / Collapsed Tablet Quick Chapter Bar */}
      <div className={`${sidebarCollapsed ? 'block' : 'lg:hidden'} lg:col-span-12`}>
        <div className="glass-surface rounded-2xl p-2.5 flex items-center gap-2 overflow-x-auto">
          {sidebarCollapsed && (
            <button
              type="button"
              onClick={onToggleSidebar}
              aria-label="Mở mục lục chương"
              className="hidden lg:inline-flex items-center gap-1.5 shrink-0 min-h-[40px] px-3 py-2 rounded-xl text-xs font-semibold border border-slate-300/80 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80 text-slate-800 dark:text-slate-100 hover:bg-white dark:hover:bg-slate-700 transition-colors cursor-pointer"
            >
              <PanelLeftOpen className="w-4 h-4 accent-text" />
              Mở mục lục
            </button>
          )}
          <div className="flex gap-1.5 overflow-x-auto">
            {theoryChapters.map((c) => {
              const active = c.id === chapter.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onSelectChapter(c.id)}
                  className={`shrink-0 min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'accent-bg text-white border-transparent shadow-sm'
                      : 'bg-white/60 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 border-slate-200/80 dark:border-slate-700/80 hover:bg-white dark:hover:bg-slate-800'
                  }`}
                >
                  {c.chapterNumber}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Desktop / Tablet Landscape Collapsible Chapter Sidebar */}
      {!sidebarCollapsed && (
        <aside className="hidden lg:block lg:col-span-3 space-y-2">
          <div className="p-3 rounded-2xl glass-surface sticky top-28 space-y-2">
            <div className="flex items-center justify-between gap-2 px-1">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Giáo trình IT001.R18
              </h2>
              <button
                type="button"
                onClick={onToggleSidebar}
                aria-label="Thu gọn mục lục chương"
                title="Thu gọn mục lục (tối ưu máy tính bảng)"
                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-700/70 transition-colors cursor-pointer"
              >
                <PanelLeftClose className="w-4 h-4" />
                Gọn
              </button>
            </div>
            <nav className="space-y-1">
              {theoryChapters.map((c) => {
                const active = c.id === chapter.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => onSelectChapter(c.id)}
                    className={`w-full text-left px-3 py-2.5 rounded-xl transition-colors cursor-pointer ${
                      active
                        ? 'accent-bg text-white shadow-sm'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-white/60 dark:hover:bg-slate-800/70'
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
      )}

      {/* Main Content */}
      <section className={`${sidebarCollapsed ? 'lg:col-span-12' : 'lg:col-span-9'} space-y-6`}>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          {sidebarCollapsed ? (
            <button
              type="button"
              onClick={onToggleSidebar}
              className="inline-flex items-center gap-1.5 font-semibold accent-text hover:underline cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Danh sách chương
            </button>
          ) : (
            <span className="inline-flex items-center gap-1.5 font-medium">
              Giáo trình IT001.R18 / <strong className="text-slate-800 dark:text-slate-200">{chapter.chapterNumber}</strong>
            </span>
          )}
          <span className="font-mono text-[11px]">
            Chương {chapterIndex + 1}/{theoryChapters.length}
          </span>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl glass-surface space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold accent-soft-bg accent-text">
              {chapter.chapterNumber}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-100/90 dark:bg-emerald-950/90 text-emerald-800 dark:text-emerald-300">
              <GraduationCap className="w-3.5 h-3.5" />
              {chapter.examWeight}
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
            {chapter.title}
          </h2>
          <p className="theory-prose text-slate-700 dark:text-slate-300">{chapter.summary}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Tài liệu gốc Courses UIT: <span className="font-mono">{chapter.uitCourseRef}</span>
          </p>
        </div>

        {/* Extracted Official UIT Slide Diagrams */}
        {chapter.slideSnapshots && chapter.slideSnapshots.length > 0 && (
          <div className="p-5 rounded-2xl glass-surface space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <ImageIcon className="w-4 h-4 accent-text" />
                Ảnh sơ đồ trích trực tiếp từ slide bài giảng IT001.R18
              </h3>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                Bấm vào ảnh để phóng to
              </span>
            </div>
            <div
              className={`grid grid-cols-1 ${
                chapter.slideSnapshots.length > 1 ? 'md:grid-cols-2' : 'md:grid-cols-1 max-w-2xl'
              } gap-3`}
            >
              {chapter.slideSnapshots.map((snap, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setZoomSlide(snap)}
                  className="group text-left rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:shadow-md transition-all cursor-pointer"
                >
                  <div className="aspect-[16/9] bg-white overflow-hidden">
                    <img
                      src={snap.src}
                      alt={snap.caption}
                      loading="lazy"
                      className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform"
                    />
                  </div>
                  <div className="p-2.5 border-t border-slate-200 dark:border-slate-800 space-y-0.5">
                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                      {snap.caption}
                    </p>
                    <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      {snap.sourceFile}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Concepts + Summary Tables + Collapsible 3-Part Deep Dive Notes */}
        <div className="space-y-4">
          {chapter.concepts.map((concept) => {
            const isOpen = !!openDeepDives[concept.id];
            const bookmarkId = `concept:${concept.id}`;
            const isSaved = bookmarks.some((b) => b.id === bookmarkId);
            return (
              <div
                key={concept.id}
                className="p-5 rounded-2xl glass-surface space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 accent-text shrink-0" />
                    <span>{concept.heading}</span>
                  </h3>
                  <button
                    type="button"
                    aria-pressed={isSaved}
                    aria-label={isSaved ? `Bỏ lưu ${concept.heading}` : `Lưu mục ${concept.heading}`}
                    onClick={() =>
                      onToggleBookmark({
                        id: bookmarkId,
                        kind: 'concept',
                        targetId: chapter.id,
                        title: concept.heading,
                        badge: chapter.chapterNumber,
                      })
                    }
                    className={`inline-flex items-center gap-1 shrink-0 min-h-[34px] px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                      isSaved
                        ? 'bg-amber-100 dark:bg-amber-950/70 border-amber-300 dark:border-amber-700/80 text-amber-800 dark:text-amber-300'
                        : 'border-slate-200 dark:border-slate-700/80 text-slate-500 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80'
                    }`}
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
                    <span className="hidden sm:inline">{isSaved ? 'Đã lưu' : 'Lưu'}</span>
                  </button>
                </div>

                <p className="theory-prose text-slate-700 dark:text-slate-300">
                  <InlineCodeText text={concept.plainExplanation} />
                </p>

                {concept.summaryTable && (
                  <div className="space-y-1.5 pt-1">
                    {concept.summaryTable.title && (
                      <div className="text-xs font-semibold text-slate-600 dark:text-sky-200/90">
                        {concept.summaryTable.title}
                      </div>
                    )}
                    <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700/70 bg-white/70 dark:bg-[#0b142c]/85">
                      <table className="study-table">
                        <thead>
                          <tr>
                            {concept.summaryTable.headers.map((h, hIdx) => (
                              <th key={hIdx}>{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {concept.summaryTable.rows.map((row, rIdx) => (
                            <tr key={rIdx}>
                              {row.map((cell, cIdx) => (
                                <td key={cIdx}>
                                  <InlineCodeText text={cell} />
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                <ul className="space-y-2 pt-1">
                  {concept.keyPoints.map((pt, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 theory-prose text-slate-700 dark:text-slate-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-1" />
                      <span>
                        <InlineCodeText text={pt} />
                      </span>
                    </li>
                  ))}
                </ul>

                {concept.trapWarning && (
                  <div className="p-3.5 rounded-xl bg-red-50/90 dark:bg-red-950/45 border border-red-200 dark:border-red-900/60 text-xs sm:text-[13px] text-red-900 dark:text-red-200 flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-red-600 dark:text-red-400" />
                    <span>
                      <strong>Cảnh báo bẫy thi:</strong> <InlineCodeText text={concept.trapWarning} />
                    </span>
                  </div>
                )}

                {concept.deepDive && (
                  <div className="pt-1">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleDeepDive(concept.id)}
                      className="w-full sm:w-auto inline-flex items-center justify-between sm:justify-start gap-2 min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold accent-soft-bg accent-text border border-blue-200/60 dark:border-blue-800/60 hover:opacity-90 transition-opacity cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <HelpCircle className="w-4 h-4 shrink-0" />
                        {isOpen
                          ? 'Ẩn giải thích cặn kẽ'
                          : 'Xem giải thích cặn kẽ & Cách nhận diện dạng bài'}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 shrink-0" />
                      )}
                    </button>

                    {isOpen && (
                      <div className="mt-3 p-4 rounded-xl bg-slate-50/95 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700 space-y-4">
                        <div className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                          <SearchCheck className="w-4 h-4 accent-text" />
                          {concept.deepDive.title}
                        </div>

                        {/* Part 1: Step-by-step trace table */}
                        <div className="space-y-2">
                          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            1. Chạy tay từng bước với số cụ thể
                          </div>
                          <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
                            <table className="w-full text-left text-xs border-collapse">
                              <thead>
                                <tr className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
                                  <th className="py-2 px-3 font-semibold border-b border-slate-200 dark:border-slate-700 whitespace-nowrap">
                                    Bước / Lệnh
                                  </th>
                                  <th className="py-2 px-3 font-semibold border-b border-slate-200 dark:border-slate-700 whitespace-nowrap">
                                    Trạng thái biến
                                  </th>
                                  <th className="py-2 px-3 font-semibold border-b border-slate-200 dark:border-slate-700">
                                    Giải thích
                                  </th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-950/60">
                                {concept.deepDive.stepByStepTrace.map((row, rIdx) => (
                                  <tr key={rIdx}>
                                    <td className="py-2 px-3 font-mono font-semibold accent-text align-top whitespace-nowrap">
                                      {row.step}
                                    </td>
                                    <td className="py-2 px-3 font-mono text-emerald-700 dark:text-emerald-300 align-top whitespace-nowrap">
                                      {row.state}
                                    </td>
                                    <td className="py-2 px-3 text-slate-700 dark:text-slate-300 leading-relaxed">
                                      {row.note}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>

                        {/* Part 2: Why this works */}
                        <div className="space-y-1">
                          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            2. Bản chất — Vì sao dùng cách này?
                          </div>
                          <p className="text-xs sm:text-[13px] text-slate-700 dark:text-slate-300 leading-relaxed">
                            {concept.deepDive.whyThisWorks}
                          </p>
                        </div>

                        {/* Part 3: Pattern recognition */}
                        <div className="space-y-1.5">
                          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            3. Dấu hiệu nhận diện bài tương tự khi đi thi
                          </div>
                          <ul className="space-y-1 text-xs sm:text-[13px] text-slate-700 dark:text-slate-300">
                            {concept.deepDive.recognizePattern.map((pat, pIdx) => (
                              <li key={pIdx} className="flex items-start gap-2">
                                <span className="accent-text font-bold">→</span>
                                <span>{pat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Interactive Examples */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            Ví dụ thực hành &amp; Trình biên dịch C++ trực tiếp
          </h3>
          {chapter.examples.map((ex) => (
            <div key={ex.id} className="space-y-2">
              <p className="text-xs text-slate-600 dark:text-slate-400">
                <strong>Mục tiêu:</strong> {ex.goal} · <strong>Ghi chú phòng thi:</strong>{' '}
                {ex.examNote}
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
        {/* Prev / Next Chapter Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200/70 dark:border-slate-800">
          {prevChapter ? (
            <button
              type="button"
              onClick={() => {
                onSelectChapter(prevChapter.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold glass-surface text-slate-800 dark:text-slate-100 hover:border-blue-400 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 accent-text" />
              <span>
                Chương trước: <span className="hidden sm:inline">{prevChapter.chapterNumber}</span>
              </span>
            </button>
          ) : (
            <span />
          )}
          {nextChapter && (
            <button
              type="button"
              onClick={() => {
                onSelectChapter(nextChapter.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold accent-bg text-white shadow-sm cursor-pointer"
            >
              <span>
                Chương tiếp: <span className="hidden sm:inline">{nextChapter.chapterNumber}</span>
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </section>

      {/* Slide Zoom Lightbox */}
      {zoomSlide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomSlide.caption}
          onClick={() => setZoomSlide(null)}
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between gap-2 px-4 py-3 border-b border-slate-200 dark:border-slate-800">
              <div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  {zoomSlide.caption}
                </div>
                <div className="text-[11px] font-mono text-slate-500">{zoomSlide.sourceFile}</div>
              </div>
              <button
                type="button"
                onClick={() => setZoomSlide(null)}
                aria-label="Đóng ảnh slide"
                className="min-w-[40px] min-h-[40px] rounded-xl flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-white p-2 flex items-center justify-center max-h-[80vh] overflow-auto">
              <img src={zoomSlide.src} alt={zoomSlide.caption} className="max-w-full h-auto" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
