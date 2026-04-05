console.log(a); // undefined
var a = 10;

function foo() {
  console.log("foo");
}
foo(); // foo

// console.log(b); // ReferenceError
let b = 20;

// bar(); // ReferenceError
const bar = function () {
  console.log("bar");
};


/*
호이스팅은 선언이 위로 끌어올려진 것처럼 보이는 현상.

하지만 선언 종류마다 동작이 다름.
    var: 선언은 올라가고 초기값은 undefined
    let, const: 선언은 올라가지만 초기화 전 접근 불가
    function declaration: 함수 전체가 미리 사용 가능

TDZ는 let, const, class가 선언은 되었지만 아직 초기화되지 않은 구간.
엔진은 코드를 실행하기 전에 먼저 선언 정보를 수집.

console.log(a);
var a = 10;

-> 엔진 입장에서는 대략 이렇게 준비

var a; // undefined로 초기화
console.log(a);
a = 10;

반면 let과 const는 있긴 있지만 아직 못 쓰는 상태로 준비
// console.log(b); // TDZ 때문에 에러
let b = 20;

*/