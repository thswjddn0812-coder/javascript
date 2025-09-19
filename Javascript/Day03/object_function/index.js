// const calculator = {
//   num: 0,
//   add: function (x, y) {
//     return x + y;
//   },
//   minus: function (x, y) {
//     return x - y;
//   },
//   multiply: function (x, y) {
//     return x * y;
//   },
//   square: function (x, y) {
//     return x ** y;
//   },
// };

// console.log(calculator.num);

// console.log(calculator.add(5, 10));
// console.log(calculator.add);
// console.log(calculator.multiply(3, 3));

// const baskinrabbins = {
//   icecream: function (flavor) {
//     return `${flavor}맛 아이스크림이 나왔습니다.`;
//   },
//   coffee: function (shots) {
//     return `${shots}번 추가된 커피가 나왔습니다.`;
//   },
//   cake: function (topping) {
//     return `${topping} 추가된 아이스케이크가 나왔습니다`;
//   },
// };
// console.log(baskinrabbins.icecream("초코"));
// console.log(baskinrabbins.coffee(5));
// console.log(baskinrabbins.cake("딸기"));

const point = {
  x: 0,
  y: 0,
  up: function () {
    this.x = this.x + 1;
  },
  down: function () {
    this.x = this.x - 1;
  },
};
point.up();
point.up();
point.up();
point.up();
point.up();
console.log(point.x);

const obj={
    hello:function(){
        alert("안뇽")
    }
}

obj.hello();
