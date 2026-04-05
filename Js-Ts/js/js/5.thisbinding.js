"use strict";
function showThis() {
  console.log("default:", this);
}
showThis(); // strict mode에서는 undefined

const user = {
  name: "Kim",
  show() {
    console.log("method:", this.name);
  },
};
user.show(); // method: Kim

const detached = user.show;
try {
  detached();
} catch (e) {
  console.log("detached error:", e.message);
}

const bound = user.show.bind(user);
bound(); // method: Kim

console.log();



// 대표 규칙
// 1. 기본 바인딩
// strict mode가 아니면 브라우저에서는 window가 될 수 있음.
"use strict";
function f() {
  console.log(this);
}
f(); // undefined

// 2. 암시적 바인딩(객체.메서드())
const obj = {
  name: "Kim",
  show() {
    console.log(this.name);
  },
};
obj.show(); // Kim

// 3. 명시적 바인딩
function show() {
  console.log(this.name);
}
const user3 = { name: "Kim3" };
show.call(user3);  // Kim3
show.apply(user3); // Kim3
const bound3 = show.bind(user3);
bound3(); // Kim

// 4. new 바인딩
function Person(name) {
  this.name = name;
}
const p = new Person("Kim4");
console.log(p.name); // Kim

// 5. 화살표 함수
// 화살표 함수는 this가 없다. 화살표 함수 내부에서 this를 참조하면 외부에서 this를 찾음.
const obj5 = {
  name: "Kim5",
  normal() {
    console.log("normal:", this.name);
  },
  arrow: () => {
    console.log("arrow:", this?.name);
  },
};
obj5.normal(); // Kim
obj5.arrow();  // 대부분 undefined


// example
// 콜백 this 유지
const timer = {
  seconds: 0,
  start() {
    setTimeout(() => {
      this.seconds += 1;
      console.log(this.seconds);
    }, 1);
  },
};
timer.start();

console.log();

// 주의점
// 1. 메서드를 떼어서 전달하면 this가 사라짐.
// 이 경우 show는 더 이상 user.show() 형태로 호출되지 않기 때문에 this가 깨짐
const user11 = {
  name: "Kim11",
  show() {
    console.log(this.name);
  },
};
setTimeout(user11.show, 0); // this 유실
setTimeout(user11.show.bind(user11), 0);

// 2. 객체 메서드를 화살표 함수로 정의해서 실수
// 객체 자신을 this로 쓰고 싶은데 화살표 함수로 만들면 기대와 다르게 동작

// 3. 클래스 메서드 콜백 전달
// 프론트엔드나 이벤트 코드에서 메서드를 그대로 넘겼다가 this가 깨지는 문제

/*
this는 함수가 어떻게 호출되었는지에 따라 결정되는 값
this는 함수가 어디에 정의되었는지보다 어떻게 호출되었는지가 더 중요.
단, 화살표 함수는 예외다. 화살표 함수는 자기 this가 없다.
*/