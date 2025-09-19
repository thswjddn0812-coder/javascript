const coffee="americano";

coffee.length          //역할: 몇글자임? 리턴:9

coffee.includes("i")    // 역할: 포함여부 리턴:boolean true
coffee.startsWith("m")  // 역할: 시작여부 리턴:boolean flase
coffee.endsWith("o")    // 역할: 끝여부 리턴:boolean true
coffee.indexOf("r")     //역할: 몇번째 있는지 묻기 리턴:number: true
coffee.slice(0,4)       //역할: 시작-끝 짤라서 리턴 줌: amer
coffee.replace("a","k") //역할: a를 k로 바꿔줌 리턴:kmericano
coffee.replaceAll("a","k")//역할: 모든 a를 k로 바꿔줌 리턴: kermickno
coffee.split("i")         //역할: i를 기준으로 찢음 리턴:["amer","cano"]
"x".trim()                //역할: 공백 제거 리턴:"x"
coffee.repeat(5)          //역할 : 반복 리턴:americano*5
coffee.toUpperCase()      //역할: 대문자화하기 
coffee.toLowerCase()      //역할: 소문자화하기
coffee[0]     //c

const fruits=["dragonfruit","apple","mango","pineapple"]
fruits.push("orange")//맨 뒤 추가하기
fruits.pop()         //맨 뒤 삭제
fruits.unshift("grape")//맨앞 추가하기
fruits.shift();       //맨앞 삭제
