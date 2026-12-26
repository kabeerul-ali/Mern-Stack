# Lesson 20 — Memory Management

Memory lifecycle: allocation, usage, reclamation. JavaScript manages memory automatically. The call stack manages execution frames (LIFO); the heap generally holds dynamically allocated objects. Actual placement is engine-dependent. Primitive values are immutable. Assignment copies values; object values are references. Arguments are passed by value, including reference values. Mutating a shared object affects aliases; reassigning a parameter does not change the caller's binding. Object equality compares identity.

## Garbage collection
Tracing collectors identify reachable objects from roots (active frames, global references and host roots). Mark-and-sweep marks reachable objects and reclaims unreachable ones, including unreachable cycles. Modern engines also use generational, incremental and concurrent techniques. Removing a reference does not guarantee immediate collection.
```js
let a={name:"Ali"}; let b=a; a=null; // still reachable via b
b=null; // eligible if no other reachable reference
```
Leaks are unnecessary retained data: unbounded caches, global collections, forgotten timers/listeners, captured data and detached DOM nodes. Clean up resources and bound caches. Stack overflow is excessive call depth; heap exhaustion is excessive memory allocation.

## Copying
```js
const a={name:"Ali",address:{city:"Delhi"}};
const alias=a;
const shallow={...a};
const deep=structuredClone(a);
shallow.address.city="Mumbai"; // changes a
deep.address.city="Pune"; // independent
const updated={...a,address:{...a.address,city:"Agra"}};
```
Object.assign({},obj), array spread, slice and Array.from create shallow copies. structuredClone supports cycles, Date, Map, Set and BigInt but not functions, WeakMap, WeakSet or DOM nodes; custom prototypes/descriptors are not generally preserved. JSON cloning loses undefined/functions, converts dates to strings and NaN/Infinity to null, usually loses Map/Set contents, and fails on BigInt and cycles. Prefer copying changed paths for immutable state updates.

## Weak collections
WeakMap and WeakSet do not strongly retain eligible keys/members (objects and non-registered symbols). They are not iterable and have no size. Useful for object-lifetime metadata, not general-purpose caches.

## MERN examples
```jsx
setUser(prev=>({...prev,address:{...prev.address,city:"Mumbai"}}));
useEffect(()=>{
 const timer=setInterval(()=>console.log("Running"),1000);
 return ()=>clearInterval(timer);
},[]);
useEffect(()=>{
 const handler=()=>console.log(window.innerWidth);
 window.addEventListener("resize",handler);
 return ()=>window.removeEventListener("resize",handler);
},[]);
```
Node process.memoryUsage() reports rss, heapTotal, heapUsed, external and arrayBuffers in bytes. Use pagination, cursors and appropriate lean queries for large MongoDB datasets. Compare Chrome DevTools heap snapshots before and after repeated operations; rising post-GC baseline is a signal, not proof of a leak.

## Practice solutions
```js
const shallowCopy=obj=>({...obj});
const deepCopy=value=>structuredClone(value);
function deepClone(value,seen=new WeakMap()){
 if(value===null||typeof value!=="object")return value;
 if(seen.has(value))return seen.get(value);
 const copy=Array.isArray(value)?new Array(value.length):{};
 seen.set(value,copy);
 for(const key of Object.keys(value))Object.defineProperty(copy,key,{value:deepClone(value[key],seen),enumerable:true,writable:true,configurable:true});
 return copy;
}
const updateCity=(user,city)=>({...user,address:{...user.address,city}});
class Cache{
 constructor(limit=3){if(!Number.isInteger(limit)||limit<1)throw new Error("Invalid limit");this.limit=limit;this.cache=new Map();}
 set(key,value){this.cache.delete(key);this.cache.set(key,value);if(this.cache.size>this.limit)this.cache.delete(this.cache.keys().next().value);}
 get(key){if(!this.cache.has(key))return undefined;const value=this.cache.get(key);this.cache.delete(key);this.cache.set(key,value);return value;}
}
function startTimer(){const timer=setInterval(()=>console.log("Running"),1000);return ()=>clearInterval(timer);}
```
Recursive clone is educational for plain objects and arrays only; it does not preserve special types or descriptors. Cache is a basic LRU implementation.

## Common mistakes
Assignment is not cloning; spread is not deep cloning; const is not object immutability; null does not force GC; cycles alone are not leaks; GC cannot reclaim unnecessarily retained reachable objects.
