function createUser() {
  const user = {
    name: "Kim",
    age: 30,
  };
  return user;
}

let a = createUser();
let b = a;

a = null; // 아직 b가 user를 참조 중
console.log(b.name); // Kim

b = null; // 이제 누구도 이 객체를 참조하지 않음
// 이후 어느 시점엔가 GC 대상이 될 수 있음

/*
JavaScript는 개발자가 직접 free() 같은 메모리 해제를 하지 않고,
엔진이 더 이상 도달할 수 없는 객체를 자동으로 정리.
이 작업을 가비지 컬렉션(Garbage Collection) 이라 함.

안 쓰는 것처럼 보이는 객체가 아니라,
루트(root)에서 더 이상 도달할 수 없는 객체가 정리 대상이 됨

루트 예시
    전역 변수
    현재 실행 중인 함수의 지역 변수
    클로저가 붙잡고 있는 변수
    DOM에서 연결된 참조
    이벤트 리스너에 의해 살아 있는 객체

현대 JS 엔진은 보통 mark-and-sweep(마크 앤 스윕) 계열 방식을 씀.
    1. 루트에서 시작해서 도달 가능한 객체들을 표시(mark)
    2. 표시되지 않은 객체는 더 이상 접근 불가로 판단
    3. 그 객체들을 회수(sweep)

GC는 즉시 일어나지 않음.
언제 회수할지는 엔진이 결정
*/

// 예
// 원래 객체를 가리키는 참조가 사라졌다면, 이후 GC 시점에 회수 대상이 됨
let obj = { value: 1 };
obj = null;

console.log();
// 1. 큰 데이터 사용 후 참조 끊기
let cache1 = new Array(1000000).fill("data");
// 사용 끝
cache1 = null;


console.log();
// 2. 클로저가 상태를 계속 유지
function createCounter() {
  let count = 0;
  return () => ++count;
}

const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2


console.log();
// 실전 문제
// 1. 이벤트 리스너를 안 지워서 메모리 누수
// SPA, 모달, 탭 UI, 커스텀 컴포넌트에서 자주 생김
const button = document.getElementById("btn");
function handleClick() {
  console.log("clicked");
}

button.addEventListener("click", handleClick);
// 나중에 DOM에서 button을 제거했는데
// 리스너를 정리하지 않으면 참조가 남아 메모리 유지 가능

// 정리
button.removeEventListener("click", handleClick);

console.log();
// 2. 클로저가 큰 객체를 오래 붙잡음
// handler가 살아 있는 한 hugeData도 살아 있을 수 있음
function createHandler() {
  const hugeData = new Array(1000000).fill("x");
  return function () {
    console.log(hugeData.length);
  };
}

const handler = createHandler();

console.log();
// 3. 전역 캐시를 무제한으로 쌓음
// 캐시 만료 정책 없이 계속 넣으면 메모리가 계속 증가
const cache2 = {};
function save(key, value) {
  cache2[key] = value;
}

console.log();
// 4. 타이머 / 인터벌 정리 안 함
const id = setInterval(() => {
  console.log("running...");
}, 1000);

// 필요 없어졌는데 clearInterval 안 하면 계속 살아 있음