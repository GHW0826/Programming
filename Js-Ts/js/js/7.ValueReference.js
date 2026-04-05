let a = 10;
let b = a;
b = 20;
console.log(a); // 10
console.log(b); // 20

const obj1 = { count: 1 };
const obj2 = obj1;
obj2.count = 2;
console.log(obj1.count); // 2
console.log(obj2.count); // 2


/*
JavaScript 값은 크게 나누면 이렇게 볼 수 있음.

원시값(primitive): number, string, boolean, null, undefined, symbol, bigint
객체(object): object, array, function 등

원시값은 복사하면 값 자체가 복사되고,
객체는 변수 안에 객체를 가리키는 참조값이 들어 있음.

obj2 = obj1은 객체를 통째로 복사한 게 아니라,
같은 객체를 가리키는 참조값을 복사한 것.

그래서 obj2.count = 2를 하면 obj1.count도 같이 2가 됨.
*/

console.log();

// 1. 함수 인자 전달도 같은 원리
// 많이들 객체는 참조로 전달된다라고 말하는데, 더 정확히는:
// 참조값이 복사되어 전달된다.
// 즉 함수 안에서 매개변수 user를 다른 객체로 재할당해도 원본 변수는 안 바뀌고,
// 같은 객체를 수정(mutate) 하면 원본이 바뀝니다.
function change(num, user) {
  num = 999;
  user.name = "Lee";
}

let score = 100;
const user = { name: "Kim" };

change(score, user);

console.log(score);     // 100
console.log(user.name); // Lee

console.log();

// 실전 생기는 문제
// 1. 함수가 원본 객체를 몰래 바꿈
// API 이름만 보고는 새 객체 반환하겠지라고 생각하지만 원본을 바꿔버리는 경우가 많음.
function updateUser(user) {
  user.name = "Park";
}

const user11 = { name: "Kim" };
updateUser(user11);

console.log(user11.name); // Park

console.log();

// 2. const면 객체도 안 바뀐다고 오해
const user22 = { name: "Kim" };
user22.name = "Lee"; // 가능


// 3. 배열/객체 비교가 예상과 다름
// 내용이 같아도 서로 다른 객체이면 false.
console.log({} === {}); // false
console.log([] === []); // false