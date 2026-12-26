# Lesson 19 — JavaScript Modules

Modules provide reusable units with independent scope, explicit dependencies and exports. ES modules (ESM) are standardized; CommonJS is traditional Node.js.

## Named and default exports
```js
// math.js
export const PI = 3.14;
export const add = (a,b) => a+b;
export default function multiply(a,b){return a*b;}
// app.js
import multiply, {PI,add as sum} from "./math.js";
console.log(sum(10,20),multiply(5,4)); // 30 20
```
Multiple named exports and at most one default export are allowed. Named imports match exported names or use aliases; default imports can use any local name. Export lists use export { add }; namespace imports use import * as math from "./math.js".

## Running modules
Browser: use <script type="module" src="./app.js"></script> and an HTTP server. Node: use .mjs or package.json with "type":"module"; .cjs explicitly selects CommonJS. Relative paths usually need extensions in native ESM. Bare package specifiers require host resolution or browser import maps.

## Scope and bindings
Modules run in strict mode; top-level this is undefined. Unexported bindings are private to the module, not a security boundary. Imports are read-only live bindings; exported mutable objects may still be mutated.
```js
// counter.js
export let count=0;
export function increment(){count++;}
// app.js
import {count,increment} from "./counter.js";
increment(); console.log(count); // 1
```

## Static and dynamic imports
Static declarations must be top-level. Dynamic import() returns a promise for a module namespace and can be conditional.
```js
async function load(){const {add}=await import("./math.js");return add(2,3);}
```
Default dynamic exports are available as namespace.default. Lazy loading and bundler code splitting can reduce initial downloads. React.lazy expects a default component export by default and works with Suspense.
```jsx
import {lazy,Suspense} from "react";
const Dashboard=lazy(()=>import("./Dashboard.jsx"));
export default function App(){return <Suspense fallback={<p>Loading...</p>}><Dashboard/></Suspense>;}
```

## Re-exports, side effects and caching
export * from "./math.js" forwards named exports, not default. export {default as calculate} from "./math.js" forwards default under a name. Barrel index files collect exports. import "./setup.js" executes side effects. Same resolved module normally evaluates once per module-loading environment. Circular dependencies may access uninitialized bindings; extract shared logic into a third module. Tree shaking removes unused code when bundler analysis and side effects permit. Top-level await delays evaluation of dependent modules.

## CommonJS
```js
// math.cjs
exports.add=(a,b)=>a+b;
// app.cjs
const {add}=require("./math.cjs");
```
module.exports is the exported value; exports initially aliases it. Reassigning exports alone does not replace module.exports. require is generally synchronous; ESM uses static linking and live bindings. Interoperability depends on runtime and module characteristics.

## MERN example
```js
// controllers/userController.js
export function getUsers(req,res){res.json([{id:1,name:"Ali"}]);}
// routes/userRoutes.js
import express from "express";
import {getUsers} from "../controllers/userController.js";
const router=express.Router();router.get("/",getUsers);export default router;
// app.js
import express from "express";
import userRoutes from "./routes/userRoutes.js";
const app=express();app.use("/api/users",userRoutes);app.listen(5000);
```

## Practice solutions
Calculator module: export add, subtract, multiply and divide; divide throws on zero.
```js
export const add=(a,b)=>a+b;
export const subtract=(a,b)=>a-b;
export const multiply=(a,b)=>a*b;
export function divide(a,b){if(b===0)throw new Error("Cannot divide by zero");return a/b;}
```
Validation module: export validateEmail and validatePassword (basic examples only).
```js
export const validateEmail=email=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
export const validatePassword=password=>password.length>=8;
```
API service:
```js
export default async function fetchData(url){const response=await fetch(url);if(!response.ok)throw new Error("HTTP "+response.status);return response.json();}
```
Barrel: export * from "./math.js"; export * from "./string.js";
Dynamic report: const {generateReport}=await import("./report.js"); generateReport();

## Common mistakes
Wrong braces, multiple defaults, missing paths/extensions, missing module configuration, assigning imports, conditional static imports, reassigning exports, circular dependencies, assuming tree shaking is guaranteed. Never store secrets in frontend modules.
