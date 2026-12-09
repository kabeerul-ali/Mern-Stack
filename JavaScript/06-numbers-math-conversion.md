# JavaScript Lesson 06 — Numbers, Math Object and Number Conversion

## 1. Number type
JavaScript uses one `number` primitive for integers and floating-point values.
```js
typeof 24; // "number"
typeof 499.99; // "number"
```
Special numeric values include `Infinity`, `-Infinity`, and `NaN`. Note that `typeof NaN` is `"number"`, and `NaN === NaN` is false.

## 2. Floating-point precision
```js
0.1 + 0.2; // 0.30000000000000004
```
JavaScript Number uses IEEE 754 double precision; many decimal fractions are not exactly representable in binary. `toFixed()` can format a display value, but returns a string and is not a universal financial-arithmetic fix. For money, consider integer minor units (e.g. paise) or a decimal arithmetic library, and calculate authoritative totals on the server.

## 3. Conversion
```js
Number("100");       // 100
Number("10.50");     // 10.5
Number("250px");     // NaN
Number("");          // 0
Number("   ");      // 0
Number(true);        // 1
Number(null);        // 0
Number(undefined);   // NaN
parseInt("250px", 10); // 250
parseInt("99.99", 10); // 99
parseFloat("99.99px");  // 99.99
```
`Number()` converts the entire input; `parseInt()` and `parseFloat()` parse a numeric prefix. Validate empty form inputs explicitly because `Number("")` is zero.

## 4. Validation helpers
```js
Number.isNaN(NaN); // true
Number.isNaN("hello"); // false (no coercion)
Number.isFinite(100); // true
Number.isFinite(Infinity); // false
Number.isInteger(10); // true
Number.isInteger(10.5); // false
Number.isSafeInteger(Number.MAX_SAFE_INTEGER); // true
```
Safe integer range is -(2^53 - 1) through +(2^53 - 1). BigInt can represent larger integers:
```js
const big = 9007199254740993n;
typeof big; // "bigint"
10n + 5n; // 15n
// 10n + 5; // TypeError: cannot mix BigInt and Number arithmetic
```

## 5. Math methods
```js
Math.round(4.5); // 5
Math.floor(4.9); // 4
Math.floor(-4.1); // -5 (toward negative infinity)
Math.ceil(4.1); // 5
Math.ceil(-4.1); // -4
Math.max(10, 50, 20); // 50
Math.min(10, 50, 20); // 10
Math.abs(-50); // 50
Math.sqrt(64); // 8
Math.cbrt(27); // 3
Math.pow(2, 3); // 8
2 ** 3; // 8
Math.PI;
Math.E;
```
For arrays: `Math.max(...values)` and `Math.min(...values)` spread the array values as arguments.

## 6. Random values
`Math.random()` yields a pseudo-random value in [0, 1), not suitable for security tokens.
```js
const random1to10 = Math.floor(Math.random() * 10) + 1;
function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
```
Use Node's `crypto` APIs for security-sensitive randomness.

## 7. Formatting
```js
(99.4567).toFixed(2); // "99.46" (string)
(123.456).toPrecision(4); // "123.5"
new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR"
}).format(12500); // locale-formatted rupee amount
new Intl.NumberFormat("en-IN").format(1234567.89); // 12,34,567.89
```
Use Intl.NumberFormat for localized display; do not parse its formatted output back for arithmetic.

## 8. Price calculation example
```js
const price = 499;
const quantity = 2;
const discountPercent = 10;
const gstPercent = 18;

const subtotal = price * quantity;
const discount = subtotal * discountPercent / 100;
const taxable = subtotal - discount;
const tax = taxable * gstPercent / 100;
const total = taxable + tax;

console.log(total.toFixed(2));
```
Never trust a client-submitted total in an order API. Recalculate/validate prices, quantity, discounts and taxes on the server.

## Interview recap
- Number represents integers and decimals; there is no separate JS int/float primitive.
- NaN is a special Number value; use Number.isNaN.
- Number() is strict about the full string; parseInt/parseFloat parse a prefix.
- floor rounds toward negative infinity; ceil toward positive infinity.
- toFixed returns a string.
- Math.random is not cryptographically secure.
- BigInt and Number cannot be mixed in arithmetic without explicit conversion.

## Practice
1. Classify a number as positive, negative or zero using a conditional expression.
2. Compute percentage from obtained and total marks.
3. Apply a 15% discount and format the result to two decimals.
4. Generate a random integer from 1 to 100 inclusive.
5. For [199, 499, 299, 999, 149], find minimum, maximum and average.
6. Validate conversions of "250px", "500", and "" without accepting accidental empty input as a valid price.
