const pizza = {
  sales: 0,
  menus: [
    { name: "불고기피자", price: 10000, stock: 3 },
    { name: "고구마피자", price: 11000, stock: 3 },
    { name: "포테이토피자", price: 12000, stock: 3 },
  ],
  order: function (menuNumber) {
    if (this.menus[menuNumber - 1].stock >= 1) {
      this.sales = this.sales + this.menus[menuNumber - 1].price;
      this.menus[menuNumber - 1].stock = this.menus[menuNumber - 1].stock - 1;
      console.log(
        `${this.menus[menuNumber - 1].name}가 판매되었습니다. 현재 매출 ${
          this.sales
        }원`
      );
    }
  },
  restock: function (menuNumber) {
    this.menus[menuNumber - 1].stock = this.menus[menuNumber - 1].stock + 1;
    console.log(
      `${this.menus[menuNumber - 1].name} 재고가 충당되었습니다. 현재 재고: ${
        this.menus[menuNumber - 1].stock
      }개`
    );
  },
  add: function (name, price, stock) {
    if ((typeof name != "string", name == "" || price < 0 || stock < 0)) {
      console.log("올바르지 않은 데이터 입니다.");
    } else {
      this.menus.push({ name: name, price: price, stock: stock });
      console.log(pizza.menus);
    }
  },
};
pizza.order(1);
pizza.restock(1);
pizza.add("베이컨피자", 20000, 3);
