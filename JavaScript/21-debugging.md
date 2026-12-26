# Lesson 21 — Debugging

Debugging identifies, reproduces, investigates and fixes unexpected behavior. Reproduce the issue, locate the failing operation, inspect values, identify the root cause, fix it and test for regressions.

## Errors
SyntaxError: invalid grammar; ReferenceError: unavailable or uninitialized binding; TypeError: incompatible operation; RangeError: unsupported range; URIError: malformed URI encoding; logical error: incorrect result despite successful execution.

## Console
log, info, warn, error and debug report messages; table displays structured data; dir inspects properties; trace prints a stack; assert logs falsy assertions; count/countReset track occurrences; group/groupCollapsed/groupEnd organize messages; time/timeLog/timeEnd measure elapsed time; clear clears output.

## Debugger
Chrome Sources panel supports line, conditional, DOM, event listener, XHR/fetch and exception breakpoints. Logpoints log without pausing. The debugger statement requests a pause. Resume (F8), step over (F10), step into (F11), step out (Shift+F11). Scope shows accessible bindings; Watch evaluates expressions; Call Stack shows active frames. Avoid side effects in watch expressions.
```js
function calculate(price,qty){
 const total=price*qty;
 debugger;
 return total*1.18;
}
calculate(100,2); // 236
```
Stack traces commonly show function, file, line and column. Inspect the top frame and callers; the failure location is not necessarily the root cause. Error.name, message, stack (runtime-specific) and cause help diagnose failures.

## Async and network
Await promises, return values from then callbacks, handle rejections. Synchronous logs precede promise microtasks and timer tasks in the usual browser example. Network panel shows URL, method, headers, payload, status, response, timing and initiator. HTTP 400 indicates bad request, 401 authentication, 403 forbidden, 404 missing resource, 409 conflict, 422 invalid content, 429 rate limit, 500 server error, 502 bad gateway, 503 unavailable. Fetch does not reject solely for HTTP error statuses.
```js
async function fetchData(url){
 console.time("API");
 try{
  const response=await fetch(url);
  if(!response.ok)throw new Error("HTTP "+response.status);
  return await response.json();
 }catch(error){console.error(error);throw error;}
 finally{console.timeEnd("API");}
}
```
CORS is a browser cross-origin policy; configure trusted origins on the server, not as a substitute for authorization. Source maps map transformed code to original sources; consider exposure of production source. Node: node --inspect app.js or node --inspect-brk app.js; attach via chrome://inspect or VS Code launch configuration. Never expose inspector to untrusted networks.

## MERN
React DevTools inspect props, state and components; state is a render snapshot, use functional updates when dependent on previous state. Inspect Network before blaming frontend. Express validate input, forward errors with next(error), use centralized error middleware and avoid exposing internal stacks. Mongoose debug logging can inspect queries in development; avoid sensitive logs. Check ObjectId, missing documents, validation, duplicate keys and connections. Use structured logging with appropriate levels and redaction.

## Practice solutions
```js
const arr=[10,20,30];
let sum=0;
for(let i=0;i<arr.length;i++)sum+=arr[i]; // 60
Number("100")+20; // 120
[1,2,3,4,5,6].filter(n=>n%2===0); // [2,4,6]
function divide(a,b){
 if(!Number.isFinite(a)||!Number.isFinite(b))throw new TypeError("Valid numbers required");
 if(b===0)throw new RangeError("Cannot divide by zero");
 return a/b;
}
const cart=[{price:10000,qty:1},{price:500,qty:2},{price:200,qty:3}];
const total=cart.reduce((sum,item)=>sum+item.price*item.qty,0); // 11600
```
Common mistakes: off-by-one loops, implicit coercion, missing return/await, ignored stack traces, swallowed errors, sensitive logging and no regression testing.
