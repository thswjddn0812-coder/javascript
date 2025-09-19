const quiz1 = (x) => {
  return x * 2;
};
const quiz2 = (x) => {
  return x - 500;
};
const quiz3 = (x, y) => {
  return x > y ? x : y;
};
const quiz4 = (str) => {
  return str.length;
};
const quiz5 = (str) => {
  if (str.length > 10) {
    return `길이가 길어요`;
  } else {
    return `길이가 적당해요`;
  }
};
const quiz6 = (str) => {
  return `${str}을 하다니 럭키비키잖아❤❤ `;
};
const quiz7 = (x, y) => {
  return x ** y;
};
const quiz8 = (str) => {
  if (str.includes("a") || str.includes("b")) {
    return `a,b포함`;
  } else {
    return `a,b미포함`;
  }
};
const quiz9 = (x) => {
  return [x * 1, x * 2, x * 3, x * 4, x * 5, x * 6, x * 7, x * 8, x * 9];
};
const quiz10 = (str, x) => {
  return str.slice(0, x + 1);
};

const a = quiz1(500);
console.log(a);
const b = quiz2(501);
console.log(b);
const c = quiz3(100, 200);
console.log(c);
const d = quiz4("son");
console.log(d);
const e = quiz5("sonjungwoo!");
console.log(e);
const f = quiz6("커피 마시기");
console.log(f);
const g = quiz7(10, 2);
console.log(g);
const h = quiz8("apple");
console.log(h);
const i = quiz9(5);
console.log(i);
const j = quiz10("apple", 3);
console.log(j);
