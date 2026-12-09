# JavaScript Lesson 07 — Conditions and Decision Making

## 1. Why conditions?
Conditions let a program choose a path based on a Boolean expression. They are used for form validation, permissions, pricing, status handling, and UI decisions.

## 2. Boolean expressions
A condition evaluates to `true` or `false`. Prefer explicit comparisons when they make intent clearer.

```js
const age = 20;
console.log(age >= 18); // true
```

## 3. if / else if / else
```js
const score = 82;
if (score >= 90) {
  console.log("A");
} else if (score >= 75) {
  console.log("B");
} else if (score >= 60) {
  console.log("C");
} else {
  console.log("Needs improvement");
}
```
Order matters: put the most restrictive/highest threshold first. Once a branch matches, later branches are skipped.

## 4. Truthy and falsy
Falsy values include `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, and `NaN`. Most other values are truthy—including empty arrays and empty objects.

```js
if (items.length > 0) {
  // there are items
}
```
Do not use `if (items)` to test whether an array has elements: an empty array is truthy.

## 5. Nested conditions and guard clauses
Nested conditions are valid but can become difficult to scan. Guard clauses return early when prerequisites fail.

```js
function canEdit(user, document) {
  if (!user) return false;
  if (!document) return false;
  if (user.id !== document.ownerId && user.role !== "admin") return false;
  return true;
}
```
Guard clauses reduce nesting and make exceptional cases obvious.

## 6. switch
Use `switch` when comparing one expression against several discrete values.

```js
const status = "shipped";
switch (status) {
  case "pending":
    console.log("Preparing");
    break;
  case "shipped":
    console.log("On the way");
    break;
  case "delivered":
    console.log("Received");
    break;
  default:
    console.log("Unknown status");
}
```
A missing `break` can cause fall-through into later cases. Intentional fall-through should be documented.

## 7. Ternary operator
A ternary is an expression that produces a value:
```js
const label = isActive ? "Active" : "Inactive";
```
Use it for simple alternatives. Avoid deeply nested ternaries; use if/else for complex branching.

## 8. Logical operators in decisions
- `&&`: both operands must be truthy; short-circuits.
- `||`: returns first truthy operand; often used for fallback.
- `!`: converts truthiness to Boolean and negates it.
- `??`: fallback only for `null` or `undefined`, not for 0 or empty string.

```js
const displayName = user.name ?? "Guest";
const canAccess = user && user.isVerified;
```

## 9. MERN relevance
Frontend conditional rendering can improve UX, but it is not security. Backend routes must independently authenticate and authorize every protected operation. Hiding an admin button does not prevent a client from calling the API directly.

## 10. Common mistakes
- Using assignment `=` instead of comparison `===` in a condition.
- Assuming `[]` and `{}` are falsy.
- Reversing threshold order in else-if ladders.
- Forgetting `break` in switch.
- Overusing nested ternaries.
- Treating frontend role checks as backend authorization.

## Quick recap
Choose `if/else` for ranges and complex logic, `switch` for discrete cases, and ternary for concise value selection. Keep conditions readable and authorization on the server.
