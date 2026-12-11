import type { AntiMistakeRule, ChapterCheatSheet, QuickReviewItem } from '../types/curriculum';

export const quickReviewItems: QuickReviewItem[] = [
  {
    id: 'qr-ch1-3',
    chapterId: 'ch1-3',
    chapterLabel: 'Chương 1–3: Kiểu dữ liệu & Phép toán',
    mustKnowSyntax: [
      { label: 'Ép kiểu thực', code: '1.0 * a / b', note: 'Tránh chia nguyên mất phần thập phân' },
      { label: 'Biến số nguyên lớn', code: 'long long s=0;', note: 'Dùng khi tích hoặc tổng vượt 2×10^9' },
      { label: 'Đổi chữ hoa <-> thường', code: "c = c - 'A' + 'a';", note: 'Dựa vào hiệu khoảng cách ASCII' }
    ],
    traceChecklist: [
      'Kiểm tra xem có số chấm động (.0) hoặc (float)/(double) trong phép chia không.',
      'Chuỗi so sánh a > b > c luôn tính từ trái sang phải: (a > b) cho ra 0 hoặc 1 rồi mới so với c.',
      'Phân biệt ++j (tăng trước) với j++ (tăng sau).'
    ],
    miniQuiz: {
      question: 'Kết quả in ra màn hình của đoạn code sau (Đề CK 23-24 Câu 2) là gì?',
      code: `int a=2, b=7;
cout<<(a==2&&(a>5||b<=7))<<",";
cout<<(a>b?-a:2*b)<<",";
cout<<(12>10>5)<<",";
cout<<(1!=2&&!3);`,
      answer: '1,14,0,0',
      explanation:
        '(a==2 && true) là 1; a>b sai nên chọn 2*b=14; (12>10) là 1 rồi 1>5 ra 0; !3 bằng 0 nên (1!=2 && 0) ra 0.'
    }
  },
  {
    id: 'qr-ch4',
    chapterId: 'ch4',
    chapterLabel: 'Chương 4: Rẽ nhánh & Vòng lặp',
    mustKnowSyntax: [
      { label: 'Tách chữ số', code: 'while(n>0){ d=n%10; n/=10; }', note: 'Lấy chữ số từ hàng đơn vị qua trái' },
      { label: 'Kiểm tra nguyên tố', code: 'for(int i=2;i*i<=n;i++)if(n%i==0)return false;', note: 'Nhớ chặn n<2 trước vòng lặp' },
      { label: 'switch có break', code: 'case 1: x++; break;', note: 'Thiếu break là trượt xuống case dưới!' }
    ],
    traceChecklist: [
      'Với switch-case, đánh dấu mũi tên đi xuyên xuống mọi case phía dưới cho đến khi gặp break;.',
      'Với do-while có continue;, câu lệnh continue nhảy thẳng xuống điều kiện while(...).'
    ],
    miniQuiz: {
      question: 'Nếu nhập x = 2, đoạn switch-case (Đề CK 23-24 Câu 3) in ra số mấy?',
      code: `int x=2, y=x;
switch(x){
  case 1:
  case 3: y+=y*x;
  case 4: y++;
  case 5: y=x+10; break;
  default: y--;
}
cout<<y;`,
      answer: '1',
      explanation:
        'x=2 không khớp case nào nên nhảy vào default: y-- làm y từ 2 xuống 1.'
    }
  },
  {
    id: 'qr-ch5',
    chapterId: 'ch5',
    chapterLabel: 'Chương 5: Hàm, Tham chiếu & Đệ quy',
    mustKnowSyntax: [
      { label: 'Tham chiếu đổi biến gốc', code: 'void Nhap(int &n){cin>>n;}', note: 'Bắt buộc có & nếu muốn giữ giá trị sau hàm' },
      { label: 'Euclid trừ không %', code: 'if(a>b)return uoc(a-b,b);', note: 'Nhớ xử lý a<0, b<0 và a==0 trước!' },
      { label: 'Đệ quy chia thực', code: 'return 1.0/n + tong(n-1);', note: 'Phải dùng 1.0/n chứ không dùng 1/n' }
    ],
    traceChecklist: [
      'Khi thấy lời gọi f(a, a) mà tham số là int &x, int &y: cả x và y cùng sửa trên một biến a duy nhất!',
      'Hàm đệ quy luôn kiểm tra điều kiện dừng (base case) ở nhánh đầu tiên.'
    ],
    miniQuiz: {
      question: 'Kết quả in ra màn hình (Đề CK 22-23 Câu 6) là gì?',
      code: `int f(int &a, int &b){
  a = 3;
  b = 4;
  return a + b;
}
int main(){
  int a=1, b=2;
  int c = f(a, a);
  cout<<a<<b<<c;
}`,
      answer: '428',
      explanation:
        'Trong f(a, a), cả tham số a và b đều tham chiếu tới biến a của main! Nên b=4 ghi đè thành a=4, trả về a+b = 4+4 = 8. Còn b của main vẫn là 2 -> in 428.'
    }
  },
  {
    id: 'qr-ch6',
    chapterId: 'ch6',
    chapterLabel: 'Chương 6: Mảng 1D/2D & Chuỗi',
    mustKnowSyntax: [
      { label: 'Duyệt C-string', code: "while(s[i]!='\\0'){ ... i++; }", note: 'Không cần gọi strlen()' },
      { label: 'Xóa Enter dư trước getline', code: 'cin.ignore(); getline(cin,s);', note: 'Hoặc getline(cin>>ws, s);' },
      { label: 'Tham số ma trận', code: 'void f(int a[][100],int r,int c)', note: 'Bắt buộc ghi rõ số cột' }
    ],
    traceChecklist: [
      'Mảng ký tự khởi tạo từng chữ {\'C\',\'h\',\'a\',\'t\'} KHÔNG tự thêm \'\\0\'. Chuỗi nháy kép "Chat" CÓ thêm \'\\0\' ở cuối.',
      'Tên mảng truyền vào hàm là truyền con trỏ -> sửa a[i] trong hàm sẽ làm mảng ngoài main đổi theo.'
    ],
    miniQuiz: {
      question: 'Với khai báo dưới đây (Đề CK 22-23 Câu 9), kích thước số phần tử thực tế của s1 và chuỗi "ChatGPT" là bao nhiêu?',
      code: `char s1[] = {'C','h','a','t','G','P','T'};
char s2[] = "ChatGPT";`,
      answer: 's1 có 7 ký tự, s2 có 8 ký tự (kèm \'\\0\')',
      explanation:
        's1 liệt kê 7 ký tự rời nên không có \'\\0\'. s2 dùng nháy kép nên trình biên dịch tự thêm \'\\0\' ở cuối thành 8 byte.'
    }
  },
  {
    id: 'qr-ch7',
    chapterId: 'ch7',
    chapterLabel: 'Chương 7: Cấu trúc (struct)',
    mustKnowSyntax: [
      { label: 'Khai báo struct', code: 'struct PS{ int tu,mau; };', note: 'Bắt buộc có dấu ; sau ngoặc nhọn }' },
      { label: 'Truy cập qua con trỏ', code: 'p->x = 9; (*p).y = 7;', note: 'Hai cách viết tương đương nhau' },
      { label: 'Chuẩn hóa dấu phân số', code: 'if(mau<0){tu=-tu;mau=-mau;}', note: 'Luôn đưa dấu trừ lên tử' }
    ],
    traceChecklist: [
      'Kiểm tra xem biến là struct thường (dùng dấu .) hay con trỏ struct (dùng dấu -> hoặc (*p).).',
      'Khi tối giản phân số: chặn mẫu==0 -> đưa dấu âm lên tử -> chặn tử==0 -> chia UCLN.'
    ],
    miniQuiz: {
      question: 'Kết quả in ra (Đề CK 22-23 Câu 12) là gì?',
      code: `struct Point2D{ int x, y; };
Point2D p1 = {2022, 2023};
Point2D *p2 = &p1;
(*p2).x = 9;
p2->y = 7;
cout<<p1.x<<" "<<p1.y<<" "<<p2->x<<" "<<p2->y;`,
      answer: '9 7 9 7',
      explanation:
        'p2 trỏ thẳng vào p1, nên sửa (*p2).x và p2->y chính là sửa p1.x và p1.y.'
    }
  },
  {
    id: 'qr-ch8',
    chapterId: 'ch8',
    chapterLabel: 'Chương 8: Con trỏ & Cấp phát động',
    mustKnowSyntax: [
      { label: 'Cấp phát mảng động', code: 'int *p = new int[n];', note: 'Xin n phần tử trên Heap' },
      { label: 'Giải phóng mảng động', code: 'delete[] p;', note: 'Phải có cặp ngoặc [] cho mảng' },
      { label: 'Số học con trỏ', code: 'p[-2] == *(p-2)', note: 'Cho phép lùi chỉ số nếu vẫn trong mảng' }
    ],
    traceChecklist: [
      'Các lỗi CẤM biên dịch kinh điển: &a = 0x123; | float *pb = &intVar; | &(b+2); | d++ (d là tên mảng).',
      'Lệnh p = new int(3); chỉ trỏ p sang vùng nhớ mới, KHÔNG làm thay đổi mảng cũ mà p từng trỏ.'
    ],
    miniQuiz: {
      question: 'Trong đoạn code (Đề CK 23-24 Câu 13), những dòng nào bị lỗi biên dịch?',
      code: `int a=5, b=6, *pa=NULL;
float *pb;
&a = 0x6efe1c;   // (1)
pb = &b;         // (2)
pa = &(b+2);     // (3)
int d[] = {1,2,3};
d++;             // (4)`,
      answer: 'Cả 4 dòng (1), (2), (3), (4) đều lỗi!',
      explanation:
        '(1) Không thể gán giá trị cho địa chỉ &a; (2) float* không trỏ được vào int; (3) Không lấy địa chỉ của biểu thức tạm (b+2); (4) Tên mảng d là hằng con trỏ nên không thể d++.'
    }
  }
];

export const chapterCheatSheets: ChapterCheatSheet[] = [
  {
    chapterId: 'ch1-3',
    chapterLabel: 'Ch.1–3: Nền tảng & Toán tử',
    coreFormulas: [
      'Chia nguyên: int / int = int (VD: 14/3 = 4). Chia thực: 1.0 * a / b.',
      'Chuỗi so sánh: a > b > c ≡ (a > b) > c (chỉ ra 0 hoặc 1 rồi so với c).',
      'ASCII: \'0\'=48, \'A\'=65, \'a\'=97. Đổi thường->hoa: c - 32.'
    ],
    mustMemorize: [
      'Dùng long long cho biến tính tích, tổng lớn, hoặc khi n <= 10^9.',
      'Thứ tự ưu tiên: ngoặc () -> ++/-- -> * / % -> + - -> < > <= >= -> == != -> && -> || -> ?: -> ='
    ],
    examPatterns: [
      'Câu 1–2 đề thi: Tính giá trị biểu thức hỗn hợp ép kiểu và logic.',
      'Câu 1 (1.5đ): Viết ý tưởng + Lưu đồ/Mã giả + Code C++ bài toán cơ bản.'
    ]
  },
  {
    chapterId: 'ch4',
    chapterLabel: 'Ch.4: Rẽ nhánh & Vòng lặp',
    coreFormulas: [
      'Chữ số cuối: n % 10 | Bỏ chữ số cuối: n / 10.',
      'Số đối xứng: dựng rev = rev*10 + t%10; kiểm tra n>=0 && rev==n.',
      'Số nguyên tố: kiểm tra n>=2 và duyệt i=2 đến i*i<=n.'
    ],
    mustMemorize: [
      'Luôn viết == trong điều kiện so sánh (tránh viết nhầm =).',
      'switch-case thiếu break; sẽ chạy thông xuống toàn bộ các case bên dưới.'
    ],
    examPatterns: [
      'Trace switch-case không break và do-while có continue.',
      'Bài toán tối ưu dùng vòng lặp (như Thể tích hộp giấy lớn nhất).'
    ]
  },
  {
    chapterId: 'ch5',
    chapterLabel: 'Ch.5: Hàm & Đệ quy',
    coreFormulas: [
      'Euclid trừ (không %): uoc(a,b) với a==b -> a; a>b -> uoc(a-b,b); ngược lại uoc(a,b-a).',
      'Thay vòng lặp bị cấm bằng đệ quy: thêm tham số chỉ số i vào hàm.'
    ],
    mustMemorize: [
      'Hàm Nhap/HoanVi muốn đổi biến gốc phải truyền tham chiếu &.',
      'Hàm void muốn dừng sớm thì dùng return; (không trả về số).'
    ],
    examPatterns: [
      'Trace tham chiếu aliasing f(a, a).',
      'Tính giá trị trả về của hàm đệ quy nhỏ (fun(3) + fun(4)).'
    ]
  },
  {
    chapterId: 'ch6',
    chapterLabel: 'Ch.6: Mảng & Chuỗi',
    coreFormulas: [
      'Kiểm tra mảng không giảm: duyệt i từ 0 đến n-2, gặp a[i]>a[i+1] trả false.',
      'Đường chéo chính: i==j | Dưới chéo chính: i>j | Chéo phụ: i+j==n-1.',
      'Duyệt chuỗi không strlen: while(s[i]!=\'\\0\'){ ... i++; }.'
    ],
    mustMemorize: [
      'Trộn cin>> với getline() PHẢI có cin.ignore(); hoặc cin>>ws.',
      'char s1[]={\'a\',\'b\'} không có \'\\0\'; còn "ab" có 3 ký tự (thêm \'\\0\').'
    ],
    examPatterns: [
      'Điền khuyết hàm xử lý chuỗi char *s hoặc viết hàm đếm phần tử mảng.',
      'Trace mảng 2 chiều (tính tổng theo điều kiện i!=j, kiểm tra hàng toàn 0/1).'
    ]
  },
  {
    chapterId: 'ch7-8',
    chapterLabel: 'Ch.7–8: Struct & Con trỏ',
    coreFormulas: [
      'Cấp phát mảng struct động: dg.p = new DIEM[dg.n]; | Giải phóng: delete[] dg.p;.',
      'Con trỏ struct: p->x tương đương (*p).x.',
      'Số học con trỏ: p[k] tương đương *(p+k) (cho phép k âm nếu còn trong mảng).'
    ],
    mustMemorize: [
      'Dấu ; bắt buộc sau định nghĩa struct { ... };.',
      'Tên mảng d là hằng con trỏ -> cấm d++ hay d = ...',
      'Rút gọn phân số: kiểm tra mẫu==0 -> đưa âm lên tử -> kiểm tra tử==0 -> chia UCLN.'
    ],
    examPatterns: [
      'Tìm dòng lệnh sai cú pháp/logic trên con trỏ (Câu 13 CK 23-24).',
      'Giải thích từng dòng lệnh con trỏ & điền khuyết struct + cấp phát động (Câu 14–15 CK 23-24).'
    ]
  }
];

export const antiMistakeRules: AntiMistakeRule[] = [
  {
    id: 'am-1',
    category: 'Wecode · Từ khóa cấm',
    title: 'Để lọt từ khóa cấm vào trong dòng // comment',
    wrongWay: '// Khong dung for hay % o day\nint ucln(int a,int b)',
    rightWay: '// Tinh uoc chung bang phep tru\nint timUoc(int a,int b)',
    whyLostPoints:
      'Máy chấm Wecode quét chuỗi theo ký tự trên toàn bộ file bài nộp, kể cả comment! Chữ "for", "while", "%", "gcd", "ucln" nằm trong comment vẫn bị báo lỗi ngay.'
  },
  {
    id: 'am-2',
    category: 'Trace Code & Điều kiện',
    title: 'Nhầm phép gán (=) với so sánh bằng (==)',
    wrongWay: 'if(a = 0) return b;',
    rightWay: 'if(a == 0) return b;',
    whyLostPoints:
      'if(a = 0) gán a thành 0 rồi kiểm tra điều kiện sai (0 = false), làm sai hoàn toàn luồng chạy mà trình biên dịch vẫn cho qua.'
  },
  {
    id: 'am-3',
    category: 'Phép tính & Số học',
    title: 'Chia nguyên mất phần thập phân & chuỗi so sánh',
    wrongWay: 'double s = 1/n;\nif(1 < x < 10)',
    rightWay: 'double s = 1.0/n;\nif(1 < x && x < 10)',
    whyLostPoints:
      '1/n với n>1 luôn ra 0. Còn 1 < x < 10 bị C++ tính thành (1 < x) < 10, tức lấy 0 hoặc 1 so với 10 nên luôn đúng!'
  },
  {
    id: 'am-4',
    category: 'Chuỗi & Nhập liệu',
    title: 'Quên dọn bộ đệm khi trộn cin>> và getline',
    wrongWay: 'cin>>n;\ngetline(cin, ten);',
    rightWay: 'cin>>n;\ncin.ignore();\ngetline(cin, ten);',
    whyLostPoints:
      'Ký tự xuống dòng \\n sau khi nhập n còn nằm trong bộ đệm, khiến getline đọc ngay chuỗi rỗng và bỏ qua dòng tên thật.'
  },
  {
    id: 'am-5',
    category: 'Phân số (HW#05)',
    title: 'Quên chuẩn hóa mẫu âm & tử bằng 0',
    wrongWay: '// Chia thang tu/ucln va mau/ucln\ncout<<p.tu<<"/"<<p.mau;',
    rightWay: 'if(p.mau<0){p.tu=-p.tu;p.mau=-p.mau;}\nif(p.tu==0){cout<<0;return;}',
    whyLostPoints:
      'Wecode bắt buộc dấu âm nằm trên tử (-9/2 thay vì 9/-2), phân số có tử 0 in ra 0, và mẫu bằng 1 chỉ in tử số.'
  },
  {
    id: 'am-6',
    category: 'Hàm & Struct',
    title: 'Quên dấu & trong hàm Nhập hoặc quên dấu ; cuối struct',
    wrongWay: 'struct Diem { int x, y }\nvoid Nhap(Diem d){ cin>>d.x; }',
    rightWay: 'struct Diem { int x, y; };\nvoid Nhap(Diem &d){ cin>>d.x; }',
    whyLostPoints:
      'Thiếu & làm dữ liệu nhập trong hàm không lưu được ra ngoài; thiếu ; cuối struct gây lỗi biên dịch toàn file.'
  },
  {
    id: 'am-7',
    category: 'Con trỏ & Mảng động',
    title: 'Gán địa chỉ hằng, sửa tên mảng, hoặc quên new[]',
    wrongWay: 'int d[]={1,2}; d++;\nDAGIAC g; cin>>g.n; cin>>g.p[0].x;',
    rightWay: 'int *q=d; q++;\ng.p=new DIEM[g.n];',
    whyLostPoints:
      'Tên mảng d là hằng con trỏ không thể tăng giảm (d++); con trỏ g.p chưa cấp phát new[] mà ghi thẳng sẽ crash ngay.'
  },
  {
    id: 'am-8',
    category: 'Vòng lặp & Tràn số',
    title: 'Dùng int cho phép tính lớn & thiếu dấu chấm câu output',
    wrongWay: 'int v = x * y * z;\ncout<<"So "<<x<<" khong hop le";',
    rightWay: 'long long v = 1LL * x * y * z;\ncout<<"So "<<x<<" khong nam trong khoang [1,30].";',
    whyLostPoints:
      'Trên Wecode sai dù chỉ 1 dấu chấm cuối câu cũng bị 0 điểm test đó; khi làm trên giấy thi, quên long long khi nhân 3 số lớn dễ bị trừ điểm biên.'
  }
];
