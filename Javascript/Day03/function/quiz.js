// function odd_even(x) {
//   if (x % 2 == 0 && x != 0) {
//     return console.log("짝수입니다.");
//   } else if (x % 2 != 0) {
//     return console.log("홀수입니다.");
//   }
// }
// function over(y) {
//   if (y > 10) {
//     return console.log("❤");
//   } else {
//     return console.log("🐱‍👓");
//   }
// }
// function icecream(z) {
//   return `${z}맛보다 바.로.너`;
// }
// const a = odd_even(10);
// const b = over(11);
// const c = icecream("초코");
// console.log(a, b, c);

// function dif(x, y) {
//   if (x > y) {
//     return x ** y;
//   } else {
//     return {
//       first: x,
//       second: y,
//     };
//   }
// }

// function max(x, y, z) {
//   max = 0;
//   if (x > y && x > z) {
//     return (max = x);
//   } else if (y > z && y > x) {
//     return (max = y);
//   } else if (z > x && z > y) {
//     return (max = z);
//   }
// }
// function birth(year, month, date) {
//   return `${year}-${month}-${date}`;
// }

// const a = dif(4, 2);
// const b = max(200, 100, 50);
// const c = birth(2000, 8, 12);
// console.log(a, b, c);

function quiz7(burger, side, drink) {
  return { main: burger, side: side, drink: drink };
}

function quiz8(money, nation) {
  if (nation == "usa") {
    return (money = money * 1.381);
  } else if (nation == "jpy") {
    return (money = money * 0.941);
  } else if (nation == "thb") {
    return (money = money * 0.0235);
  } else {
    return money;
  }
}
const a = quiz7("싸이버거", "감자튀김", "콜라");
const b = quiz8(10000, "thb");

console.log(a);
console.log(b);
