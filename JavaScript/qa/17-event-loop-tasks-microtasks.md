# JavaScript Lesson 17 — Interview QA

1. **What is the call stack?** A LIFO structure tracking active JS function calls.
2. **What is the Event Loop?** Host scheduling mechanism coordinating task execution and microtask checkpoints when the JS stack is no longer executing the current task.
3. **What is synchronous code?** Code that executes in the current sequence and must finish before subsequent statements proceed.
4. **Does setTimeout(fn, 0) run immediately?** No; callback becomes eligible for a later task after the delay threshold and scheduling.
5. **What is a microtask?** A deferred callback such as a Promise reaction, run at a microtask checkpoint.
6. **Name common microtask sources.** Promise reactions, queueMicrotask, and browser MutationObserver callbacks.
7. **What is a task?** A scheduled unit of host work such as timer or event callback execution.
8. **Which typically runs first after synchronous code: Promise.then or setTimeout(...,0)?** Promise reaction at the microtask checkpoint, before the next eligible timer task.
9. **Why does nested microtask B come after already queued C?** FIFO queue: B is appended while A runs, behind C.
10. **Can a timer interrupt a synchronous loop?** No, not on the same JS execution thread.
11. **What is microtask starvation?** Continually replenished microtasks delay other tasks and potentially rendering.
12. **Does JavaScript runtime do concurrent work?** Host can perform async I/O/timers concurrently; callbacks on one JS thread still execute sequentially.
13. **Do browser and Node event loops have identical details?** No. Node has phases and process.nextTick semantics.
14. **Is rendering guaranteed between every task?** No; rendering is host-scheduled and may be skipped/deferred.
15. **Why is event-loop knowledge useful in MERN?** Predicts async callback order, helps debug UI responsiveness, API handling, Promise chains, timers and server-side async behavior.
