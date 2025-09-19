const birth_year = window.prompt("태어난 년도");
const birth_month = window.prompt("태어년 월");
const birth_day = window.prompt("태어년 일");
const icecream_1 = window.prompt("베라에서 좋아하는 맛 1번째");
const icecream_2 = window.prompt("베라에서 좋아하는 맛 2번째");
const icecream_3 = window.prompt("베라에서 좋아하는 맛 3번째");
const elementary = window.prompt("출신 초등학교");
const middleschool = window.prompt("출신 중학교");
const highschool = window.prompt("출신 고등학교");
window.console.log(
  `당신의 터어난 때는 ${birth_year}년 ${birth_month}월 ${birth_day}일 이시군요!`
);
window.console.log(
  `당신의 초등학교 이력 \n ${elementary} \n ${middleschool}\n ${highschool}`
);
window.console.log(
  `파인트 컵에 ${icecream_1}맛 ${icecream_2}맛 ${icecream_3}맛 담아서 드립니다.`
);
