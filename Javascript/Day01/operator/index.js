//operation[연산자]
//산술 연산자
const a=1+3  //더하기 4
const a1=1-3 // 빼기 -2
const a2=2*2  //곱하기 4
const a3=3/2  //나누기 1.5
const a4=2%3 //나머지 2
const a5= 2**3//제곱 8

//대입 연산자
const b="ㅅㄱ"

//비교 연산자
const c=5>3 //true
const c1=5<3 //false
const c2=5>=3 //true
const c3=5<=3 //false
const c4=1==2// false
const c5 =1!=2//true
const c6= 1===1 //type까지 체크

//논리 연산자
//&&(and) ||(or) !(not)
const d=3>0 && 5>0 && 7>0//true
const d1= 3>0 && 5>0&& 7<0 //false

const d2=3>0||5>0||7<0//true;
const d3=1 ==1 ==2||3==4//false;

const d4=!true//flase
const d5=!(5>3)//false
const d6=!(5!=5)

const d7 =!(5<=3)||!(3>10);
const d8= 5>3 && 3<=10;

//삼항 연산자

const e= 5>3 ? "감밥":"아이스크림"
const e1= flase?"고기":"참치"
const e2="소다"=="콜라"? "강아지":"고양이";