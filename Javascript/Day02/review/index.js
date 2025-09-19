const score = window.prompt("점수를 입력하세요");
const result = score >= 60 ? "합격" : "불합격";
window.console.log(result);

const c = window.prompt("비교 할 첫번째 숫자를 입력하세요");
const d = window.prompt("비교 할 두번째 숫자를 입력하세요");
const e = c > d ? c : d;
window.console.log(e);

const num = window.prompt("숫자를 입력하세요");
const result2 = num > 0 ? "양수입니다" : num == 0 ? "0입니다." : "음수입니다";
window.console.log(result2);

const num2 = window.prompt("짝수 홀수를 판단하게 숫자를 입력하세요");
const result3 = num2 % 2 == 0 ? "짝수입니다." : "홀수입니다.";
window.console.log(result3);


//number화
//1.number()사용하기
const a=Number("101");

//2. parseInt() , parseFloat()
//뒤에 문자를 만나면 그 앞까지 숫자화 시킴
const b1=parseInt("101px")//101
const c1=parseFloat("101.12cm")//101.12

//3.단항연산자 -> +
const d1= +"98"//98(숫자)
const d2="98"+"12"//9812

//+
//산술 연산자: Number+Number
//문자연결연산자:String+String
//단항연산자:+Number or +String ->Number