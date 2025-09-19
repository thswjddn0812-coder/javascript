const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const quiz1 = (x) => {
  return x * 3;
};
const quiz2 = (x) => {
  if (x < 5) {
    return x * 2;
  } else {
    return x * 3;
  }
};
const quiz3 = (x) => {
  if (x % 2 == 0) {
    return `💖`;
  } else {
    return `💕`;
  }
};
const quiz4 = (x) => {
  return x + ":00";
};  
const result1 = arr.map(quiz1);
const result2 = arr.map(quiz2);
const result3 = arr.map(quiz3);
const result4 = arr.map(quiz4);
console.log(result1);
console.log(result2);
console.log(result3);
console.log(result4);
