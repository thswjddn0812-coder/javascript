const a = prompt("단어를 입력하세요");
const b = a.length;
if (b >= 10) {
  console.log("단어가 깁니다.");
}
const c = prompt("문장을 입럭하세요");
console.log(c.split(" "));

const d = prompt("단어를 입력하세요");
if (d == d.toUpperCas()) {
  console.log(d.toLowerCase());
} else if (d == d.toLowerCase()) {
  console.log(d.toUpperCase());
}

const e = prompt("이메일 입력하세용");
const f = e.includes("@");
if (f == true) {
  console.log("올바른 이메일입니다.");
} else {
  console.log("틀린 이메일입니다.");
}
