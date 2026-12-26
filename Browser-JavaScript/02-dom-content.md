# Lesson 02 — DOM Content, Attributes, Classes, Styles and Dataset

## Content
innerHTML reads or replaces child markup; outerHTML includes and can replace the element itself (existing references still point to the old node). innerText represents rendered text and may require layout; textContent includes hidden descendant text and does not parse HTML. Prefer textContent for untrusted plain text. Sanitize untrusted rich HTML.
```js
const box = document.querySelector("#box");
box.innerHTML = "<b>Hello</b>"; // trusted markup
box.textContent = "<b>Hello</b>"; // literal text
```

## Attributes and properties
getAttribute returns a string or null; setAttribute adds/updates; hasAttribute checks presence; removeAttribute removes; toggleAttribute(name, force) optionally forces presence. getAttributeNames returns an array; attributes is a live NamedNodeMap.
```js
const input = document.querySelector("input"); // initially value="Ali"
input.value = "Ahmed";
console.log(input.getAttribute("value")); // Ali
console.log(input.value); // Ahmed
button.setAttribute("disabled", "false"); // still disabled
button.disabled = false; // enabled
```
Attributes represent markup/defaults; properties can represent current state and typed values. href property resolves relative URLs. Boolean attributes depend on presence, not string value.

## Classes
className reads/replaces the entire class string. classList is a live DOMTokenList: add, remove, toggle, contains, replace, item, length and value. Pass multiple tokens separately; duplicates are ignored. toggle returns final presence; replace returns whether replacement occurred.
```js
box.classList.add("active", "highlight");
box.classList.remove("highlight");
box.classList.toggle("active", true);
box.classList.replace("active", "selected");
```

## Styles
element.style reads/writes inline declarations. Use camelCase and appropriate units. cssText replaces inline declarations; Object.assign updates selected declarations. setProperty accepts kebab-case and optional important priority; getPropertyValue reads a declaration; removeProperty removes it. getComputedStyle returns read-only resolved values, including stylesheet rules and pseudo-elements.
```js
box.style.fontSize = "24px";
Object.assign(box.style, {color:"white", backgroundColor:"blue"});
box.style.setProperty("color","red","important");
box.style.removeProperty("color");
console.log(getComputedStyle(box).color);
document.documentElement.style.setProperty("--primary-color","green");
```
Prefer classes for reusable styling and inline styles for calculated values.

## Dataset
data-* attributes associate custom data with elements. dataset is a DOMStringMap; data-product-id maps to dataset.productId. Values are strings; missing properties are undefined. Assign to add/update; delete to remove.
```js
box.dataset.price = 50000;
console.log(Number(box.dataset.price) + 5000); // 55000
box.dataset.active = false;
console.log(box.dataset.active === "true"); // false
delete box.dataset.price;
document.querySelectorAll("[data-product-id]");
```
Never trust client-side prices, permissions or secrets. Validate on the backend.

## Practical examples
```js
themeButton.addEventListener("click", () => {
 const dark = document.body.classList.toggle("dark");
 themeButton.textContent = dark ? "Light Mode" : "Dark Mode";
});
function updateProgress(value) {
 const progress = Math.min(100, Math.max(0,value));
 bar.style.width = progress + "%";
 percentage.textContent = progress + "%";
}
function createProductCard(product) {
 const card = document.createElement("div");
 card.classList.add("product-card");
 card.dataset.productId = product.id;
 const title = document.createElement("h2");
 title.textContent = product.name;
 const price = document.createElement("p");
 price.textContent = "₹" + product.price;
 const button = document.createElement("button");
 button.textContent = product.inStock ? "Add to Cart" : "Out of Stock";
 button.disabled = !product.inStock;
 card.classList.toggle("out-of-stock", !product.inStock);
 card.append(title,price,button);
 return card;
}
```

## Practice solutions
Assume variables refer to selected elements.
```js
heading.textContent = "New Heading";
heading.style.color = "blue";
image.setAttribute("src","new.jpg");
image.setAttribute("alt","New Photo");
image.setAttribute("width","300");
toggle.addEventListener("click", () => {
 const hidden = password.type === "password";
 password.type = hidden ? "text" : "password";
 toggle.textContent = hidden ? "Hide" : "Show";
});
message.addEventListener("input", () => {
 counter.textContent = message.value.length + "/100";
 counter.style.color = message.value.length >= 90 ? "red" : "green";
});
username.addEventListener("input", () => {
 submit.disabled = username.value.trim().length < 3;
});
function calculateTotal() {
 const qty = Number(quantity.value);
 total.textContent = Number.isInteger(qty) && qty >= 1
 ? "₹" + Number(product.dataset.price)*qty : "Invalid quantity";
}
quantity.addEventListener("input",calculateTotal);
calculateTotal();
function updateStatus(status) {
 if (!["success","error","pending"].includes(status)) return;
 badge.classList.remove("success","error","pending");
 badge.classList.add(status);
 badge.dataset.status = status;
 badge.textContent = status.toUpperCase();
}
```
Common mistakes: unsafe innerHTML, boolean attribute strings, overwriting classes, missing CSS units, confusing inline and resolved styles, incorrect dataset casing, string concatenation instead of numeric addition, Boolean("false"), and stale references after outerHTML replacement.
