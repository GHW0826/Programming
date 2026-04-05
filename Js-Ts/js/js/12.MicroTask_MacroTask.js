console.log("A");

setTimeout(() => {
  console.log("B - timeout");
}, 0);

Promise.resolve().then(() => {
  console.log("C - promise then");
});

queueMicrotask(() => {
  console.log("D - queueMicrotask");
});

console.log("E");

// 출력
// A
// E
// C - promise then
// D - queueMicrotask
// B - timeout

/*

이벤트 루프에서 대기 중인 작업들은 같은 우선순위가 아님
현재 동기 코드가 끝나면 Microtask를 먼저 모두 비운 뒤 다음 Macrotask로 넘어간다

Microtask
    Promise.then
    catch
    finally
    queueMicrotask
    await 이후 이어지는 코드
Macrotask(Task)
    setTimeout
    setInterval
    DOM 이벤트
    기타 호스트 작업

*/

console.log();

// 사용 예제
// 1. await도 Microtask 기반
async function test() {
  console.log("start");
  await Promise.resolve();
  console.log("after await");
}

test();
console.log("outside");

// 출력
// start
// outside
// after await

console.log();
// 실전 문제
// 1. setTimeout(..., 0)보다 Promise가 먼저 실행됨
setTimeout(() => console.log("timeout"), 0);
Promise.resolve().then(() => console.log("promise"));

// 출력
// promise
// timeout

// 2. 테스트 코드가 순서 때문에 실패
// 비동기 테스트에서 왜 then이 먼저 돌지? 같은 문제가 자주 나옴
// 원인은 대부분 microtask/macrotask 우선순위 차이.

// 3. microtask를 너무 많이 쌓으면 렌더/타이머가 밀림
// microtask는 다음 macrotask로 넘어가기 전에 전부 처리.
// 그래서 microtask를 계속 생성하면 타이머나 렌더가 지연될 수 있음.

