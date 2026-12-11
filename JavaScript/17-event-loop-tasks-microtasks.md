# JavaScript Lesson 17 — Event Loop, Call Stack, Tasks and Microtasks

## Runtime mental model
JavaScript code on a given execution thread runs one piece at a time. The call stack tracks active execution. Browser APIs (or Node runtime facilities) handle timers, I/O and events outside the immediate JS stack. When callbacks become eligible, runtime queues and the event loop coordinate when they can run.

Core pieces:
- **Call Stack:** active function frames; LIFO.
- **Host APIs:** browser Web APIs or Node facilities for timers, network, file I/O, etc.
- **Task queue(s):** host callbacks such as timers and user events become tasks. Browser has multiple task sources, not one universal FIFO queue.
- **Microtask queue:** Promise reactions, `queueMicrotask`, and in browsers MutationObserver delivery.
- **Event Loop:** when current JS/task finishes, checkpoints microtasks; host may render between tasks when appropriate, then selects another eligible task.

This is a useful interview model, but the browser specification has task-source and rendering nuance.

## 1. Synchronous order and stack
```js
function third() { console.log("third"); }
function second() { third(); }
function first() { second(); }
first();
```
Calls push frames; returns pop frames. Stack is LIFO (last-in, first-out).

## 2. Tasks and timers
```js
console.log("A");
setTimeout(() => console.log("B"), 0);
console.log("C");
```
Output: A, C, B.
A zero delay does not mean immediate execution. Timer callback is eligible only after its delay threshold and runtime scheduling; it cannot interrupt currently running synchronous JS.

Common task callbacks include timer callbacks and user event callbacks. Browser task scheduling is divided into task sources, so avoid claiming every task belongs to a single simple queue.

## 3. Microtasks
Promise reactions (`then/catch/finally`), `queueMicrotask()`, and browser MutationObserver callbacks are handled at microtask checkpoints.

```js
console.log("start");
setTimeout(() => console.log("timer"), 0);
Promise.resolve().then(() => console.log("promise"));
queueMicrotask(() => console.log("queued microtask"));
console.log("end");
```
Typical output:
start
end
promise
queued microtask
timer

Microtasks are processed FIFO, and the checkpoint drains them—including microtasks queued by other microtasks—before proceeding to another task.

## 4. Nested microtask ordering
```js
console.log("Start");
Promise.resolve().then(() => {
  console.log("A");
  Promise.resolve().then(() => console.log("B"));
});
Promise.resolve().then(() => console.log("C"));
console.log("End");
```
Output: Start, End, A, C, B. A and C were already queued; A schedules B at the tail.

## 5. Promise vs timer
```js
console.log(1);
setTimeout(() => console.log(2), 0);
Promise.resolve().then(() => console.log(3));
queueMicrotask(() => console.log(4));
console.log(5);
```
Output: 1, 5, 3, 4, 2.

## 6. Browser rendering and starvation
Browsers may perform rendering between tasks, subject to scheduling and frame timing. A long synchronous task blocks UI responsiveness. Repeatedly enqueueing microtasks can starve tasks and rendering because the microtask checkpoint keeps draining.

## 7. Single-threaded does not mean no concurrency
JS callbacks on a particular main thread run sequentially, but the host can perform I/O, timers, network work, and other operations concurrently. Workers can execute JS on separate threads with message-based communication. The event loop does not preempt an infinite synchronous loop.

## 8. Browser vs Node nuance
Browsers and Node.js have different event-loop implementations and scheduling details. Node has phases and a special `process.nextTick()` queue; do not assume browser ordering rules fully describe Node. Learn browser Promise/timer ordering first, then study Node-specific ordering separately.

## 9. Practice
Build a visual Event Loop explorer that:
- displays synchronous logs, microtasks and timer callbacks;
- runs a few actual JS snippets and prints their observed order;
- has reset and example buttons;
- explains each output line;
- warns that it models a simplified browser scheduling view.

Suggested structure:
```text
JavaScript/projects/event-loop-visualizer/
├── index.html
├── css/style.css
└── js/script.js
```

## Common traps
- `setTimeout(fn, 0)` is not immediate.
- Promise handlers are not executed synchronously.
- Microtasks are drained at checkpoints; they are not simply “one per loop”.
- Rendering is not guaranteed after every callback.
- Node's `process.nextTick` is not a browser microtask API.
- Event Loop cannot interrupt synchronous blocking code.
