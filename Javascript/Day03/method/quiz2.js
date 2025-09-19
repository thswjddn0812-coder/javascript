const password = prompt("비밀번호를 입력하세요");
if (password.length >= 4 && password.length <= 12) {
  if (
    password.includes("@") ||
    password.includes("!") ||
    password.includes("#")
  ) {
    if (password.startsWith("it")) {
      console.log("비밀번호를 만들었습니다.");
    } else {
      console.log("it가 없습니다.");
    }
  } else {
    console.log("!@#가 없습니다.");
  }
} else {
  console.log("비밀번호 길이가 맞지 않습니다.");
}
