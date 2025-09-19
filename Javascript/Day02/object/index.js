// //기본 타입 : String , Number , Boolean, Undefined, Null
// //참조 타입 : Object

// //[key -value]
// const coffee = {
//   name: "아메리카노",
//   price: 3000,
//   bean: "스페셜원두",
// };

// const car = {
//   name: "G80",
//   price: 7000,
//   brand: "제네시스",
//   color: "흰색",
// };

// console.log(car);
// console.log(car.color); //dot 접근
// console.log(car["color"]); //bracket 접근
// console.log(car.capacity); //존재하지 않으면 undefined
// car.option = "날개"; //추가
// delete car.price; //삭제
// car.color = "민트색"; //업데이트

// const course = {
//   teacher: {
//     name: "손정우",
//     age: 26,
//     mbti: entj,
//   },
//   name: "자바스크립트",
//   student_count: 12,
//   class_time: "19:00~22:00",
// };
// console.log(course);

// const mbti_1 = window.prompt("e에요? i에요?");
// const mbti_2 = window.prompt("s에요? n이에요?");
// const mbti_3 = window.prompt("t에요? f에요?");
// const mbti_4 = window.prompt("j에요? p에요?");
const mbti = {
    e: "외향적",
    i: "내향적",
    s: "감각적",
    n: "안감각적",
    t: "감성적",
    f: "이성적",
    j: "계획적",
    p: "즉흥적",
};
// alert(`${mbti[mbti_1]} ${mbti[mbti_2]} ${mbti[mbti_3]} ${mbti[mbti_4]} `);

// const year = +window.prompt("몇년생이니?");
// if (year % 12 == 0) {
//   alert(`쥐띠입니다.`);
// }
// if (year % 12 == 1) {
//   alert(`소띠입니다.`);
// }
// if (year % 12 == 2) {
//   alert(`호랑이띠입니다.`);
// }
// if (year % 12 == 3) {
//   alert(`토끼띠입니다.`);
// }
// if (year % 12 == 4) {
//   alert(`용띠입니다.`);
// }
// if (year % 12 == 5) {
//   alert(`뱀띠입니다.`);
// }
// if (year % 12 == 6) {
//   alert(`말띠입니다.`);
// }
// if (year % 12 == 7) {
//   alert(`양띠입니다.`);
// }
// if (year % 12 == 8) {
//   alert(`원숭이띠입니다.`);
// }
// if (year % 12 == 9) {
//   alert(`닭띠입니다.`);
// }
// if (year % 12 == 10) {
//   alert(`개띠입니다.`);
// }
// if (year % 12 == 11) {
//   alert(`돼지띠입니다.`);
// }
// const zodiac = +prompt("몇년생임?") % 12;
// const year_type = {
//   0: 쥐띠,
//   1: 소띠,
//   2: 호랑이띠,
//   3: 토끼띠,
//   4: 용띠,
//   5: 뱀띠,
//   6: 말띠,
//   7: 양띠,
//   8: 원숭이띠,
//   9: 닭띠,
//   10: 개띠,
//   11: 돼지띠,
// };
// alert(`${year_type[zodiac]}입니다.`);
const movies = prompt("1:일반 12,000원 2:3D 15,000원 3:IMAX 18,000원");
const age = prompt("나이는 몇살인가요?");
const snack = prompt("1:팝콘 5,000원 2:음료 2,000원 3:없음 0원");
const rank = prompt("1:일반 0원 2:프리미엄 5,000원 3:VIP 10,000원");
sum_price = 0;
movies_price = 0;
if (movies == 1) {
  movies_price = 12000;
} else if (movies == 2) {
  movies_price = 15000;
} else if (movies == 3) movies_price = 18000;

if (snack == 1) {
  sum_price = sum_price + 5000;
} else if (snack == 2) {
  sum_price = sum_price + 2000;
} else if (snack == 3) {
  sum_price = sum_price + 0;
}

if (rank == 1) {
  sum_price = sum_price + 0;
} else if (rank == 2) {
  sum_price = sum_price + 5000;
} else if (rank == 3) {
  sum_price = sum_price + 10000;
}
if (age <= 7) {
  sum_price = movies_price * 0.5;
} else if (age >= 8 && age <= 19) {
  sum_price = moives_price * 0.3;
} else if (age >= 65) {
  sum_price = movies_price * 0;
}
alert(`최종 결제 금액은${sum_price}원 입니다.`);
