# Lesson 22 — Clean Code, Immutability and Common Pitfalls

Clean code is readable, maintainable, testable and appropriately simple. Use meaningful camelCase names for variables/functions, PascalCase for classes/components, and uppercase names for fixed configuration constants. Name booleans with is/has/can. Replace unexplained magic values with named constants.

## Design principles
DRY: avoid duplicating business knowledge. KISS: prefer simple solutions. YAGNI: avoid speculative features. SOLID: single responsibility (one reason to change), open/closed (extend stable behavior), Liskov substitution (preserve contracts), interface segregation (focused contracts), dependency inversion (depend on abstractions). Dependency injection supplies dependencies externally.
```js
const calculateDiscount=(price,rate)=>price-price*rate;
const calculate=(price,strategy)=>strategy(price);
class UserService {
 constructor(repository){this.repository=repository;}
 getUsers(){return this.repository.findAll();}
}
```
Separate routes, controllers, services and database access when complexity warrants it. Guard clauses reduce nesting. Refactoring improves structure without intentionally changing behavior; run regression tests. Comments explain why, JSDoc documents contracts. ESLint checks rules and potential bugs; Prettier formats code.

## Purity and immutability
Pure functions produce the same output for the same inputs without observable side effects. Logging, network requests, external mutation and database writes are side effects; isolate them where practical.
```js
const total=cart=>cart.reduce((sum,item)=>sum+item.price*item.quantity,0);
const updateUser=(user,updates)=>({...user,...updates});
const updateCity=(user,city)=>({...user,address:{...user.address,city}});
```
const prevents reassignment, not mutation. Spread is shallow. Array push/pop/shift/unshift/splice/sort/reverse mutate; spread, slice, map, filter, concat, toSorted, toReversed, toSpliced and with offer non-mutating alternatives. Object.preventExtensions prevents new own properties; seal also prevents deletion; freeze additionally makes own data properties non-writable. These are shallow and descriptor restrictions apply.
```js
function deepFreeze(obj,seen=new WeakSet()){
 if(obj===null||typeof obj!=="object"||seen.has(obj))return obj;
 seen.add(obj);
 for(const key of Reflect.ownKeys(obj)){
  const d=Object.getOwnPropertyDescriptor(obj,key);
  if("value" in d)deepFreeze(d.value,seen);
 }
 return Object.freeze(obj);
}
```
This educational deepFreeze is for ordinary objects and arrays, not special internal state such as Map/Set.

## Defensive programming
Validate inputs at boundaries; use guard clauses, optional chaining and nullish coalescing appropriately.
```js
function calculateTotal(price,quantity){
 if(!Number.isFinite(price)||price<0)throw new TypeError("Invalid price");
 if(!Number.isInteger(quantity)||quantity<1)throw new TypeError("Invalid quantity");
 return price*quantity;
}
```

## Common pitfalls
Strict equality avoids coercion; empty arrays/objects and nonempty strings are truthy. OR falls back on falsy values, ?? only on null/undefined. typeof null is object; Array.isArray identifies arrays; Number.isNaN identifies NaN. Floating-point decimals can be approximate; use scale-appropriate tolerance or integer minor units for money. Default sort compares strings; use numeric comparator. Objects compare by identity. Arrow block bodies need return; wrap returned object literals in parentheses. forEach does not await callbacks; use for...of or Promise.all with appropriate concurrency limits. Await async results and handle rejections; fetch HTTP errors require status checks. let creates per-iteration bindings; detached methods may lose this, use bind. parseInt reads integer prefixes; Number converts the entire string. Empty reduce needs an initial value. Avoid assignment in conditions.

## MERN examples and practice
```js
// React immutable updates
setProducts(prev=>[...prev,product]);
setProducts(prev=>prev.filter(p=>p.id!==id));
setProducts(prev=>prev.map(p=>p.id===id?{...p,price}:p));
// JSON API helper
async function apiRequest(endpoint,options){
 const response=await fetch("/api"+endpoint,options);
 if(!response.ok)throw new Error("HTTP "+response.status);
 return response.status===204?null:response.json();
}
// Immutable cart
function addItem(cart,product){
 return cart.some(p=>p.id===product.id)
 ?cart.map(p=>p.id===product.id?{...p,quantity:p.quantity+1}:p)
 :[...cart,{...product,quantity:1}];
}
const removeItem=(cart,id)=>cart.filter(p=>p.id!==id);
```
Express controllers handle HTTP and forward errors; services handle business logic; validate input and enforce authorization on the server. Keep secrets in backend environment variables, exclude .env from Git, never expose secrets in frontend bundles. Use consistent formatting, tests, and redacted logs.
