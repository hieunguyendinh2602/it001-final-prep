import type { MockExamSet } from '../types/curriculum';

export const mockExamSets: MockExamSet[] = [
  {
    id: 'exam-2324',
    title: 'Đề CK HK1 2023–2024',
    subtitle: 'Mã đề: Tôi thật thà · 13 câu tự chấm (Trace, Điền khuyết, Con trỏ)',
    durationMinutes: 90,
    sourcePdf: '[2023-2024] IT001.DE THI CUOI KY.HK1.2023-2024',
    questions: [
      {
        id: 'e2324-q1',
        numberLabel: 'Câu 1',
        kind: 'trace',
        points: 0.5,
        prompt: 'Cho biết kết quả in ra màn hình của đoạn chương trình sau:',
        code: `#include <iostream>
using namespace std;
int main(){
    cout<<8.0/5-7%2<<",";
    cout<<(int)-3.5*(14/3)+(float)8/5;
    return 0;
}`,
        acceptedAnswers: ['0.6,-10.4'],
        placeholder: 'Ví dụ: 0.6,-10.4',
        displayAnswer: '0.6,-10.4',
        explanation:
          'Dòng 1: 8.0/5 = 1.6 (chia thực), 7%2 = 1 -> 1.6 - 1 = 0.6. Dòng 2: (int)-3.5 = -3; (14/3) = 4 (chia nguyên) -> -3*4 = -12; (float)8/5 = 1.6 -> -12 + 1.6 = -10.4.',
      },
      {
        id: 'e2324-q2',
        numberLabel: 'Câu 2',
        kind: 'trace',
        points: 1.0,
        prompt: 'Cho biết kết quả in ra màn hình:',
        code: `int a=2,b=7;
cout<<(a==2&&(a>5||b<=7))<<",";
cout<<(a>b?-a:2*b)<<",";
cout<<(12>10>5)<<",";
cout<<(1!=2&&!3);`,
        acceptedAnswers: ['1,14,0,0'],
        placeholder: 'Ví dụ: 1,14,0,0',
        displayAnswer: '1,14,0,0',
        explanation:
          '(1) a==2 đúng và b<=7 đúng -> 1. (2) a>b sai -> 2*b = 14. (3) (12>10) là 1, rồi 1>5 là 0. (4) 1!=2 là 1, !3 là 0 -> 1&&0 = 0.',
      },
      {
        id: 'e2324-q3a',
        numberLabel: 'Câu 3a',
        kind: 'trace',
        points: 0.5,
        prompt: 'Nếu nhập x = 2, kết quả in ra màn hình là:',
        code: `int x,y;
cin>>x;
y=x;
switch(x){
    case 1:
    case 3: y+=y*x;
    case 4: y++;
    case 5: y=x+10; break;
    default: y--;
}
cout<<y;`,
        acceptedAnswers: ['1'],
        placeholder: 'Nhập 1 số nguyên',
        displayAnswer: '1',
        explanation:
          'x=2 không khớp case nào trong {1,3,4,5} nên nhảy thẳng vào default: y-- làm y giảm từ 2 xuống 1.',
      },
      {
        id: 'e2324-q3b',
        numberLabel: 'Câu 3b',
        kind: 'trace',
        points: 0.5,
        prompt: 'Vẫn đoạn switch-case trên, nếu nhập x = 3 thì kết quả in ra là:',
        acceptedAnswers: ['13'],
        placeholder: 'Nhập 1 số nguyên',
        displayAnswer: '13',
        explanation:
          'x=3, y=3 -> vào case 3: y += 3*3 -> y=12. Không có break nên rơi xuống case 4: y++ -> y=13. Tiếp tục rơi xuống case 5: y = 3+10 = 13 rồi mới gặp break;.',
      },
      {
        id: 'e2324-q4',
        numberLabel: 'Câu 4',
        kind: 'trace',
        points: 0.75,
        prompt:
          'Với dãy input lần lượt: 21 55 42 30 9 10 15 -10 50 7 -30 50 8 20. Kết quả in ra là gì?',
        code: `int sum,num;
cin>>sum;
do{
    cin>>num;
    if(num%10!=0)continue;
    sum+=num;
}while(sum<110);
cout<<"sum="<<sum;`,
        acceptedAnswers: ['sum=121', '121'],
        placeholder: 'Ví dụ: sum=121',
        displayAnswer: 'sum=121',
        explanation:
          'sum khởi tạo = 21. Chỉ cộng các số chia hết 10: +30(=51), +10(=61), -10(=51), +50(=101), -30(=71), +50(=121 >= 110 dừng!). In: sum=121.',
      },
      {
        id: 'e2324-q5',
        numberLabel: 'Câu 5',
        kind: 'trace',
        points: 0.5,
        prompt: 'Cho biết kết quả in ra màn hình:',
        code: `int n=732,S=0;
for(int i=n;i>0;i=i/10)
    S+=i;
cout<<S;`,
        acceptedAnswers: ['812'],
        placeholder: 'Nhập 1 số nguyên',
        displayAnswer: '812',
        explanation:
          'i lần lượt nhận: 732 -> 73 -> 7 -> 0 (dừng). S = 732 + 73 + 7 = 812.',
      },
      {
        id: 'e2324-q6',
        numberLabel: 'Câu 6',
        kind: 'trace',
        points: 0.75,
        prompt: 'Cho biết kết quả in ra màn hình:',
        code: `void fun(int &a,int &b,int c){
    a+=b*c;
    b=2*c;
    c=1;
}
int main(){
    int x=1,y=5,z=4;
    fun(z,x,y);
    cout<<x<<y<<z;
}`,
        acceptedAnswers: ['1059'],
        placeholder: 'Viết liền 3 giá trị x y z',
        displayAnswer: '1059',
        explanation:
          'a tham chiếu z(4), b tham chiếu x(1), c là bản sao y(5). z += 1*5 -> z=9; x = 2*5 -> x=10; c=1 không đổi y(5). In: 1059.',
      },
      {
        id: 'e2324-q7',
        numberLabel: 'Câu 7',
        kind: 'trace',
        points: 0.75,
        prompt: 'Cho biết kết quả in ra màn hình:',
        code: `int test(int a){a=a*2;return a;}
int main(){
    int a=3;
    int &b=a;
    cout<<test(a)<<",";
    b=10;
    a=b-a;
    b++;
    cout<<a<<","<<b;
}`,
        acceptedAnswers: ['6,1,1'],
        placeholder: 'Ví dụ: 6,1,1',
        displayAnswer: '6,1,1',
        explanation:
          'test(3) trả 6 (tham trị không đổi a). b là bí danh của a: b=10 -> a=10; a=b-a=0 (b cũng thành 0); b++ -> a=1, b=1.',
      },
      {
        id: 'e2324-q8',
        numberLabel: 'Câu 8',
        kind: 'trace',
        points: 0.75,
        prompt: 'Cho biết kết quả in ra màn hình:',
        code: `int fun(int x){
    if(x<2)return 1;
    return (x-1)*fun(x-1);
}
int main(){
    cout<<fun(3)+fun(4);
}`,
        acceptedAnswers: ['8'],
        placeholder: 'Nhập 1 số nguyên',
        displayAnswer: '8',
        explanation:
          'fun(1)=1, fun(2)=1*1=1, fun(3)=2*1=2, fun(4)=3*2=6. Tổng fun(3)+fun(4) = 2+6 = 8.',
      },
      {
        id: 'e2324-q10',
        numberLabel: 'Câu 10',
        kind: 'fill',
        points: 1.0,
        prompt: 'Điền điều kiện vòng lặp while(...) để duyệt hết chuỗi C-string s:',
        code: `int count_UpperCase(char *s){
    int i=0,dem=0;
    while(________){
        if(s[i]>='A'&&s[i]<='Z')dem++;
        i++;
    }
    return dem;
}`,
        acceptedAnswers: ["s[i]!='\\0'", "s[i]!=0", 's[i]', '*(s+i)!=\'\\0\''],
        placeholder: "Ví dụ: s[i]!='\\0'",
        displayAnswer: "s[i]!='\\0'",
        explanation:
          "Chuỗi kiểu C luôn kết thúc bằng ký tự null '\\0', nên điều kiện lặp chuẩn là s[i]!='\\0'.",
      },
      {
        id: 'e2324-q11',
        numberLabel: 'Câu 11',
        kind: 'trace',
        points: 0.75,
        prompt: 'Cho biết giá trị biến S in ra từ ma trận a[5][5]:',
        code: `int a[5][5]={
    {1,0,3,2,1},
    {1,8,2,0,5},
    {7,2,3,1,4},
    {4,3,0,1,3},
    {1,2,3,4,5}
};
int S=0;
for(int i=0;i<3;i++)
    for(int j=2;j<5;j++)
        if(i!=j)S+=a[i][j];
cout<<S;`,
        acceptedAnswers: ['18'],
        placeholder: 'Nhập 1 số nguyên',
        displayAnswer: '18',
        explanation:
          'i=0: 3+2+1=6; i=1: 2+0+5=7; i=2 (bỏ a[2][2]=3): 1+4=5. Tổng S = 6+7+5 = 18.',
      },
      {
        id: 'e2324-q12',
        numberLabel: 'Câu 12',
        kind: 'trace',
        points: 0.75,
        prompt: 'Hàm fun trả về chỉ số dòng đầu tiên toàn 0 hoặc toàn 1. Kết quả fun(a,6) là:',
        code: `int a[6][6]={
    {0,1,1,1,1,1},
    {1,0,0,0,0,0},
    {1,0,1,0,0,1},
    {0,1,0,1,1,0},
    {1,1,1,1,1,1},
    {0,0,0,0,0,0}
};`,
        acceptedAnswers: ['4'],
        placeholder: 'Chỉ số dòng (0..5)',
        displayAnswer: '4',
        explanation:
          'Duyệt từ dòng 0 đến 5: dòng đầu tiên thỏa toàn 1 là dòng chỉ số 4 ({1,1,1,1,1,1}), hàm return 4 ngay mà chưa xét tới dòng 5.',
      },
      {
        id: 'e2324-q14',
        numberLabel: 'Câu 14',
        kind: 'trace',
        points: 1.5,
        prompt: 'Sau đoạn lệnh con trỏ và cấp phát động dưới đây, mảng a in ra là gì (cách nhau dấu cách)?',
        code: `int a[5]={1,2,3,4,5};
int *p=a;
p=&a[2];
p[-2]=4;
p+=2;
*p=7;
p=new int(3);
for(int i=0;i<5;i++)cout<<a[i]<<" ";`,
        acceptedAnswers: ['4 2 3 4 7'],
        placeholder: 'Ví dụ: 4 2 3 4 7',
        displayAnswer: '4 2 3 4 7',
        explanation:
          'p trỏ a[2] -> p[-2]=4 sửa a[0]=4 -> p+=2 tới a[4] -> *p=7 sửa a[4]=7 -> p=new int(3) chỉ chuyển p sang ô nhớ mới trên Heap, KHÔNG sửa mảng a!',
      },
    ],
  },
  {
    id: 'exam-2223',
    title: 'Đề CK HK1 2022–2023',
    subtitle: 'Mã đề: Thể tích lớn nhất hộp giấy · 10 câu tự chấm chuẩn đề thật',
    durationMinutes: 90,
    sourcePdf: '[2022-2023] IT001.DE THI CUOI KY.HK1.2022-2023',
    questions: [
      {
        id: 'e2223-q2',
        numberLabel: 'Câu 2',
        kind: 'trace',
        points: 1.0,
        prompt: 'Cho biết kết quả in ra màn hình (3 số cách nhau 1 dấu cách):',
        code: `int x=10;
int y=x;
int &z=x;
y=z*x;
z=x+y;
cout<<x<<" "<<y<<" "<<z;`,
        acceptedAnswers: ['110 100 110'],
        placeholder: 'Ví dụ: 110 100 110',
        displayAnswer: '110 100 110',
        explanation:
          'z là tham chiếu tới x (10). y = 10*10 = 100. z = 10 + 100 = 110 đồng thời làm x = 110. In: 110 100 110.',
      },
      {
        id: 'e2223-q3',
        numberLabel: 'Câu 3',
        kind: 'trace',
        points: 1.0,
        prompt: 'Cho biết kết quả in ra màn hình (x và y cách nhau 1 dấu cách):',
        code: `int x=1,y=2;
switch(x+y){
    case 2: x=x+y;
    case 3: y=x+y;
    case 1: x=x*y; break;
    default: y=x*y;
}
cout<<x<<" "<<y;`,
        acceptedAnswers: ['3 3'],
        placeholder: 'Ví dụ: 3 3',
        displayAnswer: '3 3',
        explanation:
          'x+y=3 -> vào case 3: y = 1+2 = 3. Không có break nên trượt xuống case 1: x = 1*3 = 3 rồi break;. In: 3 3.',
      },
      {
        id: 'e2223-q4',
        numberLabel: 'Câu 4',
        kind: 'choice',
        points: 1.0,
        prompt: 'Chuyện gì xảy ra khi chạy đoạn chương trình sau?',
        code: `int i=42;
int j=1;
cout<<i/--j;`,
        options: [
          { key: 'A', label: 'In ra 42' },
          { key: 'B', label: 'In ra 0' },
          { key: 'C', label: 'Lỗi chia cho 0 (Runtime Error / Undefined)' },
          { key: 'D', label: 'In ra -42' },
        ],
        acceptedAnswers: ['C'],
        displayAnswer: 'C — Lỗi chia cho 0 (Runtime Error / Undefined)',
        explanation:
          '--j là tiền tố: giảm j từ 1 về 0 trước rồi mới thực hiện phép chia 42/0 -> gây lỗi chia cho 0.',
      },
      {
        id: 'e2223-q5',
        numberLabel: 'Câu 5',
        kind: 'trace',
        points: 1.0,
        prompt: 'Cho biết kết quả in ra màn hình:',
        code: `for(int i=0;i<3;i++)cout<<i;
for(int i=0;i<3;++i)cout<<i;`,
        acceptedAnswers: ['012012'],
        placeholder: 'Chuỗi chữ số liền nhau',
        displayAnswer: '012012',
        explanation:
          'Trong phần cập nhật độc lập của vòng for, i++ và ++i đều tăng i sau khi chạy thân vòng lặp, nên cả hai đều in 012.',
      },
      {
        id: 'e2223-q6',
        numberLabel: 'Câu 6',
        kind: 'trace',
        points: 1.0,
        prompt: 'Cho biết kết quả in ra màn hình (bẫy tham chiếu aliasing):',
        code: `int f(int &a,int &b){
    a=3;
    b=4;
    return a+b;
}
int main(){
    int a=1,b=2;
    int c=f(a,a);
    cout<<a<<b<<c;
}`,
        acceptedAnswers: ['428'],
        placeholder: '3 chữ số liền nhau',
        displayAnswer: '428',
        explanation:
          'Cả tham số a và b trong f đều trỏ về biến a của main. Lệnh b=4 ghi đè a thành 4, return a+b = 4+4 = 8. Biến b của main giữ nguyên 2 -> in 428.',
      },
      {
        id: 'e2223-q7',
        numberLabel: 'Câu 7',
        kind: 'trace',
        points: 1.0,
        prompt: 'Cho biết giá trị biến S in ra màn hình:',
        code: `int A[5]={1,2,5,6};
int S=1;
for(int i=0;i<4;i++)
    S=-S*A[i];
cout<<S;`,
        acceptedAnswers: ['60'],
        placeholder: 'Nhập 1 số nguyên',
        displayAnswer: '60',
        explanation:
          'S đổi dấu qua mỗi bước nhân: i=0 -> -1; i=1 -> +2; i=2 -> -10; i=3 -> +60.',
      },
      {
        id: 'e2223-q8',
        numberLabel: 'Câu 8',
        kind: 'trace',
        points: 1.0,
        prompt: 'Cho biết 5 số in ra màn hình (cách nhau 1 dấu cách):',
        code: `int n=5;
int *a=new int[n];
int *p=a;
a[0]=2023;
for(int i=1;i<n;i++)*(p+i)=a[i-1]+i;
for(int i=0;i<n;i++)cout<<a[i]<<" ";`,
        acceptedAnswers: ['2023 2024 2026 2029 2033'],
        placeholder: 'Ví dụ: 2023 2024 ...',
        displayAnswer: '2023 2024 2026 2029 2033',
        explanation:
          'a[0]=2023; a[1]=2023+1=2024; a[2]=2024+2=2026; a[3]=2026+3=2029; a[4]=2029+4=2033.',
      },
      {
        id: 'e2223-q9',
        numberLabel: 'Câu 9',
        kind: 'choice',
        points: 1.0,
        prompt: 'Với hai khai báo dưới đây, cặp phát biểu nào đúng về số ký tự trong vùng nhớ?',
        code: `char s1[]={'C','h','a','t','G','P','T'};
char *s2="ChatGPT";`,
        options: [
          { key: 'A', label: 's1 có 7 ký tự, s2 có 7 ký tự' },
          { key: 'B', label: 's1 có 7 ký tự, s2 có 8 ký tự (gồm \\0)' },
          { key: 'C', label: 's1 có 8 ký tự, s2 có 7 ký tự' },
          { key: 'D', label: 's1 có 8 ký tự, s2 có 8 ký tự' },
        ],
        acceptedAnswers: ['B'],
        displayAnswer: 'B — s1 có 7 ký tự, s2 có 8 ký tự (gồm \\0)',
        explanation:
          "s1 khởi tạo danh sách ký tự rời nên chỉ có đúng 7 phần tử (không có '\\0'). s2 là chuỗi hằng nháy kép nên trình biên dịch tự thêm '\\0' cuối -> 8 byte.",
      },
      {
        id: 'e2223-q11',
        numberLabel: 'Câu 11',
        kind: 'trace',
        points: 1.0,
        prompt: 'Cho int x=10; int *p=&x; int &n=x; n=2023; Nếu &x = 0x28fefc thì giá trị biến x và địa chỉ &n là:',
        code: `int x=10;
int *p=&x;
int &n=x;
n=2023;`,
        options: [
          { key: 'A', label: 'x = 10, &n khác &x' },
          { key: 'B', label: 'x = 2023, &n = 0x28fefc (bằng &x)' },
          { key: 'C', label: 'x = 2023, &n = 0x28fef4 (bằng &p)' },
          { key: 'D', label: 'x = 10, &n = 0x28fefc' },
        ],
        acceptedAnswers: ['B'],
        displayAnswer: 'B — x = 2023, &n = 0x28fefc',
        explanation:
          'n là bí danh (reference) của x nên dùng chung đúng ô nhớ với x (&n == &x = 0x28fefc). Gán n=2023 làm x=2023.',
      },
      {
        id: 'e2223-q12',
        numberLabel: 'Câu 12',
        kind: 'trace',
        points: 1.0,
        prompt: 'Cho biết kết quả in ra màn hình:',
        code: `struct Point2D{int x,y;};
Point2D p1={2022,2023};
Point2D *p2=&p1;
(*p2).x=9;
p2->y=7;
cout<<p1.x<<" "<<p1.y<<" "<<p2->x<<" "<<p2->y;`,
        acceptedAnswers: ['9 7 9 7'],
        placeholder: 'Ví dụ: 9 7 9 7',
        displayAnswer: '9 7 9 7',
        explanation:
          'p2 trỏ trực tiếp tới p1 nên (*p2).x = 9 sửa p1.x = 9 và p2->y = 7 sửa p1.y = 7. Cả p1 và p2-> đều cho ra 9 7.',
      },
    ],
  },
];
