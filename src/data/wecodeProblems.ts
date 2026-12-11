import type { WecodeProblem } from '../types/curriculum';

export const wecodeProblems: WecodeProblem[] = [
  {
    id: 'p-gcd-no-mod',
    wecodeId: 'HW#02 · #87',
    title: 'Ước chung lớn nhất (Không dùng %, for, while)',
    source: 'Wecode HW#02 · Problem 4.06',
    chapterId: 'ch5',
    difficulty: 'Cơ bản',
    examYield: 'Rất cao',
    statement:
      'Nhập vào hai số nguyên dương M và N (< 2 triệu). Viết chương trình tìm ước số chung lớn nhất của M và N bằng thuật toán Euclid phép trừ và đệ quy (giả lập bài bị cấm vòng lặp và toán tử chia lấy dư).',
    inputFormat: 'Hai số nguyên M và N cách nhau bởi khoảng trắng.',
    outputFormat: 'Một số nguyên dương là ước chung lớn nhất của M và N.',
    bannedKeywords: ['for', 'while', 'do', '%', 'gcd', 'ucln'],
    starterCode: `#include <iostream>
using namespace std;

int timUocChung(int a,int b){
    // Viet code cua ban o day (chu y tu khoa cam)
    return 1;
}

int main(){
    int m,n;
    cin>>m>>n;
    cout<<timUocChung(m,n);
    return 0;
}`,
    testCases: [
      { id: 'tc1', label: 'Mẫu 1 (345, 117)', input: '345 117', expectedOutput: '3' },
      { id: 'tc2', label: 'Mẫu 2 (10, 15)', input: '10 15', expectedOutput: '5' },
      { id: 'tc3', label: 'Biên có số 0 / số âm', input: '-18 12', expectedOutput: '6' }
    ],
    hints: [
      'Chuẩn hóa dấu âm bằng if(a<0)a=-a; và if(b<0)b=-b; để tránh đệ quy vô tận.',
      'Kiểm tra trường hợp một trong hai số bằng 0 trước khi trừ: if(a==0)return b; if(b==0)return a;.',
      'Nếu a==b trả về a; nếu a>b gọi đệ quy (a-b, b); ngược lại gọi (a, b-a).'
    ],
    solutionCode: `#include <iostream>
using namespace std;
int timUocChung(int a,int b){
    if(a<0)a=-a;
    if(b<0)b=-b;
    if(a==0)return b;
    if(b==0)return a;
    if(a==b)return a;
    if(a>b)return timUocChung(a-b,b);
    return timUocChung(a,b-a);
}
int main(){
    int m,n;
    cin>>m>>n;
    cout<<timUocChung(m,n);
    return 0;
}`,
    annotatedLines: [
      { code: 'int timUocChung(int a,int b){', why: 'Đặt tên hàm không chứa từ cấm như gcd hay ucln.' },
      { code: 'if(a<0)a=-a; if(b<0)b=-b;', why: 'Đưa về số không âm thủ công, không phụ thuộc thư viện cmath.' },
      { code: 'if(a==0)return b; if(b==0)return a;', why: 'Chặn trường hợp 0 trước khi trừ để tránh lặp đệ quy vô tận.' },
      { code: 'if(a==b)return a;', why: 'Điều kiện dừng của Euclid phép trừ: hai số bằng nhau chính là đáp án.' },
      { code: 'if(a>b)return timUocChung(a-b,b);', why: 'Giảm số lớn hơn bằng hiệu hai số thay cho phép chia lấy dư.' },
      { code: 'return timUocChung(a,b-a);', why: 'Nhánh còn lại khi b lớn hơn a.' }
    ],
    commonTraps: [
      'Gõ từ khóa bị cấm như "for", "while", "%", "gcd" vào trong dòng // comment cũng bị Wecode chấm lỗi!',
      'Viết nhầm if(a=b) thay vì if(a==b).'
    ]
  },
  {
    id: 'p-palindrome-num',
    wecodeId: 'HW#02 · #779',
    title: 'Kiểm tra số đối xứng (Palindrome)',
    source: 'Wecode HW#02 · Problem 779',
    chapterId: 'ch4',
    difficulty: 'Cơ bản',
    examYield: 'Cao',
    statement:
      'Viết chương trình kiểm tra số đối xứng. Số đối xứng là số tự nhiên khi đảo ngược các chữ số vẫn không đổi (ví dụ 16461). Lưu ý xử lý số 0 và số âm.',
    inputFormat: 'Một số nguyên n.',
    outputFormat: 'Xuất true nếu là số đối xứng, ngược lại xuất false.',
    bannedKeywords: [],
    starterCode: `#include <iostream>
using namespace std;

int main(){
    long long n;
    cin>>n;
    // Viet code kiem tra so doi xung
    return 0;
}`,
    testCases: [
      { id: 'tc1', label: 'Số 0', input: '0', expectedOutput: 'true' },
      { id: 'tc2', label: '123321', input: '123321', expectedOutput: 'true' },
      { id: 'tc3', label: '45545', input: '45545', expectedOutput: 'false' },
      { id: 'tc4', label: 'Số âm -65', input: '-65', expectedOutput: 'false' }
    ],
    hints: [
      'Số âm không phải số tự nhiên nên nếu n<0 thì xuất false ngay.',
      'Lưu bản sao t=n, dựng số đảo rev = rev*10 + t%10 rồi chia t/=10.',
      'Dùng long long cho n và rev để tránh tràn số khi đảo số 10 chữ số.'
    ],
    solutionCode: `#include <iostream>
using namespace std;
int main(){
    long long n;
    cin>>n;
    if(n<0){cout<<"false";return 0;}
    long long t=n,rev=0;
    while(t>0){
        rev=rev*10+t%10;
        t/=10;
    }
    if(rev==n)cout<<"true";
    else cout<<"false";
    return 0;
}`,
    annotatedLines: [
      { code: 'long long n;', why: 'Dùng long long để khi đảo số lớn không bị tràn kiểu int.' },
      { code: 'if(n<0){cout<<"false";return 0;}', why: 'Số âm không thể đối xứng, dừng sớm bằng early return.' },
      { code: 'long long t=n,rev=0;', why: 'Giữ lại giá trị gốc n để cuối vòng lặp còn đem so sánh với rev.' },
      { code: 'while(t>0){ rev=rev*10+t%10; t/=10; }', why: 'Tách từng chữ số cuối ghép vào rev; nếu n=0 vòng lặp không chạy và rev=0==n vẫn đúng.' },
      { code: 'if(rev==n)cout<<"true"; else cout<<"false";', why: 'In đúng chuỗi chữ thường true/false theo yêu cầu đề.' }
    ],
    commonTraps: [
      'Quên dùng biến phụ t mà làm trực tiếp trên n, đến cuối n bằng 0 nên so sánh luôn sai!',
      'Dùng cout<<(rev==n) sẽ in 1 hoặc 0 thay vì chữ "true"/"false" (trừ khi bật boolalpha).'
    ]
  },
  {
    id: 'p-fibonacci',
    wecodeId: 'HW#02 · #90',
    title: 'Số Fibonacci thứ x & kiểm tra biên [1,30]',
    source: 'Wecode HW#02 · Problem 4.09',
    chapterId: 'ch4',
    difficulty: 'Cơ bản',
    examYield: 'Cao',
    statement:
      'Nhập số nguyên x sao cho 1 <= x <= 30. Nếu x không thỏa điều kiện, in "So <x> khong nam trong khoang [1,30].". Ngược lại in ra số Fibonacci thứ x (F1=1, F2=1, F3=2, ...).',
    inputFormat: 'Một số nguyên x.',
    outputFormat: 'Thông báo lỗi đúng từng ký tự hoặc giá trị Fibonacci thứ x.',
    bannedKeywords: [],
    starterCode: `#include <iostream>
using namespace std;

int main(){
    int x;
    cin>>x;
    // Kiem tra khoang [1,30] va tinh Fibonacci
    return 0;
}`,
    testCases: [
      { id: 'tc1', label: 'Ngoài khoảng (-6)', input: '-6', expectedOutput: 'So -6 khong nam trong khoang [1,30].' },
      { id: 'tc2', label: 'x = 6', input: '6', expectedOutput: '8' },
      { id: 'tc3', label: 'x = 1', input: '1', expectedOutput: '1' }
    ],
    hints: [
      'Kiểm tra x<1||x>30 trước tiên; chú ý dấu chấm cuối câu thông báo.',
      'Với x=1 hoặc x=2 trả về 1; từ i=3 đến x dùng f=f1+f2 rồi cập nhật f1=f2; f2=f.'
    ],
    solutionCode: `#include <iostream>
using namespace std;
int fibo(int x){
    if(x<=2)return 1;
    int f1=1,f2=1,f=1;
    for(int i=3;i<=x;i++){
        f=f1+f2;
        f1=f2;
        f2=f;
    }
    return f;
}
int main(){
    int x;
    cin>>x;
    if(x<1||x>30){
        cout<<"So "<<x<<" khong nam trong khoang [1,30].";
        return 0;
    }
    cout<<fibo(x);
    return 0;
}`,
    annotatedLines: [
      { code: 'if(x<=2)return 1;', why: 'Quy ước bài toán: F1=1, F2=1.' },
      { code: 'for(int i=3;i<=x;i++){ f=f1+f2; f1=f2; f2=f; }', why: 'Tính cộng dồn O(x) nhanh hơn đệ quy thuần gấp nhiều lần.' },
      { code: 'if(x<1||x>30){ cout<<"So "<<x<<" khong nam trong khoang [1,30]."; return 0; }', why: 'Bắt buộc kiểm tra miền giá trị và in chính xác dấu chấm ở cuối.' }
    ],
    commonTraps: [
      'Thiếu dấu chấm "." cuối thông báo "So <x> khong nam trong khoang [1,30]." làm Wecode chấm Wrong Answer 100%.'
    ]
  },
  {
    id: 'p-arr-div2-not4',
    wecodeId: 'Đề CK 22-23 · Câu 10',
    title: 'Đếm phần tử chia hết cho 2 nhưng không chia hết cho 4',
    source: 'Đề Thi Cuối Kỳ 2022-2023 (Câu 10)',
    chapterId: 'ch6',
    difficulty: 'Cơ bản',
    examYield: 'Rất cao',
    statement:
      'Viết hàm đếm số lượng các phần tử có giá trị chia hết cho 2 nhưng không chia hết cho 4 trong mảng số nguyên a gồm n phần tử. Nhập n và n phần tử rồi in ra số lượng đếm được.',
    inputFormat: 'Dòng 1: số nguyên n (1 <= n <= 1000). Dòng 2: n số nguyên.',
    outputFormat: 'Một số nguyên là số lượng phần tử thỏa điều kiện.',
    bannedKeywords: [],
    starterCode: `#include <iostream>
using namespace std;

int demPhanTu(int a[],int n){
    // Viet ham dem o day
    return 0;
}

int main(){
    int n,a[1005];
    cin>>n;
    for(int i=0;i<n;i++)cin>>a[i];
    cout<<demPhanTu(a,n);
    return 0;
}`,
    testCases: [
      { id: 'tc1', label: 'Mảng hỗn hợp', input: '6\n2 4 6 8 -2 5', expectedOutput: '3' },
      { id: 'tc2', label: 'Không có phần tử nào', input: '4\n1 3 4 8', expectedOutput: '0' }
    ],
    hints: [
      'Điều kiện là a[i]%2==0 && a[i]%4!=0 (chú ý cả số âm như -2 thì -2%2==0 và -2%4==-2!=0 vẫn đúng!).',
      'Khởi tạo biến đếm dem=0 trước vòng lặp.'
    ],
    solutionCode: `#include <iostream>
using namespace std;
int demPhanTu(int a[],int n){
    int dem=0;
    for(int i=0;i<n;i++)
        if(a[i]%2==0&&a[i]%4!=0)dem++;
    return dem;
}
int main(){
    int n,a[1005];
    cin>>n;
    for(int i=0;i<n;i++)cin>>a[i];
    cout<<demPhanTu(a,n);
    return 0;
}`,
    annotatedLines: [
      { code: 'int demPhanTu(int a[],int n){', why: 'Truyền mảng a[] và kích thước n đúng chuẩn đề thi.' },
      { code: 'int dem=0;', why: 'Khởi tạo biến đếm bằng 0 để tránh mang giá trị rác.' },
      { code: 'if(a[i]%2==0&&a[i]%4!=0)dem++;', why: 'Kiểm tra đồng thời chia hết 2 và không chia hết 4 (hoạt động đúng cho cả số âm).' }
    ],
    commonTraps: [
      'Viết a[i]%2==0 && a[i]%4==2 sẽ SAI với số âm vì -2 % 4 trong C++ cho kết quả -2 chứ không phải 2!'
    ]
  },
  {
    id: 'p-arr-nondec',
    wecodeId: 'Đề CK 23-24 · Câu 9',
    title: 'Kiểm tra mảng không giảm (KiemTra)',
    source: 'Đề Thi Cuối Kỳ 2023-2024 (Câu 9) & HW#03',
    chapterId: 'ch6',
    difficulty: 'Cơ bản',
    examYield: 'Rất cao',
    statement:
      'Viết hàm bool KiemTra(int *a, int n) trả về true nếu mảng a gồm n phần tử được sắp không giảm (a[i] <= a[i+1] với mọi i), ngược lại trả về false. In kết quả 1 hoặc 0.',
    inputFormat: 'Dòng 1: n. Dòng 2: n số nguyên.',
    outputFormat: '1 nếu mảng không giảm, 0 nếu ngược lại.',
    bannedKeywords: [],
    starterCode: `#include <iostream>
using namespace std;

bool KiemTra(int *a,int n){
    // Hoan thanh ham KiemTra
    return true;
}

int main(){
    int n,a[100];
    cin>>n;
    for(int i=0;i<n;i++)cin>>a[i];
    cout<<KiemTra(a,n);
    return 0;
}`,
    testCases: [
      { id: 'tc1', label: '1 phần tử', input: '1\n3', expectedOutput: '1' },
      { id: 'tc2', label: '2 phần tử bằng nhau', input: '2\n3 3', expectedOutput: '1' },
      { id: 'tc3', label: '3 3 4 4 5', input: '5\n3 3 4 4 5', expectedOutput: '1' },
      { id: 'tc4', label: '3 3 4 4 5 5 1 1 6 6', input: '10\n3 3 4 4 5 5 1 1 6 6', expectedOutput: '0' }
    ],
    hints: [
      'Duyệt i từ 0 đến n-2 (tức i<n-1) để không bị truy cập lố a[n] ở cặp cuối cùng.',
      'Chỉ cần gặp một cặp a[i]>a[i+1] là return false ngay lập tức.'
    ],
    solutionCode: `#include <iostream>
using namespace std;
bool KiemTra(int *a,int n){
    for(int i=0;i<n-1;i++)
        if(a[i]>a[i+1])return false;
    return true;
}
int main(){
    int n,a[100];
    cin>>n;
    for(int i=0;i<n;i++)cin>>a[i];
    cout<<KiemTra(a,n);
    return 0;
}`,
    annotatedLines: [
      { code: 'for(int i=0;i<n-1;i++)', why: 'Dừng ở n-2 vì bên trong có so sánh với a[i+1]; khi n=1 vòng lặp không chạy và trả về true.' },
      { code: 'if(a[i]>a[i+1])return false;', why: 'Phát hiện nghịch thế là kết luận sai ngay, không đợi hết mảng.' },
      { code: 'return true;', why: 'Đi hết mảng không vi phạm cặp nào mới kết luận true.' }
    ],
    commonTraps: [
      'Trong vòng lặp mà viết if(a[i]<=a[i+1]) return true; else return false; sẽ chỉ kiểm tra cặp đầu tiên rồi thoát hàm luôn!'
    ]
  },
  {
    id: 'p-matrix-frobenius',
    wecodeId: 'HW#04 · #123',
    title: 'Kiểm tra ma trận Frobenius',
    source: 'Wecode HW#04 · Problem 7.08',
    chapterId: 'ch6',
    difficulty: 'Trung bình',
    examYield: 'Cao',
    statement:
      'Nhập ma trận vuông A (n×n). Kiểm tra A có phải ma trận Frobenius hay không: (1) Mọi phần tử trên đường chéo chính bằng 1; (2) Có tối đa 1 cột mà các phần tử dưới đường chéo chính khác 0; (3) Tất cả phần tử khác đều bằng 0.',
    inputFormat: '2 số nguyên r, c (r=c). r dòng tiếp theo là ma trận số thực.',
    outputFormat: '"Yes" nếu là ma trận Frobenius, ngược lại "No".',
    bannedKeywords: [],
    starterCode: `#include <iostream>
using namespace std;

int main(){
    int r,c;
    cin>>r>>c;
    // Doc ma tran va kiem tra 3 dieu kien Frobenius
    return 0;
}`,
    testCases: [
      {
        id: 'tc1',
        label: 'Frobenius 4x4 hợp lệ',
        input: '4 4\n1 0 0 0\n0 1 0 0\n0 5 1 0\n0 7 0 1',
        expectedOutput: 'Yes'
      },
      {
        id: 'tc2',
        label: 'Có 2 cột dưới chéo chính khác 0',
        input: '4 4\n1 0 0 0\n0 1 0 0\n0 5 1 0\n0 7 3 1',
        expectedOutput: 'No'
      }
    ],
    hints: [
      'Với từng vị trí (i, j): nếu i==j phải bằng 1; nếu i<j (trên chéo chính) phải bằng 0.',
      'Dưới chéo chính (i>j): đếm số cột j có ít nhất một phần tử a[i][j]!=0. Nếu số cột đó > 1 thì kết luận No.'
    ],
    solutionCode: `#include <iostream>
using namespace std;
double a[105][105];
int main(){
    int r,c;
    cin>>r>>c;
    if(r!=c){cout<<"No";return 0;}
    for(int i=0;i<r;i++)
        for(int j=0;j<c;j++)cin>>a[i][j];
    int colCount=0;
    for(int j=0;j<c;j++){
        bool hasNonZero=false;
        for(int i=0;i<r;i++){
            if(i==j&&a[i][j]!=1){cout<<"No";return 0;}
            if(i<j&&a[i][j]!=0){cout<<"No";return 0;}
            if(i>j&&a[i][j]!=0)hasNonZero=true;
        }
        if(hasNonZero)colCount++;
        if(colCount>1){cout<<"No";return 0;}
    }
    cout<<"Yes";
    return 0;
}`,
    annotatedLines: [
      { code: 'double a[105][105];', why: 'Đề cho phần tử là số thực nên dùng double và khai báo toàn cục để tránh tràn stack.' },
      { code: 'for(int j=0;j<c;j++){ bool hasNonZero=false;', why: 'Duyệt theo từng cột j để dễ đếm có bao nhiêu cột chứa phần tử khác 0 dưới đường chéo chính.' },
      { code: 'if(i==j&&a[i][j]!=1)', why: 'Kiểm tra đường chéo chính phải bằng 1.' },
      { code: 'if(i<j&&a[i][j]!=0)', why: 'Phần tử phía trên đường chéo chính bắt buộc bằng 0.' },
      { code: 'if(i>j&&a[i][j]!=0)hasNonZero=true;', why: 'Đánh dấu cột j có phần tử khác 0 nằm dưới đường chéo chính.' },
      { code: 'if(colCount>1){cout<<"No";return 0;}', why: 'Quá 1 cột như vậy là vi phạm định nghĩa Frobenius -> xuất No ngay.' }
    ],
    commonTraps: [
      'Đếm nhầm số PHẦN TỬ khác 0 dưới đường chéo chính thay vì số CỘT khác 0 (1 cột có nhiều phần tử khác 0 vẫn hợp lệ!).'
    ]
  },
  {
    id: 'p-str-upper-char',
    wecodeId: 'Đề CK 23-24 · Câu 10',
    title: 'Đếm ký tự in hoa trong chuỗi (không dùng strlen)',
    source: 'Đề Thi Cuối Kỳ 2023-2024 (Câu 10)',
    chapterId: 'ch6',
    difficulty: 'Cơ bản',
    examYield: 'Rất cao',
    statement:
      'Hoàn thành hàm int count_UpperCase(char *s) để đếm số lượng ký tự in hoa trong một chuỗi C-string chỉ dùng vòng lặp while và điều kiện trên ký tự \'\\0\'.',
    inputFormat: 'Một dòng chuỗi ký tự (tối đa 30 ký tự).',
    outputFormat: 'Một số nguyên là số ký tự in hoa.',
    bannedKeywords: ['strlen', 'for', 'isupper'],
    starterCode: `#include <iostream>
using namespace std;

int count_UpperCase(char *s){
    int i=0,dem=0;
    // Dien code vao day (khong dung strlen, isupper, vong lap khac)
    return dem;
}

int main(){
    char str[35];
    cin.getline(str,30);
    cout<<count_UpperCase(str);
    return 0;
}`,
    testCases: [
      { id: 'tc1', label: 'UIT 2026', input: 'Hello UIT 2026', expectedOutput: '4' },
      { id: 'tc2', label: 'Toàn chữ thường', input: 'nhap mon lap trinh', expectedOutput: '0' }
    ],
    hints: [
      'Điều kiện lặp của while là s[i]!=\'\\0\'.',
      'Ký tự in hoa thỏa mãn s[i]>=\'A\'&&s[i]<=\'Z\'.',
      'Nhớ tăng i++ ở cuối thân vòng lặp.'
    ],
    solutionCode: `#include <iostream>
using namespace std;
int count_UpperCase(char *s){
    int i=0,dem=0;
    while(s[i]!='\\0'){
        if(s[i]>='A'&&s[i]<='Z')dem++;
        i++;
    }
    return dem;
}
int main(){
    char str[35];
    cin.getline(str,30);
    cout<<count_UpperCase(str);
    return 0;
}`,
    annotatedLines: [
      { code: 'while(s[i]!=\'\\0\'){', why: 'Chuỗi C-string kết thúc bằng null terminator \'\\0\', giúp duyệt hết chuỗi không cần strlen.' },
      { code: 'if(s[i]>=\'A\'&&s[i]<=\'Z\')dem++;', why: 'So sánh trực tiếp theo bảng mã ASCII của ký tự hoa.' },
      { code: 'i++;', why: 'Tiến sang vị trí kế tiếp trong mảng ký tự.' }
    ],
    commonTraps: [
      'Quên i++; bên trong while hoặc nhầm điều kiện thành s[i]!=\' \' (dừng ngay ở khoảng trắng đầu tiên).'
    ]
  },
  {
    id: 'p-str-name-norm',
    wecodeId: 'HW#04 · #263',
    title: 'Chuẩn hóa chuỗi theo dạng họ tên',
    source: 'Wecode HW#04 · Problem 8.03',
    chapterId: 'ch6',
    difficulty: 'Trung bình',
    examYield: 'Cao',
    statement:
      'Chuẩn hóa chuỗi họ tên sao cho: đầu và cuối chuỗi không có khoảng trắng; giữa các tiếng chỉ có đúng 1 khoảng trắng; chữ cái đầu mỗi tiếng viết hoa, các chữ cái còn lại viết thường.',
    inputFormat: 'Một dòng chứa chuỗi s.',
    outputFormat: 'Chuỗi đã chuẩn hóa.',
    bannedKeywords: [],
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main(){
    string s;
    getline(cin,s);
    // Chuan hoa khoang trang va chu hoa/thuong
    return 0;
}`,
    testCases: [
      { id: 'tc1', label: 'Khoảng trắng thừa & hoa lộn xộn', input: '   Nguyen    VAN   AN   ', expectedOutput: 'Nguyen Van An' },
      { id: 'tc2', label: 'Chữ thường xen kẽ', input: 'nGUYEN VaN aN', expectedOutput: 'Nguyen Van An' }
    ],
    hints: [
      'Cách sạch nhất không lo sai chỉ số khi xóa: xây dựng chuỗi kết quả ans mới từ đầu.',
      'Duyệt s: bỏ qua dấu cách thừa ở đầu và giữa 2 từ; giữ biến bool newWord=true để xác định ký tự đầu mỗi tiếng.'
    ],
    solutionCode: `#include <iostream>
#include <string>
using namespace std;
int main(){
    string s,ans="";
    getline(cin,s);
    bool newWord=true;
    for(int i=0;i<(int)s.size();i++){
        char c=s[i];
        if(c==' '||c=='\\r'||c=='\\t'){
            if(!ans.empty()&&ans.back()!=' ')ans.push_back(' ');
            newWord=true;
        }else{
            if(newWord){
                if(c>='a'&&c<='z')c=c-'a'+'A';
                newWord=false;
            }else{
                if(c>='A'&&c<='Z')c=c-'A'+'a';
            }
            ans.push_back(c);
        }
    }
    if(!ans.empty()&&ans.back()==' ')ans.pop_back();
    cout<<ans;
    return 0;
}`,
    annotatedLines: [
      { code: 'string s,ans="";', why: 'Tạo chuỗi kết quả ans mới để tránh phải dịch chuyển phần tử mảng nhiều lần.' },
      { code: 'if(!ans.empty()&&ans.back()!=\' \')ans.push_back(\' \');', why: 'Chỉ thêm 1 dấu cách khi ans đã có chữ và ký tự cuối chưa phải dấu cách (tự động loại dấu cách đầu và trùng).' },
      { code: 'if(newWord){ if(c>=\'a\'&&c<=\'z\')c=c-\'a\'+\'A\'; newWord=false; }', why: 'Viết hoa chữ cái đầu tiên của mỗi từ.' },
      { code: 'else{ if(c>=\'A\'&&c<=\'Z\')c=c-\'A\'+\'a\'; }', why: 'Chuyển các ký tự còn lại trong từ về chữ thường.' },
      { code: 'if(!ans.empty()&&ans.back()==\' \')ans.pop_back();', why: 'Cắt dấu cách dư ở cuối chuỗi nếu input kết thúc bằng khoảng trắng.' }
    ],
    commonTraps: [
      'Để sót 1 khoảng trắng ở cuối chuỗi kết quả khiến Wecode báo Presentation/Wrong Answer.'
    ]
  },
  {
    id: 'p-struct-fraction',
    wecodeId: 'HW#05 · #1824',
    title: 'Rút gọn mảng phân số (struct & không %)',
    source: 'Wecode HW#05 · Problem 10.08',
    chapterId: 'ch7',
    difficulty: 'Ăn điểm CK',
    examYield: 'Rất cao',
    statement:
      'Dùng struct PhanSo biểu diễn phân số. Nhập n phân số (0 < n <= 100), mỗi phân số gồm tử và mẫu. Với mỗi phân số: nếu mẫu == 0 in "Khong thoa yeu cau bai toan", ngược lại in phân số tối giản (mẫu không âm, nếu mẫu == 1 chỉ in tử số).',
    inputFormat: 'Dòng 1: n. n dòng tiếp theo: tử số và mẫu số.',
    outputFormat: 'n dòng kết quả tương ứng.',
    bannedKeywords: ['%', 'gcd', 'ucln'],
    starterCode: `#include <iostream>
using namespace std;

struct PhanSo{
    int tu,mau;
};

int main(){
    int n;
    cin>>n;
    // Nhap va xuat tung phan so da toi gian
    return 0;
}`,
    testCases: [
      {
        id: 'tc1',
        label: 'Đủ các trường hợp âm, 0, nguyên',
        input: '6\n8 2\n9 -2\n-1 -2\n7 0\n0 -2\n10 15',
        expectedOutput: '4\n-9/2\n1/2\nKhong thoa yeu cau bai toan\n0\n2/3'
      }
    ],
    hints: [
      'Nếu mẫu == 0 thì in thông báo lỗi ngay và không rút gọn.',
      'Nếu mẫu < 0 thì đổi dấu cả tử và mẫu: tu=-tu; mau=-mau;.',
      'Nếu tử == 0 thì in 0 ngay (tránh chia cho 0 trong hàm tìm ước chung).'
    ],
    solutionCode: `#include <iostream>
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
    if(p.mau==0){cout<<"Khong thoa yeu cau bai toan\\n";return;}
    if(p.mau<0){p.tu=-p.tu;p.mau=-p.mau;}
    if(p.tu==0){cout<<0<<"\\n";return;}
    int g=timUoc(p.tu,p.mau);
    p.tu/=g;p.mau/=g;
    if(p.mau==1)cout<<p.tu<<"\\n";
    else cout<<p.tu<<"/"<<p.mau<<"\\n";
}
int main(){
    int n;
    cin>>n;
    PhanSo a[105];
    for(int i=0;i<n;i++)cin>>a[i].tu>>a[i].mau;
    for(int i=0;i<n;i++)xuatPS(a[i]);
    return 0;
}`,
    annotatedLines: [
      { code: 'if(p.mau==0){cout<<"Khong thoa yeu cau bai toan\\n";return;}', why: 'Kiểm tra mẫu bằng 0 trước tiên và kết thúc hàm void bằng return;.' },
      { code: 'if(p.mau<0){p.tu=-p.tu;p.mau=-p.mau;}', why: 'Chuẩn hóa đưa dấu âm lên tử (ví dụ 9/-2 thành -9/2, -1/-2 thành 1/2).' },
      { code: 'if(p.tu==0){cout<<0<<"\\n";return;}', why: 'Phân số có tử 0 luôn xuất 0 (tránh chạy tiếp vào phép chia).' },
      { code: 'if(p.mau==1)cout<<p.tu<<"\\n";', why: 'Phân số nguyên như 8/2 -> 4/1 chỉ in 4.' }
    ],
    commonTraps: [
      'Quên xử lý -1/-2 thành 1/2 mà để nguyên -1/-2.',
      'Để 0/-2 in ra 0/-1 hoặc 0/1 thay vì 0.'
    ]
  },
  {
    id: 'p-struct-polygon',
    wecodeId: 'Đề CK 23-24 · Câu 15',
    title: 'Struct DAGIAC & Cấp phát động DIEM',
    source: 'Đề Thi Cuối Kỳ 2023-2024 (Câu 15)',
    chapterId: 'ch8',
    difficulty: 'Ăn điểm CK',
    examYield: 'Rất cao',
    statement:
      'Cho struct DIEM { int x, y; }; và struct DAGIAC { int n; DIEM *p; };. Hãy viết hàm NhapMotDiem và NhapMotDaGiac (có cấp phát động mảng n điểm và gọi lại NhapMotDiem), sau đó in ra số đỉnh và tọa độ các điểm của đa giác, rồi giải phóng bộ nhớ.',
    inputFormat: 'Dòng 1: số đỉnh n (3 <= n <= 10). n dòng tiếp theo: tọa độ x y của từng điểm.',
    outputFormat: 'Dòng 1: n. n dòng tiếp theo: "x y".',
    bannedKeywords: [],
    starterCode: `#include <iostream>
using namespace std;

struct DIEM{
    int x,y;
};
struct DAGIAC{
    int n;
    DIEM *p;
};

void NhapMotDiem(DIEM &d){
    // Dien code nhap 1 diem
}

DAGIAC NhapMotDaGiac(){
    DAGIAC dg;
    // Nhap n, cap phat dong dg.p va goi NhapMotDiem
    return dg;
}

int main(){
    DAGIAC B;
    B=NhapMotDaGiac();
    cout<<B.n<<"\\n";
    for(int i=0;i<B.n;i++)cout<<B.p[i].x<<" "<<B.p[i].y<<"\\n";
    delete[] B.p;
    return 0;
}`,
    testCases: [
      { id: 'tc1', label: 'Tam giác 3 đỉnh', input: '3\n0 0\n4 0\n0 3', expectedOutput: '3\n0 0\n4 0\n0 3' }
    ],
    hints: [
      'NhapMotDiem phải truyền tham chiếu DIEM &d để thay đổi giá trị thật.',
      'Trong NhapMotDaGiac(): đọc dg.n, cấp phát dg.p = new DIEM[dg.n]; rồi lặp từ 0 đến dg.n-1 gọi NhapMotDiem(dg.p[i]).'
    ],
    solutionCode: `#include <iostream>
using namespace std;
struct DIEM{
    int x,y;
};
struct DAGIAC{
    int n;
    DIEM *p;
};
void NhapMotDiem(DIEM &d){
    cin>>d.x>>d.y;
}
DAGIAC NhapMotDaGiac(){
    DAGIAC dg;
    cin>>dg.n;
    dg.p=new DIEM[dg.n];
    for(int i=0;i<dg.n;i++)NhapMotDiem(dg.p[i]);
    return dg;
}
int main(){
    DAGIAC B;
    B=NhapMotDaGiac();
    cout<<B.n<<"\\n";
    for(int i=0;i<B.n;i++)cout<<B.p[i].x<<" "<<B.p[i].y<<"\\n";
    delete[] B.p;
    return 0;
}`,
    annotatedLines: [
      { code: 'void NhapMotDiem(DIEM &d){ cin>>d.x>>d.y; }', why: 'Phải có dấu & để nhập trực tiếp vào biến gốc truyền vào.' },
      { code: 'DAGIAC NhapMotDaGiac(){', why: 'Hàm main trong đề gọi B = NhapMotDaGiac(); nên hàm này trả về kiểu DAGIAC và không có tham số.' },
      { code: 'dg.p=new DIEM[dg.n];', why: 'Cấp phát động đúng dg.n phần tử kiểu DIEM trên vùng nhớ Heap.' },
      { code: 'for(int i=0;i<dg.n;i++)NhapMotDiem(dg.p[i]);', why: 'Tái sử dụng hàm NhapMotDiem cho từng phần tử mảng động.' },
      { code: 'delete[] B.p;', why: 'Giải phóng mảng động sau khi dùng xong để không rò rỉ bộ nhớ.' }
    ],
    commonTraps: [
      'Quên dấu & trong void NhapMotDiem(DIEM d) khiến tọa độ nhập xong bị mất sạch!',
      'Quên cấp phát dg.p = new DIEM[dg.n] mà ghi thẳng vào dg.p[i] gây lỗi Crash (Segmentation Fault).'
    ]
  },
  {
    id: 'p-paper-box-max',
    wecodeId: 'Đề CK 22-23 · Câu 14',
    title: 'Thể tích lớn nhất của hộp giấy (Tư duy tự luận CK)',
    source: 'Đề Thi Cuối Kỳ 2022-2023 (Câu 14)',
    chapterId: 'ch4',
    difficulty: 'Ăn điểm CK',
    examYield: 'Rất cao',
    statement:
      'Từ miếng bìa chữ nhật kích thước X * Y (nguyên dương), cắt các góc và gấp theo đường gấp khúc để tạo thành hộp không nắp chiều cao h, đáy kích thước a * b với: a = X - 2*h, b = Y - 2*h (đảm bảo a>0, b>0, h>0 là số nguyên dương). Tìm thể tích V = a*b*h lớn nhất.',
    inputFormat: 'Hai số nguyên dương X và Y.',
    outputFormat: 'Một số nguyên là thể tích lớn nhất có thể.',
    bannedKeywords: [],
    starterCode: `#include <iostream>
using namespace std;

int main(){
    long long x,y;
    cin>>x>>y;
    // Duyet chieu cao h hop le de tim max (x-2*h)*(y-2*h)*h
    return 0;
}`,
    testCases: [
      { id: 'tc1', label: '3 x 3', input: '3 3', expectedOutput: '1' },
      { id: 'tc2', label: '10 x 10', input: '10 10', expectedOutput: '72' },
      { id: 'tc3', label: '10 x 11', input: '10 11', expectedOutput: '84' }
    ],
    hints: [
      'Điều kiện để cạnh đáy dương là X - 2*h > 0 và Y - 2*h > 0, tức 2*h < min(X, Y).',
      'Với X=10, Y=10: thử h=1 -> 8*8*1=64; h=2 -> 6*6*2=72; h=3 -> 4*4*3=48; h=4 -> 2*2*4=16 => Max = 72.',
      'Dùng long long cho biến tính V để không bị tràn số.'
    ],
    solutionCode: `#include <iostream>
using namespace std;
int main(){
    long long x,y;
    cin>>x>>y;
    long long best=0;
    for(long long h=1;2*h<x&&2*h<y;h++){
        long long v=(x-2*h)*(y-2*h)*h;
        if(v>best)best=v;
    }
    cout<<best;
    return 0;
}`,
    annotatedLines: [
      { code: 'for(long long h=1;2*h<x&&2*h<y;h++){', why: 'h chạy từ 1 và chỉ dừng khi cạnh đáy x-2*h <= 0 hoặc y-2*h <= 0.' },
      { code: 'long long v=(x-2*h)*(y-2*h)*h;', why: 'Thể tích hộp = dài * rộng * cao, dùng long long tránh tràn khi X, Y lớn.' },
      { code: 'if(v>best)best=v;', why: 'Cập nhật giá trị lớn nhất tìm được.' }
    ],
    commonTraps: [
      'Cho điều kiện dừng là 2*h<=x dẫn đến cạnh bằng 0 và mất trường hợp kiểm tra chuẩn.',
      'Dùng kiểu int khiến phép nhân 3 kích thước bị tràn số với X, Y hàng nghìn.'
    ]
  }
];
