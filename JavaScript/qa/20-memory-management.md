# Lesson 20 — Memory Management Interview Q&A

1. Memory management? Allocation, usage and reclamation of memory.
2. Lifecycle stages? Allocate, use, release.
3. Stack vs heap? Execution frames versus dynamically allocated objects, conceptually.
4. Garbage collection? Automatic reclamation of unreachable objects.
5. Reachability? Accessibility through references from GC roots.
6. Mark and sweep? Trace reachable objects and reclaim unreachable ones.
7. Manually free memory? No standard direct free operation.
8. Memory leak? Unnecessary retained memory.
9. Causes? Timers, listeners, global collections, closures, detached DOM and unbounded caches.
10. Shallow copy? New outer object with shared nested references.
11. Deep copy? Independent clone of supported nested data.
12. Spread deep clones? No.
13. structuredClone? Structured clone API for supported values.
14. Clone functions? Not with structuredClone; DataCloneError.
15. JSON limitations? Loses types and fails on cycles and BigInt.
16. Pass by value or reference? By value, including object reference values.
17. Why {} === {} is false? Different identities.
18. Null frees memory immediately? No.
19. Circular references collectible? Yes, when unreachable.
20. Map vs WeakMap? Strong versus weak retention of eligible keys.
21. Stack overflow? Call stack capacity exceeded.
22. Closures and memory? Captured bindings may remain reachable.
23. const immutable? Binding cannot be reassigned; object may mutate.
24. React immutability? New identities help detect updates and preserve snapshots.
25. Detect leaks? Heap snapshots, allocation profiling and retained-object analysis.

## Output questions
- let a=10,b=a;b=20;console.log(a,b); => 10 20.
- const a={x:10},b=a;b.x=20;console.log(a.x); => 20.
- const a={x:10},b={...a};b.x=20;console.log(a.x); => 10.
- const a={x:{y:10}},b={...a};b.x.y=20;console.log(a.x.y); => 20.
- const a={x:{y:10}},b=structuredClone(a);b.x.y=20;console.log(a.x.y); => 10.
- {} === {} and [] === [] => false, false (as expressions).
- Reassigning an object parameter leaves the caller binding unchanged.
- const a={x:10};a.x=50;console.log(a.x); => 50.
- const a={};a.self=a;const b=structuredClone(a);console.log(b.self===b); => true.
- JSON.stringify({x:undefined,y:NaN}) => {"y":null}.
