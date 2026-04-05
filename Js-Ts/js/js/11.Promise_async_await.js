function fetchUser(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id === 0) {
        reject(new Error("invalid id"));
        return;
      }

      resolve({ id, name: "Kim" });
    }, 500);
  });
}

fetchUser(1)
  .then((user) => {
    console.log("then:", user.name);
    return user.id;
  })
  .then((id) => {
    console.log("next then:", id);
  })
  .catch((err) => {
    console.error("catch:", err.message);
  })
  .finally(() => {
    console.log("finally");
  });

async function main() {
  try {
    const user = await fetchUser(1);
    console.log("await:", user.name);
  } catch (err) {
    console.error("await error:", err.message);
  }
}

main();

/*
Promise는 미래에 완료될 작업의 결과를 나타내는 객체.

상태는 3가지.
pending
fulfilled
rejected

async-await는 Promise를 더 읽기 쉽게 쓰기 위한 문법

Promise 체인
fetchUser(1)
  .then(...)
  .catch(...)
  .finally(...)

  성공하면 then
실패하면 catch
성공/실패와 상관없이 마지막 정리는 finally

async-await
async function main() {
  const user = await fetchUser(1);
}

async 함수는 항상 Promise를 반환
await는 Promise가 끝날 때까지 그 함수 내부만 잠시 멈춘 것처럼 보이게 함
JS 전체 스레드를 멈추는 게 아님

async function f() {
  return 1;
}

f().then(console.log); // 1
return 1이어도 실제로는 Promise.resolve(1) 같은 형태로 감싸짐
*/


console.log()
// 사용 예제
// 1. 순차 처리
async function run() {
  const user = await fetchUser(1);
  console.log(user);
}
run();

console.log()
// 2. 병렬 처리
// 서로 독립인 작업이면 await를 연달아 쓰는 것보다 Promise.all이 훨씬 나음
function fetchPosts() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(["post1", "post2"]), 500);
  });
}

async function run2() {
  const [user, posts] = await Promise.all([
    fetchUser(1),
    fetchPosts(),
  ]);

  console.log(user, posts);
}
run2();

console.log()


// 실전 문제
// 1. await를 무조건 순차로 써서 성능 손해
// 이건 순차 실행입니다.
// 둘이 독립이면 병렬로 바꿔야 함
async function run() {
  const user = await fetchUser(1);
  const posts = await fetchPosts();
}


// 2. 에러 처리를 빼먹음
// try/catch가 없으면 unhandled rejection으로 이어질 수 있음
async function run() {
  const user = await fetchUser(0); // reject
}

// 3. then 안에서 return 빠뜨림
fetchUser(1)
  .then((user) => {
    fetchPosts(user.id); // return 없음
  })
  .then((posts) => {
    console.log(posts); // undefined일 수 있음
  });

// 4. Promise executor는 즉시 실행됨
// Promise를 만드는 순간 executor는 바로 실행됩니다.
// 나중에 실행되는 건 then에 등록한 후속 처리
console.log("A");

new Promise((resolve) => {
  console.log("B");
  resolve();
}).then(() => {
  console.log("C");
});

console.log("D");
// 출력
// A
// B
// D
// C