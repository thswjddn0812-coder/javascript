// const a = window.prompt("숫자를 입력하시오");
// const b = window.prompt("숫자를 입력하시오");
// const c = Number(a) + Number(b);
// window.console.log(`a+b: ${c}입니다.`);

// const year = window.prompt("몇년생인가요?");
// const age = 2026 - year;
// window.console.log(`${year}년생은 ${age}살 입니다.`);

const length = window.prompt("한 변의 길이를 입력하세요.");
const area = length * length;
window.console.log(area);

const bottom_length = window.prompt("밑변 길이를 입력하세요");
const height = window.prompt("높이를 입력하세요.");
const area_1 = bottom_length * height * 0.5;
window.console.log(area_1);

const KRW = window.prompt("원입력");
const JPY = Number(KRW) / 9.41;
window.console.log(JPY);

const minute = window.prompt("시간 입력");
const second = minute * 60;
window.console.log(second);
