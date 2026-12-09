# JavaScript Lesson 05 — Strings and Template Literals

## 1. Creating strings
Strings represent text and can use single quotes, double quotes, or backticks.
```js
const firstName = "Kabeer";
const lastName = 'Ali';
const course = `MERN Stack`;
```
Use matching quote styles consistently. Escape a quote with a backslash when necessary.

## 2. Escape characters
- `\n`: new line
- `\t`: tab
- `\\`: backslash
- `\'` and `\"`: quote characters
```js
console.log("Hello\nWelcome");
console.log("Name:\tKabeer");
console.log("C:\\Projects\\MERN");
```

## 3. Length and indexing
Indexes start at zero. The end index in slice is excluded.
```js
const language = "JavaScript";
console.log(language.length); // 10
console.log(language[0]);     // J
console.log(language[4]);     // S
console.log(language.at(-1)); // t
```
An out-of-range bracket index returns undefined.

## 4. Strings are immutable
A string's characters cannot be changed in place. String methods return new strings.
```js
let name = "kabeer";
name[0] = "K";
console.log(name); // kabeer
name = "K" + name.slice(1);
console.log(name); // Kabeer
```

## 5. Useful string methods
```js
const name = "  Kabeer Ali  ";
name.trim();                 // "Kabeer Ali"
name.trimStart();            // removes leading whitespace
name.trimEnd();              // removes trailing whitespace
"Kabeer".toUpperCase();      // "KABEER"
"KABEER".toLowerCase();      // "kabeer"
"Learn MERN".includes("MERN"); // true
"Learn MERN".startsWith("Learn"); // true
"Learn MERN".endsWith("MERN"); // true
"Learn MERN".indexOf("MERN"); // 6; -1 if not found
"JavaScript".slice(0, 4);    // "Java"
"JavaScript".slice(-6);      // "Script"
"JavaScript".substring(4, 10); // "Script"
"one one".replace("one", "two"); // "two one"
"one one".replaceAll("one", "two"); // "two two"
"a,b,c".split(",");          // ["a", "b", "c"]
"5".padStart(3, "0");        // "005"
"5".padEnd(3, "0");          // "500"
"ha".repeat(3);              // "hahaha"
"JavaScript".at(-1);         // "t"
```

### slice vs substring
- `slice()` supports negative indexes; `substring()` treats negative values as zero.
- If start is greater than end, `slice()` returns an empty string; `substring()` swaps the arguments.
- The end index is excluded in both.

### split and join
`split(separator)` converts a string into an array. `join(separator)` converts an array into a string.
```js
const skills = "HTML,CSS,JavaScript";
const skillArray = skills.split(",");
console.log(skillArray); // ["HTML", "CSS", "JavaScript"]
console.log(skillArray.join(" | ")); // HTML | CSS | JavaScript
```

## 6. Template literals
Backticks allow interpolation with `${expression}` and convenient multiline strings.
```js
const name = "Kabeer";
const age = 24;
console.log(`My name is ${name}; age: ${age}.`);
console.log(`Next year: ${age + 1}`);
const profile = `
Name: ${name}
Role: MERN Stack Developer
`;
```
Expressions inside `${}` are evaluated. Template literals preserve line breaks in the source.

## 7. String conversion
```js
String(100);       // "100"
String(true);      // "true"
String(null);      // "null"
String(undefined); // "undefined"
(500).toString();  // "500"
```
Use `String(value)` when the value could be null or undefined; calling `.toString()` on either directly throws.

## 8. Unicode and length
JavaScript strings are sequences of UTF-16 code units. Some visible characters, such as many emoji, use two code units:
```js
"😀".length;                 // 2
Array.from("😀").length;     // 1 code point
[..."😀"].length;            // 1 code point
```
Some complex emoji contain multiple code points. For user-perceived character counting, use `Intl.Segmenter` where supported.

## 9. Practical input normalization
```js
const rawEmail = "  KABEER@GMAIL.COM ";
const email = rawEmail.trim().toLowerCase();
console.log(email); // kabeer@gmail.com
```
Normalization is useful, but it is not a replacement for proper email validation on the server.

## Interview recap
- Strings are primitive and immutable.
- Template literals use backticks and support interpolation and multiline content.
- `split()` returns an array; `join()` returns a string.
- `slice()` supports negative indexes; `substring()` does not.
- `length` counts UTF-16 code units, not always visible characters.

## Practice
1. Format `"   kabeerul ali   "` as `"Kabeerul Ali"`.
2. Normalize `"  KABEER@GMAIL.COM  "` to lowercase without outer spaces.
3. Convert `"Learn JavaScript String Methods"` into slug `learn-javascript-string-methods`.
4. Count words in `"I am learning MERN Stack"`.
5. Write a palindrome checker: madam and level are true; hello is false.
