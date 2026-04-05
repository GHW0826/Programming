const outer = document.getElementById("outer");
const inner = document.getElementById("inner");

outer.addEventListener("click", () => {
  console.log("outer bubble");
});

outer.addEventListener(
  "click",
  () => {
    console.log("outer capture");
  },
  true
);

inner.addEventListener("click", () => {
  console.log("inner");
});

// outer capture
// inner
// outer bubble


/*
이벤트는 대상 요소 하나만 처리하고 끝나는 게 아니라,
DOM 트리를 따라 전파됨


흐름
    캡처링 단계: 바깥에서 안쪽으로 내려감
    타깃 단계: 실제 이벤트 대상
    버블링 단계: 안쪽에서 바깥으로 올라감

위 예제에서 버튼 클릭 시
    캡처 등록된 outer 핸들러 실행
    실제 버튼 핸들러 실행
    버블 등록된 outer 핸들러 실행
addEventListener(type, handler, true) 
또는 { capture: true }면 캡처 단계에서 동작
*/


// 예제
// 1. 이벤트 위임(event delegation)
// 부모 요소 하나에만 리스너를 달고 자식 이벤트를 처리하는 패턴
/*
<ul id="menu">
  <li data-id="1">Home</li>
  <li data-id="2">About</li>
  <li data-id="3">Contact</li>
</ul>

const menu = document.getElementById("menu");
menu.addEventListener("click", (e) => {
  const item = e.target.closest("li");
  if (!item) 
    return;
  console.log("clicked id:", item.dataset.id);
});

장점
    리스너 개수 감소
    동적으로 추가된 자식도 처리 가능
*/

// 2. 전파 중단
/*
inner.addEventListener("click", (e) => {
  e.stopPropagation();
  console.log("inner only");
});
*/


// 실전 문제
// 1. 부모 클릭 핸들러까지 같이 실행됨
// 버튼 클릭 시 카드 클릭도 같이 실행될 수 있음
// 이때 stopPropagation()이 필요할 수 있음.
card.addEventListener("click", openDetail);
button.addEventListener("click", addToCart);

// 2. event.target vs event.currentTarget 혼동
// target: 실제 클릭된 요소
// currentTarget: 현재 리스너가 붙은 요소
menu.addEventListener("click", (e) => {
  console.log("target:", e.target);
  console.log("currentTarget:", e.currentTarget);
});

// 3. 불필요하게 자식마다 리스너 수백 개 부착
// 성능/메모리/관리 측면에서 좋지 않음.
// 리스트/테이블은 이벤트 위임이 훨씬 나음

// 4. preventDefault()와 stopPropagation()를 혼동
// preventDefault(): 기본 동작 취소
// stopPropagation(): 전파 중단