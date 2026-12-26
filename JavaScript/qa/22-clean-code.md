# Lesson 22 — Clean Code Interview Q&A

1. Clean code? Readable, maintainable, testable and appropriately simple code.
2. DRY? Avoid duplication of business knowledge.
3. KISS? Prefer simple solutions.
4. YAGNI? Do not implement speculative features.
5. SOLID? Single responsibility, open/closed, Liskov substitution, interface segregation, dependency inversion.
6. SRP? One primary reason to change.
7. Dependency injection? Supply dependencies externally.
8. Pure function? Same inputs produce same output without observable side effects.
9. Impure function? Depends on changing external state or produces side effects.
10. Side effect? Observable external interaction or change.
11. Immutability? Preserve existing values and create updated values.
12. Why in React? Preserve snapshots and enable identity-based change detection.
13. const makes objects immutable? No.
14. Object.freeze? Prevents adding/deleting own properties and writing own data properties.
15. Deep or shallow freeze? Shallow.
16. Seal vs freeze? Seal allows writes to existing writable properties.
17. Refactoring? Improve structure without intentionally changing behavior.
18. Guard clause? Early exit when a requirement fails.
19. Magic number? Unexplained hardcoded numeric value.
20. Defensive programming? Anticipate and handle invalid inputs.
21. ESLint vs Prettier? Static rule analysis versus formatting.
22. Separation of concerns? Distinct responsibilities in separate modules.
23. == vs ===? Coercive versus strict equality.
24. OR vs nullish coalescing? Falsy versus null/undefined fallback.
25. Floating-point precision? Binary representation cannot exactly represent many decimals.
26. sort mutates? Yes; use toSorted or copy first.
27. Async forEach? Does not await callback promises.
28. JSDoc? Documentation syntax for contracts and types.
29. Mutation vs reassignment? Change object versus change binding.
30. Maintainable MERN? Meaningful names, focused modules, validation, error handling, immutable updates and tests.

## Output questions
- 0 || 100 => 100; 0 ?? 100 => 0.
- [] == false => true; [] === false => false.
- Boolean("false"), Boolean([]) => true, true.
- Object.freeze({x:{y:10}}).x.y can still be changed.
- const a=[3,1,2]; a.sort()===a => true.
- NaN===NaN => false; Number.isNaN(NaN) => true.
- 0.1+0.2===0.3 => false.
- [1,2,3].map(n=>{n*2;}) => [undefined,undefined,undefined].
- typeof null => "object"; Array.isArray([]) => true.
- [10,2,1].sort() => [1,10,2].
- const a={x:10},b={...a,x:20}; a.x,b.x => 10,20.
- parseInt("20px",10) => 20; Number("20px") => NaN.
