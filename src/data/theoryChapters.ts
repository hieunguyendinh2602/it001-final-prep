import type { TheoryChapter } from '../types/curriculum';

export const theoryChapters: TheoryChapter[] = [
  {
    id: 'ch1-3',
    chapterNumber: 'Chương 1–3',
    title: 'Thuật toán, Kiểu dữ liệu, Phép toán & Ép kiểu',
    uitCourseRef: 'IT001.R18: Chuong1, Chuong2, Chuong3.1–3.3',
    examWeight: '15–20% điểm thi (Trace biểu thức, chia nguyên/thực, lưu đồ)',
    summary:
      'Nền tảng sống còn cho người mất gốc: hiểu biến lưu trong bộ nhớ thế nào, phân biệt chia nguyên (/) với chia lấy dư (%), ép kiểu (int)/(double), và bẫy thứ tự ưu tiên toán tử.',
    concepts: [
      {
        id: 'c1-types',
        heading: '1. Kiểu dữ liệu cơ bản & giới hạn tràn số',
        plainExplanation:
          'Mỗi biến giống như một chiếc hộp có kích thước cố định. Chọn hộp quá nhỏ khi tính tích hoặc tổng lớn sẽ bị tràn số (overflow) ra số âm hoặc sai kết quả.',
        keyPoints: [
          'int: lưu số nguyên khoảng -2×10^9 đến 2×10^9 (4 bytes). Đủ cho số nhỏ, nhưng nhân 2 số 10^5 sẽ tràn!',
          'long long: lưu tới ~9×10^18 (8 bytes). Khi đề cho n tới 10^9 hoặc tính giai thừa/tổng lớn, luôn dùng long long.',
          'double / float: lưu số thực có dấu phẩy. Ưu tiên double để ít sai số.',
          'char: lưu 1 ký tự theo mã ASCII (\'A\'=65, \'a\'=97, \'0\'=48). Hiệu \'a\'-\'A\' = 32.',
          'bool: chỉ nhận true (1) hoặc false (0).'
        ],
        trapWarning:
          'Bẫy thi CK 2023-2024: int / int luôn ra int! Ví dụ 14/3 ra 4, còn 8/5 ra 1. Muốn ra số thực phải có ít nhất 1 vế là số thực (1.0*a/b hoặc (double)a/b).'
      },
      {
        id: 'c1-ops',
        heading: '2. Toán tử bẫy: ++i vs i++, ?: và chuỗi so sánh',
        plainExplanation:
          'Đề thi cuối kỳ UIT rất thích ra câu trace code 0.5 điểm chỉ để bẫy tiền tố/hậu tố và chuỗi so sánh.',
        keyPoints: [
          '++i (tiền tố): tăng i trước rồi mới lấy giá trị tính. i++ (hậu tố): lấy giá trị cũ tính xong mới tăng.',
          'Chuỗi so sánh 12>10>5 trong C++ KHÔNG phải toán học! C++ tính từ trái sang phải: (12>10) là 1, rồi lấy 1>5 ra 0 (false).',
          'Toán tử điều kiện (dk ? A : B): nếu dk đúng trả về A, sai trả về B.',
          'Logic && (VÀ) và || (HOẶC) dùng short-circuit: A && B nếu A sai thì không chạy B.'
        ],
        trapWarning:
          'Trong đề CK 22-23 Câu 4: int j=1; cout << i/--j; -> --j giảm j thành 0 rồi chia cho 0 -> lỗi chia cho 0 (Runtime Error / Undefined)!'
      },
      {
        id: 'c1-io',
        heading: '3. Nhập xuất chuẩn & Lưu đồ thuật toán',
        plainExplanation:
          'Câu 1 đề CK 22-23 (1.5đ) yêu cầu nêu ý tưởng tổng quát, vẽ lưu đồ/mã giả, rồi mới viết code C++.',
        keyPoints: [
          'cin>>a>>b; tự động bỏ qua khoảng trắng và xuống dòng khi đọc số.',
          'cout<<fixed<<setprecision(2)<<x; (trong <iomanip>) để in đúng 2 chữ số thập phân khi Wecode yêu cầu.',
          'Lưu đồ chuẩn: Hình elip (Bắt đầu/Kết thúc), Hình bình hành (Nhập/Xuất), Hình chữ nhật (Xử lý/Gán), Hình thoi (Điều kiện rẽ nhánh).'
        ]
      }
    ],
    examples: [
      {
        id: 'ex-ch3-trace',
        title: 'Bẫy ép kiểu, chia nguyên & logic (chuẩn Câu 1-2 Đề CK 23-24)',
        goal: 'Hiểu chính xác từng biểu thức ra gì khi trộn int, double và chuỗi so sánh.',
        defaultInput: '',
        code: `#include <iostream>
using namespace std;
int main(){
    int a=2,b=7;
    cout<<8.0/5-7%2<<",";
    cout<<(int)-3.5*(14/3)+(float)8/5<<",";
    cout<<(a==2&&(a>5||b<=7))<<",";
    cout<<(12>10>5);
    return 0;
}`,
        lines: [
          { code: '#include <iostream>', why: 'Khai báo thư viện nhập xuất chuẩn cin/cout.' },
          { code: 'using namespace std;', why: 'Dùng trực tiếp cout thay vì std::cout cho gọn.' },
          { code: 'int a=2,b=7;', why: 'Khởi tạo 2 biến nguyên theo style gọn của bạn.' },
          { code: 'cout<<8.0/5-7%2<<",";', why: '8.0/5 = 1.6 (chia thực vì có 8.0), 7%2 = 1 -> 1.6 - 1 = 0.6.' },
          { code: 'cout<<(int)-3.5*(14/3)+(float)8/5<<",";', why: '(int)-3.5 là -3; (14/3) là 4 -> -3*4 = -12; (float)8/5 = 1.6 -> -12 + 1.6 = -10.4.' },
          { code: 'cout<<(a==2&&(a>5||b<=7))<<",";', why: 'a==2 đúng (1), b<=7 đúng (1) -> cả biểu thức đúng -> in 1.' },
          { code: 'cout<<(12>10>5);', why: 'C++ tính trái sang phải: (12>10) thành 1, sau đó 1>5 thành 0 (bẫy hay gặp nhất!).' },
          { code: 'return 0;', why: 'Kết thúc hàm main hợp lệ.' }
        ],
        examNote: 'Khi làm bài trên giấy, luôn gạch chân phép chia có/không có dấu chấm thập phân và tách chuỗi so sánh thành từng cặp từ trái qua phải.'
      }
    ]
  },
  {
    id: 'ch4',
    chapterNumber: 'Chương 4',
    title: 'Cấu trúc Rẽ nhánh & Vòng lặp',
    uitCourseRef: 'IT001.R18: Chuong4.1 CauTrucReNhanh, Chuong4.2 CauTrucLap',
    examWeight: '20–25% điểm thi (Trace switch-case, do-while, xử lý chữ số)',
    summary:
      'Làm chủ if-else, bẫy fall-through trong switch-case, và 3 dạng vòng lặp (for, while, do-while) cùng các bài toán tách chữ số, kiểm tra nguyên tố, đối xứng.',
    concepts: [
      {
        id: 'c4-branch',
        heading: '1. Rẽ nhánh if-else & bẫy switch-case thiếu break',
        plainExplanation:
          'switch-case giống như chọn tầng thang máy: nếu bước vào tầng khớp nhưng không có lệnh break;, nó sẽ trượt thẳng xuống thực thi luôn các tầng bên dưới bất kể nhãn là gì!',
        keyPoints: [
          'Luôn dùng == để so sánh bằng; viết nhầm = trong if(x=0) sẽ gán x=0 rồi rẽ nhánh sai.',
          'if lồng nhau: else luôn đi cặp với if gần nhất chưa có else.',
          'switch(biểu_thức_nguyên): nếu thiếu break; ở một case, chương trình chạy thông luôn các case kế tiếp kể cả default cho đến khi gặp break; hoặc hết switch.'
        ],
        trapWarning:
          'Cả Đề CK 22-23 (Câu 3) và 23-24 (Câu 3) đều có 1 câu switch-case cố tình bỏ trống break;!'
      },
      {
        id: 'c4-loop',
        heading: '2. Vòng lặp for, while, do-while & continue/break',
        plainExplanation:
          'for dùng khi biết số lần lặp; while dùng khi lặp theo điều kiện; do-while luôn chạy thân ít nhất 1 lần rồi mới kiểm tra điều kiện.',
        keyPoints: [
          'continue trong while/do-while: nhảy ngay tới bước kiểm tra điều kiện (cẩn thận lặp vô tận nếu biến đếm nằm sau continue).',
          'Tách chữ số của N: chữ số cuối = N%10, bỏ chữ số cuối = N/10 (lặp khi N>0).',
          'Kiểm tra số nguyên tố n: nếu n<2 trả về false; duyệt i từ 2 đến i*i<=n (dùng i*i<=n tránh sai số sqrt và nhanh hơn duyệt tới n).'
        ]
      }
    ],
    examples: [
      {
        id: 'ex-ch4-switch',
        title: 'Bẫy switch-case không break & vòng lặp tách số',
        goal: 'Nắm chắc cơ chế fall-through trong switch và mẫu tách/đảo số chuẩn.',
        defaultInput: '3 12321',
        code: `#include <iostream>
using namespace std;
int main(){
    int x,n;
    cin>>x>>n;
    int y=x;
    switch(x){
        case 1:
        case 3: y+=y*x;
        case 4: y++;
        case 5: y=x+10; break;
        default: y--;
    }
    int rev=0,t=n;
    while(t>0){
        rev=rev*10+t%10;
        t/=10;
    }
    cout<<y<<" "<<(n>=0&&rev==n);
    return 0;
}`,
        lines: [
          { code: 'int x,n; cin>>x>>n;', why: 'Đọc x (cho switch) và n (kiểm tra đối xứng).' },
          { code: 'case 1: case 3: y+=y*x;', why: 'Với x=3, y=3: y += 3*3 -> y=12. Không có break nên trượt xuống case 4!' },
          { code: 'case 4: y++;', why: 'Thực thi nối tiếp -> y=13. Vẫn không có break nên trượt xuống case 5!' },
          { code: 'case 5: y=x+10; break;', why: 'Gán y = 3+10 = 13 rồi mới break thoát switch.' },
          { code: 'while(t>0){ rev=rev*10+t%10; t/=10; }', why: 'Tách từng chữ số từ phải qua trái để dựng số đảo ngược rev.' },
          { code: 'cout<<y<<" "<<(n>=0&&rev==n);', why: 'Số âm không thể là số đối xứng nên phải kiểm tra n>=0 trước khi so rev==n.' }
        ],
        examNote: 'Khi trace switch-case trên giấy, cứ vẽ mũi tên đi xuống từng dòng cho tới khi gặp chữ break; mới dừng.'
      }
    ]
  },
  {
    id: 'ch5',
    chapterNumber: 'Chương 5',
    title: 'Hàm, Tham trị / Tham chiếu & Đệ quy',
    uitCourseRef: 'IT001.R18: Chuong5.1 Ham, Chuong5.2 HamDeQuy',
    examWeight: '20% điểm thi (Trace tham chiếu aliasing, viết hàm đệ quy & GCD)',
    summary:
      'Hiểu bản chất truyền tham trị vs tham chiếu (&), bẫy 2 tham chiếu trỏ cùng 1 biến (aliasing), và cách chuyển vòng lặp sang đệ quy khi Wecode cấm for/while.',
    concepts: [
      {
        id: 'c5-ref',
        heading: '1. Tham trị (int a) vs Tham chiếu (int &a)',
        plainExplanation:
          'Tham trị giống như photo tờ giấy: bạn sửa bản photo thì bản gốc không đổi. Tham chiếu (&) giống như đặt thêm biệt danh cho cùng một người: đụng vào biệt danh là đụng thẳng vào biến gốc.',
        keyPoints: [
          'Hàm void muốn thay đổi giá trị biến ngoài main (như hàm Nhap, HoanVi) BẮT BUỘC phải dùng &.',
          'Bẫy Aliasing (Đề CK 22-23 Câu 6): gọi f(a, a) với int f(int &a, int &b) -> cả a và b trong hàm đều là bí danh của cùng biến a ở main! Lệnh b=4 sẽ ghi đè lên a=3.'
        ]
      },
      {
        id: 'c5-rec',
        heading: '2. Đệ quy & Tìm UCLN (Euclid không dùng %)',
        plainExplanation:
          'Đệ quy là hàm tự gọi lại chính nó với bài toán nhỏ hơn. Luôn phải có 2 phần: Điểm dừng (base case) và Bước gọi nhỏ hơn.',
        keyPoints: [
          'Luôn viết điều kiện dừng ở dòng đầu tiên của hàm đệ quy (ví dụ: if(n<=1)return 1;).',
          'Khi Wecode cấm vòng lặp (for, while, do) và cấm %, dùng thuật toán Euclid phép trừ bằng đệ quy!',
          'Công thức Euclid trừ: nếu a==0 trả b; nếu b==0 trả a; nếu a>b gọi ucln(a-b,b); ngược lại gọi ucln(a,b-a).'
        ],
        trapWarning:
          'Nếu quên chuẩn hóa số âm (if(a<0)a=-a;) trước khi chạy Euclid trừ, hàm sẽ trừ mãi không dừng -> Stack Overflow!'
      }
    ],
    examples: [
      {
        id: 'ex-ch5-gcd',
        title: 'UCLN đệ quy không dùng % & Vòng lặp (chuẩn wecode-cpp-style-guide)',
        goal: 'Giải bài tìm UCLN kể cả khi đề cấm for, while, %, abs, gcd.',
        defaultInput: '-18 12',
        code: `#include <iostream>
using namespace std;
int timUcln(int a,int b){
    if(a<0)a=-a;
    if(b<0)b=-b;
    if(a==0)return b;
    if(b==0)return a;
    if(a==b)return a;
    if(a>b)return timUcln(a-b,b);
    return timUcln(a,b-a);
}
int main(){
    int a,b;
    cin>>a>>b;
    cout<<timUcln(a,b);
    return 0;
}`,
        lines: [
          { code: 'int timUcln(int a,int b){', why: 'Đặt tên hàm tránh từ khóa bị cấm như gcd hoặc ucln nếu đề cấm.' },
          { code: 'if(a<0)a=-a; if(b<0)b=-b;', why: 'Tự chuẩn hóa dấu âm thủ công thay vì dùng abs() khi thiếu <cmath>.' },
          { code: 'if(a==0)return b; if(b==0)return a;', why: 'Xử lý trường hợp biên có số 0 trước khi trừ để tránh đệ quy vô tận.' },
          { code: 'if(a==b)return a;', why: 'Điểm dừng chuẩn của Euclid phép trừ: hai số bằng nhau thì chính là UCLN.' },
          { code: 'if(a>b)return timUcln(a-b,b);', why: 'Thu nhỏ bài toán bằng cách lấy số lớn trừ số nhỏ.' },
          { code: 'return timUcln(a,b-a);', why: 'Trường hợp còn lại b>a.' }
        ],
        examNote: 'Mẹo Wecode: nếu đề chỉ cấm % nhưng KHÔNG cấm vòng lặp, có thể dùng while(a!=b) thay đệ quy để tránh tràn stack khi hai số chênh lệch quá lớn.'
      }
    ]
  },
  {
    id: 'ch6',
    chapterNumber: 'Chương 6',
    title: 'Mảng 1 chiều, Mảng 2 chiều & Chuỗi (char[] / string)',
    uitCourseRef: 'IT001.R18: Chuong6.1, Chuong6.2, Chuong6.3',
    examWeight: '25–30% điểm thi (Chắc chắn có trong Trace code, Điền khuyết & Wecode)',
    summary:
      'Trọng tâm ăn điểm: thao tác trên mảng 1D/2D, phân biệt char s[] với char*, dọn bộ đệm khi trộn cin>> và getline, và duyệt chuỗi dừng ở \'\\0\'.',
    concepts: [
      {
        id: 'c6-arr',
        heading: '1. Mảng 1D & Mảng 2D (Ma trận)',
        plainExplanation:
          'Mảng có n phần tử thì chỉ số hợp lệ chạy từ 0 đến n-1. Tên mảng thực chất là địa chỉ phần tử đầu tiên (&a[0]), nên truyền mảng vào hàm là truyền thẳng vùng nhớ gốc (sửa trong hàm là mảng ngoài main đổi theo).',
        keyPoints: [
          'Khai báo mảng tĩnh đủ lớn: int a[1005]; hoặc ma trận int a[105][105];.',
          'Truyền mảng 2D vào hàm BẮT BUỘC phải ghi rõ số cột tối đa: void nhap(int a[][100], int r, int c).',
          'Đường chéo chính ma trận vuông: i==j. Dưới đường chéo chính: i>j. Trên đường chéo chính: i<j. Đường chéo phụ: i+j==n-1.'
        ]
      },
      {
        id: 'c6-str',
        heading: '2. Chuỗi char[] vs string & Bẫy bộ đệm nhập liệu',
        plainExplanation:
          'Chuỗi kiểu C (C-string) là mảng ký tự kết thúc bằng ký tự đặc biệt \'\\0\' (null terminator). Nếu thiếu \'\\0\', các hàm như cout<<s hoặc strlen sẽ đọc lố ra vùng nhớ rác.',
        keyPoints: [
          'char s1[] = {\'C\',\'h\',\'a\',\'t\'}; có đúng 4 phần tử (KHÔNG có \'\\0\'). Còn char *s2 = "Chat"; có 5 ký tự trong bộ nhớ (gồm cả \'\\0\')! (Câu 9 CK 22-23)',
          'Duyệt chuỗi C-string không dùng strlen: dùng while(s[i]!=\'\\0\'){ ... i++; }.',
          'Bẫy mất chuỗi khi trộn cin>>n rồi getline(cin,s): dấu Enter sau số n còn kẹt trong buffer! Phải dùng cin.ignore(); hoặc getline(cin>>ws,s); trước khi đọc chuỗi.'
        ],
        trapWarning:
          'Trên Wecode, fgets có thể dính cả \'\\r\' lẫn \'\\n\' ở cuối chuỗi. Luôn kiểm tra và cắt bỏ cả \'\\n\' và \'\\r\' nếu dùng fgets.'
      }
    ],
    examples: [
      {
        id: 'ex-ch6-upper',
        title: 'Đếm ký tự in hoa & chuẩn hóa buffer (Câu 10 Đề CK 23-24)',
        goal: 'Tự duyệt chuỗi char[] dừng tại \'\\0\' không phụ thuộc thư viện cstring.',
        defaultInput: 'UIT Nhap Mon Lap Trinh 2026',
        code: `#include <iostream>
using namespace std;
int countUpper(char *s){
    int i=0,dem=0;
    while(s[i]!='\\0'){
        if(s[i]>='A'&&s[i]<='Z')dem++;
        i++;
    }
    return dem;
}
int main(){
    char str[100];
    cin.getline(str,100);
    cout<<countUpper(str);
    return 0;
}`,
        lines: [
          { code: 'while(s[i]!=\'\\0\'){', why: 'Duyệt lần lượt cho tới khi gặp ký tự kết thúc chuỗi \'\\0\' (không cần gọi strlen).' },
          { code: 'if(s[i]>=\'A\'&&s[i]<=\'Z\')dem++;', why: 'Kiểm tra mã ASCII nằm trong đoạn ký tự hoa \'A\'..\'Z\'.' },
          { code: 'i++;', why: 'Tăng chỉ số để tiến sang ký tự kế tiếp (quên dòng này sẽ lặp vô tận!).' },
          { code: 'cin.getline(str,100);', why: 'Đọc cả dòng có chứa khoảng trắng vào mảng str.' }
        ],
        examNote: 'Nếu trước cin.getline() có lệnh cin>>n; thì nhớ thêm cin.ignore(); hoặc cin>>ws; ở giữa, nếu không cin.getline() sẽ đọc chuỗi rỗng!'
      }
    ]
  },
  {
    id: 'ch7',
    chapterNumber: 'Chương 7',
    title: 'Kiểu Cấu trúc (struct) & Bài toán Phân số / Đa giác',
    uitCourseRef: 'IT001.R18: Chuong7 CauTruc & HW#05',
    examWeight: '15–20% điểm thi (Điền khuyết struct + Cốt lõi HW#05)',
    summary:
      'Gom nhiều thuộc tính khác kiểu (tử/mẫu, tọa độ x/y, sinh viên) thành 1 kiểu dữ liệu mới. Nắm vững toán tử dấu chấm (.) vs mũi tên (->).',
    concepts: [
      {
        id: 'c7-struct',
        heading: '1. Khai báo struct & Truy cập thành phần',
        plainExplanation:
          'struct giống như một biểu mẫu hồ sơ: mỗi biến struct là một tờ hồ sơ hoàn chỉnh chứa nhiều ô thông tin bên trong.',
        keyPoints: [
          'Nhớ dấu chấm phẩy ; ở cuối khối đóng ngoặc nhọn struct { ... }; (quên dấu ; sẽ báo lỗi dịch hàng loạt).',
          'Biến thường dùng dấu chấm: p.x = 5; | Con trỏ struct dùng mũi tên hoặc giải tham chiếu: ptr->x = 5; tương đương (*ptr).x = 5;.',
          'Truyền struct vào hàm nhập: BẮT BUỘC dùng tham chiếu void Nhap(PhanSo &a).'
        ]
      },
      {
        id: 'c7-frac',
        heading: '2. Chuẩn bài Phân số trên Wecode (bắt buộc nhớ)',
        plainExplanation:
          'Bài phân số (HW#05) hay rớt test case vì các trường hợp đặc biệt của dấu âm và số 0.',
        keyPoints: [
          '1) Kiểm tra mẫu số == 0 trước khi rút gọn hoặc chia.',
          '2) Nếu mẫu < 0: đổi dấu cả tử và mẫu (tu=-tu; mau=-mau;) để dấu trừ luôn nằm trên tử.',
          '3) Nếu tử == 0: in ra 0 (hoặc gán mau=1 tùy định dạng đề), không chia cho 0!',
          '4) Tìm ucln(|tu|, |mau|) rồi chia cả tử và mẫu cho ucln.',
          '5) Khi xuất: nếu mau==1 chỉ in tu; ngược lại in tu<<"/"<<mau.'
        ]
      }
    ],
    examples: [
      {
        id: 'ex-ch7-frac',
        title: 'Rút gọn phân số chuẩn Wecode (Problem 10.08 - không dùng abs/%)',
        goal: 'Xử lý trọn vẹn mọi edge case: mẫu âm, mẫu 0, tử 0, mẫu bằng 1.',
        defaultInput: '9 -2',
        code: `#include <iostream>
using namespace std;
struct PhanSo{
    int tu,mau;
};
int timUcln(int a,int b){
    if(a<0)a=-a;
    if(b<0)b=-b;
    if(a==0)return b;
    if(b==0)return a;
    while(a!=b){
        if(a>b)a-=b;
        else b-=a;
    }
    return a;
}
void rutGon(PhanSo &p){
    if(p.mau==0)return;
    if(p.mau<0){p.tu=-p.tu;p.mau=-p.mau;}
    if(p.tu==0){p.mau=1;return;}
    int g=timUcln(p.tu,p.mau);
    p.tu/=g;p.mau/=g;
}
int main(){
    PhanSo p;
    cin>>p.tu>>p.mau;
    if(p.mau==0){cout<<"Khong thoa yeu cau bai toan";return 0;}
    rutGon(p);
    if(p.mau==1)cout<<p.tu;
    else cout<<p.tu<<"/"<<p.mau;
    return 0;
}`,
        lines: [
          { code: 'struct PhanSo{ int tu,mau; };', why: 'Định nghĩa kiểu phân số với tên trường ngắn gọn chuẩn mẫu.' },
          { code: 'if(p.mau==0)return;', why: 'Bảo vệ early return để không bao giờ chia cho mẫu bằng 0.' },
          { code: 'if(p.mau<0){p.tu=-p.tu;p.mau=-p.mau;}', why: 'Đưa dấu âm từ mẫu lên tử (ví dụ 9/-2 thành -9/2).' },
          { code: 'if(p.tu==0){p.mau=1;return;}', why: 'Phân số có tử bằng 0 luôn rút gọn về 0/1 (in ra 0).' },
          { code: 'if(p.mau==1)cout<<p.tu;', why: 'Nếu mẫu là 1 (như 8/2 -> 4/1) thì chỉ in số nguyên 4 theo yêu cầu Wecode.' }
        ],
        examNote: 'Kiểm tra kỹ header/footer của bài có template trên Wecode để đặt đúng tên struct (tu/mau hay tuso/mauso)!'
      }
    ]
  },
  {
    id: 'ch8',
    chapterNumber: 'Chương 8',
    title: 'Con trỏ & Cấp phát động (new / delete[])',
    uitCourseRef: 'IT001.R18: Chuong8.1, Chuong8.2 & Quiz#08',
    examWeight: '20–25% điểm thi (Chắc chắn ra Trace địa chỉ, Tìm lỗi sai & Đa giác)',
    summary:
      'Phần phân loại điểm 8–10 trong đề cuối kỳ UIT: hiểu địa chỉ (&), giải tham chiếu (*), số học con trỏ p+=2, p[-2], và cấp phát mảng động new/delete[].',
    concepts: [
      {
        id: 'c8-ptr',
        heading: '1. Bản chất con trỏ: & (lấy địa chỉ) và * (lấy giá trị tại địa chỉ)',
        plainExplanation:
          'Biến bình thường giữ giá trị (ví dụ số 10). Con trỏ là biến giữ SỐ NHÀ (địa chỉ ô nhớ) của biến khác. Toán tử *p nghĩa là "đi tới số nhà p đang giữ và mở cửa lấy đồ bên trong".',
        keyPoints: [
          'int *p = &x; -> p giữ địa chỉ của x. Đổi *p = 20 thì x cũng thành 20.',
          'Con trỏ phải cùng kiểu dữ liệu với biến nó trỏ tới (float* KHÔNG thể trỏ vào biến int!).',
          'Tên mảng int d[5] là HẰNG con trỏ: viết *(d+2)=10 hợp lệ, nhưng d++ BÁO LỖI biên dịch vì hằng địa chỉ không thể thay đổi! (Câu 13 CK 23-24)',
          'Không thể lấy địa chỉ của biểu thức tạm như &(b+2) hay gán &a = 0x6efe1c.'
        ]
      },
      {
        id: 'c8-dyn',
        heading: '2. Cấp phát động new / delete[] & bẫy p = new int(3)',
        plainExplanation:
          'Mảng động cho phép xin đúng n ô nhớ lúc chương trình đang chạy. Xin xong phải trả lại bằng delete[] để tránh rò rỉ bộ nhớ.',
        keyPoints: [
          'Cấp phát 1 biến: int *p = new int(3); -> Giải phóng: delete p;.',
          'Cấp phát mảng n phần tử: DIEM *p = new DIEM[n]; -> Giải phóng: delete[] p;.',
          'Bẫy Câu 14 Đề CK 23-24: p đang trỏ vào a[4], sau đó chạy p = new int(3); -> p chuyển sang trỏ vùng nhớ mới tinh, KHÔNG làm thay đổi mảng a!'
        ]
      }
    ],
    examples: [
      {
        id: 'ex-ch8-trace',
        title: 'Trace con trỏ lùi p[-2] & cấp phát động (Câu 14 Đề CK 23-24)',
        goal: 'Hiểu tại sao p[-2] hợp lệ và tại sao p=new int(3) không đổi mảng a.',
        defaultInput: '',
        code: `#include <iostream>
using namespace std;
int main(){
    int a[5]={1,2,3,4,5};
    int *p=a;
    p=&a[2];
    p[-2]=4;
    p+=2;
    *p=7;
    p=new int(3);
    for(int i=0;i<5;i++)cout<<a[i]<<" ";
    delete p;
    return 0;
}`,
        lines: [
          { code: 'int a[5]={1,2,3,4,5};', why: 'Tạo mảng 5 phần tử [1, 2, 3, 4, 5].' },
          { code: 'int *p=a;', why: 'p trỏ vào phần tử đầu tiên a[0].' },
          { code: 'p=&a[2];', why: 'p dời sang trỏ vào a[2] (giá trị 3).' },
          { code: 'p[-2]=4;', why: 'p[-2] tương đương *(p-2), tức lùi 2 ô về a[0] và gán a[0]=4! Mảng thành [4,2,3,4,5].' },
          { code: 'p+=2; *p=7;', why: 'Từ a[2] tiến thêm 2 ô tới a[4] rồi gán a[4]=7. Mảng thành [4,2,3,4,7].' },
          { code: 'p=new int(3);', why: 'p trỏ sang một ô nhớ mới trên Heap chứa số 3; mảng a KHÔNG bị sửa thành 3!' },
          { code: 'for(int i=0;i<5;i++)cout<<a[i]<<" ";', why: 'Kết quả in ra: 4 2 3 4 7.' },
          { code: 'delete p;', why: 'Giải phóng ô nhớ đã cấp phát bằng new.' }
        ],
        examNote: 'p[k] trong C++ luôn tương đương *(p+k), nên chỉ số âm như p[-2] hoàn toàn hợp lệ miễn nó vẫn nằm trong vùng nhớ của mảng a.'
      }
    ]
  }
];
