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


/*

실행 컨텍스트는 코드가 실행되기 위한 환경 묶음입니다.
함수가 호출될 때마다 그 함수만의 실행 컨텍스트가 생기고, 
이 컨텍스트들이 콜 스택에 쌓였다가 빠짐.

1.전역 코드가 실행되면서 전역 실행 컨텍스트가 만들어집니다.
2.first()를 호출하면 first 실행 컨텍스트가 스택에 올라갑니다.
3.second()를 호출하면 second 실행 컨텍스트가 그 위에 올라갑니다.
4.second가 끝나면 스택에서 빠집니다.
5.그다음 first가 이어서 실행되고, 끝나면 빠집니다.
6.마지막으로 전역 코드가 끝납니다.

*/