// math.js
export function add(a, b) {
  return a + b;
}

export const PI = 3.14;


/*
모듈은 코드를 파일 단위로 나누고,
필요한 기능만 내보내고(import/export) 사용하는 구조

JavaScript에서 중요한 모듈 시스템은 크게 두 가지.
    ESM(ECMAScript Modules): import/export
    CommonJS: require/module.exports
*/

// 동작
// 1.ESM
// user.js
export const name = "Kim";
export function sayHello() {
  console.log("hello");
}
// 기본 내보내기(default export)도 가능
// logger.js
export default function log(message) {
  console.log(message);
}

// 2. CommonJS
// Nodejs 전통방식
// math.cjs
function add1(a, b) {
  return a + b;
}

module.exports = { add1 };


// 사용 예제
// 1. 기능분리
// api.js
export async function fetchUsers() {
  const res = await fetch("/api/users");
  return res.json();
}

// 2. 공통 유틸 분리
// format.js
export function formatPrice(price) {
  return `${price.toLocaleString()}원`;
}


// 실전 문제
// 1. ESM / CommonJS 섞다가 import 에러
// 환경별로 설정이 다르면 아래 같은 문제가 남
// Cannot use import statement outside a module
// require is not defined
// default export / named export 혼동

// 2. 순환 참조(circular dependency)
// 이런 구조는 초기화 순서가 꼬여서 undefined가 나올 수 있음
/*
// a.js
import { b } from "./b.js";
export const a = "a";

// b.js
import { a } from "./a.js";
export const b = "b";
*/

// 3. side effect 모듈
// 이런 파일은 import만 해도 실행되기 때문에 추적이 어려워짐
/*
// setup.js
console.log("side effect");
window.appReady = true;
*/

// 4. 트리 셰이킹 기대와 현실
// ESM은 트리 셰이킹에 유리하지만,
// side effect가 있거나 번들 설정이 안 맞으면 기대만큼 줄어들지 않습니다.