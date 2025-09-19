const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const quiz1 = (x) => {
  return x <= 5;
};
const result1 = arr.filter(quiz1);
console.log(result1);

const quiz2 = (x) => {
  if (x == 2 || x == 5) {
    return x;
  }
};
const result2 = arr.filter(quiz2);
console.log(result2);

const quiz3 = (x) => {
  if (x % 2 == 0) {
    return x;
  }
};
const result3 = arr.filter(quiz3);
console.log(result3);

const quiz4 = (x) => {
  if (x * x <= 50) {
    return x;
  }
};
const result4 = arr.filter(quiz4);
console.log(result4);
