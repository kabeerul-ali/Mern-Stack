# JavaScript QA 02 — Variables, Scope, Hoisting and TDZ

## Questions and answers

### 1. What is a variable binding?
A named association in an environment that lets code refer to a value.

### 2. Declaration vs initialization vs assignment?
Declaration introduces the binding; initialization supplies its first value; assignment stores a value; reassignment changes an already initialized binding.

### 3. var vs let vs const?
var is function/global-script scoped and allows same-scope redeclaration and reassignment. let is block-scoped, permits reassignment but not same-scope redeclaration. const is block-scoped, requires initialization and disallows reassignment.

### 4. Is let hoisted?
Yes, its lexical binding is created during scope setup. It remains uninitialized until its declaration executes, so earlier access throws ReferenceError.

### 5. Define TDZ.
The period after entering the scope of a lexical binding and before its initialization, during which accessing it throws ReferenceError.

### 6. Does const freeze an object?
No. It prevents rebinding the variable. Object properties can still be mutated unless the object is separately frozen or otherwise protected.

### 7. What is block scope?
A binding is visible only within its enclosing block and nested scopes. let and const have block scope.

### 8. What is function scope?
A binding declared with var inside a function is available throughout that function, not merely inside the nearest block.

### 9. What is shadowing?
A declaration in a nested scope uses the same identifier as an outer binding and takes precedence within the inner scope.

### 10. Why does var in a loop often print the final value in callbacks?
The callbacks close over one shared var binding; by callback execution, the loop has usually finished and the binding holds its final value.

### 11. Why does let behave differently in a for loop?
The loop creates per-iteration lexical bindings, allowing each callback to capture its iteration's value.

### 12. Is top-level var always a property of globalThis?
No. This is characteristic of browser classic scripts, not ES modules; host environments and wrappers affect top-level binding behavior.

### 13. Can a let variable be redeclared in the same block?
No. It causes a SyntaxError. A nested block can introduce a separate shadowing binding.

### 14. What is the recommended declaration style?
Prefer const, use let when reassignment is necessary, and avoid var in modern code.

## Output check

```js
console.log(a);
var a = 1;
{
  let b = 2;
  b = 3;
  const user = { name: "Kabeer" };
  user.name = "Ali";
  console.log(b);
  console.log(user.name);
}
console.log(a);
```

Expected output:
```
undefined
3
Ali
1
```

If a read of b is placed before its let declaration in the same block, it throws ReferenceError due to TDZ.
