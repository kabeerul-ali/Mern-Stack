# Lesson 21 — Debugging Interview Q&A

1. What is debugging? Identifying, investigating and fixing unexpected behavior.
2. Error types? SyntaxError, ReferenceError, TypeError, RangeError, URIError and logical errors.
3. Breakpoint? A location or event that pauses execution.
4. debugger keyword? Requests a pause when debugging is available.
5. Step into vs over? Enter a called function versus execute without entering it.
6. Step out? Continue until the current function returns.
7. Conditional breakpoint? Pauses when its condition is true.
8. Logpoint? Logs without pausing or editing source.
9. Watch expression? Evaluates an expression during debugging.
10. Call stack? Active execution frames.
11. Stack trace? Captured function call information.
12. Syntax vs ReferenceError? Invalid grammar versus invalid binding access.
13. TypeError? Operation incompatible with a value.
14. Logical error? Incorrect behavior despite successful execution.
15. console.table? Tabular structured data.
16. console.trace? Current stack trace.
17. Measure time? console.time/timeEnd or performance APIs.
18. console.assert? Logs failure for falsy condition.
19. Source maps? Map generated code to original source.
20. Node debugging? Inspector, VS Code, logging and profiling.
21. inspect vs inspect-brk? The latter pauses before user script execution.
22. Failed API? Inspect URL, method, headers, payload, status, response and backend logs.
23. Fetch rejects on 404? No; check response.ok.
24. React debugging? React DevTools, state inspection, breakpoints and Network.
25. Exception breakpoint? Pauses on thrown exceptions according to settings.
26. error.stack? Runtime-provided stack trace.
27. Sensitive logs? Risk of exposing private data and credentials.
28. Debugging vs testing? Investigate failures versus verify expected behavior.
29. Async debugging? Inspect promises, await, rejections and async stacks.
30. Root cause analysis? Identify underlying cause rather than symptoms.

## Output questions
- console.log(a); let a=10; => ReferenceError.
- null.name => TypeError.
- null?.name => undefined.
- 10/0 => Infinity.
- new Array(-1) => RangeError.
- Catch new Error("Failed") and log message => Failed.
- try{return 10;} finally{return 20;} inside function => 20.
- console.assert(false,"Failed"); console.log("End"); => assertion failure then End in modern runtimes.
- async function f(){return 10;} f() instanceof Promise => true.
- Promise.resolve(10).then(x=>{x*2;}).then(console.log) => undefined.
