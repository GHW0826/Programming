async function loadUsers() {
  const res = await fetch("https://api.example.com/users");
  const data = await res.json();
  console.log(data);
}

loadUsers();

/*
브라우저 기반 JS는 서버와 통신할 때 HTTP를 사용.
지식:
    HTTP 메서드 (GET, POST, PUT, PATCH, DELETE)
    상태 코드 (200, 201, 400, 401, 403, 404, 500)
    헤더
    CORS
    쿠키
    브라우저 스토리지
*/

// 동작
// 1. HTTP 요청/응답
fetch("/api/login", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    email: "test@example.com",
    password: "1234",
  }),
});

// 2. CORS
// 브라우저는 기본적으로 다른 출처(origin) 로 보내는 요청에 제한을 둠.
// 출처는 보통 이 3개 조합.
    // 프로토콜
    //호스트
    // 포트
// 예를 들어:
// http://localhost:3000
// http://localhost:8080
// 포트가 다르면 다른 출처입니다.
// 서버가 적절한 CORS 헤더를 내려줘야 브라우저가 응답을 허용

// 3. 쿠키
// 브라우저가 저장하고 자동으로 전송하는 데이터.
// 서버가 Set-Cookie를 내려주면 저장될 수 있음.

// 4. 스토리지
// localStorage: 브라우저에 오래 저장
// sessionStorage: 탭 세션 동안 저장
localStorage.setItem("theme", "dark");
console.log(localStorage.getItem("theme")); // dark


// 사용 예제
// 1. 로그인 후 토큰/세션 유지
// 또는 서버 세션 + 쿠키 방식도 많이 씀
localStorage.setItem("accessToken", "token-value");

// 2. 사용자 설정 저장
localStorage.setItem("language", "ko");

// 3. 인증 쿠키 포함 요청
fetch("https://api.example.com/me", {
  credentials: "include",
});


// 실전 문제
// 1. CORS 오류
// 프론트에서는 요청 코드가 맞아도, 서버 CORS 설정이 안 되어 있으면 브라우저가 막음
// 많이 보는 현상:
    // Postman에서는 되는데 브라우저에서 안 됨
    // 콘솔에 CORS 관련 에러 출력
    // 이건 JS 코드 문제가 아니라 브라우저 보안 정책 + 서버 헤더 문제인 경우가 많음

// 2. preflight 요청
// 특정 조건의 요청은 본 요청 전에 OPTIONS preflight가 먼저 감
// 그래서 네트워크 탭 보면 요청이 두 번처럼 보일 수 있음
/*
예:
    커스텀 헤더 사용
    Content-Type: application/json
    비단순 메서드 사용
*/

// 3. fetch는 HTTP 에러를 자동 reject하지 않음
const res = await fetch("/not-found");
console.log(res.ok);     // false
console.log(res.status); // 404
// 404여도 Promise 자체는 reject가 아니라 resolve될 수 있음
// 따라서 직접 체크해야 함.
if (!res.ok) {
  throw new Error(`HTTP ${res.status}`);
}

// 4. localStorage에 민감 정보 저장
// localStorage는 JS에서 접근 가능하므로, XSS가 있으면 탈취될 수 있음.
// 그래서 인증 전략은 보안 요구사항에 맞게 신중히 잡아야 함.

// 5. 쿠키 SameSite, HttpOnly, Secure 이해 부족
// 이 옵션들을 모르고 쓰면 CSRF나 보안 이슈가 생기기 쉬움