// const eng = +window.prompt("점수를 입력하세요");
// if (eng >= 90) {
//   window.console.log("A");
// } else if (eng >= 80) {
//   window.console.log("B");
// } else if (eng >= 70) {
//   window.console.log("C");
// } else if (eng >= 60) {
//   window.console.log("D");
// } else if (eng >= 50) {
//   window.console.log("E");
// } else {
//   window.console.log("ㅅㄱ");
// }

const user_int = +window.prompt("숫자입력");
if (user_int % 2 == 0 && user_int != 0) {
  window.console.log("앙의 짝수");
} else if (user_int % 2 == 1) {
  window.console.log("양의 홀수");
} else if (user_int == 0) {
  window.console.log("0");
} else if (user_int % 2 == -1) {
  window.console.log("음의 홀수");
} else {
  window.console.log("음의 짝수");
}
