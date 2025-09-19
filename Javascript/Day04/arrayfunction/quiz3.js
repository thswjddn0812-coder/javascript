const venti = [
  { name: "iced americano", price: 2000, shots: 2 },
  { name: "latte", price: 3000, shots: 2 },
  { name: "iced mocha", price: 3000, shots: 2 },
  { name: "strawberry", price: 4000, shots: 0 },
  { name: "mango ade", price: 3500, shots: 0 },
];

const quiz1 = (x) => {
  x.shots = x.shots + 1;
  return x;
};
const result1 = venti.map(quiz1);

console.log(result1);

const quiz2 = (x) => {
  if (x.price >= 3500) {
    x.price = x.price + 500;
    return x;
  } else {
    x.price = x.price + 200;
    return x;
  }
};
const result2 = venti.map(quiz2);
console.log(result2);

const quiz3 = (x) => {
  return "venti " + x.name;
};
const result3 = venti.map(quiz3);
console.log(result3);
