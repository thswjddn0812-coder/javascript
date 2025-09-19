const arr = [1, 3, 5, 7, 9];
// const double = (x) => {
//   return x * 2;
// };
// const plus10 = (x) => {
//   return x + 10;
// };
// const result = arr.map(plus10);
// console.log(result);

// arr
// push, pop,shift, unshift
// map:사용자 정의 함수
// filter: 안에 있는 요소를 조건에 의하여 걸르기
// const biggerFive = (x) => {
//   return x >= 5; //boolean 리턴
//   //return ture 다 살려줌
//   //retun fals 다 죽임
// };
// const first = arr.filter(biggerFive);
// console.log(first);

// const quiz1 = (x) => {
//   return x >= 3 && x <= 7;
// };
// const second = arr.filter(quiz1);
// console.log(second);
// 하나라도 있으면 true 없으면  false

const quiz1 = (x) => {
  return x == 5;
};
const result1 = arr.some(quiz1);
console.log(result1);

const quiz2 = (x) => {
  return x % 2 == 0;
};
const result2 = arr.some(quiz2);
console.log(result2);
