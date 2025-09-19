const title = prompt("영화 제목을 입력하세요");
const seat = prompt("영화 좌석을 입력하세요");
const startTime = prompt("영화 시작시간을 입력하세요");
// if(movies=="String"){
//     if(movies_seat==)
// }else{
//     console.log(error[0])
// }

// const quiz = {
//   movies: [{ name: movie, seat: movies_seat, movies_time: moives_time }],
//   time: function () {
//     quiz.movies[0].movies_time = quiz.movies[0].movies_time + movies_time;
//   },
// };

function maketicket(title, seat, startTime) {
  if (
    typeof title != "string" ||
    typeof seat != "string" ||
    typeof startTime != "string"
  )
    return "에러입니다.";
  return {
    title: title,
    seat: seat,
    startTime: startTime,
    endTime: String(parseInt(startTime) + 2) + "00",
  };
}
console.log();
