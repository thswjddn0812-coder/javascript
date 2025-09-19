// const fruits = [
//   "watermelon",
//   "apple",
//   "melon",
//   "grape",
//   "banana",
//   "peach",
//   "kiwi",
//   "pineapple",
//   "strawberry",
//   "orange",
//   "plum",
// ];

// const quiz1 = (x) => {
//   return x.length >= 6;
// };
// const result1 = fruits.filter(quiz1);
// console.log(result1);

// const quiz2 = (x) => {
//   if (x.includes("m")) {
//     return false;
//   }
// };
// const result2 = fruits.filter(quiz2);
// console.log(result2);

// const quiz = (x) => {
//   return !(
//     x.startsWith("a") ||
//     x.startsWith("e") ||
//     x.startsWith("i") ||
//     x.startsWith("o") ||
//     x.startsWith("u")
//   );
// };
// const result1 = fruits.filter(quiz);
// console.log(result1);

// result2 = fruits.filter = (x) =>
//   (["i", "p", "k", "z", "q", "v"].some = (v) => x.startsWith("v"));
// console.log(result2);

const fruits = [
  "watermelon",
  "apple",
  "melon",
  "grape",
  "banana",
  "peach",
  "kiwi",
  "pineapple",
  "strawberry",
  "orange",
  "plum",
];
const result = fruits
  .filter((x) => x.length <= 5)
  .filter(
    (x) =>
      !(
        x.startsWith("a") ||
        x.startsWith("e") ||
        x.startsWith("i") ||
        x.startsWith("o") ||
        x.startsWith("u")
      )
  )
  .map((x) => x.toUpperCase());
console.log(result);

// const result = fruits
//   .filter((v) => v.includes("i") || v.includes("e"))
//   .filter((v) => v.length >= 4)
//   .map((v) => v.toUpperCase());

// console.log(result);
