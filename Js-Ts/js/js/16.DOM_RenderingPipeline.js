const app = document.getElementById("app");

app.innerHTML = `
  <ul>
    <li>JavaScript</li>
    <li>TypeScript</li>
  </ul>
`;



/*
브라우저는 HTML/CSS/JS를 받아서 화면을 그림.
이 과정을 이해하면 왜 어떤 DOM 조작은 느리고, 어떤 조작은 괜찮은지가 보임.

핵심 단계
    1. HTML 파싱 → DOM 생성
    2. CSS 파싱 → CSSOM 생성
    3. DOM + CSSOM → Render Tree
    4. Layout(배치 계산)
    5. Paint(픽셀 그리기)
    6. Composite(합성)

*/


// DOM은 문서 구조를 객체 트리로 표현한 것
// 이런 조작이 일어나면 브라우저는 필요에 따라 화면 갱신
/*
하지만 모든 변경이 같은 비용은 아님
    텍스트/색상 변경: Paint 정도
    위치/크기 변경: Layout까지 다시 계산 가능
    복잡한 DOM 반복 변경: Layout/Paint 반복으로 느려질 수 있음
*/
const title = document.createElement("h1");
title.textContent = "Hello";
document.body.appendChild(title);


// 사용 예제
// 1. 한 번에 DOM 업데이트
// DocumentFragment를 사용하면 여러 노드를 한 번에 붙일 수 있어 효율적
const list = document.getElementById("list");
const fragment = document.createDocumentFragment();
for (let i = 0; i < 5; i++) {
  const li = document.createElement("li");
  li.textContent = `item ${i}`;
  fragment.appendChild(li);
}

list.appendChild(fragment);

// 2. 클래스 토글
const box = document.getElementById("box");
box.classList.add("active");
box.classList.remove("hidden");


// 실전 문제
// 1. layout thrashing
// 읽기와 쓰기를 반복해서 레이아웃 계산이 자꾸 일어나는 문제
// 이런 패턴은 성능 저하 원인이 됨
const box1 = document.getElementById("box");
for (let i = 0; i < 100; i++) {
  box1.style.width = `${i}px`;   // 쓰기
  console.log(box1.offsetWidth); // 읽기 -> 강제 layout 가능
}

// 2. innerHTML 남용
// 이 방식은 반복 시 전체를 다시 파싱하고 구조를 재구성할 수 있어 비효율적
list.innerHTML += "<li>item</li>";

// 3. DOM을 너무 자주 업데이트
// 스크롤, 리사이즈, 마우스 이동 이벤트에서 DOM 변경을 계속하면 버벅임이 생김

// 4. 렌더 타이밍 오해
// 스타일 변경 직후 바로 화면에 반영된다고 생각하기 쉽지만,
// 브라우저는 보통 적절한 타이밍에 묶어서 렌더함