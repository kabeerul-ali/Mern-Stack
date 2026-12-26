# Lesson 18 — Asynchronous JavaScript: Interview Q&A

1. What is asynchronous JavaScript? Operations can remain pending while other code executes.
2. What is a Promise? An object representing an eventual result or failure.
3. States? Pending, fulfilled, rejected.
4. Can settled state change? No.
5. What is chaining? Connecting promise reactions, each returning a new promise.
6. What does async return? Always a promise.
7. Does await block the thread? No, it suspends the surrounding async function.
8. all vs allSettled? All rejects early; allSettled waits for every outcome.
9. race vs any? First settlement versus first fulfillment.
10. All inputs reject in any? AggregateError.
11. Callback hell? Deeply nested dependent callbacks.
12. finally? Cleanup after settlement; normally preserves outcome.
13. Is the executor lazy? No, it runs synchronously.
14. Microtask vs task? Promise reactions run at microtask checkpoints before the next task.
15. Does all cancel other inputs? No.
16. Why avoid async forEach? It ignores returned promises.
17. Top-level await? Supported in ES modules.
18. Concurrency vs parallelism? Overlapping progress versus simultaneous execution.
19. Does fetch reject on HTTP 404? No; check response.ok.
20. Can promises be cancelled directly? No; cancel the underlying operation if supported.
21. What does resolve do with a thenable? Adopts its eventual outcome.
22. Empty combinators? all/allSettled fulfill with []; any rejects; race stays pending.

## Output questions and answers
- console.log("A"); new Promise(r=>{console.log("B");r()}).then(()=>console.log("C")); console.log("D"); => A B D C.
- async function f(){return 10} f().then(console.log); => 10.
- Promise.resolve(5).then(x=>x*2).then(x=>x+5).then(console.log); => 15.
- Promise.reject("Error").catch(()=>"Recovered").then(console.log); => Recovered.
- console.log(1); setTimeout(()=>console.log(2),0); Promise.resolve().then(()=>console.log(3)); console.log(4); => 1 4 3 2.
- async function run(){console.log(1);await 10;console.log(2)} run();console.log(3); => 1 3 2.
- Promise.all([Promise.resolve(10),Promise.reject("Failed")]).catch(console.log); => Failed.
- Promise.resolve(10).finally(()=>20).then(console.log); => 10.
