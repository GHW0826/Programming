function makeCounter() {
  let count = 0;

  return function () {
    count += 1;
    console.log(count);
  };
}

const counter1 = makeCounter();
counter1(); // 1
counter1(); // 2
counter1(); // 3

const counter2 = makeCounter();
counter2(); // 1


function outer() {
  let value = 1;

  setTimeout(() => {
    console.log(value);
  }, 1000);
  value = 2;
}
outer();
// 출력: 2



// 1. 상태 은닉
function createBankAccount() {
  let balance = 0;

  return {
    deposit(amount) {
      balance += amount;
    },
    getBalance() {
      return balance;
    },
  };
}
const account = createBankAccount();
account.deposit(100);
console.log(account.getBalance()); // 100



// 2. Factory
function createLogger(prefix) {
  return function (message) {
    console.log(`[${prefix}] ${message}`);
  };
}

const info = createLogger("INFO");
const error = createLogger("ERROR");
info("server started");
error("connection failed");

/*
클로저는 함수가 자신이 선언된 바깥 스코프의 변수에 계속 접근할 수 있는 현상.
makeCounter()는 실행이 끝났는데도, 반환된 내부 함수는 count를 기억.

makeCounter()가 끝나면 원래라면 지역 변수 count는 사라질 것 같지만,
반환된 내부 함수가 그 변수에 대한 참조를 가지고 있어서 살아 있음.
클로저는 값을 복사하는 게 아니라, 변수가 있는 환경과 연결을 유지한다.


문제점
메모리 유지 : 클로저가 큰 데이터를 붙잡고 있으면 메모리가 오래 살아남음.
이 핸들러가 오래 유지되면 hugeData도 같이 살아있을 수 있음.
function createHandler(hugeData) {
  return function () {
    console.log(hugeData.length);
  };
}

비동기 코드에서 예상과 다른 값.
클로저는 현재 값을 계속 보므로, 
나중에 실행되는 콜백이 개발자가 기대한 옛날 값이 아니라 최신 값을 볼 수 있음.

프레임워크에서 stale closure 문제
순수 JS보다 React 같은 환경에서 더 자주 보이는데,
이전 렌더 시점의 값을 잡고 있는 함수 때문에 예상과 다른 상태를 읽는 문제가 생김.
근본 원리는 여전히 클로저.
*/