// const happy = () => {
//   console.log("해피해피해피");
//   console.log("해피해피해피");
//   console.log("해피해피해피");
// };
// const test = (x) => {
//   console.log("테스트 시작");
//   x();
//   console.log("테스트 끝");
// };

// test(happy);
// test(happy());

const kimchi = () => {
  console.log("김치 넣기");
  console.log("밥 볶기");
};

const ramen = () => {
  console.log("물 끓이기");
  console.log("스프넣고 면넣기");
};

const eggfry = () => {
  console.log("기름 두르기");
  console.log("뒤집기");
};

const cook = (x) => {
  console.log("❤요리 시작❤");
  x();
  console.log("💖요리 끝💖");
};
cook(kimchi);
cook(eggfry);
cook(ramen);
