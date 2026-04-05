console.log("5" + 1); // "51"
console.log("5" - 1); // 4

console.log(Boolean(""));   // false
console.log(Boolean("0"));  // true
console.log(Boolean(0));    // false
console.log(Boolean([]));   // true

console.log(0 == false);          // true
console.log(0 === false);         // false
console.log(null == undefined);   // true
console.log(null === undefined);  // false
console.log([] == false);         // true

/*
JavaScript는 필요할 때 값을 자동으로 다른 타입으로 바꾸는 경우가 많음.
이걸 타입 강제 변환이라고 함.

또 비교 연산에서는 ==와 ===가 매우 다르게 동작.

==: 느슨한 비교, 필요하면 타입 변환
===: 엄격한 비교, 타입까지 같아야 함

실전에서는 다음에서 자주 등장합.
    폼 입력값 처리
    URL query string 파싱
    API 응답 값 검증
    조건문 분기
    기본값 처리
*/

// 1. +는 문자열 연결이 될 수 있음
// 2. -, *, /는 숫자 변환을 시도
// 3. truthy / falsy
//  if (value)에서 false로 취급되는 대표 값:
//      false
//      0
//      -0
//      0n
//      ""
//      null
//      undefined
//      NaN
//  이 외 대부분은 truthy
// Boolean("0"); // true
// Boolean([]);  // true
// Boolean({});  // true

console.log();

// 실전 생기는 문제
// 1. if (value)로 검사했다가 0을 놓침
// 0은 유효한 값인데도 falsy라서 없음처럼 처리
const price = 0;
if (price) {
  console.log("price exists");
} else {
  console.log("treated as empty");
}

if (price !== null && price !== undefined) {
  console.log("value exists");
}

console.log();

// 2. 폼 입력은 대부분 문자열
const input = "10";
console.log(input + 1); // "101"
console.log(Number(input) + 1); // 11

console.log();

// 3. == 때문에 예측하기 어려운 비교
// 기본 비교는 ===를 사용한다.
// 필요한 경우에만 명시적으로 형변환.
console.log([] == false); // true

console.log();

// 4. 예외적으로 == null은 의도적으로 쓰기도 함
let value;
if (value == null) {
  // null 또는 undefined 둘 다 잡음
  console.log("value is null or undefined");
}