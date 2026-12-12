import { useState } from 'react';
import { Play, RotateCcw, Terminal, AlertTriangle, CheckCircle2, HelpCircle } from 'lucide-react';
import type { AnnotatedLine } from '../types/curriculum';
import { compileAndRunCpp, type CompileRunResult } from '../utils/cppRunner';
import { analyzeCppStyle } from '../utils/styleChecker';

interface CppSandboxProps {
  title: string;
  initialCode: string;
  initialInput?: string;
  annotatedLines?: AnnotatedLine[];
  bannedKeywords?: string[];
}

export function CppSandbox({
  title,
  initialCode,
  initialInput = '',
  annotatedLines = [],
  bannedKeywords = [],
}: CppSandboxProps) {
  const [code, setCode] = useState(initialCode);
  const [stdin, setStdin] = useState(initialInput);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<CompileRunResult | null>(null);
  const [showAnnotations, setShowAnnotations] = useState(true);

  const styleReport = analyzeCppStyle(code, bannedKeywords);

  const handleRun = async () => {
    if (styleReport.hasBannedViolations) return;
    setRunning(true);
    const res = await compileAndRunCpp(code, stdin);
    setResult(res);
    setRunning(false);
  };

  const handleReset = () => {
    setCode(initialCode);
    setStdin(initialInput);
    setResult(null);
  };

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          <span className="font-semibold text-sm text-slate-900 dark:text-slate-100">{title}</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {annotatedLines.length > 0 && (
            <button
              type="button"
              onClick={() => setShowAnnotations((v) => !v)}
              className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 px-3 py-2 sm:py-1.5 rounded-lg text-xs font-medium border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              {showAnnotations ? 'Ẩn chú thích dòng' : 'Xem chú thích dòng'}
            </button>
          )}
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 px-3 py-2 sm:py-1.5 rounded-lg text-xs font-medium border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Khôi phục
          </button>
          <button
            type="button"
            onClick={handleRun}
            disabled={running || styleReport.hasBannedViolations}
            className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 px-3.5 py-2 sm:py-1.5 rounded-lg text-xs font-semibold bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" />
            {running ? 'Đang biên dịch...' : 'Chạy thử C++'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-slate-800">
        <div className="lg:col-span-7 flex flex-col">
          <textarea
            aria-label="Trình soạn thảo C++"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            spellCheck={false}
            rows={13}
            className="code-editor w-full p-4 text-[13px] leading-relaxed bg-slate-950 text-slate-100 focus:outline-none resize-y"
          />
          <div className="p-3 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 space-y-2">
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">
              Dữ liệu đầu vào (Input / stdin):
            </label>
            <textarea
              aria-label="Dữ liệu đầu vào stdin"
              value={stdin}
              onChange={(e) => setStdin(e.target.value)}
              rows={2}
              placeholder="Nhập dữ liệu test nếu chương trình có cin>>..."
              className="code-editor w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="lg:col-span-5 p-4 bg-slate-50/70 dark:bg-slate-900/50 space-y-3 lg:overflow-y-auto lg:max-h-[420px]">
          {styleReport.bannedMatches.length > 0 && (
            <div className="p-3 rounded-lg bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 text-xs text-red-800 dark:text-red-200 space-y-1">
              <div className="font-semibold flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                Vi phạm từ khóa cấm:
              </div>
              {styleReport.bannedMatches.map((m, i) => (
                <p key={i}>• Dòng {m.line}: {m.message}</p>
              ))}
            </div>
          )}

          {result && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span
                  className={`inline-flex items-center gap-1 font-semibold ${
                    result.ok
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-red-700 dark:text-red-400'
                  }`}
                >
                  {result.ok ? (
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  ) : (
                    <AlertTriangle className="w-3.5 h-3.5" />
                  )}
                  {result.ok ? 'Biên dịch & chạy thành công' : 'Có lỗi khi chạy'}
                </span>
                <span className="text-slate-500">{result.durationMs} ms</span>
              </div>

              {result.networkError && (
                <pre className="p-2.5 rounded-lg bg-red-100 dark:bg-red-950 text-red-800 dark:text-red-200 text-xs whitespace-pre-wrap">
                  {result.networkError}
                </pre>
              )}
              {result.compilerError && (
                <div>
                  <div className="text-[11px] font-semibold text-red-600 dark:text-red-400 mb-1">
                    Lỗi biên dịch (g++):
                  </div>
                  <pre className="p-2.5 rounded-lg bg-red-950 text-red-200 text-xs overflow-x-auto whitespace-pre-wrap">
                    {result.compilerError}
                  </pre>
                </div>
              )}
              <div>
                <div className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  Kết quả màn hình (Output):
                </div>
                <pre className="p-2.5 rounded-lg bg-slate-900 text-emerald-300 text-xs min-h-[44px] overflow-x-auto whitespace-pre-wrap">
                  {result.stdout || '(Không có output)'}
                </pre>
              </div>
              {result.stderr && (
                <pre className="p-2.5 rounded-lg bg-amber-950 text-amber-200 text-xs whitespace-pre-wrap">
                  {result.stderr}
                </pre>
              )}
            </div>
          )}

          {showAnnotations && annotatedLines.length > 0 && (
            <div className="space-y-2 pt-1">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Giải thích từng dòng (Vì sao viết vậy?)
              </h4>
              <div className="space-y-2">
                {annotatedLines.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
                  >
                    <code className="block text-blue-700 dark:text-blue-300 font-medium mb-1 break-all">
                      {item.code}
                    </code>
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{item.why}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
