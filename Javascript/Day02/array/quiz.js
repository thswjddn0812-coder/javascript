const classroom = [
  { name: "A", capacity: 20, studnet: 18, lecture: "java" },
  { name: "B", capacity: 20, studnet: 18, lecture: "python" },
  { name: "C", capacity: 20, studnet: 18, lecture: "javascript" },
];
const subject = prompt("듣고싶은 과목은 뭐니?");
if (classroom[0].lecture == subject) {
  classroom[0].studnet = classroom[0].studnet + 1;
} else if (classroom[1].lecture == subject) {
  classroom[1].studnet = classroom[1].studnet + 1;
} else if (calssroom[2].lecture == subject) {
  classroom[2].studnet = classroom[2].studnet + 1;
} else {
  prompt("없는 과목입니다.");
}
console.log(classroom);
