function Animal(name) {
  this.name = name;
}

Animal.prototype.say = function () {
  console.log(`${this.name} makes a sound`);
};

const dog = new Animal("Coco");

dog.say(); // Coco makes a sound

console.log(Object.getPrototypeOf(dog) === Animal.prototype); // true
console.log(Object.getPrototypeOf(Animal.prototype) === Object.prototype); // true

console.log(dog.hasOwnProperty("name")); // true
console.log(dog.hasOwnProperty("say"));  // false
console.log("say" in dog);               // true

/*
JavaScript 객체는 프로토타입 기반으로 동작.
어떤 프로퍼티를 찾을 때 자기 자신에게 없으면 프로토타입 체인을 따라 올라가며 찾음.

dog.say()를 호출할 때 dog 객체 자체에는 say가 없음.
그러면 엔진이 dog의 프로토타입인 Animal.prototype을 봄.
거기 say가 있으니 그 함수를 실행.

1. dog에서 say 찾기
2. 없으면 Animal.prototype에서 찾기
3. 거기도 없으면 더 위로 올라가기
4. 최종적으로 Object.prototype
5. 끝까지 없으면 undefined

*/

console.log();


// 사용 예제
// 1. 인스턴스끼리 메서드 공유
// 장점은 sayHello 함수가 인스턴스마다 새로 만들어지지 않는다는 점
function User(name) {
  this.name = name;
}

User.prototype.sayHello = function () {
  console.log(`Hello, ${this.name}`);
};

const u1 = new User("A");
const u2 = new User("B");
u1.sayHello();
u2.sayHello();

console.log();


// 2. class 문법
// class는 새 상속 모델이 아니라, 프로토타입 문법을 더 읽기 쉽게 감싼 문법
class Animal2 {
  constructor(name) {
    this.name = name;
  }

  say() {
    console.log(`${this.name} says hi`);
  }
}

console.log();

// 실전에서 자주 생기는 문제
// 1. 생성자 안에서 메서드를 만들면 인스턴스마다 함수가 새로 생김
// 이 방식은 인스턴스가 많아질수록 메모리를 더 씀.
// 공유 가능한 메서드는 보통 프로토타입에 둠.
function BadUser(name) {
  this.name = name;
  this.sayHello = function () {
    console.log(this.name);
  };
}

// 2. 상속된 프로퍼티와 자기 프로퍼티를 혼동
// hasOwnProperty: 자기 것만
// in: 체인 전체 포함
console.log(dog.hasOwnProperty("say")); // false
console.log("say" in dog); // true

// 3. 빌트인 프로토타입 오염
// 이런 코드는 팀 프로젝트나 라이브러리 환경에서 충돌을 일으키기 쉬움.
// 실무에서는 매우 조심
Array.prototype.custom = function () {};