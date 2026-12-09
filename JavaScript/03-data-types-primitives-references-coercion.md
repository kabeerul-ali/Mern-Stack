# JavaScript Lesson 03 — Data Types, Primitive vs Reference, typeof and Conversion

## 1. JavaScript type system
JavaScript is dynamically typed: values have types, while a binding can be assigned values of different types.

The language has seven primitive types: **string, number, bigint, boolean, undefined, symbol, null**. Everything else is an object (including arrays and functions, with functions having callable behavior).

## 2. Primitive types
```js
const name = "Kabeer";       // string
const age = 24;               // number
const large = 9007199254740993n; // bigint
const active = true;          // boolean
let result;                    // undefined
const missing = null;          // null
const token = Symbol("id");    // symbol
```

Strings are immutable. Number represents integer and floating-point values and includes Infinity, -Infinity and NaN. BigInt handles integers beyond Number's safe integer range; do not mix BigInt and Number in arithmetic without explicit conversion.

## 3. typeof and its quirks
```js
typeof "x";          // "string"
typeof 1;            // "number"
typeof true;         // "boolean"
typeof undefined;    // "undefined"
typeof 1n;           // "bigint"
typeof Symbol();     // "symbol"
typeof {};            // "object"
typeof [];            // "object"
typeof null;          // "object" — historical compatibility quirk
typeof (() => {});    // "function"
```
Use `Array.isArray(value)` to test arrays and `value === null` to test null. `typeof` alone cannot distinguish arrays from ordinary objects.

## 4. Primitive value vs object reference
Primitive assignment copies the value:
```js
let a = 10;
let b = a;
b = 20;
console.log(a); // 10
```
Object assignment copies the reference value, so both variables can refer to the same object:
```js
const first = { score: 10 };
const second = first;
second.score = 50;
console.log(first.score); // 50
```
JavaScript is **pass-by-value**. When the value is an object reference, the copied value refers to that same object. Reassigning a parameter does not reassign the caller's variable, but mutating the referenced object can be visible to the caller.

## 5. Conversion and coercion
Explicit conversion:
```js
Number("42");       // 42
String(100);         // "100"
Boolean(1);          // true
parseInt("25px", 10);// 25
parseFloat("3.14");  // 3.14
Number("hello");     // NaN
Number.isNaN(Number("hello")); // true
```
Implicit coercion examples:
```js
"5" + 2;    // "52" (concatenation)
"5" - 2;    // 3 (numeric conversion)
"5" * 2;    // 10
true + 1;    // 2
```
The plus operator can concatenate or add, depending on operands. Avoid relying on surprising coercion in application code.

## 6. Truthy and falsy
Falsy values are: `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, and `NaN`. All other values are truthy, including empty arrays and empty objects.
```js
Boolean([]);  // true
Boolean({});  // true
Boolean("0"); // true
Boolean("");  // false
```
To test whether an array has elements, check `array.length > 0`, not just the array's truthiness.

## 7. Equality
Prefer strict equality:
```js
5 == "5";  // true: coercion
5 === "5"; // false: different types
null == undefined;  // true
null === undefined; // false
```
Loose equality has coercion rules and edge cases; use `===` unless there is a deliberate, well-understood reason otherwise.

## 8. Common pitfalls
- `typeof null` is "object" due to a legacy quirk.
- `NaN !== NaN`; use `Number.isNaN(value)`.
- `typeof []` is "object"; use `Array.isArray`.
- Empty arrays/objects are truthy.
- `const` prevents rebinding, not mutation of object properties.
- `parseInt("25px", 10)` returns 25, whereas `Number("25px")` returns NaN.
- Do not casually mix BigInt and Number.

## 9. Interview recap
- Dynamic typing: runtime values determine type; a variable can be rebound to another type.
- Primitive list: string, number, bigint, boolean, undefined, symbol, null.
- Object assignment: copies reference value; both names may point at same object.
- NaN: invalid numeric result; check with Number.isNaN.
- Empty array: truthy.
- Strict equality: avoids most implicit type coercion.

## 10. Practice
Predict every output and explain why:
```js
console.log(typeof null);
console.log(typeof []);
console.log(typeof NaN);
console.log("10" + 5);
console.log("10" - 5);
console.log(Boolean("0"), Boolean(""), Boolean([]));
const a = { score: 10 };
const b = a;
b.score = 50;
console.log(a.score);
console.log(Number.isNaN(Number("abc")));
```
Build a tiny HTML/JS page that converts an input to Number, reports invalid numeric input, and displays truthiness.