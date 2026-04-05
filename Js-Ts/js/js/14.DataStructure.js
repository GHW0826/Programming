const arr = [10, 20, 30];
arr.push(4);      // 끝에 추가
arr.pop();        // 끝에서 제거
arr.unshift(0);   // 앞에 추가
arr.shift();      // 앞에서 제거
console.log(arr[1]);   // 20

const products = [
  { id: 1, price: 1000 },
  { id: 2, price: 2000 },
];
const expensive = products.filter(p => p.price >= 1500);
console.log(expensive);

console.log();
// object
// 문자열/심볼 키 기반의 일반 객체
const obj = { a: 1, b: 2 };
obj.job = "dev";
console.log(obj.a);    // 1
delete obj.b;
console.log(obj.b);    // undefined

console.log();
// Map 카-값 자료구조
const map = new Map();
const keyObj = { id: 1 };
map.set("name", "Kim");
map.set(keyObj, "value");
console.log(map.get("name")); // Kim
console.log(map.get(keyObj)); // value

console.log();
// Set 중복 없는 값 집합
const set = new Set([1, 2, 2, 3]);
console.log([...set]); // [1, 2, 3]
console.log(set.size); // 3


/*
JavaScript에서 자주 쓰는 자료구조
    Array
    Object
    Map
    Set
    WeakMap
    WeakSet
*/


console.log();
// WeakMap / WeakSet을 모르면 캐시 누수 유발
// DOM 노드나 객체를 키로 캐싱할 때 Map을 쓰면 참조가 유지될 수 있음.
// 객체가 사라질 때 같이 정리되길 원하면 WeakMap이 더 맞음.
const wm = new WeakMap();
let el = { id: 1 };
wm.set(el, "cached");
el = null; // 다른 참조가 없다면 GC 가능