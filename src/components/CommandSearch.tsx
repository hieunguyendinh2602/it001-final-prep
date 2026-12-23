import { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, ClipboardCheck, Code2, Search, ShieldAlert, X } from 'lucide-react';
import { theoryChapters } from '../data/theoryChapters';
import { wecodeProblems } from '../data/wecodeProblems';
import { mockExamSets } from '../data/mockExamsData';
import { antiMistakeRules } from '../data/reviewAndSummaryData';
import type { TabId } from '../types/curriculum';

interface SearchEntry {
  id: string;
  kind: 'theory' | 'problem' | 'exam' | 'trap';
  badge: string;
  title: string;
  subtitle: string;
  tab: TabId;
  targetId?: string;
}

interface CommandSearchProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (tab: TabId, targetId?: string) => void;
}

export function CommandSearch({ open, onClose, onNavigate }: CommandSearchProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const entries = useMemo<SearchEntry[]>(() => {
    const out: SearchEntry[] = [];
    for (const ch of theoryChapters) {
      out.push({
        id: `ch-${ch.id}`,
        kind: 'theory',
        badge: ch.chapterNumber,
        title: ch.title,
        subtitle: ch.summary,
        tab: 'theory',
        targetId: ch.id,
      });
      for (const c of ch.concepts) {
        out.push({
          id: `concept-${c.id}`,
          kind: 'theory',
          badge: `${ch.chapterNumber} · Mục`,
          title: c.heading,
          subtitle: c.plainExplanation,
          tab: 'theory',
          targetId: ch.id,
        });
      }
    }
    for (const p of wecodeProblems) {
      out.push({
        id: `prob-${p.id}`,
        kind: 'problem',
        badge: p.wecodeId,
        title: p.title,
        subtitle: p.statement,
        tab: 'practice',
        targetId: p.id,
      });
    }
    for (const ex of mockExamSets) {
      out.push({
        id: `exam-${ex.id}`,
        kind: 'exam',
        badge: 'Đề thi thử',
        title: ex.title,
        subtitle: ex.subtitle,
        tab: 'review',
      });
    }
    for (const r of antiMistakeRules) {
      out.push({
        id: `trap-${r.id}`,
        kind: 'trap',
        badge: r.category,
        title: r.title,
        subtitle: r.whyLostPoints,
        tab: 'summary',
      });
    }
    return out;
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const id = window.setTimeout(() => inputRef.current?.focus(), 40);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.clearTimeout(id);
    };
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries.slice(0, 10);
    return entries
      .filter(
        (e) =>
          e.title.toLowerCase().includes(q) ||
          e.subtitle.toLowerCase().includes(q) ||
          e.badge.toLowerCase().includes(q)
      )
      .slice(0, 18);
  }, [entries, query]);

  if (!open) return null;

  const iconFor = (kind: SearchEntry['kind']) => {
    if (kind === 'theory') return <BookOpen className="w-4 h-4 accent-text shrink-0" />;
    if (kind === 'problem') return <Code2 className="w-4 h-4 text-emerald-500 shrink-0" />;
    if (kind === 'exam') return <ClipboardCheck className="w-4 h-4 text-indigo-500 shrink-0" />;
    return <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0" />;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Tìm kiếm nhanh IT001"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-sm flex items-start justify-center p-4 pt-16 sm:pt-24"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl rounded-2xl bg-white dark:bg-[#0e1832] border border-slate-200 dark:border-slate-700/80 shadow-2xl overflow-hidden"
      >
        <div className="flex items-center gap-2.5 px-4 py-3 border-b border-slate-200 dark:border-slate-800">
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            aria-label="Từ khóa tìm kiếm IT001"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm chương, switch, đệ quy, con trỏ, bài Wecode, bẫy thi..."
            className="flex-1 bg-transparent text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng tìm kiếm"
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2 space-y-1">
          {results.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
              Không tìm thấy kết quả cho &ldquo;{query}&rdquo;.
            </div>
          ) : (
            results.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onNavigate(item.tab, item.targetId);
                  setQuery('');
                  onClose();
                }}
                className="w-full text-left flex items-start gap-3 p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-[#162244] transition-colors cursor-pointer"
              >
                <div className="mt-0.5">{iconFor(item.kind)}</div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      {item.badge}
                    </span>
                    <span className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                      {item.title}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                    {item.subtitle}
                  </p>
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
