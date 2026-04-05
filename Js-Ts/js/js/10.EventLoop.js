console.log("start");

setTimeout(() => {
  console.log("timeout");
}, 0);

console.log("end");

// 출력
// start
// end
// timeout

/*
JavaScript는 기본적으로 한 번에 한 작업만 실행.
그런데 타이머, 네트워크, 사용자 이벤트 같은 비동기 작업도 처리해야 하므로,
호스트 환경(브라우저/Node.js)이 작업을 대기시켜 두었다가 적절한 시점에 콜백을 실행하게 함.
이 전체 조정 흐름이 이벤트 루프.

위 코드는 이렇게 흘러감.

console.log("start") 실행
setTimeout(..., 0)이 타이머 등록
console.log("end") 실행
전역 코드가 끝나 콜 스택이 비어짐
그제서야 타이머 콜백 실행

setTimeout(..., 0)은 “즉시 실행”이 아니라
최소 대기 시간이 지난 뒤, 스택이 비면 실행 후보가 된다는 뜻.

이벤트 루프는 다음 개념의 기반
setTimeout
setInterval
DOM 이벤트
네트워크 콜백
Promise 이후 처리
UI 렌더 타이밍 이해
*/


// 실전 문제
console.log()
// 1. 0ms 타이머가 바로 실행될 거라고 착각
// 콜 스택이 2초 동안 막혀 있으니 타이머도 기다림
setTimeout(() => console.log("timeout"), 0);

const start = Date.now();
while (Date.now() - start < 2000) {}

console.log("done");
// 출력
// done
// timeout


// 2. 긴 동기 작업이 UI를 멈춤
// 브라우저에서는 JS가 오래 실행되면 렌더링도 밀림. 스크롤 끊김, 클릭 지연, 입력 버벅임이 여기서 옴.

// 3. 타이머 정확도를 과신
/*
setTimeout(fn, 1000)은 정확히 1000ms 뒤 보장이라기보다,
최소 1000ms 이후 가능한 시점.
*/