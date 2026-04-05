const x = 1;

function first() {
  const y = 2;
  console.log("first start");

  second();

  console.log("first end");

  function second() {
    const z = 3;
    console.log(x, y, z);
  }
}

first();
console.log("global end");

// 출력
// first start
// 1 2 3
// first end
// global end

for (var i = 0; i < 3; i++) {
  setTimeout(() => {
    console.log("var:", i);
  }, 0);
}
// 출력
// var: 3
// var: 3
// var: 3

/*
변수는 어디서 호출되었는지가 아니라 어디서 선언되었는지 기준으로 찾는다.
이걸 렉시컬 스코프라고 합니다.

서로 같은 이름이어도 가장 가까운 스코프의 변수가 우선
스코프는 변수에 접근할 수 있는 범위입니다.
    전역 스코프
    함수 스코프
    블록 스코프

이 개념은 다음에 직접 연결됨.
    지역 변수 캡슐화
    함수 내부 상태 분리
    모듈 설계
    클로저
    반복문과 콜백


var는 블록 스코프가 아니라 함수 스코프라서
반복문이 끝난 뒤 하나의 i만 남음.

*/