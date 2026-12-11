import type { RoadmapDay } from '../types/curriculum';

export const roadmapDays: RoadmapDay[] = [
  {
    day: 1,
    week: 1,
    title: 'Làm quen C++, Biến & Kiểu dữ liệu chống tràn',
    focusChapterId: 'ch1-3',
    estimatedMinutes: 60,
    examGoal: 'Không mất điểm ngớ ngẩn ở phép chia nguyên, ép kiểu và tràn số.',
    tasks: [
      { id: 'd1-t1', label: 'Đọc Chương 1–3: int vs long long, double, char (ASCII)', kind: 'theory', targetId: 'ch1-3' },
      { id: 'd1-t2', label: 'Chạy thử ví dụ Bẫy ép kiểu & logic trong Sandbox Compiler', kind: 'theory', targetId: 'ch1-3' },
      { id: 'd1-t3', label: 'Nắm quy tắc 4 hình khối lưu đồ & cách viết giả mã (Câu 1 CK)', kind: 'exam' }
    ]
  },
  {
    day: 2,
    week: 1,
    title: 'Toán tử bẫy: ++i, i++, ?:, và chuỗi so sánh 12>10>5',
    focusChapterId: 'ch1-3',
    estimatedMinutes: 60,
    examGoal: 'Ăn trọn 1.0–1.5 điểm các câu trace biểu thức đầu đề thi.',
    tasks: [
      { id: 'd2-t1', label: 'Ôn lại mục Toán tử bẫy ở Chương 1–3', kind: 'theory', targetId: 'ch1-3' },
      { id: 'd2-t2', label: 'Làm Mini-Quiz Trace Code Chương 1–3 ở tab Ôn tập nhanh', kind: 'exam' },
      { id: 'd2-t3', label: 'Ghi nhớ: C++ tính 12>10>5 thành (12>10)>5 = 1>5 = 0', kind: 'exam' }
    ]
  },
  {
    day: 3,
    week: 1,
    title: 'Cấu trúc rẽ nhánh if-else & bẫy switch-case thiếu break',
    focusChapterId: 'ch4',
    estimatedMinutes: 60,
    examGoal: 'Trace chính xác 100% các câu switch-case trôi dòng (fall-through).',
    tasks: [
      { id: 'd3-t1', label: 'Đọc Chương 4 phần Rẽ nhánh & bẫy switch-case', kind: 'theory', targetId: 'ch4' },
      { id: 'd3-t2', label: 'Chạy ví dụ switch-case với input x=2, x=3 trong Sandbox', kind: 'theory', targetId: 'ch4' },
      { id: 'd3-t3', label: 'Làm Mini-Quiz switch-case ở tab Ôn tập nhanh', kind: 'exam' }
    ]
  },
  {
    day: 4,
    week: 1,
    title: 'Vòng lặp for, while, do-while & tách chữ số',
    focusChapterId: 'ch4',
    estimatedMinutes: 75,
    examGoal: 'Thành thạo tách chữ số (%10, /10), đảo số, và trace continue trong do-while.',
    tasks: [
      { id: 'd4-t1', label: 'Đọc Chương 4 phần Vòng lặp & continue/break', kind: 'theory', targetId: 'ch4' },
      { id: 'd4-t2', label: 'Giải bài Wecode #779: Kiểm tra số đối xứng', kind: 'practice', targetId: 'p-palindrome-num' },
      { id: 'd4-t3', label: 'Giải bài Wecode #90: Số Fibonacci & kiểm tra biên [1,30]', kind: 'practice', targetId: 'p-fibonacci' }
    ]
  },
  {
    day: 5,
    week: 1,
    title: 'Tư duy vòng lặp bài tự luận cuối đề thi',
    focusChapterId: 'ch4',
    estimatedMinutes: 75,
    examGoal: 'Giải được bài tự luận tối ưu hóa bằng vòng lặp.',
    tasks: [
      { id: 'd5-t1', label: 'Giải bài Đề CK 22-23 Câu 14: Thể tích lớn nhất của hộp giấy', kind: 'practice', targetId: 'p-paper-box-max' },
      { id: 'd5-t2', label: 'Tự viết lại giải thích từng bước bằng phong cách wecode-cpp-style-guide', kind: 'exam' }
    ]
  },
  {
    day: 6,
    week: 1,
    title: 'Hàm, Tham trị vs Tham chiếu (&) & Bẫy Aliasing',
    focusChapterId: 'ch5',
    estimatedMinutes: 75,
    examGoal: 'Không bao giờ mất điểm câu trace f(a, a) hay quên & trong hàm Nhập.',
    tasks: [
      { id: 'd6-t1', label: 'Đọc Chương 5 phần Tham trị vs Tham chiếu (&)', kind: 'theory', targetId: 'ch5' },
      { id: 'd6-t2', label: 'Làm Mini-Quiz Trace f(a, a) ở tab Ôn tập nhanh Chương 5', kind: 'exam' }
    ]
  },
  {
    day: 7,
    week: 1,
    title: 'Đệ quy & Thuật toán Euclid không dùng % (Tổng kết Tuần 1)',
    focusChapterId: 'ch5',
    estimatedMinutes: 90,
    examGoal: 'Thay thế được vòng lặp bằng đệ quy khi Wecode cấm for/while/%.',
    tasks: [
      { id: 'd7-t1', label: 'Đọc Chương 5 phần Đệ quy & chạy ví dụ Euclid trừ', kind: 'theory', targetId: 'ch5' },
      { id: 'd7-t2', label: 'Giải bài Wecode #87: Ước chung lớn nhất (cấm for, while, %, gcd)', kind: 'practice', targetId: 'p-gcd-no-mod' },
      { id: 'd7-t3', label: 'Rà soát lại các lỗi hay sai của Tuần 1 ở Tab Tóm tắt', kind: 'exam' }
    ]
  },
  {
    day: 8,
    week: 2,
    title: 'Mảng 1 chiều: Duyệt, Đếm điều kiện & Kiểm tra tính chất',
    focusChapterId: 'ch6',
    estimatedMinutes: 75,
    examGoal: 'Giải trọn vẹn các câu viết hàm mảng 1D trên giấy thi.',
    tasks: [
      { id: 'd8-t1', label: 'Đọc Chương 6 phần Mảng 1 chiều', kind: 'theory', targetId: 'ch6' },
      { id: 'd8-t2', label: 'Giải bài Đề CK 22-23 Câu 10: Đếm chia hết 2 không chia hết 4', kind: 'practice', targetId: 'p-arr-div2-not4' },
      { id: 'd8-t3', label: 'Giải bài Đề CK 23-24 Câu 9: Kiểm tra mảng không giảm', kind: 'practice', targetId: 'p-arr-nondec' }
    ]
  },
  {
    day: 9,
    week: 2,
    title: 'Mảng 2 chiều (Ma trận): Đường chéo chính & Frobenius',
    focusChapterId: 'ch6',
    estimatedMinutes: 75,
    examGoal: 'Phân biệt chính xác vùng i==j, i<j, i>j trong ma trận vuông.',
    tasks: [
      { id: 'd9-t1', label: 'Đọc Chương 6 phần Mảng 2 chiều', kind: 'theory', targetId: 'ch6' },
      { id: 'd9-t2', label: 'Giải bài Wecode #123: Kiểm tra ma trận Frobenius', kind: 'practice', targetId: 'p-matrix-frobenius' }
    ]
  },
  {
    day: 10,
    week: 2,
    title: 'Chuỗi char[] vs string & Xử lý buffer nhập liệu',
    focusChapterId: 'ch6',
    estimatedMinutes: 90,
    examGoal: 'Tránh lỗi mất dòng getline và biết cách duyệt chuỗi dừng tại \'\\0\'.',
    tasks: [
      { id: 'd10-t1', label: 'Đọc Chương 6 phần Chuỗi char[] & cin.ignore()', kind: 'theory', targetId: 'ch6' },
      { id: 'd10-t2', label: 'Giải bài Đề CK 23-24 Câu 10: Đếm ký tự in hoa không dùng strlen', kind: 'practice', targetId: 'p-str-upper-char' },
      { id: 'd10-t3', label: 'Giải bài Wecode #263: Chuẩn hóa chuỗi họ tên', kind: 'practice', targetId: 'p-str-name-norm' }
    ]
  },
  {
    day: 11,
    week: 2,
    title: 'Kiểu Cấu trúc (struct) & Mọi bẫy bài Phân số Wecode',
    focusChapterId: 'ch7',
    estimatedMinutes: 90,
    examGoal: 'Ăn điểm tuyệt đối dạng struct Phân số (mẫu 0, mẫu âm, tử 0).',
    tasks: [
      { id: 'd11-t1', label: 'Đọc Chương 7: struct, dấu (.) vs (->) và quy trình rút gọn phân số', kind: 'theory', targetId: 'ch7' },
      { id: 'd11-t2', label: 'Giải bài Wecode #1824: Rút gọn mảng phân số (không dùng %)', kind: 'practice', targetId: 'p-struct-fraction' }
    ]
  },
  {
    day: 12,
    week: 2,
    title: 'Con trỏ (&, *, p[-2]) & Tìm lỗi sai cú pháp con trỏ',
    focusChapterId: 'ch8',
    estimatedMinutes: 90,
    examGoal: 'Làm đúng câu 1.0–1.25 điểm Tìm lỗi sai & Trace địa chỉ con trỏ.',
    tasks: [
      { id: 'd12-t1', label: 'Đọc Chương 8 phần Bản chất con trỏ & các lỗi cấm', kind: 'theory', targetId: 'ch8' },
      { id: 'd12-t2', label: 'Chạy ví dụ p[-2]=4 & p=new int(3) trong Sandbox Compiler', kind: 'theory', targetId: 'ch8' },
      { id: 'd12-t3', label: 'Làm Mini-Quiz Tìm lỗi sai con trỏ ở Tab Ôn tập nhanh', kind: 'exam' }
    ]
  },
  {
    day: 13,
    week: 2,
    title: 'Cấp phát động new/delete[] kết hợp struct (Đề CK 23-24)',
    focusChapterId: 'ch8',
    estimatedMinutes: 90,
    examGoal: 'Viết trôi chảy dạng struct chứa con trỏ mảng động (DAGIAC).',
    tasks: [
      { id: 'd13-t1', label: 'Đọc Chương 8 phần Cấp phát động new[] / delete[]', kind: 'theory', targetId: 'ch8' },
      { id: 'd13-t2', label: 'Giải bài Đề CK 23-24 Câu 15: Struct DAGIAC & cấp phát động', kind: 'practice', targetId: 'p-struct-polygon' }
    ]
  },
  {
    day: 14,
    week: 2,
    title: 'Tổng duyệt Tóm tắt 8 chương & Checklist chống mất điểm oan',
    focusChapterId: 'ch8',
    estimatedMinutes: 90,
    examGoal: 'Tự tin bước vào phòng thi 90 phút, không rớt điểm câu dễ.',
    tasks: [
      { id: 'd14-t1', label: 'Rà soát toàn bộ Tab Ôn tập nhanh (làm lại 100% Mini-Quiz)', kind: 'exam' },
      { id: 'd14-t2', label: 'Đọc kỹ Tab Tóm tắt & Checklist 10 lỗi mất điểm oan trước giờ G', kind: 'exam' }
    ]
  }
];
