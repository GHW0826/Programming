const fs = require("fs");

console.log("start");

fs.readFile("test.txt", "utf8", (err, data) => {
  if (err) throw err;
  console.log("file:", data);
});

console.log("end");

// 출력 예시
// start
// end
// file: ...

/*
Node.js는 JavaScript를 서버에서도 실행할 수 있게 한 런타임.
핵심 특징 중 하나가 논블로킹 I/O.

즉, 파일 읽기/네트워크 요청/DB 대기 같은 작업을 처리하는 동안
메인 실행 흐름을 오래 막지 않고 다음 일을 계속할 수 있게 설계되어 있음.

동작
위 코드에서 fs.readFile은 파일 읽기를 요청하고,
완료되면 콜백이 나중에 실행.

1."start" 출력
2.파일 읽기 작업 요청
3."end" 출력
4.파일 읽기 완료 후 콜백 실행

반면 동기 버전은 다릅
이 경우 파일을 다 읽을 때까지 다음 줄이 진행되지 않음
const fs = require("fs");

console.log("start");
const data = fs.readFileSync("test.txt", "utf8");
console.log("file:", data);
console.log("end");
*/


// 사용 예제
// 1. HTTP 서버
// 요청을 비동기로 처리하면서 다른 작업도 계속 받을 수 있음
const http = require("http");
const server = http.createServer((req, res) => {
  setTimeout(() => {
    res.end("hello");
  }, 1000);
});
server.listen(3000);

// 2. Promise 기반 파일 처리
const fs = require("fs/promises");
async function main() {
  const text = await fs.readFile("test.txt", "utf8");
  console.log(text);
}
main();


// 실전 문제

// 1. CPU-bound 작업은 여전히 이벤트 루프를 막음
// Node.js가 논블로킹이라고 해서 모든 작업이 자동으로 빠른 건 아님.
// 이런 코드는 5초 동안 이벤트 루프를 막아 다른 요청도 지연시킬 수 있음.
// Node.js는 I/O 대기에는 강하지만, 무거운 CPU 연산에는 약할 수 있다
const http = require("http");

http.createServer((req, res) => {
  const start = Date.now();
  while (Date.now() - start < 5000) {} // CPU 점유
  res.end("done");
}).listen(3000);

// 2. readFileSync, writeFileSync를 서버 요청 처리 안에서 사용
// 동기 I/O는 그 시간 동안 전체 처리량을 떨어뜨릴 수 있음.

// 3. 콜백 지옥
// 이런 문제 때문에 Promise / async-await를 더 많이 씀
fs.readFile("a.txt", "utf8", (err, a) => {
  fs.readFile("b.txt", "utf8", (err, b) => {
    fs.readFile("c.txt", "utf8", (err, c) => {
      console.log(a, b, c);
    });
  });
});

// 4. 에러 전파 누락
// 비동기 처리에서는 try/catch로 다 안 잡히는 경우가 있어
// Promise 체인, await, 콜백 에러 처리 전략을 명확히 해야 함.

// 5. 대용량 데이터에 readFile 남용
// 큰 파일 전체를 메모리에 한 번에 올리면 비효율적입니다.
// 이럴 때는 스트림이 더 적합
const fs = require("fs");
const stream = fs.createReadStream("bigfile.txt", "utf8");
stream.on("data", chunk => {
  console.log("chunk:", chunk.length);
});