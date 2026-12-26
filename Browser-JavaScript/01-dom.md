# Lesson 01 — DOM
The Document Object Model is a Web API representing a document as a tree of nodes. HTML is markup; DOM is its runtime representation. Window is the browser global environment; document represents the current document. Nodes include elements (1), attributes (2), text (3), comments (8), document (9), doctype (10), and fragments (11). Every element is a node, not vice versa.

## Selection
```js
document.getElementById("title"); // element or null
document.querySelector("#title"); // first CSS match or null
document.querySelectorAll("li"); // static NodeList
document.getElementsByClassName("item"); // live HTMLCollection
document.getElementsByTagName("li"); // live HTMLCollection
document.getElementsByName("username"); // live NodeList
```
HTMLCollection contains elements; NodeList may contain other nodes and may be live or static. Convert with Array.from or spread before using array methods. document.title, URL, head, body, documentElement, forms, images, links and readyState expose document information.

## Traversal
parentNode may return a document; parentElement returns an element or null. children contains direct elements; childNodes includes text and comments. firstChild/lastChild and nextSibling/previousSibling include non-element nodes; firstElementChild/lastElementChild and nextElementSibling/previousElementSibling skip them. closest(selector) searches self and ancestors; matches(selector) tests a selector; contains(node) includes self.

## Creation and manipulation
```js
const list=document.querySelector("#list");
const li=document.createElement("li");
li.textContent="React";
list.append(li);
list.prepend(document.createTextNode("Start"));
list.before(document.createComment("List"));
list.after(document.createElement("hr"));
list.insertBefore(document.createElement("li"),list.firstChild);
```
appendChild accepts one node and returns it; append/prepend accept multiple nodes or strings and return undefined. before/after insert siblings. insertBefore with null reference appends. insertAdjacentElement/Text/HTML accept beforebegin, afterbegin, beforeend, afterend. Never insert untrusted HTML. Existing nodes move rather than duplicate.
```js
li.remove();
list.removeChild(list.firstChild);
list.firstElementChild?.replaceWith(document.createElement("li"));
list.replaceChild(document.createElement("li"),list.firstChild);
list.replaceChildren(); // clear
```
removeChild and replaceChild require direct children. cloneNode(false) copies the node, true includes descendants; registered event listeners are not copied. Avoid duplicate IDs.

## Fragment and loading
```js
const fragment=document.createDocumentFragment();
for(const skill of ["HTML","CSS","JavaScript"]){
 const item=document.createElement("li");
 item.textContent=skill;
 fragment.append(item);
}
list.replaceChildren(fragment);
```
Fragment children move into the destination; the fragment becomes empty. Useful for organizing batch insertion, not guaranteed faster. Initialize after parsing using defer, script at body end, or DOMContentLoaded. The load event also waits for relevant resources.

## Practical examples
```js
function createElement(tag,text){
 const el=document.createElement(tag);
 el.textContent=text;
 return el;
}
function renderProducts(products){
 const fragment=document.createDocumentFragment();
 for(const product of products){
  const card=document.createElement("div");
  card.append(createElement("h2",product.name),createElement("p",String(product.price)));
  fragment.append(card);
 }
 document.querySelector("#products").replaceChildren(fragment);
}
document.querySelectorAll("li").forEach((li,i)=>{if(i%2===1)li.remove();});
```
For a todo app, select input, button and list; on click trim input, create li and delete button, append them, and register a delete listener calling li.remove(). React usually manages its own DOM updates. Avoid null dereferences, incorrect selector prefixes, unsafe HTML, duplicate IDs and forward removal from live collections.
