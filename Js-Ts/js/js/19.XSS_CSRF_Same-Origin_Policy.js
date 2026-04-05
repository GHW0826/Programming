const userInput = `<img src=x onerror="alert('xss')">`;
document.getElementById("app").innerHTML = userInput;

// 위 코드는 매우 위험한 패턴

/*
프론트엔드에서 꼭 알아야 하는 대표 보안 개념.
    XSS: 악성 스크립트 삽입/실행
    CSRF: 사용자가 의도하지 않은 요청을 다른 사이트가 유도
    Same-Origin Policy: 브라우저의 기본 동일 출처 보안 정책
*/

// 1. XSS
// 사용자 입력을 HTML로 그대로 넣으면 악성 코드가 실행될 수 있음.
app.innerHTML = userInput;
// 상대적으로 안전한 예:
app.textContent = userInput;

// 2. CSRF
// 사용자가 로그인된 상태에서, 다른 사이트가 그 사용자의 브라우저를 통해 
// 원래 사이트로 요청을 보내는 공격
/*
개념적으로는 이런 문제가 생김.
    사용자는 이미 bank.com에 로그인됨
    악성 사이트 방문
    악성 사이트가 사용자 브라우저를 이용해 bank.com/transfer 요청 유도
    쿠키가 자동 포함되면 서버가 정상 사용자 요청으로 오해 가능
*/

// 3. Same-Origin Policy
// 브라우저는 다른 출처의 리소스 접근을 기본적으로 제한.
// 이 정책 덕분에 임의의 다른 사이트 데이터를 마음대로 읽지 못함.
// CORS는 이 정책의 예외를 서버가 허용하는 방식


// 사용 예제
// 1. 사용자 댓글 표시
const comment = `<b>Hello</b>`;
commentBox.textContent = comment; // 안전한 방향

// 2. HTML이 꼭 필요하면 검증/정제 후 사용
// 라이브러리나 검증 절차를 거쳐야 함.
// 그냥 innerHTML로 넣으면 위험.

// 3. CSRF 방지 토큰 사용
// 서버가 폼/요청마다 토큰을 검증하는 방식이 일반적

// 실전 문제
// 1. innerHTML 남용으로 XSS
// nickname에 악성 문자열이 섞여 있으면 문제될 수 있음
list.innerHTML = `<li>${user.nickname}</li>`;

// 2. 인증 쿠키 기반인데 CSRF 대응 없음
// 쿠키는 브라우저가 자동으로 포함할 수 있기 때문에,
// 서버가 CSRF 방어를 갖추지 않으면 위험

// 3. CORS 설정했으니 보안 끝 오해
// CORS는 브라우저의 교차 출처 읽기 제어와 관련 있고,
// XSS/CSRF를 모두 해결해 주는 만능 장치가 아닙

// 4. 토큰 저장 위치만으로 보안 끝이라고 생각
// localStorage는 XSS에 취약 가능
// 쿠키는 CSRF 고려 필요
// 즉 저장 위치 하나로 해결되는 문제가 아니라 전체 인증/보안 설계 문제