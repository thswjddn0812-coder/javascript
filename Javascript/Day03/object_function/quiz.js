// const venti = {
//   sales: 0,
//   menus: [
//     { name: "아아", price: 2000 },
//     { name: "아이스라떼", price: 3000 },
//     { name: "에이드", price: 4000 },
//   ],
//   sell: function (num) {
//     this.sales = this.sales + this.menus[num - 1].price;
//     console.log(
//       `${this.menus[num - 1].name} 가 팔렸고 가격은 ${
//         this.menus[num - 1].price
//       }입니다.`
//     );
//     console.log(`총 결제 금액은 ${this.sales}입니다.`);
//   },
// };
// venti.sell(1);
// venti.sell(2);
// venti.sell(3);

const subway = {
  sales: 0,
  menus: [
    { name: "서브웨이클럽", price: 7000, stock: 3 },
    { name: "BLT", price: 7500, stock: 2 },
    { name: "에그마요", price: 5000, stock: 2 },
    { name: "쉬림프", price: 8000, stock: 0 },
  ],
  sell: function (num) {
    if (this.menus[num - 1].stock > 0) {
      this.sales = this.sales + this.menus[num - 1].price;
      console.log(
        `${this.menus[num - 1].name}이 팔렸고 가격은 ${
          this.menus[num - 1].price
        }입니다 남은 재고는 ${(this.menus[num - 1].stock =
          this.menus[num - 1].stock - 1)} 입니다.`
      );
      console.log(`총 매출은 ${this.sales}입니다.`);
    } else if (this.menus[num - 1].stock == 0) {
      console.log("다 판매되었습니다.");
    }
  },
  plus: function (num2) {
    this.menus[num2 - 1].stock = this.menus[num2 - 1].stock + 1;
    console.log(
      `${this.menus[num2 - 1].name}은 재고가 1개 추가로 생겨서${
        this.menus[num2 - 1].stock
      } 남았습니다.`
    );
  },
};
subway.sell(1);
subway.sell(1);
subway.sell(2);
subway.sell(2);
subway.plus(1);
subway.plus(1);
subway.plus(2);
subway.plus(2);
