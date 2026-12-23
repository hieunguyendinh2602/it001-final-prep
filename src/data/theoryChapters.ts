import type { TheoryChapter } from '../types/curriculum';

export const theoryChapters: TheoryChapter[] = [
  {
    id: 'ch1-3',
    chapterNumber: 'Chương 1–3',
    title: 'Thuật toán, Kiểu dữ liệu, Phép toán & Ép kiểu',
    uitCourseRef: 'IT001.R18: Chuong1, Chuong2, Chuong3.1–3.3',
    examWeight: '15–20% điểm thi (Trace biểu thức, chia nguyên/thực, lưu đồ)',
    summary:
      'Nền tảng sống còn cho người mất gốc: hiểu biến chiếm ô nhớ RAM thế nào, 4 ký hiệu lưu đồ chuẩn UIT, bảng độ ưu tiên toán tử, phân biệt chia nguyên (/) với chia lấy dư (%), và tránh các bẫy ép kiểu/chuỗi so sánh.',
    slideSnapshots: [
      {
        src: '/slides/ch2_flowchart_symbols.webp',
        caption: 'Các ký hiệu cơ bản của lưu đồ thuật toán (Flowchart)',
        sourceFile: 'Chuong2 GioiThieuVeThuatToan.pdf · trang 29',
      },
      {
        src: '/slides/ch3_operator_precedence.webp',
        caption: 'Bảng độ ưu tiên các toán tử trong C++ (Precedence)',
        sourceFile: 'Chuong3.2 CacPhepToan.pdf · trang 32',
      },
    ],
    concepts: [
      {
        id: 'c1-types',
        heading: '1. Kiểu dữ liệu cơ bản, RAM & giới hạn tràn số',
        plainExplanation:
          'Bộ nhớ RAM gồm rất nhiều ô nhớ 1 byte có địa chỉ duy nhất. Mỗi biến giống như một chiếc hộp kích thước cố định; chọn hộp quá nhỏ khi nhân hoặc cộng số lớn sẽ gây tràn số (overflow) ra số âm hoặc kết quả sai hoàn toàn.',
        summaryTable: {
          title: 'Bảng kích thước & miền giá trị kiểu dữ liệu chuẩn C++ (Slide Chương 3.1)',
          headers: ['Kiểu', 'Kích thước', 'Miền giá trị / Đặc điểm', 'Ví dụ'],
          rows: [
            ['`char`', '1 byte', 'Mã ASCII 1 ký tự (`\'0\'=48`, `\'A\'=65`, `\'a\'=97`)', "`'A'`, `'0'`"],
            ['`int`', '4 byte', 'Khoảng `-2.14×10^9` đến `+2.14×10^9`', '`-5`, `732`'],
            ['`long long`', '8 byte', 'Khoảng `±9.22×10^18` (dùng khi nhân số lớn / giai thừa)', '`1LL * a * b`'],
            ['`float`', '4 byte', 'Số thực (~7 chữ số thập phân chính xác)', '`1.6f`, `(float)8/5`'],
            ['`double`', '8 byte', 'Số thực (~15 chữ số chính xác, ưu tiên dùng)', '`8.0/5`, `3.14`'],
            ['`bool`', '1 byte', 'Chỉ `true` (`1`) hoặc `false` (`0`)', '`true`, `false`'],
          ],
        },
        keyPoints: [
          'int (4 bytes): lưu từ khoảng -2.14×10^9 đến +2.14×10^9. Nhân hai số 10^5 với nhau là tràn ngay!',
          'long long (8 bytes): lưu tới ~9.22×10^18. Khi đề cho n <= 10^9 hoặc tính tích/giai thừa, luôn dùng long long.',
          'float (4 bytes, ~7 chữ số chính xác) và double (8 bytes, ~15 chữ số chính xác). Khi chia thực ưu tiên double.',
          "char (1 byte): lưu mã ASCII của 1 ký tự ('0'=48, 'A'=65, 'a'=97). Chữ thường trừ 32 ra chữ hoa.",
          'bool (1 byte): chỉ mang true (1) hoặc false (0). Mọi số khác 0 khi ép sang bool đều thành true (1), chỉ 0 là false.',
        ],
        trapWarning:
          'Trong Đề CK 2023–2024: int / int LUÔN ra int (cắt bỏ phần thập phân, không làm tròn!). Ví dụ 14/3 ra 4, còn 8/5 ra 1. Muốn chia thực phải có ít nhất 1 vế là số thực: 1.0*a/b hoặc (double)a/b.',
        deepDive: {
          title: 'Trace từng bước biểu thức ép kiểu & chia nguyên/thực (Đề CK 23–24 Câu 1)',
          stepByStepTrace: [
            { step: '8.0 / 5', state: '1.6', note: '8.0 là double nên 5 tự nâng lên 5.0 → chia thực ra 1.6.' },
            { step: '7 % 2', state: '1', note: '7 chia 2 được 3 dư 1 → phép % lấy phần dư là 1.' },
            { step: '1.6 - 1', state: '0.6', note: 'In ra 0.6 trước dấu phẩy.' },
            { step: '(int)-3.5', state: '-3', note: 'Ép float/double sang int luôn CẮT phần lẻ về phía 0 (không làm tròn thành -4).' },
            { step: '(14 / 3)', state: '4', note: 'Cả 14 và 3 đều là int nên cắt phần lẻ .666 → còn 4.' },
            { step: '-3 * 4', state: '-12', note: 'Nhân hai số nguyên ra -12.' },
            { step: '(float)8 / 5', state: '1.6', note: 'Ép kiểu ưu tiên hơn /, nên 8 thành 8.0f rồi mới chia 5 → ra 1.6.' },
            { step: '-12 + 1.6', state: '-10.4', note: 'Kết quả đầy đủ in ra màn hình: 0.6,-10.4.' },
          ],
          whyThisWorks:
            'C++ quyết định kiểu phép toán dựa trên kiểu của HAI toán hạng ngay tại dấu /, không quan tâm biến bên trái dấu = có phải double hay không.',
          recognizePattern: [
            'Thấy (int) trước số thực âm → luôn cắt phần thập phân về phía 0.',
            'Thấy double s = 1 / n; → bẫy chia nguyên mất phần lẻ! Phải sửa thành 1.0 / n.',
            'Thấy 2 số int lớn nhân nhau (vd: a*b với a,b=10^5) gán vào long long → viết 1LL*a*b để không tràn trước khi gán.',
          ],
        },
      },
      {
        id: 'c1-ops',
        heading: '2. Toán tử bẫy: ++i vs i++, ?:, short-circuit &&/|| và chuỗi so sánh',
        plainExplanation:
          'Slide Chương 3.2 và cả 2 đề thi cuối kỳ đều xoáy mạnh vào độ ưu tiên toán tử, tiền tố/hậu tố và chuỗi so sánh liên tiếp — đây là vùng dễ kiếm 1.0–1.5 điểm nhất nếu nắm rõ quy tắc.',
        summaryTable: {
          title: 'Thứ tự ưu tiên toán tử thường thi (từ cao xuống thấp — Slide Chương 3.2)',
          headers: ['Mức', 'Toán tử', 'Chiều kết hợp', 'Lưu ý bẫy thi'],
          rows: [
            ['1', '`()` `[]`', 'Trái → phải', 'Ngoặc tròn luôn tính trước tiên'],
            ['2', '`++` `--` `!` `(kiểu)`', 'Phải → trái', '`(float)8/5 = 1.6` nhưng `(float)(8/5) = 1`'],
            ['3', '`*` `/` `%`', 'Trái → phải', '`%` chỉ dùng cho số nguyên'],
            ['4', '`+` `-`', 'Trái → phải', 'Tính sau nhân/chia/lấy dư'],
            ['5', '`<` `<=` `>` `>=`', 'Trái → phải', '`12>10>5` thành `(12>10)>5` → `0`'],
            ['6', '`==` `!=`', 'Trái → phải', 'Đừng nhầm gán `=` với so sánh `==`'],
            ['7', '`&&` rồi `||`', 'Trái → phải', 'Ngắn mạch (short-circuit) bỏ qua vế phải'],
            ['8', '`?:` và `=`', 'Phải → trái', 'Thực hiện sau cùng'],
          ],
        },
        keyPoints: [
          '++i (tiền tố): tăng i lên 1 TRƯỚC rồi mới dùng giá trị mới. i++ (hậu tố): dùng giá trị CŨ tính xong rồi mới tăng.',
          'Chuỗi so sánh 12>10>5 trong C++ KHÔNG phải toán học! C++ tính từ trái sang phải: (12>10) là 1, sau đó lấy 1>5 ra 0.',
          'Toán tử điều kiện (dk ? A : B): dk đúng thì tính và trả về A, sai thì trả về B.',
          'Đánh giá ngắn mạch (short-circuit): với A && B nếu A sai thì B KHÔNG chạy; với A || B nếu A đúng thì B KHÔNG chạy (dùng để bẫy ++b bên vế phải!).',
        ],
        trapWarning:
          'Đề CK 22–23 Câu 4: int j=1; cout << i/--j; → --j giảm j về 0 rồi chia 42/0 → lỗi chia cho 0 (Runtime Error / Undefined)!',
        deepDive: {
          title: 'Giải mã chuỗi so sánh 12>10>5 và ngắn mạch ++a || ++b',
          stepByStepTrace: [
            { step: '12 > 10 > 5', state: '((12 > 10) > 5)', note: 'Toán tử > kết hợp từ trái sang phải nên tự đóng ngoặc bên trái.' },
            { step: '12 > 10', state: 'true (1)', note: '12 lớn hơn 10 là đúng, giá trị số trong C++ là 1.' },
            { step: '1 > 5', state: 'false (0)', note: 'Lấy 1 so với 5 → sai nên kết quả cuối cùng là 0!' },
            { step: 'int a=0,b=0; c=++a||b++;', state: 'a=1, b=0, c=1', note: '++a tăng a lên 1 (true). Vì toán tử || đã biết kết quả chắc chắn true nên BỎ QUA không chạy b++!' },
          ],
          whyThisWorks:
            'Trong C++, không có khái niệm so sánh 3 vế đồng thời. Mọi phép so sánh trả về bool (1 hoặc 0) rồi tiếp tục đem so sánh tiếp. Tương tự, short-circuit giúp tránh lỗi (vd: if(n!=0 && a/n>2)).',
          recognizePattern: [
            'Gặp x < y < z hoặc 1 < n < 10 → khi trace thì tính từng cặp trái→phải; khi viết code thật phải tách thành x<y && y<z.',
            'Gặp ++x / x++ nằm bên phải dấu && hoặc || → kiểm tra vế trái đã quyết định kết quả chưa trước khi cộng biến vế phải.',
          ],
        },
      },
      {
        id: 'c1-io',
        heading: '3. Nhập xuất chuẩn & Lưu đồ thuật toán',
        plainExplanation:
          'Câu 1 đề CK 22–23 (1.5đ) kiểm tra cả 3 bước: nêu ý tưởng tổng quát, mô tả thuật toán bằng lưu đồ/mã giả (Slide Chương 2), rồi mới cài đặt C++.',
        keyPoints: [
          'cin>>a>>b; tự bỏ qua khoảng trắng, tab và xuống dòng khi đọc số hoặc 1 từ đơn.',
          'cout<<fixed<<setprecision(2)<<x; (thư viện <iomanip>) in đúng 2 chữ số sau dấu phẩy thập phân.',
          'Ký tự điều khiển escape: \\n xuống dòng, \\t phím tab, \\\\ in dấu \\, \\" in dấu nháy kép.',
          'Lưu đồ chuẩn (xem ảnh slide trên): Elip (Bắt đầu/Kết thúc), Bình hành (Nhập/Xuất), Chữ nhật (Xử lý/Gán), Thoi (Điều kiện đúng/sai).',
        ],
      },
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
          { code: 'int a=2,b=7;', why: 'Khởi tạo 2 biến nguyên theo style gọn.' },
          { code: 'cout<<8.0/5-7%2<<",";', why: '8.0/5 = 1.6 (chia thực vì có 8.0), 7%2 = 1 → 1.6 - 1 = 0.6.' },
          { code: 'cout<<(int)-3.5*(14/3)+(float)8/5<<",";', why: '(int)-3.5 là -3; (14/3) là 4 → -12; (float)8/5 = 1.6 → -10.4.' },
          { code: 'cout<<(a==2&&(a>5||b<=7))<<",";', why: 'a==2 đúng (1), b<=7 đúng (1) → cả biểu thức đúng → in 1.' },
          { code: 'cout<<(12>10>5);', why: 'Tính trái→phải: (12>10) thành 1, rồi 1>5 thành 0.' },
          { code: 'return 0;', why: 'Kết thúc hàm main hợp lệ.' },
        ],
        examNote: 'Khi làm bài trên giấy, luôn gạch chân phép chia có/không có dấu chấm thập phân và tách chuỗi so sánh thành từng cặp từ trái qua phải.',
      },
    ],
  },
  {
    id: 'ch4',
    chapterNumber: 'Chương 4',
    title: 'Cấu trúc Rẽ nhánh & Vòng lặp',
    uitCourseRef: 'IT001.R18: Chuong4.1 CauTrucReNhanh, Chuong4.2 CauTrucLap',
    examWeight: '20–25% điểm thi (Trace switch-case, do-while, tách chữ số N%10)',
    summary:
      'Làm chủ if-else, hiểu tận gốc cơ chế trôi dòng (fall-through) trong switch-case khi thiếu break, và thành thạo 3 vòng lặp (for, while, do-while) cùng công thức tách chữ số N%10 / N/10.',
    slideSnapshots: [
      {
        src: '/slides/ch4_switch_flowchart.webp',
        caption: 'Lưu đồ cấu trúc rẽ nhánh switch - case',
        sourceFile: 'Chuong4.1 CauTrucReNhanh.pdf · trang 30',
      },
      {
        src: '/slides/ch4_dowhile_diagram.webp',
        caption: 'Cấu trúc & nguyên lý vòng lặp do - while (chạy ít nhất 1 lần)',
        sourceFile: 'Chuong4.2 CauTrucLap.pdf · trang 61',
      },
    ],
    concepts: [
      {
        id: 'c4-branch',
        heading: '1. Rẽ nhánh if-else & cơ chế chạy từng dòng của switch-case',
        plainExplanation:
          'Hãy hình dung switch-case như thang máy có nhiều tầng (case 1, case 3, case 4, case 5, default). Khi vào đúng tầng khớp giá trị biểu thức, chương trình bắt đầu chạy các lệnh từ tầng đó trở xuống. Lệnh break; là cửa thoát khỏi thang máy — nếu KHÔNG có break;, nó sẽ trượt thẳng xuống thực thi luôn mọi lệnh ở các tầng bên dưới bất kể nhãn tầng có khớp nữa hay không!',
        keyPoints: [
          'Nhãn case bắt buộc là hằng số nguyên hoặc char (vd: case 3:, case \'a\':), KHÔNG trùng nhau và KHÔNG viết được case x > 5:.',
          'default chạy khi KHÔNG có case nào khớp (đặt ở đầu/giữa/cuối đều được theo slide Ch.4.1 trang 40).',
          'KHÔNG bao giờ thêm dấu chấm phẩy ; ngay sau if(dk); hay switch(x); — sẽ biến thành câu lệnh rỗng.',
          'else luôn ghép với if gần nhất chưa có else. Muốn ép phạm vi rõ ràng thì luôn bọc { }.',
        ],
        trapWarning:
          'Cả Đề CK 22–23 (Câu 3) và 23–24 (Câu 3) đều có 1 câu switch-case cố tình bỏ trống break; để bẫy trôi dòng!',
        deepDive: {
          title: 'Chạy tay từng dòng switch(x) khi nhập x = 3 và x = 2 (Đề CK 23–24 Câu 3)',
          stepByStepTrace: [
            { step: 'Input x = 3', state: 'x=3, y=3', note: 'Lệnh y=x gán y bằng 3 trước khi vào switch.' },
            { step: 'So khớp case 1:', state: 'bỏ qua', note: '3 != 1 nên bỏ qua nhãn case 1.' },
            { step: 'So khớp case 3:', state: 'KHỚP → vào!', note: '3 == 3! Từ đây bắt đầu thực thi lần lượt xuống dưới.' },
            { step: 'y += y * x;', state: 'y = 3 + 3*3 = 12', note: 'Dòng kết thúc nhưng KHÔNG có break; → KHÔNG thoát switch!' },
            { step: 'Rơi xuống case 4: y++;', state: 'y = 13', note: 'Không xét lại x==4 nữa! Vẫn chạy thẳng lệnh y++ vì chưa gặp break.' },
            { step: 'Rơi xuống case 5: y = x + 10;', state: 'y = 3 + 10 = 13', note: 'Gán lại y bằng x(3) + 10 = 13.' },
            { step: 'Gặp break;', state: 'THOÁT switch', note: 'Nhảy ra khỏi khối switch, bỏ qua default. In ra: 13.' },
            { step: 'Nếu Input x = 2', state: 'x=2, y=2 → default → y=1', note: 'Không khớp case 1,3,4,5 nên nhảy vào default: y-- → in ra 1.' },
          ],
          whyThisWorks:
            'Trong C/C++, mỗi case chỉ là một "nhãn điểm nhảy" (label), không phải một khối đóng kín riêng như if-else. Khi nhảy vào được 1 nhãn, CPU cứ chạy tuần tự từng dòng xuống dưới cho tới khi gặp break; hoặc dấu } cuối switch.',
          recognizePattern: [
            'Mọi câu switch trong đề thi: cầm bút gạch chân tất cả chữ break; trước khi tính.',
            'Vẽ mũi tên từ nhãn khớp đi thẳng xuống dưới xuyên qua các case kế tiếp cho đến khi gặp break;.',
            'Chú ý đặc biệt case rỗng (như case 1: không có lệnh) — thực chất là gộp chung với case ngay dưới nó.',
          ],
        },
      },
      {
        id: 'c4-loop',
        heading: '2. Vòng lặp for, while, do-while & continue / break',
        plainExplanation:
          '`for` hợp khi biết trước số lần lặp; `while` kiểm tra điều kiện TRƯỚC khi chạy (có thể chạy 0 lần); `do-while` chạy thân ÍT NHẤT 1 lần rồi mới kiểm tra điều kiện ở cuối.',
        summaryTable: {
          title: 'So sánh 3 vòng lặp cơ bản (Slide Chương 4.2)',
          headers: ['Vòng lặp', 'Kiểm tra ĐK', 'Số lần chạy tối thiểu', 'Khi nào nên dùng'],
          rows: [
            ['`for`', 'Đầu mỗi vòng', '0 lần', 'Biết trước số lần lặp / duyệt mảng'],
            ['`while`', 'Đầu mỗi vòng', '0 lần', 'Lặp theo điều kiện, vd: `while(N>0)` tách chữ số'],
            ['`do-while`', 'Cuối mỗi vòng', '1 lần', 'Nhập kiểm tra hợp lệ, cộng dồn ít nhất 1 lần'],
          ],
        },
        keyPoints: [
          'continue trong for vẫn chạy bước cập nhật i++ rồi mới xét lại điều kiện. Trong while/do-while, continue nhảy thẳng tới bước kiểm tra điều kiện.',
          'break thoát ngay vòng lặp gần nhất chứa nó (không thoát vòng lặp ngoài nếu lồng nhau).',
          'Kiểm tra số nguyên tố n: nếu n<2 trả false; duyệt i từ 2 đến i*i<=n (tránh gọi sqrt gây sai số).',
          'Không thêm dấu ; ngay sau for(...); hoặc while(...); (tạo vòng lặp rỗng hoặc lặp vô tận).',
        ],
        deepDive: {
          title: 'Giải mã cặn kẽ phép tách chữ số N % 10 và N / 10 (ví dụ N = 732)',
          stepByStepTrace: [
            { step: 'Bắt đầu', state: 'N = 732, tong = 0, rev = 0', note: 'Giữ bản sao t = N nếu cuối bài còn cần so với N gốc.' },
            { step: 'Vòng 1: 732 > 0', state: 'd = 732 % 10 = 2', note: '732 = 73×10 + 2 → chia 10 lấy dư chính là chữ số hàng đơn vị (2).' },
            { step: 'Cập nhật Vòng 1', state: 'tong=2, rev=2, N = 732/10 = 73', note: 'Chia nguyên cho 10 cắt bỏ số 2 vừa lấy ở cuối.' },
            { step: 'Vòng 2: 73 > 0', state: 'd = 73 % 10 = 3', note: '73 = 7×10 + 3 → lấy được chữ số hàng chục (3).' },
            { step: 'Cập nhật Vòng 2', state: 'tong=5, rev=23, N = 73/10 = 7', note: 'rev = 2*10 + 3 = 23 (đẩy số cũ sang trái rồi gắn 3 vào cuối).' },
            { step: 'Vòng 3: 7 > 0', state: 'd = 7 % 10 = 7', note: '7 chia 10 được 0 dư 7 → lấy chữ số cuối cùng (7).' },
            { step: 'Cập nhật Vòng 3', state: 'tong=12, rev=237, N = 7/10 = 0', note: 'N về 0 → vòng lặp while(N>0) dừng. Kết quả: tổng=12, đảo=237!' },
          ],
          whyThisWorks:
            'Hệ thập phân viết theo cơ số 10: mọi số nguyên đều có dạng (phần_đầu × 10 + chữ_số_cuối). Vì vậy chia 10 luôn cho phần thương là "phần đầu" (N/10) và phần dư là "chữ số cuối" (N%10).',
          recognizePattern: [
            'Mọi đề nhắc tới "từng chữ số của số N" (tổng chữ số, đếm chữ số, số đối xứng, đảo số, chữ số lớn nhất, chữ số là ước của N) đều dùng đúng khung: while(t>0){ d=t%10; ...; t/=10; }.',
            'Riêng bài Đếm chữ số hoặc Số đối xứng khi input N = 0: xử lý trước hoặc dùng do-while để không trả kết quả sai 0 chữ số.',
            'Đề kiểm tra "chữ số d là ước của N": bắt buộc kiểm tra if(d!=0 && N%d==0) để tránh lỗi chia cho 0 khi N chứa chữ số 0!',
          ],
        },
      },
    ],
    examples: [
      {
        id: 'ex-ch4-switch',
        title: 'Thử chạy switch(x) không break & tách chữ số N%10',
        goal: 'Tự thay input x=2, x=3, n=732 hoặc n=12321 để tận mắt thấy kết quả.',
        defaultInput: '3 732',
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
    int rev=0,tong=0,t=n;
    while(t>0){
        int d=t%10;
        tong+=d;
        rev=rev*10+d;
        t/=10;
    }
    cout<<"switch="<<y<<" tong="<<tong<<" rev="<<rev<<" dx="<<(n>=0&&rev==n);
    return 0;
}`,
        lines: [
          { code: 'int x,n; cin>>x>>n;', why: 'Đọc x (chạy switch) và n (chạy tách chữ số).' },
          { code: 'case 1: case 3: y+=y*x;', why: 'x=3, y=3 → y=12. Thiếu break nên trôi tiếp xuống case 4!' },
          { code: 'case 4: y++;', why: 'Tăng y lên 13. Vẫn thiếu break nên trôi tiếp xuống case 5!' },
          { code: 'case 5: y=x+10; break;', why: 'Gán y = 3+10 = 13 rồi gặp break thoát switch.' },
          { code: 'int d=t%10; tong+=d; rev=rev*10+d; t/=10;', why: 'Công thức chuẩn lấy chữ số cuối d, cộng tổng, dựng số đảo và cắt chữ số cuối.' },
          { code: 'cout<<...<<(n>=0&&rev==n);', why: 'Số âm không thể đối xứng nên luôn chặn n>=0 trước.' },
        ],
        examNote: 'Khi trace switch-case trên giấy, cứ vẽ mũi tên chạy xuống từng dòng cho tới khi đụng chữ break; mới dừng.',
      },
    ],
  },
  {
    id: 'ch5',
    chapterNumber: 'Chương 5',
    title: 'Hàm, Tham trị / Tham chiếu & Đệ quy',
    uitCourseRef: 'IT001.R18: Chuong5.1 Ham, Chuong5.2 HamDeQuy',
    examWeight: '20% điểm thi (Trace tham chiếu aliasing, viết hàm đệ quy & GCD)',
    summary:
      'Phân biệt tham trị vs tham chiếu (&) vs tham chiếu hằng (const &), hiểu cơ chế STACK khi gọi đệ quy theo slide Chương 5.2, và làm chủ thuật toán Euclid không dùng %.',
    slideSnapshots: [
      {
        src: '/slides/ch5_recursion_types.webp',
        caption: '4 loại đệ quy: Tuyến tính, Nhị phân, Phi tuyến, Hỗ tương',
        sourceFile: 'Chuong5.2 HamDeQuy.pdf · trang 13',
      },
      {
        src: '/slides/ch5_recursion_stack.webp',
        caption: 'Cơ chế gọi hàm và ngăn xếp STACK trong đệ quy',
        sourceFile: 'Chuong5.2 HamDeQuy.pdf · trang 22',
      },
    ],
    concepts: [
      {
        id: 'c5-ref',
        heading: '1. Tham trị (int a), Tham chiếu (int &a) & Bẫy Aliasing',
        plainExplanation:
          'Truyền tham trị giống như photo tờ giấy: sửa bản photo không làm bản gốc thay đổi. Truyền tham chiếu (`&`) là đặt thêm một biệt danh cho cùng đúng biến gốc trong RAM.',
        summaryTable: {
          title: 'Phân biệt Tham trị & Tham chiếu (Slide Chương 5.1)',
          headers: ['Tiêu chí', 'Tham trị `int x`', 'Tham chiếu `int &x`'],
          rows: [
            ['Ô nhớ RAM', 'Tạo bản sao mới tách biệt', 'Dùng chung đúng ô nhớ biến gốc'],
            ['Thay đổi biến ngoài `main`?', 'Không', 'Có (bắt buộc cho `Nhap`, `HoanVi`, `RutGon`)'],
            ['Truyền hằng / biểu thức `f(5)`', 'Được phép', 'Lỗi biên dịch! Chỉ truyền biến'],
            ['Rủi ro phòng thi', 'Quên `&` khiến `main` giữ giá trị cũ', 'Bẫy aliasing khi gọi `f(a, a)`'],
          ],
        },
        keyPoints: [
          'Hàm Nhap, HoanVi, RutGon muốn giữ thay đổi ra ngoài main BẮT BUỘC phải dùng tham chiếu (&).',
          'Không được truyền hằng số (vd: 5) hoặc biểu thức (vd: a+b) vào tham số int &x.',
          'Không bao giờ trả về tham chiếu/địa chỉ của biến cục bộ bên trong hàm (biến cục bộ bị hủy ngay khi thoát hàm).',
          'Hàm void muốn dừng sớm dùng return; (không ghi số sau return).',
        ],
        deepDive: {
          title: 'Trace bẫy Aliasing f(a, a) (Đề CK 22–23 Câu 6)',
          stepByStepTrace: [
            { step: 'int a=1, b=2;', state: 'main.a=1, main.b=2', note: 'Hai biến gốc nằm trong main.' },
            { step: 'Gọi c = f(a, a);', state: 'f.a ≡ main.a, f.b ≡ main.a', note: 'Cả hai tham số &a và &b đều trỏ về CÙNG biến main.a!' },
            { step: 'a = 3;', state: 'main.a=3, main.b=2', note: 'Sửa f.a làm main.a thành 3.' },
            { step: 'b = 4;', state: 'main.a=4, main.b=2', note: 'f.b cũng là main.a nên ghi đè main.a từ 3 lên 4!' },
            { step: 'return a + b;', state: '4 + 4 = 8', note: 'Đọc lại f.a (4) + f.b (4) → trả về 8 (KHÔNG phải 3+4=7!).' },
            { step: 'cout<<a<<b<<c;', state: 'In: 428', note: 'main.a=4, main.b=2 (chưa hề đụng tới), c=8.' },
          ],
          whyThisWorks:
            'Tham chiếu không tạo ô nhớ mới mà trỏ thẳng vào ô nhớ của đối số. Khi cùng 1 biến được truyền cho 2 tham số &, mọi thay đổi trên tham số này lập tức hiện trên tham số kia.',
          recognizePattern: [
            'Gặp lời gọi hàm có 2 đối số trùng tên (như f(a, a)) hoặc truyền x vào hàm có cả tham số & và biến thường → ghi rõ mũi tên "bí danh trỏ tới biến nào" trước khi tính.',
          ],
        },
      },
      {
        id: 'c5-rec',
        heading: '2. Đệ quy, STACK & Tìm UCLN (Euclid không dùng %)',
        plainExplanation:
          'Mỗi lời gọi đệ quy đẩy một "tầng trạng thái" mới vào ngăn xếp STACK cho tới khi chạm điều kiện dừng (base case), rồi mới tính ngược trả kết quả lên từng tầng. Nếu thiếu điều kiện dừng hoặc gọi không hội tụ sẽ gây Stack Overflow!',
        keyPoints: [
          'Cấu trúc chuẩn 2 phần: (1) Điều kiện dừng đặt ở đầu hàm; (2) Bước gọi lại chính nó với input nhỏ dần.',
          'Khi Wecode cấm for/while/do và cấm %, chuyển vòng lặp sang đệ quy (truyền thêm biến chỉ số i làm tham số nếu duyệt mảng/chuỗi).',
          'Khi chia phân số trong đệ quy (vd: 1 + 1/2 + ... + 1/n), luôn viết 1.0/n.',
        ],
        trapWarning:
          'Trong Euclid phép trừ: nếu quên chuẩn hóa dấu âm (if(a<0)a=-a;) hoặc quên chặn số 0 trước khi trừ, hàm sẽ chạy mãi không dừng → Stack Overflow!',
        deepDive: {
          title: 'Trace từng tầng gọi đệ quy Euclid trừ timUoc(18, 12) không dùng %',
          stepByStepTrace: [
            { step: 'timUoc(18, 12)', state: '18 > 12 → gọi (18-12, 12)', note: 'Hai số khác nhau và dương, trừ số lớn cho số nhỏ.' },
            { step: 'timUoc(6, 12)', state: '12 > 6 → gọi (6, 12-6)', note: 'Tiếp tục thu nhỏ cặp số.' },
            { step: 'timUoc(6, 6)', state: 'a == b → return 6', note: 'Chạm điều kiện dừng! Giá trị 6 được trả ngược về tầng trên.' },
            { step: 'Rút gọn STACK', state: 'Kết quả cuối = 6', note: 'Nếu input là (-18, 0): chuẩn hóa → (18, 0) → chạm b==0 trả về 18 ngay.' },
          ],
          whyThisWorks:
            'Tính chất toán học Euclid: mọi ước chung của (a, b) cũng là ước chung của (a-b, b). Cứ lấy số lớn trừ số nhỏ thì chắc chắn hai số hội tụ về bằng nhau tại đúng UCLN.',
          recognizePattern: [
            'Wecode cấm %, gcd, ucln → dùng Euclid phép trừ (kiểm tra âm → kiểm tra 0 → kiểm tra bằng nhau → trừ).',
            'Wecode cấm thêm for, while, do → viết bằng đệ quy như mẫu bên dưới.',
          ],
        },
      },
    ],
    examples: [
      {
        id: 'ex-ch5-gcd',
        title: 'UCLN đệ quy không dùng %, for, while (chuẩn wecode-cpp-style-guide)',
        goal: 'Giải trọn bài UCLN kể cả khi đề cấm vòng lặp, %, abs, gcd, ucln.',
        defaultInput: '-18 12',
        code: `#include <iostream>
using namespace std;
int timUoc(int a,int b){
    if(a<0)a=-a;
    if(b<0)b=-b;
    if(a==0)return b;
    if(b==0)return a;
    if(a==b)return a;
    if(a>b)return timUoc(a-b,b);
    return timUoc(a,b-a);
}
int main(){
    int a,b;
    cin>>a>>b;
    cout<<timUoc(a,b);
    return 0;
}`,
        lines: [
          { code: 'int timUoc(int a,int b){', why: 'Đặt tên hàm tránh từ cấm như gcd hoặc ucln.' },
          { code: 'if(a<0)a=-a; if(b<0)b=-b;', why: 'Chuẩn hóa dấu âm thủ công, không cần gọi abs().' },
          { code: 'if(a==0)return b; if(b==0)return a;', why: 'Chặn biên số 0 trước khi trừ để tránh đệ quy vô tận.' },
          { code: 'if(a==b)return a;', why: 'Điều kiện dừng: hai số bằng nhau chính là UCLN.' },
          { code: 'if(a>b)return timUoc(a-b,b);', why: 'Thu nhỏ bài toán bằng phép trừ khi a lớn hơn b.' },
          { code: 'return timUoc(a,b-a);', why: 'Nhánh còn lại khi b lớn hơn a.' },
        ],
        examNote: 'Nếu đề không cấm vòng lặp mà 2 số chênh nhau lớn (vd: 1 và 10^9), ưu tiên while(a!=b) để tránh tràn stack.',
      },
    ],
  },
  {
    id: 'ch6',
    chapterNumber: 'Chương 6',
    title: 'Mảng 1 chiều, Mảng 2 chiều & Chuỗi (char[] / string)',
    uitCourseRef: 'IT001.R18: Chuong6.1, Chuong6.2, Chuong6.3',
    examWeight: '25–30% điểm thi (Chắc chắn có trong Trace code, Điền khuyết & Wecode)',
    summary:
      'Trọng tâm ăn điểm lớn nhất: thao tác mảng 1D/2D (đường chéo chính/phụ), phân biệt C-string kết thúc bằng \'\\0\' với mảng ký tự thường, và xử lý dọn buffer khi trộn cin>> với getline.',
    slideSnapshots: [
      {
        src: '/slides/ch6_matrix_regions.webp',
        caption: 'Phân vùng ma trận vuông: chéo chính, trên/dưới chéo chính & chéo phụ',
        sourceFile: 'Chuong6.2 Mang 2 chieu.pdf · trang 26',
      },
    ],
    concepts: [
      {
        id: 'c6-arr',
        heading: '1. Mảng 1D & Ma trận 2D (Phân vùng chỉ số)',
        plainExplanation:
          'Mảng n phần tử lưu liên tiếp trong RAM với chỉ số từ 0 đến n-1. Tên mảng là địa chỉ phần tử đầu tiên (&a[0]), nên truyền mảng vào hàm KHÔNG cần dấu & — sửa a[i] trong hàm là mảng ngoài main đổi theo ngay.',
        keyPoints: [
          'Không được gán trực tiếp mảng này cho mảng khác (b = a là SAI); phải gán từng phần tử qua vòng lặp.',
          'Truyền mảng 2D vào hàm BẮT BUỘC ghi rõ số cột tối đa: void f(int a[][100], int r, int c).',
          'Trong ma trận vuông n×n: chéo chính (i == j), trên chéo chính (i < j), dưới chéo chính (i > j), chéo phụ (i + j == n - 1).',
          'Khai báo mảng lớn (>10^5 phần tử) nên đặt toàn cục để tránh tràn vùng nhớ Stack.',
        ],
        deepDive: {
          title: 'Trace tính tổng ma trận 2D có điều kiện i != j (Đề CK 23–24 Câu 11)',
          stepByStepTrace: [
            { step: 'Vòng ngoài i = 0..2', state: 'Xét 3 dòng đầu', note: 'Chỉ số i chạy 0, 1, 2 (dừng trước 3).' },
            { step: 'Vòng trong j = 2..4', state: 'Xét 3 cột cuối', note: 'Chỉ số j chạy 2, 3, 4.' },
            { step: 'i=0: j=2,3,4', state: '3 + 2 + 1 = 6', note: 'Cả 3 cặp đều có i!=j nên cộng hết.' },
            { step: 'i=1: j=2,3,4', state: '2 + 0 + 5 = 7', note: 'Tổng tạm = 6 + 7 = 13.' },
            { step: 'i=2: j=2,3,4', state: 'Bỏ a[2][2], cộng 1 + 4 = 5', note: 'Vì i==j (2==2) bị loại bởi if(i!=j)! Tổng cuối = 13 + 5 = 18.' },
          ],
          whyThisWorks:
            'Kẻ bảng nhỏ ghi chỉ số i (dòng) ở mép trái và j (cột) ở mép trên giúp tránh đọc nhầm vị trí phần tử — chỉ mất 20 giây nhưng giữ trọn 0.5–1.0 điểm.',
          recognizePattern: [
            'Đề kiểm tra ma trận tam giác/Frobenius/đối xứng → đổi điều kiện đề thành quan hệ giữa i và j (i==j, i<j, i>j, i+j==n-1).',
            'Hàm duyệt cặp kế nhau (a[i], a[i+1]) như KiemTra tăng dần → vòng lặp phải dừng ở i < n - 1 để không đọc lố a[n].',
          ],
        },
      },
      {
        id: 'c6-str',
        heading: '2. Chuỗi char[] (C-string) vs string & Xử lý buffer nhập liệu',
        plainExplanation:
          'Chuỗi kiểu C là mảng `char` kết thúc bằng ký tự đặc biệt `\'\\0\'` (null terminator). Mọi hàm chuẩn như `cout<<s`, `strlen` chỉ dừng khi gặp `\'\\0\'`. Nếu trộn `cin>>` (đọc số) với `getline()` (đọc cả dòng), dấu Enter thừa còn kẹt trong buffer sẽ làm `getline` đọc chuỗi rỗng!',
        summaryTable: {
          title: 'So sánh chuỗi C-string `char[]` vs `std::string` (Slide Chương 6.3)',
          headers: ['Đặc điểm', 'C-string `char s[]`', '`std::string`'],
          rows: [
            ['Thư viện', 'Không cần (hoặc `<cstring>`)', 'Cần `#include <string>`'],
            ['Ký tự kết thúc', "Bắt buộc `'\\0'` cuối chuỗi", 'Tự quản lý độ dài (`s.length()`)'],
            ['Gán chuỗi mới', 'Không được `s="hi"` (dùng vòng lặp / `strcpy`)', 'Gán trực tiếp `s="hi"`'],
            ['Nhập cả dòng có dấu cách', '`cin.getline(s, max)`', '`getline(cin>>ws, s)`'],
          ],
        },
        keyPoints: [
          'char s1[] = {\'C\',\'h\',\'a\',\'t\'}; có 4 byte (KHÔNG có \'\\0\'). Còn char *s2 = "Chat"; có 5 byte (tự thêm \'\\0\')!',
          'Không được gán char s[10]; s = "hello"; — chỉ được khởi tạo lúc khai báo, sau đó dùng vòng lặp hoặc strcpy.',
          'Duyệt chuỗi không dùng strlen: while(s[i]!=\'\\0\'){ ... i++; }.',
          'Dọn buffer khi trộn cin>> và getline: thêm cin.ignore(); hoặc getline(cin>>ws, s);.',
        ],
        trapWarning:
          'Trên Wecode, fgets có thể dính cả \'\\r\' lẫn \'\\n\' cuối dòng; nhớ cắt bỏ trước khi đếm hoặc so sánh chuỗi!',
        deepDive: {
          title: 'Mô phỏng bộ đệm (Input Buffer) khi chạy cin>>n rồi getline(cin, s)',
          stepByStepTrace: [
            { step: 'User gõ "3" + Enter', state: 'Buffer: [\'3\', \'\\n\']', note: 'Mọi phím gõ vào đều xếp hàng trong bộ đệm stdin.' },
            { step: 'cin >> n;', state: 'n = 3 | Buffer còn: [\'\\n\']', note: 'cin>> chỉ lấy số 3, BỎ LẠI ký tự xuống dòng \'\\n\'!' },
            { step: 'Nếu gọi getline ngay', state: 's = "" (RỖNG!)', note: 'getline thấy ngay \'\\n\' ở đầu buffer nên tưởng đã hết dòng và dừng luôn.' },
            { step: 'Nếu thêm cin.ignore();', state: 'Buffer còn: [] (sạch)', note: 'Vứt đúng ký tự \'\\n\' thừa đi, sau đó getline đọc trọn vẹn dòng họ tên tiếp theo.' },
          ],
          whyThisWorks:
            'cin>> và getline() có quy tắc dừng khác nhau: cin>> dừng ở khoảng trắng và giữ lại \'\\n\', còn getline() đọc mọi thứ cho tới \'\\n\' và vứt \'\\n\' đó đi.',
          recognizePattern: [
            'Mọi bài Wecode có "Dòng 1: số nguyên n. n dòng tiếp theo: Họ tên có dấu cách..." (vd: bài Sinh viên trẻ nhất #3024) đều phải dọn buffer bằng cin.ignore() hoặc cin>>ws.',
            'Đề cấm strlen/strcpy/strcat/strcmp → viết vòng lặp duyệt tới s[i]==\'\\0\' và tự nối/chép từng ký tự.',
          ],
        },
      },
    ],
    examples: [
      {
        id: 'ex-ch6-upper',
        title: 'Đếm ký tự in hoa không dùng strlen (Câu 10 Đề CK 23–24)',
        goal: 'Duyệt chuỗi C-string chuẩn dừng tại \'\\0\' không cần thư viện <cstring>.',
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
          { code: "while(s[i]!='\\0'){", why: "Dừng đúng ký tự null terminator '\\0' ở cuối C-string." },
          { code: "if(s[i]>='A'&&s[i]<='Z')dem++;", why: 'Kiểm tra mã ASCII nằm trong khoảng chữ in hoa.' },
          { code: 'i++;', why: 'Tăng chỉ số để sang ký tự tiếp theo (quên là lặp vô tận).' },
          { code: 'cin.getline(str,100);', why: 'Đọc cả dòng có dấu cách vào mảng str.' },
        ],
        examNote: 'Nếu trước cin.getline() có cin>>n; thì nhớ thêm cin.ignore(); ở giữa.',
      },
    ],
  },
  {
    id: 'ch7',
    chapterNumber: 'Chương 7',
    title: 'Kiểu Cấu trúc (struct) & Bài toán Phân số / Đa giác',
    uitCourseRef: 'IT001.R18: Chuong7 CauTruc & HW#05',
    examWeight: '15–20% điểm thi (Điền khuyết struct + Cốt lõi HW#05)',
    summary:
      'Gom nhiều thuộc tính khác kiểu thành một kiểu dữ liệu mới (PhanSo, Diem, SinhVien, DaGiac), phân biệt dấu chấm (.) vs mũi tên (->), và quy trình chuẩn hóa phân số không rớt test case.',
    slideSnapshots: [
      {
        src: '/slides/ch7_struct_layout.webp',
        caption: 'Cách bố trí struct và so sánh với union trong bộ nhớ (padding)',
        sourceFile: 'Chuong7 CauTruc.pdf · trang 33',
      },
    ],
    concepts: [
      {
        id: 'c7-struct',
        heading: '1. Khai báo struct, Phép gán & Toán tử (.) vs (->)',
        plainExplanation:
          'struct giống như một mẫu phiếu thông tin: mỗi biến struct là một tờ phiếu hoàn chỉnh. Khác với mảng, hai biến struct cùng kiểu có thể gán thẳng cho nhau bằng B = A;.',
        keyPoints: [
          'Bắt buộc có dấu chấm phẩy ; ở cuối khối struct { ... }; (quên dấu ; sẽ báo lỗi dịch dài hàng loạt).',
          'Biến struct thường dùng dấu chấm: p.x = 9;. Con trỏ struct dùng p->y = 7; (tương đương (*p).y = 7;).',
          'Truyền struct vào hàm Nhap / RutGon: bắt buộc dùng tham chiếu void Nhap(PhanSo &a).',
          'Chú ý cấu trúc phức hợp & tự trỏ trong slide Ch.7: struct DAGIAC { int n; DIEM *p; };.',
        ],
      },
      {
        id: 'c7-frac',
        heading: '2. Quy trình 5 bước chuẩn hóa Phân số trên Wecode',
        plainExplanation:
          'Bài phân số (HW#05) rất dễ ăn điểm nếu làm đúng đủ 5 bước biên — bỏ sót 1 bước âm hoặc 0 là rớt ngay test case ẩn.',
        keyPoints: [
          'Bước 1: Kiểm tra p.mau == 0 trước khi làm mọi thứ (xuất thông báo lỗi rồi return;).',
          'Bước 2: Nếu p.mau < 0, đổi dấu CẢ tử và mẫu (p.tu=-p.tu; p.mau=-p.mau;).',
          'Bước 3: Nếu p.tu == 0, xuất 0 (hoặc gán p.mau=1 tùy đề) rồi return;.',
          'Bước 4: Tính g = timUoc(p.tu, p.mau) (dùng Euclid trừ nếu cấm %) rồi chia p.tu/=g; p.mau/=g;.',
          'Bước 5: Khi xuất, nếu p.mau==1 chỉ in p.tu; ngược lại in p.tu<<"/"<<p.mau.',
        ],
        deepDive: {
          title: 'Trace đủ 4 test biên của bài Rút gọn phân số (Wecode #1824)',
          stepByStepTrace: [
            { step: 'Input: 9 -2', state: 'mau<0 → -9/2 → g=1', note: 'Đưa dấu âm lên tử, in ra -9/2 (không in 9/-2).' },
            { step: 'Input: -1 -2', state: 'mau<0 → 1/2 → g=1', note: 'Hai dấu âm triệt tiêu, in ra 1/2.' },
            { step: 'Input: 0 -2', state: 'mau<0 → 0/2 → tu==0', note: 'Chặn tử bằng 0 sớm → in ra 0 (không in 0/-1 hay 0/1).' },
            { step: 'Input: 8 2', state: 'g=2 → 4/1 → mau==1', note: 'Mẫu bằng 1 thì chỉ in số nguyên 4.' },
            { step: 'Input: 7 0', state: 'mau==0 → early return', note: 'In "Khong thoa yeu cau bai toan", không bao giờ chia cho 0.' },
          ],
          whyThisWorks:
            'Xử lý theo đúng thứ tự "mẫu 0 → dấu âm → tử 0 → chia UCLN → mẫu 1" giúp các nhánh sau luôn nhận dữ liệu sạch (mẫu dương, tử khác 0) nên không bao giờ phát sinh chia 0 hay sai dấu.',
          recognizePattern: [
            'Mọi bài Cộng/Trừ/Nhân/Chia phân số trên Wecode: gọi lại chính hàm rutGon/xuatPS ở trên. Riêng phép CHIA nhớ kiểm tra thêm p2.tu == 0 (chia cho phân số bằng 0)!',
          ],
        },
      },
    ],
    examples: [
      {
        id: 'ex-ch7-frac',
        title: 'Rút gọn phân số chuẩn Wecode #1824 (không dùng % / abs)',
        goal: 'Thử các input 9 -2, -1 -2, 0 -2, 7 0, 8 2.',
        defaultInput: '9 -2',
        code: `#include <iostream>
using namespace std;
struct PhanSo{
    int tu,mau;
};
int timUoc(int a,int b){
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
void xuatPS(PhanSo p){
    if(p.mau==0){cout<<"Khong thoa yeu cau bai toan";return;}
    if(p.mau<0){p.tu=-p.tu;p.mau=-p.mau;}
    if(p.tu==0){cout<<0;return;}
    int g=timUoc(p.tu,p.mau);
    p.tu/=g;p.mau/=g;
    if(p.mau==1)cout<<p.tu;
    else cout<<p.tu<<"/"<<p.mau;
}
int main(){
    PhanSo p;
    cin>>p.tu>>p.mau;
    xuatPS(p);
    return 0;
}`,
        lines: [
          { code: 'struct PhanSo{ int tu,mau; };', why: 'Nhớ dấu ; sau đóng ngoặc nhọn struct.' },
          { code: 'if(p.mau==0){...;return;}', why: 'Dừng sớm hàm void để không bao giờ chia 0.' },
          { code: 'if(p.mau<0){p.tu=-p.tu;p.mau=-p.mau;}', why: 'Đưa dấu trừ lên tử.' },
          { code: 'if(p.tu==0){cout<<0;return;}', why: 'Tử bằng 0 thì in 0 ngay.' },
          { code: 'if(p.mau==1)cout<<p.tu;', why: 'In số nguyên khi mẫu là 1.' },
        ],
        examNote: 'Với bài có template, luôn giữ đúng tên struct và tên trường (tu/mau hay tuso/mauso) của đề.',
      },
    ],
  },
  {
    id: 'ch8',
    chapterNumber: 'Chương 8',
    title: 'Con trỏ & Cấp phát động (new / delete[])',
    uitCourseRef: 'IT001.R18: Chuong8.1, Chuong8.2 & Quiz#08',
    examWeight: '20–25% điểm thi (Chắc chắn ra Trace địa chỉ, Tìm lỗi sai & Đa giác)',
    summary:
      'Phần quyết định điểm 8–10: nắm vững địa chỉ (&), giải tham chiếu (*), con trỏ hằng vs hằng con trỏ, số học p[-2] trên mảng, và cấp phát/giải phóng động new / delete[] trên vùng nhớ HEAP.',
    slideSnapshots: [
      {
        src: '/slides/ch8_pointer_array.webp',
        caption: 'Sơ đồ ô nhớ mảng 1 chiều & công thức arr[i] = *(arr + i)',
        sourceFile: 'Chuong8.1 ConTroCoBan.pdf · trang 51',
      },
      {
        src: '/slides/ch8_new_heap.webp',
        caption: 'Sơ đồ cấp phát động vùng nhớ HEAP với toán tử new',
        sourceFile: 'Chuong8.2 ConTroCapPhatDong.pdf · trang 14',
      },
    ],
    concepts: [
      {
        id: 'c8-ptr',
        heading: '1. Bản chất con trỏ (&, *), const & Các lỗi cấm biên dịch',
        plainExplanation:
          'Con trỏ là một biến đặc biệt chuyên lưu SỐ NHÀ (địa chỉ ô nhớ) của biến khác. Toán tử *p nghĩa là "đến số nhà p đang giữ và mở cửa lấy giá trị bên trong".',
        keyPoints: [
          'int *p = &x; → p giữ địa chỉ của x. Ghi *p = 20 làm giá trị của x cũng thành 20.',
          'Phải khớp kiểu: float *pb = &bienInt; là LỖI BIÊN DỊCH! (Trừ con trỏ void*, nhưng void* không *p trực tiếp được).',
          'Tên mảng d là HẰNG con trỏ → *(d+2)=10 hợp lệ, nhưng d++ hoặc d=&x là LỖI BIÊN DỊCH.',
          'Không lấy được địa chỉ biểu thức tạm &(b+2) và không gán được hằng địa chỉ &a = 0x6efe1c.',
          'const int *p: không sửa giá trị *p nhưng đổi hướng p được. int *const p: không đổi hướng p nhưng sửa *p được.',
        ],
        deepDive: {
          title: 'Trace bảng ô nhớ p[-2]=4 và p=new int(3) (Đề CK 23–24 Câu 14)',
          stepByStepTrace: [
            { step: 'int a[5]={1,2,3,4,5};', state: 'a = [1, 2, 3, 4, 5]', note: 'Giả sử a ở địa chỉ 0x10..0x20 (mỗi int 4 byte).' },
            { step: 'int *p = a;', state: 'p → a[0] (0x10)', note: 'p đang giữ địa chỉ đầu mảng.' },
            { step: 'p = &a[2];', state: 'p → a[2] (0x18)', note: 'Dời con trỏ p sang trỏ phần tử thứ 2 (giá trị 3).' },
            { step: 'p[-2] = 4;', state: 'a = [4, 2, 3, 4, 5]', note: 'p[-2] ≡ *(p - 2) → lùi 2 ô từ a[2] về đúng a[0] rồi sửa thành 4!' },
            { step: 'p += 2; *p = 7;', state: 'p → a[4] | a = [4,2,3,4,7]', note: 'Tiến 2 ô từ a[2] tới a[4] rồi ghi 7 vào a[4].' },
            { step: 'p = new int(3);', state: 'p → ô Heap mới (3) | a KHÔNG ĐỔI', note: 'new int(3) xin ô nhớ MỚI trên Heap; p rời khỏi mảng a, mảng a vẫn là [4,2,3,4,7]!' },
          ],
          whyThisWorks:
            'Gán p = ... là đổi MŨI TÊN (con trỏ đi nơi khác). Chỉ khi có dấu * ở bên trái (*p = ...) hoặc p[k] = ... thì mới sửa GIÁ TRỊ của ô nhớ mà mũi tên đang chỉ vào.',
          recognizePattern: [
            'Mọi câu trace con trỏ: tách rõ 2 câu hỏi "lệnh này đổi mũi tên p hay đổi giá trị ô nhớ *p?" trước khi cập nhật bảng.',
            'Gặp p[k] với k âm (như p[-2]): cứ viết lại thành *(p + k) rồi đếm lùi ô từ vị trí p hiện tại.',
          ],
        },
      },
      {
        id: 'c8-dyn',
        heading: '2. Cấp phát động new / delete[] & Mảng động 2D / struct',
        plainExplanation:
          'Mảng tĩnh cố định kích thước lúc biên dịch. Cấp phát động giúp xin đúng `n` ô nhớ trên Heap khi chương trình đang chạy (rất hay ra trong câu điền khuyết cuối đề như `struct DAGIAC`).',
        summaryTable: {
          title: 'Cấp phát & Giải phóng bộ nhớ động (Slide Chương 8.2)',
          headers: ['Đối tượng', 'Lệnh cấp phát (Heap)', 'Lệnh giải phóng', 'Lưu ý'],
          rows: [
            ['1 biến đơn', '`int *p = new int(3);`', '`delete p;`', 'Không thêm `[]`'],
            ['Mảng động 1D', '`DIEM *p = new DIEM[n];`', '`delete[] p;`', 'Bắt buộc có `[]`'],
            ['Mảng động 2D', '`new int*[r]` rồi từng `new int[c]`', 'Xóa từng `delete[] p[i]` rồi `delete[] p`', 'Giải phóng theo thứ tự ngược lại'],
            ['Vùng nhớ Stack vs Heap', 'Tự thu hồi khi thoát hàm', 'Phải tự `delete` kẻo rò rỉ (memory leak)', 'Gán `p=nullptr;` sau khi xóa'],
          ],
        },
        keyPoints: [
          '1 biến: int *p = new int(3); → giải phóng: delete p;.',
          'Mảng 1D: DIEM *p = new DIEM[n]; → giải phóng: delete[] p; (nhớ cặp []).',
          'Mảng 2D: int **p = new int*[r]; lặp p[i] = new int[c]; → xóa ngược: xóa từng p[i] bằng delete[] p[i]; rồi delete[] p;.',
          'Hàm muốn cấp phát động cho con trỏ bên ngoài phải truyền tham chiếu con trỏ: void Nhap(int *&p, int &n) hoặc return con trỏ mới.',
        ],
      },
    ],
    examples: [
      {
        id: 'ex-ch8-trace',
        title: 'Trace con trỏ lùi p[-2] & cấp phát động (Đề CK 23–24 Câu 14)',
        goal: 'Tự sửa vị trí p[-2] hoặc *p=7 để thấy sự khác biệt giữa đổi mũi tên p và đổi giá trị *p.',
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
          { code: 'p=&a[2];', why: 'Đổi mũi tên p trỏ tới phần tử a[2].' },
          { code: 'p[-2]=4;', why: 'Tương đương *(p-2)=4 → sửa a[0] thành 4.' },
          { code: 'p+=2; *p=7;', why: 'Đẩy p tới a[4] rồi sửa giá trị tại a[4] thành 7.' },
          { code: 'p=new int(3);', why: 'Chuyển p sang ô nhớ Heap mới chứa số 3; mảng a không hề thay đổi.' },
          { code: 'delete p;', why: 'Giải phóng ô nhớ vừa xin bằng new.' },
        ],
        examNote: 'Khi làm bài viết hàm nhập struct có con trỏ (như DAGIAC), nhớ gọi dg.p = new DIEM[dg.n]; trước vòng lặp nhập!',
      },
    ],
  },
];
