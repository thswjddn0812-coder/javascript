// const coffee = ["americano", "latte", "mocha", "flat white"];

// const result1 = coffee.map((v) => v.toUpperCase());

// const result2 = coffee.filter((v) => v.includes("e"));

// const result3 = coffee.some((v) => v.includes("mo") || v.includes("no"));

// console.log(result1);
// console.log(result2);
// console.log(result3);

//find 첫번째로 찾은 애만 값으로 돌려줌
//findIndex 첫번째로 찾은 애의 배열 인덱스값을 돌려줌
// const result4 = coffee.find((v) => v.length <= 5);
// const result5 = coffee.findIndex((v) => v.length <= 5);
// console.log(result4);
// console.log(result5);

// const words = ["ice", "cream", "cake", "jmt"];
// const a6 = words.join(" "); // ice cream cake jmt
// console.log(a6);

const arr = [1, 2, 3, 4, 5];
const result = arr.reduce((a, c) => {
  console.log(`a:${a} c:${c}`);
  return a + c;
});
console.log(result);

const coffee = ["americano", "latte", "mocha", "flatwhite"];
const result1 = coffee.join();
console.log(result1.length);

coffee.localeCompare((v) => v.length).reduce((a, c) => a + c);
