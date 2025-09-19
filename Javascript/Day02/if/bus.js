const user_age = +window.prompt("나이를 입력하세요");
const bus_list = +window.prompt(
  "노선 종류를 입력하세요 (1.시내버스 2.광역버스 3.마을버스)"
);
const bus1 = 1200;
const bus2 = 2000;
const bus3 = 1000;
if (user_age <= 7 && user_age >= 65) {
  window.alert("무료입니다.");
} else if (user_age >= 8 && user_age <= 19 && bus_list == 1) {
  bus1_discount = bus1 * 0.7;
  window.alert(`가격은 ${bus1_discount} 입니다.`);
} else if (user_age >= 8 && user_age <= 19 && bus_list == 2) {
  bus1_discount = bus2 * 0.7;
  window.alert(`가격은 ${bus1_discount} 입니다.`);
} else if (user_age >= 8 && user_age <= 19 && bus_list == 3) {
  bus1_discount = bus3 * 0.7;
  window.alert(`가격은 ${bus1_discount} 입니다.`);
}