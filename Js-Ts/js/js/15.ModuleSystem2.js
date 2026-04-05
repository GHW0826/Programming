// app.js
import { add, PI } from "./15.ModuleSystem1.js";

console.log(add(2, 3)); // 5
console.log(PI);        // 3.14



// ESM
// main.js
import { name, sayHello } from "./15.ModuleSystem1.js";
console.log(name);
sayHello();


// CommonJS
const { add1 } = require("./15.ModuleSystem1.js");
console.log(add1(1, 2));



// ¿¹Á¦ 1
// ui.js
import { fetchUsers } from "./15.ModuleSystem1.js";
async function renderUsers() {
  const users = await fetchUsers();
  console.log(users);
}