import { ShieldAlert, FileCheck2, CheckCircle2, XCircle, BookMarked } from 'lucide-react';
import { antiMistakeRules, chapterCheatSheets } from '../data/reviewAndSummaryData';

export function SummaryTab() {
  return (
    <div className="space-y-8">
      {/* Exam Structure Banner */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          <FileCheck2 className="w-4 h-4" />
          Phân tích cấu trúc đề thi Cuối Kỳ IT001 UIT (2022–2026)
        </div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
          Chiến lược làm bài 90 phút (Không tài liệu · Làm trực tiếp trên đề)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800">
            <div className="font-bold text-slate-900 dark:text-slate-100 mb-1">
              1. Trace Code (50–60% điểm)
            </div>
            <p className="text-slate-600 dark:text-slate-300">
              10–12 câu hỏi ngắn 0.5đ: tính biểu thức, switch-case, vòng lặp, tham chiếu &amp;, con trỏ p[-2]. Ăn chắc phần này là gần qua môn!
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800">
            <div className="font-bold text-slate-900 dark:text-slate-100 mb-1">
              2. Tìm lỗi sai (1.0–1.25đ)
            </div>
            <p className="text-slate-600 dark:text-slate-300">
              Chỉ ra dòng sai cú pháp/logic trên con trỏ, mảng, hàm void return số, gán địa chỉ hằng (&amp;a=..., d++).
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800">
            <div className="font-bold text-slate-900 dark:text-slate-100 mb-1">
              3. Điền khuyết (1.5đ)
            </div>
            <p className="text-slate-600 dark:text-slate-300">
              Hoàn chỉnh hàm duyệt chuỗi char* dừng ở &apos;\0&apos; hoặc viết hàm nhập struct có cấp phát động (DIEM / DAGIAC).
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800">
            <div className="font-bold text-slate-900 dark:text-slate-100 mb-1">
              4. Tự luận &amp; Tư duy (1.5–2.0đ)
            </div>
            <p className="text-slate-600 dark:text-slate-300">
              Viết hàm xử lý mảng/lưu đồ (1.25đ) và 1 bài toán tư duy phân tích Input/Output hoặc viết chương trình tối ưu (0.75đ).
            </p>
          </div>
        </div>
      </div>

      {/* Chapter Cheat Sheets */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <BookMarked className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            Tóm tắt ngắn gọn nội dung từng chương phải nhớ khi đi thi
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {chapterCheatSheets.map((cs) => (
            <div
              key={cs.chapterId}
              className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3"
            >
              <h3 className="text-sm font-bold text-blue-700 dark:text-blue-400 border-b border-slate-200 dark:border-slate-800 pb-2">
                {cs.chapterLabel}
              </h3>

              <div className="space-y-1">
                <div className="text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400">
                  Công thức / Cú pháp cốt lõi
                </div>
                <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-200">
                  {cs.coreFormulas.map((f, i) => (
                    <li key={i}>• {f}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-1">
                <div className="text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400">
                  Bắt buộc nhớ
                </div>
                <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-300">
                  {cs.mustMemorize.map((m, i) => (
                    <li key={i}>• {m}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-1 pt-1">
                <div className="text-[11px] font-bold uppercase text-emerald-700 dark:text-emerald-400">
                  Dạng hay ra thi
                </div>
                <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
                  {cs.examPatterns.map((p, i) => (
                    <li key={i}>→ {p}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Anti-mistake Rules */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-red-600 dark:text-red-400" />
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            8 Quy tắc vàng: Làm cách nào để KHÔNG mất điểm oan (Wecode &amp; Phòng thi)
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {antiMistakeRules.map((rule) => (
            <div
              key={rule.id}
              className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3"
            >
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-red-600 dark:text-red-400">
                  {rule.category}
                </span>
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                  {rule.title}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/60">
                  <div className="font-bold text-red-700 dark:text-red-300 flex items-center gap-1 mb-1">
                    <XCircle className="w-3.5 h-3.5" /> Dễ mất điểm
                  </div>
                  <pre className="whitespace-pre-wrap font-mono text-[11px] text-red-900 dark:text-red-200">
                    {rule.wrongWay}
                  </pre>
                </div>
                <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60">
                  <div className="font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-1 mb-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Cách viết chuẩn
                  </div>
                  <pre className="whitespace-pre-wrap font-mono text-[11px] text-emerald-900 dark:text-emerald-200">
                    {rule.rightWay}
                  </pre>
                </div>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                <strong>Vì sao mất điểm:</strong> {rule.whyLostPoints}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
