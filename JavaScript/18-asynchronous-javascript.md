# JavaScript Lesson 18 — Asynchronous JavaScript

## Fundamentals
Synchronous code runs sequentially on the JavaScript thread. Asynchronous I/O allows other work while results are pending; it does not imply parallel JavaScript execution. Timers, network requests and database queries are common examples. Callback hell arises from deeply nested dependent callbacks.

## Promises
A Promise represents an eventual result. States: pending, fulfilled, rejected. Fulfilled and rejected are settled and immutable. The executor runs synchronously; reactions run as microtasks. Resolving with a promise adopts its outcome.
```js
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
const p = new Promise((resolve,reject) => {
  setTimeout(() => resolve("Data received"), 1000);
});
p.then(console.log).catch(console.error).finally(() => console.log("Done"));
```
Each then returns a new promise. Return values become fulfillment values; returned promises are adopted; thrown errors reject the chain. Catch can recover by returning a value. Finally normally preserves the outcome unless it throws or returns a rejected promise.
```js
Promise.resolve(10).then(n=>n*2).then(n=>n+5).then(console.log); // 25
```

## Async/await
Async functions always return promises. Await suspends the surrounding async function, not the entire thread. Rejections throw at await. Top-level await is supported in ES modules.
```js
async function fetchJSON(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error("HTTP " + response.status);
  return response.json();
}
async function main() {
  try { console.log(await fetchJSON("/api/users")); }
  catch (error) { console.error(error.message); }
  finally { console.log("Completed"); }
}
```
Fetch does not reject merely because HTTP status is 404 or 500.

## Static methods
- all: fulfills with results in input order when all fulfill; rejects on first rejection.
- allSettled: waits for all; returns status/value or status/reason in input order.
- race: adopts first settled outcome.
- any: first fulfillment; rejects with AggregateError if all reject.
- resolve: wraps a value or adopts a promise/thenable.
- reject: creates a rejected promise.
Empty input: all and allSettled fulfill with []; any rejects; race remains pending. Combinators do not cancel underlying operations.
```js
const results = await Promise.all([fetchJSON("/api/users"),fetchJSON("/api/posts")]);
```
Independent operations can overlap; dependent operations should await sequentially. forEach does not await async callbacks; use for...of for sequential work or Promise.all with map for concurrent work. Limit concurrency for large batches.

## Event loop
```js
console.log("Start");
setTimeout(()=>console.log("Timer"),0);
Promise.resolve().then(()=>console.log("Promise"));
console.log("End");
// Start, End, Promise, Timer
```
Promise reactions and await continuations use microtasks.

## MERN use
React effects can launch an inner async function, manage loading/error states, and abort fetch on cleanup using AbortController. Express handlers await database queries and forward errors to next(error). Node fs/promises supports asynchronous file I/O.
```js
app.get("/users", async (req,res,next)=>{
  try { res.json(await User.find()); } catch(e) { next(e); }
});
```

## Common mistakes
Missing return in then, forgetting await, unhandled rejection, async forEach, unnecessary sequential awaits, async Promise executors, assuming promises cancel or make CPU work nonblocking.

## Practice solutions
```js
const wait = ms => new Promise(r=>setTimeout(r,ms));
const promisifyData = getData => new Promise(resolve=>getData(resolve));
async function dashboard(){return Promise.all([fetchJSON("/api/users"),fetchJSON("/api/posts")]);}
function withTimeout(p,ms){
  let timer;
  const timeout=new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error("Timeout")),ms);});
  return Promise.race([p,timeout]).finally(()=>clearTimeout(timer));
}
async function retry(fn,attempts=3){
  if(!Number.isInteger(attempts)||attempts<1) throw new Error("Invalid attempts");
  for(let i=0;i<attempts;i++){
    try{return await fn();}catch(e){if(i===attempts-1)throw e;await wait(1000);}
  }
}
```
Timeout does not cancel the underlying operation. Retry only appropriate transient failures and safe operations.
