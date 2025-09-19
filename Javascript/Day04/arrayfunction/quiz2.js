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
// -----------------------------//
const quiz1 = (x) => {
  return x.length;
};
const result1 = fruits.map(quiz1);
console.log(result1);
// -----------------------------//
const quiz2 = (x) => {
  if (x.length >= 6) {
    return x.toUpperCase();
  } else {
    return x.toLowerCase();
  }
};
const result2 = fruits.map(quiz2);
console.log(result2);
// -----------------------------//
const quiz3 = (x) => {
  if (x.includes("a") || x.includes("e")) {
    return `꿀맛`;
  } else {
    return `노맛`;
  }
};
const result3 = fruits.map(quiz3);
console.log(result3);
// -----------------------------//
const quiz4 = (x) => {
  return x[0].toUpperCase() + x.slice(1, x.length);
};
const result4 = fruits.map(quiz4);
console.log(result4);
// -----------------------------//
const quiz5 = (x) => {
  return { name: x, length: x.length };
};
const result5 = fruits.map(quiz5);
console.log(result5);
