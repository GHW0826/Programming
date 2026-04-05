const state = {
  user: { name: "Kim" },
  tags: ["js", "ts"],
};

const shallow = { ...state };
shallow.user.name = "Lee";

console.log(state.user.name);   // Lee
console.log(shallow.user.name); // Lee

console.log();

/*
불변성은 기존 값을 직접 바꾸지 않고 새 값을 만들어 다루는 방식.

복사에는 크게 두 가지가 있습니다.

얕은 복사(shallow copy): 1단계만 복사
깊은 복사(deep copy): 내부 중첩 구조까지 새로 복사

*/


// 스프레드(...)는 얕은 복사
// state2 자체는 새 객체가 되지만,
// state2.user와 shallow2.user는 같은 중첩 객체를 가리킵
const state2 = {
  user: { name: "Kim" },
  tags: ["js", "ts"],
};

const shallow2 = { ...state2 };
console.log();

// 예제1
// 안전하게 새 상태 만들기
const state3 = {
  user: { name: "Kim" },
  tags: ["js", "ts"],
};

const nextState3 = {
  ...state3,
  user: {
    ...state3.user,
    name: "Park",
  },
};

console.log(state3.user.name);     // Kim
console.log(nextState3.user.name); // Park
console.log(nextState3.tags); // Park
console.log();

// 2. 깊은 복사
const deep = structuredClone(state3);
deep.user.name = "Choi";

console.log(state.user.name); // Kim
console.log(deep.user.name);  // Choi


// 실전 문제 
// 1. 얕은 복사 해놓고 안전하다고 착각
const prev = {
  user: { name: "Kim" },
  tags: ["js", "ts"],
};

const next = { ...prev };
next.user.name = "Lee"; // 원본 nested object도 같이 영향

// 2. React/상태관리에서 변경 감지 실패
// 불변성을 지키지 않으면 shallow compare, memoization, 변경 감지 로직이 꼬입니다.

console.log()
// 3. 배열 메서드가 원본을 바꿈
const arr = [3, 1, 2];
arr.sort();

console.log(arr); // [1, 2, 3]
// sort, reverse, splice, push, pop, shift, unshift는 원본 변경.
// map, filter, slice, concat은 새 배열을 반환

// 4. JSON.parse(JSON.stringify())의 한계
// 깊은 복사 대용으로 예전에 많이 썼지만 다음 값에서 문제가 있음
// 그래서 지금은 보통 structuredClone이나 상황에 맞는 명시적 복사를 더 선호
/*
Date
Map
Set
undefined
함수
순환 참조
*/


console.log()
// 5. Object.freeze()는 얕다
// 겉 객체만 얼고, 중첩 객체는 그대로 바뀔 수 있음
const obj = Object.freeze({
  nested: { count: 1 },
});

obj.nested.count = 2;
console.log(obj.nested.count); // 2