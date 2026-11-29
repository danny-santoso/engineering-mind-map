## Web Development
> Paths for the web, front to back: HTML, CSS and JavaScript in the browser, React single-page apps, and RESTful back ends in Node.js or Python running in the cloud.
- **Front end**: Front-End Web Developer, or React Developer for component-based SPAs
- **Back end**: JavaScript (Node.js and AWS) or Python (Django and Google Cloud)
- **Shared core**: JavaScript Programming Fundamentals underpins three of the four paths
| Path | Courses | Study time |
| --- | --- | --- |
| Front-End Web Developer | 5 | about 296 h |
| Back-End Developer JavaScript | 7 | about 383 h |
| Back-End Developer Python | 6 | about 254 h |
| React Developer | 6 | about 296 h |

### Front-End Web Developer {p1}
> HTML, CSS and JavaScript up to production web apps: DOM and events, Web Components and bundlers, then accessibility, animation, maps and PWAs. 5 courses, about 296 hours of study.
| Step | Course | Level | Study time |
| --- | --- | --- | --- |
| 1 | Web Programming Fundamentals | Foundation | 45 h |
| 2 | JavaScript Programming Fundamentals | Foundation | 46 h |
| 3 | Front-End Web for Beginners | Beginner | 45 h |
| 4 | Front-End Web Development Fundamentals | Intermediate | 80 h |
| 5 | Intermediate Web Development | Advanced | 80 h |

#### Web Programming Fundamentals {p1} {#course-web-programming-fundamentals}
> Covers the HTML and CSS foundations of every website, from document structure to responsive layout with Flexbox. After it you can build and style a multi-section, mobile-friendly page by hand. (Foundation level · 45 h.)
- HTML defines structure and meaning, CSS defines presentation; keep them separate
- The browser parses HTML into a DOM tree and applies CSS through the cascade and specificity
- Responsive design starts with the viewport meta tag, fluid units and Flexbox
- **Final project:** a responsive multi-section website built from scratch
? Why prefer semantic elements like `<nav>` over styled `<div>`s?

##### Introduction to HTML {p1}
> HTML is a markup language: elements wrap content and tell the browser what it is. Every page follows the same skeleton of doctype, `html`, `head` and `body`.
- Start with `<!DOCTYPE html>` to avoid quirks mode; set `lang` and `<meta charset="UTF-8">`
- Elements have an opening tag, content and closing tag; void elements (`img`, `br`, `input`) have none
- Attributes such as `href`, `src`, `alt` and `id` configure elements
- Headings `h1` to `h6` express document outline, not font size
- Block elements start a new line; inline elements flow within text
- Always give images meaningful `alt` text
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>My First Page</title>
  </head>
  <body>
    <h1>Hello, web</h1>
    <p>This is a <a href="https://example.com">link</a>.</p>
    <img src="cat.jpg" alt="A cat sleeping on a sofa" />
  </body>
</html>
```

##### Intermediate HTML {p1}
> Beyond basics: lists, tables, forms, and semantic sectioning elements give pages structure and accessibility.
- Use `ul`/`ol`/`li` for lists and `table` with `thead`, `tbody`, `th` only for tabular data
- Semantic elements: `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`
- Every form control needs a `label` linked via `for`/`id`
- Input `type` (`email`, `number`, `date`) gives free validation and mobile keyboards
- `required`, `minlength` and `pattern` enable built-in validation
- Only one `main` per page
```html
<main>
  <article>
    <h2>Sign up</h2>
    <form action="/signup" method="post">
      <label for="email">Email</label>
      <input type="email" id="email" name="email" required />
      <label for="pwd">Password</label>
      <input type="password" id="pwd" name="pwd" minlength="8" required />
      <button type="submit">Register</button>
    </form>
  </article>
</main>
```

##### Introduction to CSS {p1}
> CSS rules pair selectors with declarations. Styles can come from inline, internal or external sources and are resolved by the cascade.
- Prefer external stylesheets via `<link rel="stylesheet">`
- Selectors: type, class (`.`), id (`#`), attribute, descendant, child (`>`)
- Specificity order: inline > id > class/attribute/pseudo-class > type; later rules win ties
- Some properties (color, font) inherit; others (border, margin) do not
- Colors: names, hex, `rgb()`, `hsl()`
- Use `rem` for scalable typography
```css
body {
  font-family: system-ui, sans-serif;
  color: #1f2937;
}
.card {
  background: hsl(210 40% 98%);
  border: 1px solid #e5e7eb;
  border-radius: 8px;
}
.card > h2 {
  font-size: 1.25rem;
}
a:hover {
  text-decoration: underline;
}
```

##### Intermediate CSS {p1}
> The box model, positioning, pseudo-elements and units control how elements take space and stack on the page.
- Box model: content, padding, border, margin; set `box-sizing: border-box` globally
- Vertical margins between siblings collapse
- `position`: static, relative, absolute (relative to nearest positioned ancestor), fixed, sticky
- `z-index` only works on positioned elements (or flex/grid items) and creates stacking contexts
- Pseudo-classes (`:hover`, `:focus-visible`, `:nth-child`) and pseudo-elements (`::before`, `::after`)
- Units: `px`, `%`, `em`, `rem`, `vw`/`vh`
```css
*,
*::before,
*::after {
  box-sizing: border-box;
}
.badge {
  position: relative;
  padding: 0.5rem 1rem;
}
.badge::after {
  content: "new";
  position: absolute;
  top: -0.5rem;
  right: -0.5rem;
  background: crimson;
  color: white;
  font-size: 0.75rem;
}
```

##### Responsive Layout with Flexbox {p1}
> Flexbox lays out items along one axis with flexible sizing and alignment. Combined with media queries it makes pages adapt to any screen.
- `display: flex` on the container; `flex-direction` sets the main axis
- `justify-content` aligns on the main axis, `align-items` on the cross axis
- `flex: 1 1 200px` means grow, shrink, basis; `flex-wrap: wrap` lets items wrap
- `gap` replaces margin hacks between items
- Mobile-first: write base styles, then `@media (min-width: 768px)` to enhance
- Always include the viewport meta tag
```css
.cards {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: center;
}
.card {
  flex: 1 1 250px; /* grow, shrink, min width 250px */
}
@media (min-width: 768px) {
  .nav {
    flex-direction: row;
  }
}
```


#### JavaScript Programming Fundamentals {p1} {#course-javascript-programming-fundamentals}
> Teaches JavaScript from syntax to ES6 features, OOP, functional programming, asynchronous code and automated testing. After it you can write structured, tested JavaScript programs. (Foundation level · 46 h.)
- JavaScript is dynamically typed; know primitives versus reference types
- Prefer `const`, then `let`; avoid `var`
- Functions are first-class values, enabling callbacks and functional style
- Asynchronous code is built on callbacks, Promises and `async`/`await`
- **Final project:** a submission that evaluates the whole course with automated tests
? What is the difference between `==` and `===`?

##### Introduction to JavaScript {p1}
> JavaScript runs in browsers and in Node.js. You run code in the browser console or with `node`, and write output with `console.log`.
- Created in 1995, standardized as ECMAScript; ES6 (2015) modernized it
- Run files with `node file.js`; use the DevTools console in the browser
- Statements end with `;` (optional via ASI, but be consistent)
- Comments: `//` and `/* */`
- Use strict equality and avoid implicit coercion surprises
```js
// Run with: node hello.js
const name = "Learner";
console.log(`Hello, ${name}!`);

console.log(1 + "1"); // "11" (coercion)
console.log(1 == "1"); // true
console.log(1 === "1"); // false
```

##### Syntax {p1}
> Variables, primitive types, operators and template literals form the core syntax of the language.
- `const` cannot be reassigned; `let` is block-scoped; `var` is function-scoped and hoisted
- Primitives: `string`, `number`, `boolean`, `null`, `undefined`, `bigint`, `symbol`
- `typeof null` is `"object"`, a historic quirk
- Operators: arithmetic, comparison, logical, `??` and `?.`
- Template literals support interpolation and multi-line strings
- Destructuring and spread reduce boilerplate
```js
const price = 120;
let qty = 3;
qty += 1;

const total = price * qty;
console.log(`Total: ${total}`);

const user = { name: "Ana", address: null };
console.log(user.address?.city ?? "unknown"); // optional chaining
const { name } = user; // destructuring
const nums = [...[1, 2], 3]; // spread
```

##### Functions {p1}
> Functions package reusable logic. In JavaScript they are values: they can be stored, passed and returned.
- Declarations are hoisted; function expressions and arrows are not
- Arrow functions have no own `this` or `arguments`
- Default and rest parameters: `(a, b = 2, ...rest)`
- Closures capture variables from the defining scope
- Callbacks and higher-order functions enable composition
- IIFE creates a private scope
```js
function greet(name = "guest") {
  return `Hi, ${name}`;
}
const double = (n) => n * 2;

function makeCounter() {
  let count = 0; // captured by the closure
  return () => ++count;
}
const next = makeCounter();
next();
console.log(next()); // 2

const sum = (...nums) => nums.reduce((a, b) => a + b, 0);
console.log(sum(1, 2, 3), greet(), double(4));
```

##### Data Structures {p1}
> Arrays, objects, Sets and Maps store collections of values. Choose the structure that fits the access pattern.
- Arrays: `push`, `pop`, `slice` (non-mutating), `splice` (mutating)
- Objects: key-value pairs; use `Object.keys/values/entries`
- `Set` stores unique values; `Map` allows any key type and keeps insertion order
- Objects and arrays are copied by reference; copy with spread or `structuredClone`
- Use `JSON.stringify` and `JSON.parse` for serialization
- `for...of` iterates values, `for...in` iterates keys
```js
const fruits = ["apple", "banana"];
fruits.push("mango");

const person = { name: "Budi", age: 30 };
for (const [key, value] of Object.entries(person)) {
  console.log(key, value);
}

const unique = new Set([1, 2, 2, 3]);
console.log(unique.size); // 3

const copy = { ...person, age: 31 }; // shallow copy
console.log(JSON.stringify(copy));
```

##### Control Flow {p1}
> Conditionals and loops decide which code runs and how many times.
- `if`/`else if`/`else` and `switch` (needs `break`)
- Falsy values: `false`, `0`, `""`, `null`, `undefined`, `NaN`
- Ternary `cond ? a : b` for simple expressions
- Loops: `for`, `while`, `do...while`, `for...of`
- `break` exits a loop, `continue` skips an iteration
- Prefer array methods (`map`, `filter`, `find`) over manual loops
```js
const score = 82;
const grade = score >= 90 ? "A" : score >= 75 ? "B" : "C";

for (let i = 1; i <= 15; i++) {
  if (i % 15 === 0) console.log("FizzBuzz");
  else if (i % 3 === 0) console.log("Fizz");
  else if (i % 5 === 0) console.log("Buzz");
  else console.log(i);
}
console.log(grade);
```

##### JavaScript Modules {p1}
> Modules split code into files with explicit exports and imports, keeping scopes isolated and dependencies visible.
- ES modules use `export` and `import`; CommonJS uses `module.exports` and `require`
- Named exports must be imported by name; a file has at most one default export
- Use `"type": "module"` in `package.json` for ESM in Node
- Modules are singletons and evaluated once
- npm installs third-party modules
```js
// math.js
export const PI = 3.14159;
export function area(r) {
  return PI * r ** 2;
}
export default function perimeter(r) {
  return 2 * PI * r;
}

// main.js
import perimeter, { area, PI } from "./math.js";
console.log(area(2), perimeter(2), PI);
```

##### Object-Oriented Programming {p1}
> Classes bundle data and behavior. JavaScript classes are syntax over prototypes.
- `class` with `constructor`, methods, `static` members and `extends`
- Call `super()` before using `this` in subclasses
- Private fields use `#name`
- Getters and setters expose computed properties
- Inheritance is via the prototype chain; prefer composition when hierarchies get deep
- Pitfall: passing a method as a callback loses `this`
```js
class Account {
  #balance = 0; // private field
  constructor(owner) {
    this.owner = owner;
  }
  deposit(amount) {
    if (amount <= 0) throw new Error("Invalid amount");
    this.#balance += amount;
  }
  get balance() {
    return this.#balance;
  }
}
class Savings extends Account {
  addInterest(rate) {
    this.deposit(this.balance * rate);
  }
}
const s = new Savings("Siti");
s.deposit(100);
s.addInterest(0.05);
console.log(s.balance); // 105
```

##### Functional Programming {p1}
> Functional style treats functions as pure transformations over immutable data, which makes code easier to test.
- Pure functions: same input, same output, no side effects
- Avoid mutation; return new arrays and objects
- `map` transforms, `filter` selects, `reduce` aggregates
- Currying and composition build small reusable functions
- Chaining array methods reads declaratively
```js
const orders = [
  { id: 1, total: 50, paid: true },
  { id: 2, total: 80, paid: false },
  { id: 3, total: 20, paid: true },
];

const paidTotal = orders
  .filter((o) => o.paid)
  .map((o) => o.total)
  .reduce((sum, t) => sum + t, 0);
console.log(paidTotal); // 70

const add = (a) => (b) => a + b; // currying
console.log(add(2)(3));
```

##### Asynchronous Process {p1}
> JavaScript is single-threaded; slow operations like network calls are handled asynchronously so the main thread stays free.
- Callbacks can nest into callback hell
- A Promise is pending, fulfilled or rejected; chain with `then`/`catch`/`finally`
- `async` functions return Promises; `await` pauses until it settles
- Use `try/catch` around `await`; use `Promise.all` for parallel work
- Microtasks (Promises) run before macrotasks (`setTimeout`)
```js
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function loadAll() {
  try {
    const [a, b] = await Promise.all([
      fetch("https://api.example.com/a").then((r) => r.json()),
      wait(100).then(() => "done"),
    ]);
    console.log(a, b);
  } catch (err) {
    console.error("Failed:", err.message);
  }
}
loadAll();
```

##### Code Quality {p1}
> Linting, formatting and automated tests keep code consistent and catch regressions early.
- ESLint finds problems; Prettier formats
- Test pyramid: many unit tests, fewer integration tests
- Jest: `describe`, `test`, `expect`, matchers like `toBe` and `toEqual`
- Arrange, act, assert keeps tests readable
- Test async code by returning the Promise or using `async`
- Mock dependencies with `jest.fn()`
```js
// sum.js
export const sum = (a, b) => a + b;

// sum.test.js
import { sum } from "./sum.js";

describe("sum", () => {
  test("adds two numbers", () => {
    expect(sum(2, 3)).toBe(5);
  });
  test("handles negatives", () => {
    expect(sum(-1, 1)).toBe(0);
  });
});
```


#### Front-End Web for Beginners {p1} {#course-front-end-web-for-beginners}
> Introduces JavaScript in the browser: manipulating the DOM, handling events and persisting data with Web Storage. After it you can build an interactive app such as a bookshelf tracker. (Beginner level · 45 h.)
- The DOM is a live tree the browser exposes to JavaScript
- Events connect user actions to code
- Web Storage persists small amounts of data in the browser
- **Final project:** a Bookshelf app with add, move and delete features stored in localStorage
? What is the difference between `localStorage` and `sessionStorage`?

##### BOM and DOM {p1}
> The BOM exposes browser features (`window`, `location`, `history`); the DOM represents the document as a tree of nodes you can query and change.
- `document.querySelector` and `querySelectorAll` use CSS selectors
- Change content with `textContent` (safe) rather than `innerHTML` for untrusted input
- Create elements with `createElement` and add with `append`
- Change styles via `classList` instead of inline styles
- Attributes: `getAttribute`, `setAttribute`, `dataset`
- Script placement: use `defer` or run after `DOMContentLoaded`
```js
const list = document.querySelector("#todo-list");

const item = document.createElement("li");
item.textContent = "Learn the DOM"; // safe from HTML injection
item.classList.add("todo");
item.dataset.id = "1";
list.append(item);

item.remove();
console.log(window.location.href, document.title);
```

##### Events {p1}
> Events let code react to clicks, input, form submission and more through listeners.
- `addEventListener(type, handler)` attaches; `removeEventListener` needs the same function reference
- The event object has `target` and `currentTarget`; `preventDefault()` stops default actions
- Events bubble up the tree; use event delegation on a parent for dynamic lists
- Listen to `submit` on forms, not `click` on the button
- Custom events use `CustomEvent` and `dispatchEvent`
```js
const form = document.querySelector("#book-form");
const shelf = document.querySelector("#shelf");

form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop page reload
  const title = new FormData(form).get("title");
  const li = document.createElement("li");
  li.textContent = title;
  shelf.append(li);
  form.reset();
});

shelf.addEventListener("click", (e) => {
  if (e.target.matches("li")) e.target.remove(); // delegation
});
```

##### Web Storage {p1}
> `localStorage` and `sessionStorage` store string key-value pairs in the browser, about 5 MB per origin.
- `localStorage` persists until cleared; `sessionStorage` lasts for the tab session
- Values are strings; serialize with `JSON.stringify` and `JSON.parse`
- Not for secrets: readable by any script on the origin
- Calls are synchronous and can throw when storage is full or disabled
- The `storage` event notifies other tabs
```js
const KEY = "BOOKS";

function loadBooks() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? [];
  } catch {
    return [];
  }
}

function saveBooks(books) {
  localStorage.setItem(KEY, JSON.stringify(books));
}

const books = loadBooks();
books.push({ id: Date.now(), title: "Clean Code", done: false });
saveBooks(books);
```


#### Front-End Web Development Fundamentals {p2} {#course-front-end-web-development-fundamentals}
> Covers advanced forms, CSS Grid, Web Components, npm, webpack and fetching data from servers. After it you can build a modular, bundled web app that loads remote data. (Intermediate level · 80 h.)
- Build reusable UI with custom elements rather than copy-pasted markup
- Use npm for dependencies and webpack to bundle and optimize
- Fetch remote data with `fetch` and handle loading and error states
- **Final project:** a bundled web app with Web Components consuming a REST API
? Why bundle JavaScript modules for production?

##### Advanced HTML Forms {p1}
> Forms can validate and guide input natively with constraint attributes, the Constraint Validation API and richer controls.
- Constraint attributes: `required`, `min`, `max`, `pattern`, `step`
- `form.checkValidity()` and `input.setCustomValidity(msg)` customize validation
- Pseudo-classes `:valid`, `:invalid`, `:user-invalid` style states
- `fieldset`/`legend` group controls; `datalist` offers suggestions
- `autocomplete` and `inputmode` improve mobile entry
- Client validation is for UX; always validate on the server
```html
<form id="reg" novalidate>
  <label for="user">Username</label>
  <input id="user" name="user" required minlength="3" pattern="[a-z0-9_]+" />
  <label for="age">Age</label>
  <input id="age" name="age" type="number" min="18" max="99" />
  <button>Send</button>
</form>
<script>
  const form = document.getElementById("reg");
  form.addEventListener("submit", (e) => {
    if (!form.checkValidity()) {
      e.preventDefault();
      form.reportValidity();
    }
  });
</script>
```

##### CSS Grid Layout {p2}
> Grid lays out items in two dimensions, rows and columns, at once.
- `display: grid` with `grid-template-columns` and `grid-template-rows`
- `fr` unit shares free space; `repeat(auto-fit, minmax(200px, 1fr))` makes responsive grids with no media queries
- `grid-template-areas` names regions for readable layouts
- Items span with `grid-column: 1 / -1`
- Use Grid for page layout, Flexbox for one-dimensional content
```css
.layout {
  display: grid;
  grid-template-columns: 240px 1fr;
  grid-template-areas:
    "header header"
    "sidebar main"
    "footer footer";
  gap: 1rem;
}
.header { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main { grid-area: main; }
.footer { grid-area: footer; }

.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 0.5rem;
}
```

##### Web Components with Custom Elements {p2}
> Web Components are native, framework-free reusable elements built from Custom Elements, Shadow DOM and templates.
- Custom element names must contain a hyphen
- Extend `HTMLElement`; register with `customElements.define`
- Lifecycle: `connectedCallback`, `disconnectedCallback`, `attributeChangedCallback`
- Observe attributes via `static get observedAttributes()`
- Shadow DOM encapsulates styles with `attachShadow({ mode: "open" })`
- Use `<slot>` for projecting children
```js
class AppBar extends HTMLElement {
  static observedAttributes = ["title"];

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }
  connectedCallback() {
    this.render();
  }
  attributeChangedCallback() {
    if (this.isConnected) this.render();
  }
  render() {
    this.shadowRoot.innerHTML = `
      <style>header { background: #1e40af; color: #fff; padding: 1rem; }</style>
      <header>${this.getAttribute("title") ?? ""}</header>`;
  }
}
customElements.define("app-bar", AppBar);
```

##### Package Managers for Web Apps {p2}
> npm manages dependencies, scripts and versions for JavaScript projects through `package.json`.
- `npm init -y` creates `package.json`; `npm install pkg` adds to `dependencies`
- `-D` saves to `devDependencies` (build and test tools)
- Semver: `^1.2.3` allows minor and patch updates, `~1.2.3` only patch
- `package-lock.json` pins exact versions; commit it
- `npm run <script>` runs entries in `scripts`
- `node_modules` is never committed
```bash
npm init -y
npm install lodash-es
npm install -D webpack webpack-cli webpack-dev-server

# package.json scripts:
#   "build": "webpack --mode production",
#   "start": "webpack serve --mode development"
npm run build
npm ls --depth=0
```

##### Module Bundlers {p2}
> A module bundler such as webpack builds a dependency graph from an entry file and emits optimized bundles for the browser.
- Config pieces: `entry`, `output`, `module.rules` (loaders), `plugins`, `mode`
- Loaders transform files (`css-loader`, `style-loader`, `babel-loader`)
- `HtmlWebpackPlugin` generates the HTML with script tags
- `webpack-dev-server` provides live reload; production mode minifies and tree-shakes
- Babel transpiles modern syntax for older browsers
```js
// webpack.config.js
import path from "node:path";
import HtmlWebpackPlugin from "html-webpack-plugin";

export default {
  entry: "./src/index.js",
  output: {
    filename: "bundle.js",
    path: path.resolve(import.meta.dirname, "dist"),
    clean: true,
  },
  module: {
    rules: [{ test: /\.css$/i, use: ["style-loader", "css-loader"] }],
  },
  plugins: [new HtmlWebpackPlugin({ template: "./src/index.html" })],
};
```

##### Asynchronous JavaScript Requests {p2}
> Browsers fetch remote data over HTTP with the Fetch API, usually exchanging JSON.
- `fetch` returns a Promise that rejects only on network failure; check `response.ok`
- Parse with `response.json()`, which is also async
- Send data with `method`, `headers` and `body: JSON.stringify(...)`
- CORS must be allowed by the server for cross-origin requests
- Show loading and error states; use `AbortController` to cancel
```js
async function getUsers(signal) {
  const res = await fetch("https://api.example.com/users", { signal });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function addUser(user) {
  const res = await fetch("https://api.example.com/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}
```


#### Intermediate Web Development {p3} {#course-intermediate-web-development}
> Focuses on web capabilities for a great mobile experience: accessibility, animation, media, maps, JavaScript internals, PWAs and deployment. After it you can ship an installable, offline-capable web app. (Advanced level · 80 h.)
- Accessible, fast and installable apps are the baseline of modern web quality
- Service workers plus a manifest turn a site into a PWA
- Understand the event loop to reason about async behavior
- **Projects:** a first project with maps and media, and a final PWA with offline support
? What three things make a site installable as a PWA?

##### Accessibility {p3}
> Accessible pages work for keyboard, screen reader and low-vision users. Most of it comes from correct semantics.
- Use native elements (`button`, `a`, `label`) before ARIA
- Ensure keyboard access, visible focus and logical tab order
- Text alternatives: `alt`, `aria-label`, visually hidden text
- Color contrast of at least 4.5:1 for body text
- Add a skip link to main content
- Use `aria-live` regions to announce dynamic updates
```html
<a class="skip" href="#main">Skip to content</a>
<nav aria-label="Primary">
  <button aria-expanded="false" aria-controls="menu">Menu</button>
  <ul id="menu" hidden>
    <li><a href="/">Home</a></li>
  </ul>
</nav>
<main id="main">
  <p id="status" role="status" aria-live="polite"></p>
</main>
```

##### Transitions and Animations {p3}
> CSS transitions animate between two states; keyframe animations define multi-step sequences.
- `transition: property duration timing-function delay`
- Animate `transform` and `opacity` for smooth GPU-accelerated results
- `@keyframes` with `animation` supports iteration, direction and fill mode
- Respect `prefers-reduced-motion`
- Avoid animating layout properties like `width` or `top`
```css
.btn {
  transition: transform 0.2s ease, background-color 0.2s ease;
}
.btn:hover {
  transform: translateY(-2px);
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.08); }
}
.badge {
  animation: pulse 1.5s ease-in-out infinite;
}
@media (prefers-reduced-motion: reduce) {
  .badge { animation: none; }
}
```

##### Media {p3}
> Images, audio, video and camera capture can be embedded and made responsive and performant.
- Responsive images: `srcset`, `sizes` and `<picture>` for formats
- `loading="lazy"` defers offscreen images; set `width` and `height` to avoid layout shift
- `<video controls>` and `<audio>` with `<source>` fallbacks and `<track>` captions
- `navigator.mediaDevices.getUserMedia` accesses camera and microphone over HTTPS
- Stop tracks when finished to release devices
```html
<picture>
  <source srcset="hero.avif" type="image/avif" />
  <source srcset="hero.webp" type="image/webp" />
  <img src="hero.jpg" alt="Mountain at sunrise" width="800" height="450" loading="lazy" />
</picture>
<video id="cam" autoplay playsinline muted></video>
<script>
  navigator.mediaDevices.getUserMedia({ video: true }).then((stream) => {
    document.getElementById("cam").srcObject = stream;
  });
</script>
```

##### Maps and Location {p3}
> The Geolocation API finds the user's position, and libraries like Leaflet display it on interactive maps.
- `navigator.geolocation.getCurrentPosition` needs HTTPS and user permission
- Handle the error callback for denied permission or timeouts
- Leaflet needs a container with a set height, tile layer and attribution
- Markers and popups attach with `L.marker(...).addTo(map)`
- Map click events give `latlng`
```js
const map = L.map("map").setView([-6.2, 106.8], 12);
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; OpenStreetMap contributors",
}).addTo(map);

navigator.geolocation.getCurrentPosition(
  ({ coords }) => {
    const pos = [coords.latitude, coords.longitude];
    map.setView(pos, 15);
    L.marker(pos).addTo(map).bindPopup("You are here");
  },
  (err) => console.warn(err.message),
  { enableHighAccuracy: true, timeout: 10000 }
);
```

##### JavaScript Under the Hood {p3}
> Understanding the engine, call stack and event loop explains how asynchronous code actually runs.
- The call stack runs synchronous code; Web APIs handle timers and network
- Callbacks queue as tasks; Promise reactions queue as microtasks, which run first
- Long tasks block rendering; split work or use workers
- Hoisting and the temporal dead zone affect `var`, `let` and `const`
- `this` depends on how a function is called
- Garbage collection frees unreachable objects; avoid leaks from forgotten listeners
```js
console.log("1 sync");

setTimeout(() => console.log("4 macrotask"), 0);

Promise.resolve().then(() => console.log("3 microtask"));

queueMicrotask(() => console.log("3b microtask"));

console.log("2 sync");
// Order: 1, 2, 3, 3b, 4
```

##### Progressive Web Apps {p3}
> PWAs are websites that are installable and work offline, using a web app manifest and a service worker.
- Requirements: HTTPS, manifest with icons, registered service worker
- The service worker lifecycle: install, activate, fetch
- Cache strategies: cache-first, network-first, stale-while-revalidate
- Version caches and delete old ones on `activate`
- Push notifications use the Push and Notification APIs
- Test with Lighthouse
```js
// sw.js
const CACHE = "app-v1";
const ASSETS = ["/", "/index.html", "/app.js", "/style.css"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    )
  );
});
self.addEventListener("fetch", (e) => {
  e.respondWith(caches.match(e.request).then((hit) => hit ?? fetch(e.request)));
});
```

##### Deploying Web Apps {p3}
> Static front-end builds can be hosted on services such as Netlify, Vercel, Firebase Hosting or GitHub Pages, ideally with CI.
- Run the production build and deploy the output folder (`dist`)
- Set the SPA fallback so unknown routes serve `index.html`
- Use environment variables for config; never commit secrets
- HTTPS is mandatory for service workers and geolocation
- Cache hashed assets long-term, HTML briefly
```bash
npm ci
npm run build

# Firebase Hosting example
npm install -g firebase-tools
firebase login
firebase init hosting   # public dir: dist, single-page app: yes
firebase deploy --only hosting
```

### Back-End Developer JavaScript {p1}
> Cloud basics, JavaScript and Node.js internals, RESTful APIs, databases, auth, queues, caching, clean architecture and scalable deployments on AWS. 7 courses, about 383 hours of study.
| Step | Course | Level | Study time |
| --- | --- | --- | --- |
| 1 | Cloud and Gen AI Fundamentals on AWS | Foundation | 18 h |
| 2 | JavaScript Programming Fundamentals | Foundation | 46 h |
| 3 | Back-End for Beginners with JavaScript | Beginner | 50 h |
| 4 | Architecting on AWS | Intermediate | 40 h |
| 5 | Becoming a Node.js Application Developer | Intermediate | 57 h |
| 6 | Back-End Fundamentals with JavaScript | Intermediate | 90 h |
| 7 | Becoming an Expert Back-End Developer with JavaScript | Advanced | 82 h |

#### Cloud and Gen AI Fundamentals on AWS {p1} {#course-cloud-and-gen-ai-fundamentals-on-aws}
> Introduces cloud computing through AWS: compute, networking, storage, security, monitoring, pricing, migration and the AWS generative AI services. Afterwards you can explain core AWS services and pick the right one for a workload, at Cloud Practitioner level. (Foundation level · 18 h.)
- Cloud means on-demand, pay-as-you-go resources instead of owning hardware; AWS splits responsibility between provider and customer.
- The core service families to know: compute (EC2, Lambda), storage (S3, EBS), databases (RDS, DynamoDB), networking (VPC, Route 53) and security (IAM).
- Well-Architected thinking (reliability, cost, security, performance, operations) guides every design choice.
- The course closes with Cloud Practitioner fundamentals and AWS AI services such as Amazon Bedrock.
? Why does moving to the cloud change spending from CapEx to OpEx?

##### Introduction to Amazon Web Services {p1}
> Cloud computing delivers IT resources over the internet with pay-as-you-go pricing. AWS offers them through the console, CLI and SDKs, all backed by the same API.
- Six advantages: trade fixed for variable expense, economies of scale, stop guessing capacity, speed and agility, stop running data centers, go global in minutes.
- Deployment models: public cloud, private cloud (on-premises), hybrid.
- Service models: IaaS (EC2), PaaS (Elastic Beanstalk), SaaS (Amazon WorkMail).
- Shared responsibility: AWS secures the cloud itself; you secure what you put in it.
- Every console action is an API call, so everything can be scripted.
? Who patches the guest OS on an EC2 instance?
```bash
# Same API behind the console: confirm which identity you are using
aws sts get-caller-identity
# List regions enabled for the account
aws ec2 describe-regions --query "Regions[].RegionName" --output text
```

##### Compute on AWS {p1}
> AWS compute ranges from virtual machines to containers to functions. Choose by how much of the infrastructure you want to manage.
- EC2: virtual servers, choose instance family by workload (general, compute, memory, storage optimized).
- Purchase options: On-Demand, Savings Plans, Reserved, Spot (up to ~90% cheaper, can be interrupted).
- Containers: ECS and EKS orchestrate them; Fargate removes server management.
- Lambda runs code on events, billed per request and duration, with a 15 minute limit.
- Elastic Beanstalk deploys an app and provisions the surrounding infrastructure for you.
```bash
aws ec2 run-instances \
  --image-id ami-0abcdef1234567890 \
  --instance-type t3.micro \
  --count 1 \
  --tag-specifications 'ResourceType=instance,Tags=[{Key=Name,Value=demo}]'
```

##### Global Infrastructure and Reliability {p1}
> AWS is organized into Regions, Availability Zones and edge locations. Spreading workloads across them provides fault tolerance and low latency.
- A Region is a geographic area; choose it by compliance, latency, service availability and price.
- An Availability Zone is one or more data centers in a Region, isolated but linked with low latency.
- Deploy across at least two AZs to survive a data center failure.
- Edge locations serve CloudFront content and Route 53 DNS close to users.
- Most resources are Regional; IAM, CloudFront and Route 53 are global.
? Why is one AZ not enough for production?
```bash
# AZs available in the current Region
aws ec2 describe-availability-zones \
  --query "AvailabilityZones[].[ZoneName,State]" --output table
```

##### AWS Networking Basics {p1}
> Amazon VPC is your private, logically isolated network in AWS. Subnets, route tables and gateways define who can talk to whom.
- A VPC spans a Region; subnets live in one AZ each.
- Public subnet = route to an Internet Gateway; private subnet reaches out through a NAT Gateway.
- Security groups are stateful and instance-level; network ACLs are stateless and subnet-level.
- Route 53 provides DNS; CloudFront is the CDN.
- VPN or Direct Connect link on-premises networks to a VPC.
```bash
aws ec2 create-vpc --cidr-block 10.0.0.0/16
aws ec2 create-subnet --vpc-id vpc-0123456789abcdef0 \
  --cidr-block 10.0.1.0/24 --availability-zone ap-southeast-3a
aws ec2 create-internet-gateway
```

##### Storage and Databases on AWS {p1}
> AWS offers object, block and file storage plus managed relational and NoSQL databases. Pick by access pattern.
- S3 is object storage with 11 nines durability; classes include Standard, IA, Glacier.
- EBS is block storage attached to one EC2 instance in an AZ; EFS is shared NFS file storage.
- RDS and Aurora manage relational engines; DynamoDB is serverless key-value with single-digit ms latency.
- Redshift is for data warehousing, ElastiCache for in-memory caching.
- Lifecycle policies move objects to cheaper classes automatically.
```bash
aws s3 mb s3://my-demo-bucket-12345
aws s3 cp report.pdf s3://my-demo-bucket-12345/reports/
aws s3api put-bucket-lifecycle-configuration --bucket my-demo-bucket-12345 \
  --lifecycle-configuration file://lifecycle.json
```

##### AWS Security Services {p1}
> Security on AWS starts with IAM and the shared responsibility model, then layers detection and protection services on top.
- Root user: enable MFA, do not use it for daily work.
- IAM policies are default deny; an explicit Deny always wins.
- Prefer roles with temporary credentials over long-lived access keys.
- KMS manages encryption keys; encrypt data at rest and in transit.
- Shield and WAF defend against DDoS and web exploits; GuardDuty detects threats; Inspector scans for vulnerabilities.
? What is the difference between an IAM user and an IAM role?
```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Action": ["s3:GetObject"],
    "Resource": "arn:aws:s3:::my-demo-bucket-12345/reports/*"
  }]
}
```

##### Monitoring and Analytics on AWS {p1}
> Observability tools tell you how workloads behave and who changed what. Analytics services turn stored data into answers.
- CloudWatch collects metrics, logs and alarms.
- CloudTrail records API calls (who did what, when), essential for audits.
- AWS Config tracks resource configuration changes; Trusted Advisor gives best-practice checks.
- Athena queries S3 with SQL; Glue catalogs and transforms data; QuickSight builds dashboards.
```bash
aws cloudwatch put-metric-alarm --alarm-name high-cpu \
  --namespace AWS/EC2 --metric-name CPUUtilization \
  --dimensions Name=InstanceId,Value=i-0123456789abcdef0 \
  --statistic Average --period 300 --evaluation-periods 2 \
  --threshold 80 --comparison-operator GreaterThanThreshold
```

##### AWS Pricing and Support {p1}
> AWS bills per use, with several tools to estimate and control cost. Support plans scale from basic to enterprise.
- Pay for compute, storage and data transfer out; inbound transfer is free.
- Free Tier: always-free, 12-month and trial offers.
- Pricing Calculator estimates before deployment; Cost Explorer and Budgets track after.
- AWS Organizations gives consolidated billing and volume discounts.
- Support plans: Basic, Developer, Business, Enterprise On-Ramp, Enterprise.
```bash
aws budgets create-budget --account-id 123456789012 \
  --budget file://budget.json \
  --notifications-with-subscribers file://notifications.json
```

##### Migration and Innovation on AWS {p1}
> Moving to AWS can be a lift-and-shift or a re-architecture. AWS has services for moving data and for building modern applications.
- The 7 Rs: retire, retain, rehost, relocate, repurchase, replatform, refactor.
- Snow family and DataSync move large data sets; Database Migration Service migrates databases.
- AWS Application Migration Service rehosts servers with little change.
- Innovation services include Lambda, IoT Core and machine learning tools.
? Which of the 7 Rs is the cheapest in effort and which gives most cloud benefit?
```bash
aws dms create-replication-task --replication-task-identifier orders-migration \
  --source-endpoint-arn $SRC --target-endpoint-arn $DST \
  --replication-instance-arn $RI --migration-type full-load-and-cdc \
  --table-mappings file://mappings.json
```

##### AWS Cloud Journey {p1}
> The Cloud Adoption Framework and Well-Architected Framework guide organizations on adopting AWS and designing good workloads.
- CAF perspectives: business, people, governance, platform, security, operations.
- Well-Architected pillars: operational excellence, security, reliability, performance efficiency, cost optimization, sustainability.
- Design for failure, automate, and prefer loosely coupled components.
- The Well-Architected Tool reviews a workload against these pillars.
| Pillar | Review question | Evidence |
| --- | --- | --- |
| Reliability | How do you design your workload to withstand component failures? | Multi-AZ deployment, health checks, automated recovery |

##### AWS Cloud Practitioner Fundamentals {p1}
> A recap of what AWS Certified Cloud Practitioner tests: concepts, security, technology and billing.
- Four domains: cloud concepts, security and compliance, cloud technology and services, billing and support.
- Match service to need: S3 for objects, DynamoDB for key-value, Lambda for event code, CloudFront for CDN.
- Know the shared responsibility split per service type.
- Elimination technique: look for keywords like "managed", "serverless", "lowest cost".
? Which service helps forecast spend and which one analyses past spend?
| Scenario | Best answer | Why |
| --- | --- | --- |
| Infrequent batch job, runs 2 h daily, tolerates interruption | EC2 Spot Instances | Lowest cost, and interruptions are acceptable |

##### AI Support from AWS {p1}
> AWS provides ready-made AI services and a platform for generative AI. Choose between managed APIs, SageMaker and Bedrock foundation models.
- AI services: Rekognition (images), Transcribe (speech to text), Comprehend (NLP), Polly (text to speech).
- Amazon SageMaker builds, trains and deploys custom ML models.
- Amazon Bedrock gives API access to foundation models from several providers.
- Prompt design and responsible AI (guardrails, no sensitive data in prompts) matter.
? When would you choose Bedrock over training a model in SageMaker?
```bash
aws bedrock-runtime converse \
  --model-id anthropic.claude-3-haiku-20240307-v1:0 \
  --messages '[{"role":"user","content":[{"text":"Explain S3 in one sentence."}]}]'
```


#### JavaScript Programming Fundamentals {p1}
> Shared course (Foundation level · 46 h). It is mapped in full under the Front-End Web Developer path; open the connected topic below for its modules, key points and code.
- Take it once: it counts toward every path that includes it
~ #course-javascript-programming-fundamentals

#### Back-End for Beginners with JavaScript {p1} {#course-back-end-for-beginners-with-javascript}
> Teaches back-end fundamentals with Node.js: HTTP servers, routing and building a RESTful web service. Afterwards you can create, deploy and test a simple API. (Beginner level · 50 h.)
- A back-end receives requests, applies logic, talks to storage and returns responses.
- Node.js runs JavaScript outside the browser using the V8 engine and an event loop.
- A web service exposes resources via HTTP methods and status codes (REST).
- Test your API with Postman before building a client.
- **Final project:** a Bookshelf API (CRUD for books with filtering) built with Node.js.
? Which HTTP status code should a successful resource creation return?

##### Introduction to Back-End {p1}
> The back-end is the part of a system that runs on servers: business logic, data storage and APIs. Clients talk to it over HTTP.
- Request/response cycle: client sends method + URL + headers + body; server answers with status + headers + body.
- Client-server architecture, stateless HTTP.
- Back-end roles: authentication, persistence, validation, integration with other services.
- A web service returns data (JSON) rather than HTML pages.
- Know the stack pieces: runtime, framework, database, web server.
```http
POST /books HTTP/1.1
Host: localhost:9000
Content-Type: application/json

{"name": "Dune", "year": 1965}

HTTP/1.1 201 Created
Content-Type: application/json

{"status": "success", "data": {"bookId": "abc123"}}
```

##### Node.js Basics {p1}
> Node.js is a JavaScript runtime built on V8, run from the terminal. Its non-blocking I/O is based on an event loop.
- Run scripts with `node file.js`; `process.argv` and `process.env` carry input.
- ESM (`import`) with `"type": "module"` or CommonJS (`require`).
- npm manages packages; `package.json` records dependencies and scripts.
- Core modules: `http`, `fs`, `path`, `os`, `events`.
- Callbacks, promises and `async/await` handle asynchronous work.
- Node is single-threaded for JS but delegates I/O to the system and a thread pool.
```js
import { readFile } from 'node:fs/promises';
import path from 'node:path';

const file = path.join(process.cwd(), 'notes.txt');

try {
  const text = await readFile(file, 'utf8'); // top-level await in ESM
  console.log(text.toUpperCase());
} catch (err) {
  console.error('Cannot read file:', err.message);
}
```

##### Building a Web Service with Node.js {p1}
> A web service is built from an HTTP server, routing and handlers. This module uses the hapi framework to define routes and return JSON responses.
- A route has `method`, `path` and `handler`; path params use `{id}`.
- Read the body via `request.payload`, query via `request.query`.
- Respond with `h.response(obj).code(201)`.
- Use correct status codes: 200, 201, 400, 404, 500.
- Respond with a consistent shape: `status`, `message`, `data`.
- Keep state in memory only for learning; real services persist data.
```js
import Hapi from '@hapi/hapi';
import { nanoid } from 'nanoid';

const books = [];

const server = Hapi.server({ port: 9000, host: 'localhost' });

server.route({
  method: 'POST',
  path: '/books',
  handler: (request, h) => {
    const { name } = request.payload ?? {};
    if (!name) {
      return h.response({ status: 'fail', message: 'name is required' }).code(400);
    }
    const book = { id: nanoid(), name };
    books.push(book);
    return h.response({ status: 'success', data: { bookId: book.id } }).code(201);
  },
});

await server.start();
```

##### Deploying Web Services {p1}
> Deploying makes your service reachable on the internet, typically on a cloud virtual machine. This involves server setup, process management and a public endpoint.
- Create a VM (e.g. EC2), open only needed ports in the security group.
- Bind to `0.0.0.0` and read `PORT`/`HOST` from environment variables.
- Use a process manager such as PM2 to restart on crash and on reboot.
- Put a reverse proxy (Nginx) in front for port 80/443 and TLS.
- Never commit secrets; use environment variables.
```bash
# On the server
git clone https://example.com/bookshelf-api.git && cd bookshelf-api
npm ci --omit=dev
# Run with PM2 so the app restarts automatically
npm install -g pm2
HOST=0.0.0.0 PORT=9000 pm2 start src/server.js --name bookshelf
pm2 save && pm2 startup
```

##### Consuming and Testing RESTful APIs with Postman {p1}
> Postman is a client for sending HTTP requests and inspecting responses without writing a front-end. It also supports collections, environments and scripted tests.
- Create requests with method, URL, headers and JSON body.
- Environments hold variables such as `{{baseUrl}}` so one collection targets local and prod.
- Tests in the Tests tab use `pm.test` and `pm.expect`.
- Collections can be run with the Runner or `newman` in CI.
- Check status code, response body shape and headers.
```js
// Postman "Tests" tab
pm.test('status is 201', () => {
  pm.response.to.have.status(201);
});

pm.test('returns a bookId', () => {
  const json = pm.response.json();
  pm.expect(json.status).to.eql('success');
  pm.expect(json.data.bookId).to.be.a('string');
  pm.environment.set('bookId', json.data.bookId); // reuse in the next request
});
```

##### AI Integration in the Back-End {p1}
> A back-end can call hosted AI models over HTTP to add features like summarisation. The server keeps API keys secret and shapes the prompt and response.
- Call the provider from the server; never expose the API key in the client.
- Read the key from an environment variable.
- Validate user input and limit its size before building the prompt.
- Set timeouts and handle provider errors with a clean 502/503 to your client.
- Treat model output as untrusted text; do not execute or render it blindly.
```js
server.route({
  method: 'POST',
  path: '/summaries',
  handler: async (request, h) => {
    const { text } = request.payload ?? {};
    if (!text || text.length > 5000) {
      return h.response({ status: 'fail', message: 'invalid text' }).code(400);
    }
    const res = await fetch(process.env.AI_URL, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        authorization: `Bearer ${process.env.AI_KEY}`, // key stays on the server
      },
      body: JSON.stringify({ prompt: `Summarise:\n${text}` }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) return h.response({ status: 'error' }).code(502);
    return { status: 'success', data: await res.json() };
  },
});
```


#### Architecting on AWS {p2} {#course-architecting-on-aws}
> Builds a cloud architecture layer by layer, from a static site on S3 to compute, databases, networking, IAM, automation, caching, decoupling and serverless. Afterwards you can design resilient, scalable and cost-aware AWS architectures. (Intermediate level · 40 h.)
- Evolve a design incrementally: storage, compute, database, network, security, elasticity, automation.
- High availability means no single point of failure: multi-AZ, load balancing, health checks.
- Decouple with queues and events; prefer managed and serverless services.
- Define RTO and RPO first, then choose a backup and recovery strategy.
- **Final project:** a layered, highly available application architecture.
? What does decoupling buy you when a downstream service is slow?

##### Simplest Architecture on S3 {p2}
> The simplest cloud architecture is a static website in S3 served via CloudFront. No servers, high durability, tiny cost.
- Enable static website hosting or keep the bucket private behind CloudFront with Origin Access Control.
- Block Public Access should stay on unless a bucket truly must be public.
- Versioning protects against accidental overwrites and deletes.
- Cross-Region replication supports disaster recovery.
```bash
aws s3 sync ./dist s3://my-site-bucket --delete
aws s3api put-bucket-versioning --bucket my-site-bucket \
  --versioning-configuration Status=Enabled
aws cloudfront create-invalidation --distribution-id E123ABC --paths "/*"
```

##### Compute Layer in AWS Architectures {p2}
> Dynamic apps need compute. EC2 gives full control; containers and Lambda trade control for less operations.
- Choose an AMI, instance type, key pair, and security group.
- User data runs a script at first boot to bootstrap the instance.
- Instance profiles (IAM roles) provide credentials without hard-coding keys.
- Right-size using CloudWatch metrics and Compute Optimizer.
```bash
aws ec2 run-instances --image-id ami-0abcdef1234567890 \
  --instance-type t3.small --security-group-ids sg-0123456789abcdef0 \
  --iam-instance-profile Name=app-role \
  --user-data file://bootstrap.sh
```

##### Database Layer in AWS Architectures {p2}
> Move state out of the instance into a managed database. Choose relational or NoSQL by access patterns.
- RDS handles backups, patching and Multi-AZ failover (synchronous standby).
- Read replicas scale reads asynchronously; they are not for failover by default.
- Aurora separates compute from distributed storage with up to 15 replicas.
- DynamoDB needs a well-chosen partition key to avoid hot partitions.
- Put databases in private subnets only.
? Multi-AZ vs read replica: which one gives high availability?
```bash
aws rds create-db-instance --db-instance-identifier app-db \
  --engine postgres --db-instance-class db.t3.micro \
  --allocated-storage 20 --master-username admin \
  --manage-master-user-password --multi-az \
  --no-publicly-accessible
```

##### VPC Fundamentals and Network Security {p2}
> Design a VPC with public and private tiers, route tables and layered network security.
- Plan CIDR ranges that will not overlap with other VPCs or on-premises.
- Public subnets route 0.0.0.0/0 to an IGW; private subnets use a NAT gateway in a public subnet.
- Security groups allow rules only and are stateful; NACLs have ordered allow and deny rules and are stateless.
- Reference a security group as source to chain web, app and db tiers.
- VPC endpoints reach S3 or DynamoDB without internet.
```bash
aws ec2 authorize-security-group-ingress --group-id sg-db \
  --protocol tcp --port 5432 --source-group sg-app
aws ec2 create-route --route-table-id rtb-private \
  --destination-cidr-block 0.0.0.0/0 --nat-gateway-id nat-0abc
```

##### Connecting Networks and Distributing Traffic {p2}
> Beyond one VPC: VPN, Direct Connect, peering, Transit Gateway, load balancers and Route 53 connect networks and route users.
- Site-to-Site VPN is quick, over the internet; Direct Connect is dedicated and consistent.
- VPC peering is one-to-one and non-transitive; Transit Gateway is a hub for many VPCs.
- ALB works at layer 7 (path, host rules); NLB at layer 4 with static IPs.
- Route 53 routing policies: simple, weighted, latency, failover, geolocation.
```bash
aws elbv2 create-target-group --name web-tg --protocol HTTP --port 80 \
  --vpc-id vpc-0123456789abcdef0 --health-check-path /health
aws elbv2 create-listener --load-balancer-arn $ALB --protocol HTTP --port 80 \
  --default-actions Type=forward,TargetGroupArn=$TG
```

##### IAM in Cloud Architectures {p2}
> IAM controls who can do what on which resource. Good architecture applies least privilege everywhere.
- Policies: identity-based, resource-based, permission boundaries, SCPs in Organizations.
- Evaluation: explicit deny, then allow, otherwise implicit deny.
- Roles are assumed by services (EC2, Lambda) or other accounts via STS.
- Use conditions (MFA, source IP, tags) to tighten access.
- Federate human users through IAM Identity Center rather than creating IAM users.
? Why attach a role to EC2 instead of putting access keys in code?
```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Action": ["dynamodb:GetItem", "dynamodb:PutItem"],
    "Resource": "arn:aws:dynamodb:ap-southeast-3:123456789012:table/Orders",
    "Condition": {"Bool": {"aws:SecureTransport": "true"}}
  }]
}
```

##### Elasticity, High Availability and Monitoring {p2}
> Elastic architectures add and remove capacity automatically; highly available ones survive failures. Monitoring drives both.
- Auto Scaling groups span multiple AZs and replace unhealthy instances.
- Scaling policies: target tracking, step, scheduled.
- ELB health checks decide which targets receive traffic.
- CloudWatch alarms trigger scaling and notifications.
- Scale out before the metric is saturated; set cooldowns to avoid flapping.
```bash
aws autoscaling put-scaling-policy --auto-scaling-group-name web-asg \
  --policy-name cpu50 --policy-type TargetTrackingScaling \
  --target-tracking-configuration '{
    "PredefinedMetricSpecification":{"PredefinedMetricType":"ASGAverageCPUUtilization"},
    "TargetValue":50.0}'
```

##### Automation with Infrastructure as Code {p2}
> Automate provisioning so environments are repeatable, reviewable and versioned. CloudFormation is AWS native IaC.
- Templates declare resources; stacks are deployed instances of templates.
- Change sets preview modifications before applying.
- Parameters and outputs make templates reusable.
- Drift detection finds manual changes.
- Launch templates and Systems Manager automate instance setup.
```yaml
AWSTemplateFormatVersion: "2010-09-09"
Parameters:
  BucketName: {Type: String}
Resources:
  SiteBucket:
    Type: AWS::S3::Bucket
    Properties:
      BucketName: !Ref BucketName
      VersioningConfiguration: {Status: Enabled}
Outputs:
  BucketArn: {Value: !GetAtt SiteBucket.Arn}
```

##### Caching in AWS Architectures {p2}
> Caches cut latency and load on origins. Place them at the edge, in front of the app and in front of the database.
- CloudFront caches at the edge using TTLs and cache keys.
- ElastiCache (Redis or Memcached) caches query results and sessions.
- DynamoDB Accelerator caches DynamoDB reads in microseconds.
- Invalidation and TTL choice are the hard part: stale data vs hit rate.
```bash
aws elasticache create-replication-group \
  --replication-group-id app-cache \
  --replication-group-description "session cache" \
  --engine redis --cache-node-type cache.t3.micro \
  --num-cache-clusters 2 --automatic-failover-enabled
```

##### Decoupled Architecture with Queues and Events {p2}
> Decoupling lets components fail and scale independently. SQS, SNS and EventBridge connect them asynchronously.
- SQS queue buffers work; consumers poll and delete after success.
- Visibility timeout hides a message while processed; dead-letter queues catch poison messages.
- SNS fans out one message to many subscribers; SNS + SQS is the standard fan-out pattern.
- EventBridge routes events by rules from AWS services and SaaS.
- Consumers must be idempotent since standard queues deliver at least once.
```bash
aws sqs create-queue --queue-name orders --attributes '{
  "VisibilityTimeout":"60",
  "RedrivePolicy":"{\"deadLetterTargetArn\":\"arn:aws:sqs:ap-southeast-3:123456789012:orders-dlq\",\"maxReceiveCount\":\"5\"}"
}'
```

##### Microservices and Serverless Architectures on AWS {p2}
> Split an application into small independently deployable services, using containers or Lambda with API Gateway.
- API Gateway fronts Lambda or other backends with auth, throttling and caching.
- Lambda scales per request; watch cold starts and concurrency limits.
- Step Functions orchestrate workflows with retries and error handling.
- ECS or EKS with Fargate suit long-running container services.
- Each service owns its data store.
```js
// Lambda handler behind API Gateway (Node.js 20, ESM)
export const handler = async (event) => {
  const id = event.pathParameters?.id;
  return {
    statusCode: 200,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id, status: "ok" }),
  };
};
```

##### RTO, RPO and Backup Recovery {p2}
> RTO is how long you can be down; RPO is how much data you can lose. They determine the disaster recovery strategy and its cost.
- Strategies by cost and speed: backup and restore, pilot light, warm standby, multi-site active-active.
- AWS Backup centralizes backup plans with retention across services.
- Cross-Region copies protect against a regional outage.
- Test restores regularly; an untested backup is a hope.
? A 5 minute RPO needs what from your data replication?
```bash
aws backup create-backup-plan --backup-plan '{
  "BackupPlanName":"daily",
  "Rules":[{"RuleName":"daily-35d","TargetBackupVaultName":"Default",
  "ScheduleExpression":"cron(0 17 * * ? *)",
  "Lifecycle":{"DeleteAfterDays":35}}]}'
```

##### Optimizing and Reviewing AWS Architectures {p2}
> Review the architecture against Well-Architected pillars and tune for cost, performance and resilience.
- Cost: right-size, Savings Plans, Spot for fault-tolerant work, delete idle resources.
- Performance: pick the right instance family, cache, use CDN.
- Security: least privilege, encryption, private subnets, logging.
- Operations: IaC, runbooks, alarms tied to actions.
- Remove single points of failure in every tier.
```bash
aws ce get-cost-and-usage --time-period Start=2026-10-01,End=2026-11-01 \
  --granularity MONTHLY --metrics UnblendedCost \
  --group-by Type=DIMENSION,Key=SERVICE
```


#### Becoming a Node.js Application Developer {p2} {#course-becoming-a-node-js-application-developer}
> A deep dive into Node.js core modules: the binary, modules, async flow, events, buffers, streams, file system and processes. Afterwards you can build CLIs, tools and services that use Node's built-ins confidently. (Intermediate level · 57 h.)
- Node's core modules cover most system needs without third-party packages.
- Everything asynchronous ends up on the event loop; know callbacks, promises and events.
- Streams process data in chunks with backpressure instead of loading it all in memory.
- Handle errors deliberately; uncaught ones should crash predictably.
- **Final projects:** two evaluation submissions that apply the early (modules, async, events, errors) and later (buffers, streams, fs, processes, testing) material.
? What problem does stream backpressure solve?

##### Node Binary and CLI {p2}
> The `node` executable runs scripts, a REPL and exposes flags that change runtime behaviour. Knowing it helps with scripting and tuning.
- `node file.js`, `node -e "code"`, `node -p` to print, and the REPL via `node`.
- `--watch` restarts on change; `--env-file=.env` loads variables (Node 20.6+).
- `process.argv.slice(2)` for arguments; `util.parseArgs` parses flags.
- `--max-old-space-size` tunes the V8 heap.
- A shebang `#!/usr/bin/env node` plus `bin` in `package.json` makes a CLI.
```js
#!/usr/bin/env node
import { parseArgs } from 'node:util';

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    name: { type: 'string', short: 'n', default: 'world' },
    shout: { type: 'boolean' },
  },
});

const msg = `Hello, ${values.name}! ${positionals.join(' ')}`;
console.log(values.shout ? msg.toUpperCase() : msg);
```

##### Debugging and Diagnostics {p2}
> Node ships with tools to find bugs and performance problems: the inspector, diagnostic reports and profilers.
- `node --inspect` (or `--inspect-brk`) exposes the V8 inspector to Chrome DevTools or VS Code.
- `console.table`, `console.time`, and `console.trace` for quick diagnostics.
- `--cpu-prof` and `--heap-prof` write profiles for flame graphs and heap analysis.
- `--report-on-fatalerror` and `process.report` produce diagnostic reports.
- Breakpoints in async code: read async stack traces.
```bash
# Pause on first line and attach Chrome DevTools via chrome://inspect
node --inspect-brk app.js

# Write a CPU profile on exit (open the .cpuprofile in DevTools)
node --cpu-prof app.js

# Diagnostic report on crash
node --report-on-fatalerror app.js
```

##### Packages and Dependencies {p2}
> npm packages are versioned units of code described by `package.json`. Managing dependencies well keeps projects reproducible and safe.
- `dependencies` vs `devDependencies` vs `peerDependencies`.
- Semver ranges: `^1.2.3` allows minor/patch, `~1.2.3` only patch.
- Commit the lockfile; use `npm ci` for reproducible installs.
- `npm audit` flags known vulnerabilities; update regularly.
- `scripts` define tasks (`npm run build`); `exports` defines a package's public entry points.
```json
{
  "name": "my-tool",
  "version": "1.0.0",
  "type": "module",
  "engines": { "node": ">=20" },
  "bin": { "my-tool": "./cli.js" },
  "scripts": {
    "start": "node server.js",
    "test": "node --test"
  },
  "dependencies": { "@hapi/hapi": "^21.3.0" },
  "devDependencies": { "eslint": "^9.0.0" }
}
```

##### Node.js Module System {p2}
> Node supports two module systems, CommonJS and ES Modules. They differ in syntax, loading and interop.
- CJS: `require` / `module.exports`, synchronous and cached in `require.cache`.
- ESM: `import` / `export`, static and asynchronous, with top-level `await`.
- Enable ESM with `"type": "module"` or the `.mjs` extension.
- ESM has no `__dirname`; use `import.meta.dirname` (Node 20.11+) or `fileURLToPath(import.meta.url)`.
- Import CJS from ESM easily; the reverse needs dynamic `import()`.
- Relative ESM imports require the file extension.
```js
// math.js
export const add = (a, b) => a + b;
export default function mul(a, b) { return a * b; }

// main.js
import mul, { add } from './math.js'; // extension required in ESM
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const legacy = require('./legacy.cjs'); // load a CJS file from ESM

console.log(add(2, 3), mul(2, 3), legacy);
```

##### Asynchronous Control Flow {p2}
> Node handles I/O without blocking via callbacks, promises and async/await. Controlling the order and concurrency of async tasks is a core skill.
- Callback convention: error-first `(err, result)`; avoid deep nesting.
- `util.promisify` converts callback APIs; `fs/promises` is promise-native.
- `await` serial work; `Promise.all` for parallel; `Promise.allSettled` to collect failures.
- `await` inside `forEach` does not wait; use `for...of` or `Promise.all(map())`.
- Unhandled rejections crash the process in modern Node.
? What is the difference between `Promise.all` and `Promise.allSettled`?
```js
import { readFile } from 'node:fs/promises';

async function loadAll(files) {
  // Run reads concurrently; one failure rejects everything
  const contents = await Promise.all(files.map((f) => readFile(f, 'utf8')));
  return contents;
}

async function loadSafely(files) {
  // Run concurrently but keep individual results
  const results = await Promise.allSettled(files.map((f) => readFile(f, 'utf8')));
  return results.filter((r) => r.status === 'fulfilled').map((r) => r.value);
}
```

##### Node.js Event System {p2}
> Many Node objects emit events through `EventEmitter`. Understanding it explains streams, servers and sockets.
- `on`/`once` register listeners, `emit` calls them synchronously in registration order.
- Emitting `'error'` with no listener throws and can crash the process.
- Remove listeners (`off`) to avoid leaks; Node warns above 10 listeners per event.
- `events.once(emitter, name)` returns a promise.
- Extend `EventEmitter` to build observable classes.
```js
import { EventEmitter, once } from 'node:events';

class Job extends EventEmitter {
  run() {
    setImmediate(() => {
      this.emit('progress', 50);
      this.emit('done', { ok: true });
    });
  }
}

const job = new Job();
job.on('progress', (p) => console.log(`${p}%`));
job.on('error', (e) => console.error(e)); // always handle 'error'

job.run();
const [result] = await once(job, 'done');
console.log(result);
```

##### Error Handling in Node.js {p2}
> Errors in Node are either operational (expected failures like ENOENT) or programmer errors (bugs). Each needs a different response.
- Use `try/catch` with `await`; callbacks use the first `err` argument.
- Throw `Error` objects (with `cause`), not strings.
- Custom error classes carry `code` and context for handling upstream.
- `process.on('uncaughtException')` is for logging and exiting, not for continuing.
- Handle `unhandledRejection`; fail fast and let a supervisor restart.
```js
class NotFoundError extends Error {
  constructor(what, options) {
    super(`${what} not found`, options);
    this.name = 'NotFoundError';
    this.code = 'E_NOT_FOUND';
  }
}

async function getUser(id) {
  try {
    return await db.find(id);
  } catch (err) {
    throw new NotFoundError(`user ${id}`, { cause: err }); // keep the original
  }
}

process.on('uncaughtException', (err) => {
  console.error('fatal', err);
  process.exit(1); // state is unknown; restart cleanly
});
```

##### Working with Buffers {p2}
> A `Buffer` is a fixed-size chunk of raw bytes outside the V8 heap. It is how Node represents binary data such as files and network packets.
- Create with `Buffer.from(string, encoding)`, `Buffer.alloc(n)` (zero-filled); avoid deprecated `new Buffer`.
- Encodings: `utf8`, `hex`, `base64`, `base64url`.
- A `Buffer` is a `Uint8Array`; `slice`/`subarray` share memory, they do not copy.
- Read/write numbers with `readUInt32BE`, `writeInt16LE`, etc.
- `Buffer.concat` joins chunks; `byteLength` differs from string `length`.
```js
const buf = Buffer.from('Halo Dunia', 'utf8');
console.log(buf.length, buf.toString('base64'));

const header = Buffer.alloc(8); // zero-filled
header.writeUInt32BE(0xcafebabe, 0);
header.writeUInt32BE(buf.length, 4);

const packet = Buffer.concat([header, buf]);
console.log(packet.readUInt32BE(4)); // 10
console.log(Buffer.byteLength('é'));  // 2 bytes, but 'é'.length === 1
```

##### Working with Streams {p2}
> Streams process data piece by piece, so large inputs never need to fit in memory. They also provide backpressure to match producer and consumer speed.
- Four types: Readable, Writable, Duplex, Transform.
- `pipeline` (from `stream/promises`) connects streams, forwards errors and cleans up; prefer it over `.pipe()`.
- Backpressure: `write()` returns `false` when the buffer is full; wait for `'drain'`.
- Readable streams are async iterable: `for await (const chunk of stream)`.
- Use object mode for non-binary data.
? Why is `pipeline` safer than chaining `.pipe()`?
```js
import { createReadStream, createWriteStream } from 'node:fs';
import { createGzip } from 'node:zlib';
import { pipeline } from 'node:stream/promises';
import { Transform } from 'node:stream';

const upper = new Transform({
  transform(chunk, _enc, cb) {
    cb(null, chunk.toString().toUpperCase());
  },
});

await pipeline(
  createReadStream('in.txt'),
  upper,
  createGzip(),
  createWriteStream('out.txt.gz'),
); // errors from any stage reject the promise
```

##### File System Interaction {p2}
> The `fs` module reads, writes and inspects files and directories. It offers callback, sync and promise APIs.
- Prefer `fs/promises`; avoid `*Sync` in servers because they block the event loop.
- Use `path.join`/`path.resolve` to build cross-platform paths.
- `mkdir(dir, { recursive: true })`, `readdir({ withFileTypes: true })`, `stat`, `rm({ recursive, force })`.
- Flags: `'a'` appends, `'wx'` fails if the file exists.
- For big files use streams, not `readFile`.
- Validate user-supplied paths to prevent path traversal.
```js
import { mkdir, writeFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';

const dir = path.resolve('data', 'logs');
await mkdir(dir, { recursive: true });
await writeFile(path.join(dir, 'a.log'), 'started\n', { flag: 'a' });

for (const entry of await readdir(dir, { withFileTypes: true })) {
  if (entry.isFile()) {
    const { size } = await stat(path.join(dir, entry.name));
    console.log(entry.name, size);
  }
}
```

##### Process and Operating System {p2}
> The global `process` object and the `os` module expose the running program and the host machine. They are used for configuration, signals and graceful shutdown.
- `process.env`, `argv`, `cwd()`, `exitCode`, `platform`, `memoryUsage()`.
- Handle `SIGINT`/`SIGTERM` to close servers and flush work before exiting.
- Prefer setting `process.exitCode` over `process.exit()` so pending I/O completes.
- `os.cpus()`, `os.totalmem()`, `os.hostname()` describe the machine.
- Environment variables are always strings; parse numbers and booleans.
```js
import http from 'node:http';
import os from 'node:os';

const port = Number(process.env.PORT ?? 3000);
const server = http.createServer((_, res) => res.end(os.hostname()));
server.listen(port);

function shutdown(signal) {
  console.log(`${signal} received, closing`);
  server.close(() => process.exit(0)); // stop accepting, finish in-flight requests
}
process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
```

##### Creating Child Processes {p2}
> The `child_process` module runs other programs or Node scripts as separate processes. Use it for shell tools or CPU work that would block the event loop.
- `execFile` runs a binary with an argument array (safe); `exec` goes through a shell.
- Never pass user input to `exec` string commands: shell injection.
- `spawn` streams stdout/stderr for long-running output.
- `fork` starts a Node script with an IPC channel (`send`/`message`).
- Check the exit code; non-zero means failure.
- For CPU work in-process, `worker_threads` is lighter.
```js
import { execFile, fork } from 'node:child_process';
import { promisify } from 'node:util';

const run = promisify(execFile);
// Arguments are not parsed by a shell, so user input stays an argument
const { stdout } = await run('git', ['log', '--oneline', '-n', '3']);
console.log(stdout);

const worker = fork('./worker.js'); // new Node process with IPC
worker.on('message', (result) => {
  console.log('result', result);
  worker.kill();
});
worker.send({ task: 'hash', input: 'hello' });
```

##### Unit Testing with Node {p2}
> Unit tests check small pieces of logic in isolation. Node has a built-in runner (`node:test`) and `node:assert`, and popular alternatives like Jest or Vitest.
- Run with `node --test`; files named `*.test.js` are discovered.
- `describe`/`it` (or `test`) with `node:assert/strict` assertions.
- `mock.fn()` and `mock.method()` replace dependencies.
- Make code testable by injecting dependencies instead of hard-coding them.
- Test error paths with `assert.rejects`.
```js
import { test, mock } from 'node:test';
import assert from 'node:assert/strict';

async function getName(fetchUser, id) {
  const u = await fetchUser(id);
  return u.name.trim();
}

test('trims the name', async () => {
  const fetchUser = mock.fn(async () => ({ name: '  Ada ' }));
  assert.equal(await getName(fetchUser, 1), 'Ada');
  assert.equal(fetchUser.mock.callCount(), 1);
});

test('propagates failures', async () => {
  await assert.rejects(getName(async () => { throw new Error('down'); }, 1), /down/);
});
```


#### Back-End Fundamentals with JavaScript {p2} {#course-back-end-fundamentals-with-javascript}
> Builds a production-style RESTful API with middleware, a relational database, authentication, a message broker, object storage and a cache. Afterwards you can design and ship a multi-service back-end on AWS. (Intermediate level · 90 h.)
- Validate all input at the edge and keep handlers thin.
- PostgreSQL (on Amazon RDS) holds relational data; normalised schemas avoid anomalies.
- Authenticate with JWT access and refresh tokens, then authorise per resource.
- Offload slow work to a queue (RabbitMQ/Amazon MQ), store files in S3, cache reads in Redis (ElastiCache).
- **Final projects:** an OpenMusic API (database, validation, auth), then a version with exports, uploads and caching.
? Why should a refresh token be stored server-side?

##### Middleware and Data Validation {p2}
> Middleware is code that runs around a request: logging, parsing, auth and error handling. Validation rejects bad input before it reaches business logic.
- In hapi, lifecycle extensions (`server.ext('onPreResponse')`) and plugins serve the middleware role.
- Validate payloads with a schema (Joi/Zod) and return 400 with a helpful message.
- Centralise error mapping in one place: client errors vs 500s.
- Never trust client input: types, lengths, ranges and formats.
- Do not leak stack traces or internals in error responses.
```js
import Joi from 'joi';

const SongPayloadSchema = Joi.object({
  title: Joi.string().max(100).required(),
  year: Joi.number().integer().min(1900).max(2100).required(),
  performer: Joi.string().required(),
});

class InvariantError extends Error {
  constructor(message) { super(message); this.statusCode = 400; }
}

export const validateSongPayload = (payload) => {
  const { error } = SongPayloadSchema.validate(payload);
  if (error) throw new InvariantError(error.message);
};
```

##### Database with Amazon RDS {p2}
> Amazon RDS runs managed relational databases such as PostgreSQL. A Node service connects through a driver and uses parameterised queries.
- Use `pg` with a `Pool`; reuse connections instead of opening one per request.
- Parameterised queries (`$1, $2`) prevent SQL injection; never concatenate input.
- Credentials come from environment variables; the DB lives in a private subnet, reachable only via a security group.
- Schema changes are made with migrations (e.g. `node-pg-migrate`) rather than manual SQL.
- Map DB rows (snake_case) to API shapes in one place.
```js
import pg from 'pg';
import { nanoid } from 'nanoid';

const pool = new pg.Pool({
  host: process.env.PGHOST,
  user: process.env.PGUSER,
  password: process.env.PGPASSWORD,
  database: process.env.PGDATABASE,
  max: 10,
});

export async function addSong({ title, year }) {
  const id = `song-${nanoid(16)}`;
  const { rows } = await pool.query(
    'INSERT INTO songs (id, title, year) VALUES ($1, $2, $3) RETURNING id',
    [id, title, year], // values are bound, not interpolated
  );
  return rows[0].id;
}
```

##### Authentication and Authorization {p2}
> Authentication proves who a user is; authorization decides what they may do. JWT access and refresh tokens are a common pattern for REST APIs.
- Hash passwords with bcrypt/argon2; never store plaintext.
- Access token is short-lived; the refresh token (persisted server-side) gets new ones.
- Verify the token on every protected route and read the user id from its payload.
- Authorisation checks ownership/role per resource (403 vs 401 matters).
- Keep secret keys in env; rotate and use strong random values.
- Logout deletes the stored refresh token.
? What is the difference between a 401 and a 403 response?
```js
import bcrypt from 'bcrypt';
import Jwt from '@hapi/jwt';

export async function register(db, username, password) {
  const hashed = await bcrypt.hash(password, 10); // salted, slow hash
  await db.query('INSERT INTO users (username, password) VALUES ($1, $2)', [username, hashed]);
}

export function createAccessToken(userId) {
  return Jwt.token.generate(
    { id: userId },
    { key: process.env.ACCESS_TOKEN_KEY, algorithm: 'HS256' },
    { ttlSec: 900 }, // 15 minutes
  );
}
```

##### Database Normalization {p2}
> Normalization structures tables to remove redundancy and update anomalies. Each normal form adds a rule about how attributes depend on keys.
- 1NF: atomic values, no repeating groups.
- 2NF: every non-key column depends on the whole key.
- 3NF: no transitive dependencies; non-key columns depend only on the key.
- Many-to-many relationships need a join table (e.g. `playlist_songs`).
- Foreign keys with `ON DELETE CASCADE` keep integrity.
- Denormalise deliberately for read performance, with a reason.
```sql
CREATE TABLE playlists (
  id    TEXT PRIMARY KEY,
  name  TEXT NOT NULL,
  owner TEXT NOT NULL REFERENCES users (id)
);

-- join table models many-to-many
CREATE TABLE playlist_songs (
  playlist_id TEXT NOT NULL REFERENCES playlists (id) ON DELETE CASCADE,
  song_id     TEXT NOT NULL REFERENCES songs (id)     ON DELETE CASCADE,
  PRIMARY KEY (playlist_id, song_id)
);
```

##### Message Broker with Amazon MQ {p2}
> A message broker decouples producers and consumers: the API enqueues work and a separate consumer processes it. Amazon MQ hosts RabbitMQ with AMQP.
- Producer publishes to a queue; consumer acks after successful processing.
- Durable queues and persistent messages survive broker restarts.
- Unacknowledged messages are redelivered, so consumers must be idempotent.
- Use for slow or unreliable work like email or exports so the API returns quickly.
- The consumer runs as its own Node process.
```js
import amqp from 'amqplib';

// Producer
const conn = await amqp.connect(process.env.RABBITMQ_SERVER);
const ch = await conn.createChannel();
await ch.assertQueue('export:playlists', { durable: true });
ch.sendToQueue('export:playlists', Buffer.from(JSON.stringify({ playlistId: 'p1' })), {
  persistent: true,
});

// Consumer
await ch.consume('export:playlists', async (msg) => {
  const job = JSON.parse(msg.content.toString());
  await exportPlaylist(job.playlistId);
  ch.ack(msg); // only after success
});
```

##### Storage with Amazon S3 {p2}
> Amazon S3 is object storage for files such as images. The API uploads files and serves them by URL or pre-signed URL.
- Upload multipart form data with a size limit and a MIME type check.
- Store only the object key/URL in the database, not the file.
- Buckets are private by default; use pre-signed URLs for temporary access.
- Generate unique keys to avoid overwrites.
- Use the AWS SDK v3 modular clients, with IAM roles instead of hard-coded keys.
```js
import { S3Client, PutObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

const s3 = new S3Client({ region: process.env.AWS_REGION });

export async function uploadCover(key, body, contentType) {
  await s3.send(new PutObjectCommand({
    Bucket: process.env.S3_BUCKET, Key: key, Body: body, ContentType: contentType,
  }));
}

export const coverUrl = (key) =>
  getSignedUrl(s3, new GetObjectCommand({ Bucket: process.env.S3_BUCKET, Key: key }), {
    expiresIn: 300, // seconds
  });
```

##### Caching with Amazon ElastiCache {p2}
> Caching keeps frequently read data in fast memory to cut latency and database load. ElastiCache hosts Redis.
- Cache-aside: read the cache, on a miss read the DB and write back with a TTL.
- Invalidate (delete) the key when the underlying data changes.
- Always set an expiry so stale entries disappear.
- Mark cached responses (e.g. an `X-Data-Source: cache` header) when debugging.
- The cache must be optional: if Redis is down, fall back to the database.
```js
import { createClient } from 'redis';

const redis = createClient({ url: process.env.REDIS_URL });
await redis.connect();

export async function getPlaylistSongs(id, db) {
  const key = `songs:${id}`;
  const hit = await redis.get(key);
  if (hit) return JSON.parse(hit);

  const songs = await db.findSongs(id);
  await redis.set(key, JSON.stringify(songs), { EX: 1800 }); // 30 min TTL
  return songs;
}

export const invalidate = (id) => redis.del(`songs:${id}`);
```


#### Becoming an Expert Back-End Developer with JavaScript {p3} {#course-becoming-an-expert-back-end-developer-with-javascript}
> Covers automated testing, Clean Architecture, CI/CD, security, scalability and API documentation. Afterwards you can build and operate an industrial-grade REST API. (Advanced level · 82 h.)
- Tests, layering and pipelines make change safe and cheap.
- Clean Architecture keeps business rules independent of frameworks and databases.
- Security is layered: input validation, auth, rate limits, TLS and dependency hygiene.
- Scale with statelessness, load balancing, caching and horizontal replicas.
- **Final projects:** a Forum API with Clean Architecture and tests, then a version with CI/CD, HTTPS, rate limiting and deployment.
? Which layer may depend on which in Clean Architecture?

##### Automated Testing for APIs {p3}
> Automated tests protect an API as it grows. Unit tests cover use cases, while integration tests exercise repositories against a real database and HTTP endpoints.
- Unit test with fakes/mocks for dependencies; integration test with a real test database.
- Use Jest or Vitest with `describe`/`it`/`expect`; clean tables between tests.
- Arrange, act, assert; one behaviour per test.
- Test HTTP routes with `server.inject()` (hapi) or supertest (Express).
- Track coverage but do not chase 100% blindly.
- Test-driven development: write the failing test first.
```js
import { describe, it, expect, beforeEach, afterAll } from 'vitest';
import createServer from '../createServer.js';
import UsersTableTestHelper from './helpers/UsersTableTestHelper.js';
import pool from '../database/pool.js';

describe('POST /users', () => {
  beforeEach(() => UsersTableTestHelper.cleanTable());
  afterAll(() => pool.end());

  it('responds 201 and the new user', async () => {
    const server = await createServer();
    const res = await server.inject({
      method: 'POST',
      url: '/users',
      payload: { username: 'ada', password: 'secret', fullname: 'Ada L' },
    });
    expect(res.statusCode).toBe(201);
    expect(JSON.parse(res.payload).data.addedUser.username).toBe('ada');
  });
});
```

##### Clean Architecture in Node.js {p3}
> Clean Architecture arranges code in concentric layers where dependencies point inward. Entities and use cases know nothing about frameworks or databases.
- Layers: Entities, Use Cases, Interface Adapters, Frameworks/Drivers.
- The Dependency Rule: source code depends only inward.
- Use cases depend on abstractions (repository interfaces) that outer layers implement.
- Dependency injection wires concrete classes at the composition root.
- Entities validate themselves; use cases orchestrate one business action each.
- Benefit: swap Postgres or hapi without touching the domain; trade-off is more files.
```js
// domain: abstraction owned by the inner layer
export class UserRepository {
  async addUser(_user) { throw new Error('NOT_IMPLEMENTED'); }
  async verifyAvailableUsername(_username) { throw new Error('NOT_IMPLEMENTED'); }
}

// use case: depends only on the abstraction
export class AddUserUseCase {
  constructor({ userRepository, passwordHash }) {
    this._userRepository = userRepository;
    this._passwordHash = passwordHash;
  }

  async execute({ username, password }) {
    await this._userRepository.verifyAvailableUsername(username);
    const hashed = await this._passwordHash.hash(password);
    return this._userRepository.addUser({ username, password: hashed });
  }
}
```

##### Continuous Integration and Deployment for APIs {p3}
> A CI/CD pipeline tests every change and deploys passing builds automatically to a server. This reduces manual mistakes and shortens release cycles.
- CI: run tests against a service container (PostgreSQL) on each pull request.
- CD: deploy on merge to main, e.g. SSH to the server, pull, restart.
- Secrets stay in the CI secret store; never commit `.env`.
- Run database migrations as an explicit pipeline step.
- Keep the pipeline fast and deterministic; fail loudly.
```yaml
name: ci
on: [pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:16
        env:
          POSTGRES_PASSWORD: postgres
          POSTGRES_DB: forum_test
        ports: ['5432:5432']
        options: >-
          --health-cmd pg_isready --health-interval 5s --health-retries 10
    env:
      PGHOST: localhost
      PGUSER: postgres
      PGPASSWORD: postgres
      PGDATABASE: forum_test
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: npm }
      - run: npm ci
      - run: npm run migrate:test up
      - run: npm test
```

##### Back-End Security {p3}
> API security combines transport encryption, input handling, authentication and abuse protection. Most flaws come from trusting the client or forgetting a layer.
- Serve over HTTPS (TLS terminated by Nginx/load balancer); redirect HTTP.
- Rate limit per IP or user to stop brute force and scraping.
- Parameterised queries, schema validation and output encoding to prevent injection and XSS.
- Set secure headers (HSTS, `X-Content-Type-Options`) and configure CORS to an allow-list.
- Keep dependencies patched; run `npm audit`.
- Hash passwords; keep secrets out of logs and repos.
```js
import Hapi from '@hapi/hapi';
import HapiRateLimit from 'hapi-rate-limit';

const server = Hapi.server({ port: 5000, host: '0.0.0.0' });

await server.register({
  plugin: HapiRateLimit,
  options: { userLimit: 90, userCache: { expiresIn: 60_000 } }, // 90 req/min
});

// Secure headers on every response
server.ext('onPreResponse', (request, h) => {
  const res = request.response;
  if (!res.isBoom) {
    res.header('X-Content-Type-Options', 'nosniff');
    res.header('Strict-Transport-Security', 'max-age=31536000');
  }
  return h.continue;
});
```

##### Scalability {p3}
> Scalability is the ability to handle growing load. For a Node API it means running many stateless instances behind a balancer and removing bottlenecks.
- Vertical scaling adds resources to one machine; horizontal adds more instances.
- Keep instances stateless: sessions and files live in Redis/DB/S3, not process memory.
- A reverse proxy or load balancer distributes requests (round robin, least connections).
- Node uses one core per process; run several via the `cluster` module, PM2 or containers.
- Cache hot reads and queue slow work to protect the database.
- Measure with load tests before optimising.
```js
import cluster from 'node:cluster';
import os from 'node:os';

if (cluster.isPrimary) {
  for (let i = 0; i < os.availableParallelism(); i++) cluster.fork();
  cluster.on('exit', (worker) => {
    console.log(`worker ${worker.process.pid} died, restarting`);
    cluster.fork(); // keep capacity up
  });
} else {
  await import('./server.js'); // each worker runs its own server on the shared port
}
```

##### API Documentation {p3}
> Good API documentation tells clients exactly how to call your service. The OpenAPI specification is a machine-readable standard for it.
- OpenAPI describes paths, parameters, request/response schemas and auth.
- Generate interactive docs with Swagger UI or Redoc from the spec.
- Keep docs in sync by validating requests/responses against the spec or generating the spec from code.
- Provide Postman collections with examples and environment variables.
- Document error formats, status codes, pagination and rate limits.
```yaml
openapi: 3.0.3
info:
  title: Forum API
  version: 1.0.0
paths:
  /threads:
    post:
      summary: Create a thread
      security: [{ bearerAuth: [] }]
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required: [title, body]
              properties:
                title: { type: string }
                body: { type: string }
      responses:
        '201': { description: Thread created }
        '400': { description: Invalid payload }
        '401': { description: Missing or invalid token }
components:
  securitySchemes:
    bearerAuth: { type: http, scheme: bearer, bearerFormat: JWT }
```

### Back-End Developer Python {p1}
> Python back ends on Google Cloud: Django and Django REST Framework, databases, auth, file handling, Redis caching, async tasks, logging and cloud architecture. 6 courses, about 254 hours of study.
| Step | Course | Level | Study time |
| --- | --- | --- | --- |
| 1 | Google Cloud Fundamentals | Foundation | 12 h |
| 2 | Getting Started with Python Programming | Foundation | 60 h |
| 3 | Back-End for Beginners with Python | Beginner | 40 h |
| 4 | Becoming a Google Cloud Engineer | Intermediate | 42 h |
| 5 | Back-End Fundamentals with Python | Intermediate | 65 h |
| 6 | Becoming a Google Cloud Architect | Advanced | 35 h |

#### Google Cloud Fundamentals {p1}
> Shared course (Foundation level · 12 h). It is mapped in full under the Google Cloud Professional path; open the connected topic below for its modules, key points and code.
- Take it once: it counts toward every path that includes it
~ #course-google-cloud-fundamentals

#### Getting Started with Python Programming {p1}
> Shared course (Foundation level · 60 h). It is mapped in full under the AI Engineer path; open the connected topic below for its modules, key points and code.
- Take it once: it counts toward every path that includes it
~ #course-getting-started-with-python-programming

#### Back-End for Beginners with Python {p1} {#course-back-end-for-beginners-with-python}
> Builds a RESTful API in Python with Django and Django REST Framework, tests it with Postman and deploys it to Google Cloud. (Beginner level · 40 h.)
- A back-end receives HTTP requests, runs business logic, talks to a database and returns data (usually JSON) to clients.
- Django gives you models (ORM), views, URL routing and migrations; DRF adds serializers, API views and viewsets on top.
- A REST API maps resources to URLs and actions to HTTP methods with meaningful status codes.
- **Final project:** a RESTful web service deployed on Google Cloud.
? Why is a REST API called stateless?

##### Back-End Basics {p1}
> The back-end is the server side of an application: it owns data, rules and security, and exposes them through an API that front-ends consume.
- Client-server model: the client sends an HTTP request (method, URL, headers, body); the server answers with a status code, headers and body.
- Common methods: GET (read), POST (create), PUT/PATCH (update), DELETE (remove).
- Status codes: 2xx success, 3xx redirect, 4xx client error (400, 401, 403, 404), 5xx server error.
- JSON is the usual payload format between services and clients.
- A web service is a back-end exposing functionality over HTTP so different clients can reuse it.
```http
POST /api/notes HTTP/1.1
Host: example.com
Content-Type: application/json

{"title": "Buy milk", "body": "2 litres"}

HTTP/1.1 201 Created
Content-Type: application/json

{"id": 7, "title": "Buy milk", "body": "2 litres"}
```

##### Django Web Service Fundamentals {p1}
> Django is a batteries-included Python web framework following the Model-Template-View pattern. A project holds settings and apps; each app holds models, views and URLs.
- `django-admin startproject` creates the project; `python manage.py startapp` creates an app that must be listed in `INSTALLED_APPS`.
- A view is a function (or class) taking a `request` and returning a `HttpResponse`/`JsonResponse`.
- URLs are mapped with `path()` in `urls.py`, and `include()` composes app URLs.
- Models are Python classes; `makemigrations` generates schema changes and `migrate` applies them.
- `python manage.py runserver` is for development only.
```python
# notes/views.py
from django.http import JsonResponse
from .models import Note

def note_list(request):
    notes = Note.objects.values("id", "title")  # queryset of dicts
    return JsonResponse({"notes": list(notes)})

# notes/urls.py
from django.urls import path
from . import views

urlpatterns = [path("notes/", views.note_list)]
```

##### Django REST Framework Basics {p1}
> Django REST Framework (DRF) removes boilerplate for building APIs: serializers convert models to JSON and validate input, and API views handle content negotiation and errors.
- A `ModelSerializer` derives fields and validation from a model.
- `@api_view` (function) or `APIView`/generic views (class) return a `Response` with a status code.
- `ModelViewSet` plus a `DefaultRouter` gives full CRUD with a few lines.
- Add `rest_framework` to `INSTALLED_APPS`; the browsable API helps with manual testing.
- Validate in `validate_<field>()` or `validate()` on the serializer, not in the view.
```python
from rest_framework import serializers, viewsets
from rest_framework.routers import DefaultRouter
from .models import Note

class NoteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Note
        fields = ["id", "title", "body"]

class NoteViewSet(viewsets.ModelViewSet):
    queryset = Note.objects.all()
    serializer_class = NoteSerializer

router = DefaultRouter()
router.register("notes", NoteViewSet)
urlpatterns = router.urls
```

##### Deploying a Django API to Google Cloud {p1}
> Deployment moves the app from your machine to a managed environment. Production needs a real WSGI server, `DEBUG` off and configuration from the environment.
- Set `DEBUG = False`, define `ALLOWED_HOSTS` and read `SECRET_KEY` from environment variables.
- Serve with Gunicorn rather than `runserver`; run `collectstatic` for static files.
- Google Cloud options: App Engine (`app.yaml`), Cloud Run (container) or Compute Engine (VM).
- Use `gcloud` to authenticate, pick a project and deploy; check logs afterwards.
- Pin dependencies in `requirements.txt` so builds are reproducible.
```yaml
# app.yaml (App Engine standard)
runtime: python312
entrypoint: gunicorn -b :$PORT config.wsgi:application
env_variables:
  DJANGO_SETTINGS_MODULE: config.settings
  DJANGO_ALLOWED_HOSTS: my-project.appspot.com
```

##### Testing REST APIs with Postman {p1}
> Postman is a client for sending requests and asserting on responses, so you can verify an API without writing a front-end.
- Build a request with method, URL, headers (`Content-Type: application/json`) and body.
- Collections group requests; environments hold variables like `{{base_url}}` per stage.
- Test scripts in JavaScript assert on status, body and headers via `pm.test`.
- Run a collection to execute all requests in sequence as a regression check.
```js
pm.test("created with 201", () => {
  pm.response.to.have.status(201);
});

pm.test("returns the new note", () => {
  const body = pm.response.json();
  pm.expect(body.title).to.eql("Buy milk");
  pm.environment.set("note_id", body.id); // reuse in the next request
});
```


#### Becoming a Google Cloud Engineer {p2}
> Shared course (Intermediate level · 42 h). It is mapped in full under the Google Cloud Professional path; open the connected topic below for its modules, key points and code.
- Take it once: it counts toward every path that includes it
~ #course-becoming-a-google-cloud-engineer

#### Back-End Fundamentals with Python {p2} {#course-back-end-fundamentals-with-python}
> Goes beyond CRUD with Django: relational data modelling, authentication and authorization, file handling, Redis caching, asynchronous tasks, logging and cloud deployment. (Intermediate level · 65 h.)
- Reliable back-ends depend on a few fundamentals: a well-modelled database, secured endpoints, offloaded slow work, caching and observability.
- Keep views thin; put data access in models/querysets and long-running work in background workers.
- Cache what is expensive and read-heavy, and plan for invalidation.
- **Projects:** DicoEvent v1 (database, auth) and DicoEvent v2 (files, caching, async tasks, logging, deployment).
? What problem does moving email sending into a task queue solve?

##### Django Database and ORM {p2}
> Django's ORM maps tables to model classes and queries to QuerySets. Good schema design and query awareness keep the API fast and consistent.
- Define relations with `ForeignKey`, `ManyToManyField` and `OneToOneField`; choose `on_delete` deliberately.
- QuerySets are lazy; they hit the DB when evaluated (iteration, `list()`, `len()`).
- Avoid N+1 queries with `select_related` (FK/one-to-one) and `prefetch_related` (many).
- `transaction.atomic` makes several writes all-or-nothing.
- Add `db_index=True` or `Meta.indexes` for fields you filter on often; every schema change goes through a migration.
```python
from django.db import models, transaction

class Event(models.Model):
    title = models.CharField(max_length=200)
    organizer = models.ForeignKey("auth.User", on_delete=models.CASCADE,
                                  related_name="events")
    starts_at = models.DateTimeField(db_index=True)

# one JOIN instead of one query per event
events = Event.objects.select_related("organizer").filter(starts_at__gte=now)

with transaction.atomic():
    event.save()
    Ticket.objects.bulk_create(tickets)
```

##### API Authentication and Authorization {p2}
> Authentication proves who the caller is; authorization decides what they may do. DRF models both with authentication classes and permission classes.
- Authentication options: session, token, or JWT (for example `djangorestframework-simplejwt`) sent as `Authorization: Bearer <token>`.
- Return 401 when unauthenticated and 403 when authenticated but forbidden.
- Use `permission_classes` (`IsAuthenticated`, custom `BasePermission`) and `has_object_permission` for per-object rules.
- Hash passwords (Django does this by default with `set_password`); never store or log raw tokens.
- Scope querysets to the current user to prevent insecure direct object references.
```python
from rest_framework import permissions, viewsets

class IsOrganizer(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        if request.method in permissions.SAFE_METHODS:
            return True
        return obj.organizer == request.user

class EventViewSet(viewsets.ModelViewSet):
    serializer_class = EventSerializer
    permission_classes = [permissions.IsAuthenticated, IsOrganizer]

    def get_queryset(self):
        return Event.objects.filter(organizer=self.request.user)
```

##### File Handling in REST APIs {p2}
> APIs often accept uploads (images, documents). Django stores them through a storage backend, and DRF parses multipart requests.
- Use `FileField`/`ImageField` with `upload_to`; `MEDIA_ROOT` and `MEDIA_URL` configure local storage.
- Clients send `multipart/form-data`; DRF's `MultiPartParser` handles it.
- Validate size and content type server-side; never trust the file extension or client MIME type.
- In production store files in object storage (for example Google Cloud Storage) through `django-storages`, not on the app server disk.
- Generate unique names to avoid collisions and path traversal.
```python
from django.core.exceptions import ValidationError
from rest_framework import serializers

MAX_BYTES = 2 * 1024 * 1024

class PosterSerializer(serializers.ModelSerializer):
    class Meta:
        model = Event
        fields = ["id", "poster"]

    def validate_poster(self, f):
        if f.size > MAX_BYTES:
            raise serializers.ValidationError("Max 2 MB")
        if f.content_type not in {"image/png", "image/jpeg"}:
            raise serializers.ValidationError("PNG or JPEG only")
        return f
```

##### Caching with Redis in Django {p2}
> Redis is an in-memory store used as a cache so repeated reads skip the database. Django's cache framework gives one API over several backends.
- Configure `CACHES` with `django.core.cache.backends.redis.RedisCache` (built in since Django 4).
- Cache-aside: check the cache, on a miss load from the DB and `set` with a TTL.
- Every key needs a TTL; invalidate (`cache.delete`) on writes to avoid stale data.
- Build keys from stable identifiers, for example `event:{id}`.
- Cache only data that is read often and tolerates slight staleness.
```python
from django.core.cache import cache

def get_event_json(event_id: int) -> dict:
    key = f"event:{event_id}"
    data = cache.get(key)
    if data is None:                       # cache miss
        event = Event.objects.get(pk=event_id)
        data = EventSerializer(event).data
        cache.set(key, data, timeout=300)  # 5 minute TTL
    return data

# settings.py
CACHES = {"default": {
    "BACKEND": "django.core.cache.backends.redis.RedisCache",
    "LOCATION": "redis://127.0.0.1:6379/1",
}}
```

##### Asynchronous Tasks with Celery {p2}
> Slow or unreliable work (sending email, processing images) should not block the HTTP request. A task queue runs it in separate workers.
- A broker (Redis or RabbitMQ) holds messages; Celery workers consume them.
- Define tasks with `@shared_task` and enqueue with `.delay()` or `.apply_async()`.
- Pass IDs, not model instances, as task arguments; arguments must be serializable.
- Make tasks idempotent because they may be retried or run twice; configure `autoretry_for` and backoff.
- Use Celery beat for periodic tasks.
```python
from celery import shared_task
from django.core.mail import send_mail

@shared_task(autoretry_for=(ConnectionError,), retry_backoff=True, max_retries=5)
def send_confirmation(registration_id: int) -> None:
    reg = Registration.objects.select_related("user", "event").get(pk=registration_id)
    send_mail(
        subject=f"Registered: {reg.event.title}",
        message="See you there!",
        from_email=None,
        recipient_list=[reg.user.email],
    )

# in the view, after saving: returns immediately
send_confirmation.delay(reg.id)
```

##### Logging in Django {p2}
> Logs are how you understand a running service. Django uses Python's `logging` module configured through the `LOGGING` setting.
- Loggers produce records, handlers decide where they go (console, file), formatters shape them.
- Levels: DEBUG, INFO, WARNING, ERROR, CRITICAL; production usually logs INFO and above.
- Use one logger per module: `logging.getLogger(__name__)`.
- Log structured context (ids, durations), never passwords, tokens or personal data.
- On cloud platforms log to stdout/stderr and let the platform collect it.
```python
# settings.py
LOGGING = {
    "version": 1,
    "disable_existing_loggers": False,
    "formatters": {"std": {"format": "%(asctime)s %(levelname)s %(name)s %(message)s"}},
    "handlers": {"console": {"class": "logging.StreamHandler", "formatter": "std"}},
    "root": {"handlers": ["console"], "level": "INFO"},
}

# any module
import logging
logger = logging.getLogger(__name__)
logger.info("event created id=%s organizer=%s", event.id, user.id)
```

##### Deployment and Google Cloud Services {p2}
> A production Django deployment combines the app, a managed database, a cache, object storage and a worker, each as a cloud service.
- Containerise the app, run it on Cloud Run or App Engine, and keep configuration in environment variables.
- Use Cloud SQL (PostgreSQL) instead of SQLite and Memorystore for Redis.
- Store uploads in Cloud Storage and secrets in Secret Manager.
- Run migrations as a release step, not on every instance start.
- Workers (Celery) deploy as a separate service from the web process.
```bash
gcloud run deploy dicoevent \
  --source . \
  --region asia-southeast2 \
  --set-env-vars DJANGO_SETTINGS_MODULE=config.settings \
  --set-secrets SECRET_KEY=django-secret:latest \
  --add-cloudsql-instances my-project:asia-southeast2:dicoevent-db
```


#### Becoming a Google Cloud Architect {p3}
> Shared course (Advanced level · 35 h). It is mapped in full under the Google Cloud Professional path; open the connected topic below for its modules, key points and code.
- Take it once: it counts toward every path that includes it
~ #course-becoming-a-google-cloud-architect

### React Developer {p1}
> Web fundamentals and JavaScript, then React from components and state to routing, hooks, Redux, testing and CI/CD. 6 courses, about 296 hours of study.
| Step | Course | Level | Study time |
| --- | --- | --- | --- |
| 1 | Web Programming Fundamentals | Foundation | 45 h |
| 2 | JavaScript Programming Fundamentals | Foundation | 46 h |
| 3 | Front-End Web for Beginners | Beginner | 45 h |
| 4 | Building Web Apps with React | Beginner | 35 h |
| 5 | React Web App Fundamentals | Intermediate | 55 h |
| 6 | Becoming an Expert React Web Developer | Advanced | 70 h |

#### Web Programming Fundamentals {p1}
> Shared course (Foundation level · 45 h). It is mapped in full under the Front-End Web Developer path; open the connected topic below for its modules, key points and code.
- Take it once: it counts toward every path that includes it
~ #course-web-programming-fundamentals

#### JavaScript Programming Fundamentals {p1}
> Shared course (Foundation level · 46 h). It is mapped in full under the Front-End Web Developer path; open the connected topic below for its modules, key points and code.
- Take it once: it counts toward every path that includes it
~ #course-javascript-programming-fundamentals

#### Front-End Web for Beginners {p1}
> Shared course (Beginner level · 45 h). It is mapped in full under the Front-End Web Developer path; open the connected topic below for its modules, key points and code.
- Take it once: it counts toward every path that includes it
~ #course-front-end-web-for-beginners

#### Building Web Apps with React {p1} {#course-building-web-apps-with-react}
> Introduces React from scratch: elements, components, props, event handling and state. Afterwards you can build a small interactive single-page UI out of reusable function and class components. (Beginner level · 35 h.)
- React is a declarative UI library: you describe what the UI looks like for a given state and React updates the DOM.
- UI is a tree of components; data flows down through props, changes flow up through callbacks.
- State is what makes a component interactive; changing it triggers a re-render.
- **Final project:** a web app built with React components, props and state.
? Why does React want you to call `setState` instead of mutating state directly?

##### Introduction to React {p1}
> React is a JavaScript library for building user interfaces from components. You set up a project with a bundler (Vite/webpack) and render a root into the page.
- React renders to the DOM via `createRoot(container).render(<App />)` (React 18+).
- Declarative: describe the result, not the DOM mutation steps.
- Component-based: small, reusable, composable pieces.
- JSX needs a compile step (Babel/SWC) that turns tags into `jsx()` calls.
- Dev tooling: Vite dev server, npm scripts, React DevTools.
? What does a bundler do for a React project?
```jsx
import { createRoot } from 'react-dom/client';

function App() {
  return <h1>Hello, React!</h1>;
}

// Mount the component tree into <div id="root"> in index.html
createRoot(document.getElementById('root')).render(<App />);
```

##### React Core Concepts: Elements and JSX {p1}
> JSX is syntax sugar for creating React elements, which are plain objects describing UI. Elements are immutable descriptions that React compares to update the DOM.
- JSX expressions go inside `{}`; any JS expression is allowed, statements are not.
- Attributes are camelCase: `className`, `htmlFor`, `onClick`.
- A component must return one root; use a fragment `<>...</>` to avoid extra DOM nodes.
- Render lists with `map` and a stable `key` (not the array index if order can change).
- Conditional rendering: `&&`, ternary, or early return. Beware `0 && <X />` rendering `0`.
```jsx
const notes = [
  { id: 'n1', title: 'Buy milk' },
  { id: 'n2', title: 'Learn React' },
];

function NoteList() {
  return (
    <ul>
      {notes.map((note) => (
        // key lets React match items between renders
        <li key={note.id}>{note.title}</li>
      ))}
    </ul>
  );
}
```

##### React UI Components {p1}
> Components are functions that take props and return elements. Props are read-only inputs that make components reusable and composable.
- Props are immutable inside the child; never assign to `props.x`.
- Destructure props in the parameter list and give defaults with `= value`.
- `children` lets a component wrap arbitrary content (composition over inheritance).
- Component names start with a capital letter, otherwise JSX treats them as DOM tags.
- Split UI along data boundaries: list, item, header, form.
- Handle events with camelCase props: `onClick={handleClick}`, not `handleClick()`.
```jsx
function Card({ title, children, footer = null }) {
  return (
    <section className="card">
      <h2>{title}</h2>
      {children}
      {footer && <footer>{footer}</footer>}
    </section>
  );
}

// Usage: children are whatever sits between the tags
<Card title="Note">
  <p>Hello</p>
</Card>;
```

##### Stateful Components {p1}
> State is data owned by a component that changes over time. Calling the setter schedules a re-render with the new value.
- State updates are asynchronous and batched; read the new value on the next render.
- Use the functional form `setCount(c => c + 1)` when the next value depends on the previous.
- Never mutate objects/arrays in state; copy with spread or `map`/`filter`.
- Controlled inputs: `value` comes from state and `onChange` updates it.
- Lift state up to the nearest common parent when siblings need to share it.
? Why does `count++` not update the screen?
```jsx
import { useState } from 'react';

function NoteInput({ onAdd }) {
  const [title, setTitle] = useState('');

  const submit = (e) => {
    e.preventDefault(); // avoid full page reload
    onAdd(title);
    setTitle('');
  };

  return (
    <form onSubmit={submit}>
      <input value={title} onChange={(e) => setTitle(e.target.value)} />
      <button type="submit">Add</button>
    </form>
  );
}
```


#### React Web App Fundamentals {p2} {#course-react-web-app-fundamentals}
> Covers prop validation, client-side routing, consuming a REST API, class lifecycle, context and hooks. After it you can build a multi-page SPA that talks to a backend with authentication and theming. (Intermediate level · 55 h.)
- A SPA swaps views on the client with React Router while the URL stays meaningful.
- Props should be validated (PropTypes or TypeScript) to catch contract mistakes early.
- Side effects (fetching, subscriptions) belong in lifecycle methods or `useEffect`, never in render.
- Context avoids prop drilling for app-wide values such as theme, locale and auth user.
- **Final projects:** a Notes SPA with React Router, then the same app consuming a REST API with auth, theme/locale Context and Hooks.
? When would you choose context over lifting state?

##### Prop Validation {p2}
> PropTypes check the types of props at runtime in development and warn on mismatch. They document a component's public contract.
- `PropTypes.string.isRequired`, `number`, `bool`, `func`, `node`, `arrayOf`, `shape`, `oneOf`.
- Warnings appear only in development builds; there is no production cost.
- Default values: default parameters in function components (`defaultProps` is deprecated for them).
- Shape the data once with `PropTypes.shape` and reuse it across components.
- TypeScript gives the same guarantee at compile time instead of runtime.
```jsx
import PropTypes from 'prop-types';

function NoteItem({ id, title, archived, onDelete }) {
  return (
    <li>
      {title} {archived ? '(archived)' : ''}
      <button onClick={() => onDelete(id)}>Delete</button>
    </li>
  );
}

NoteItem.propTypes = {
  id: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  archived: PropTypes.bool,
  onDelete: PropTypes.func.isRequired,
};
```

##### React Router {p2}
> React Router implements client-side routing: it maps URL paths to components and updates the view without a full page load. It uses the History API under the hood.
- Wrap the app in `BrowserRouter`; declare `Routes` and `Route path element`.
- `Link`/`NavLink` navigate without reloads; plain `<a>` causes a full load.
- Dynamic segments `/notes/:id` are read with `useParams()`.
- `useNavigate()` navigates imperatively (after login, after submit).
- Query strings via `useSearchParams()`; a `*` route handles 404.
- The server must serve `index.html` for unknown paths, otherwise deep links 404.
```jsx
import { BrowserRouter, Routes, Route, Link, useParams } from 'react-router-dom';

function NoteDetail() {
  const { id } = useParams(); // from /notes/:id
  return <p>Note {id}</p>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Link to="/">Home</Link>
      <Routes>
        <Route path="/" element={<p>Home</p>} />
        <Route path="/notes/:id" element={<NoteDetail />} />
        <Route path="*" element={<p>Not found</p>} />
      </Routes>
    </BrowserRouter>
  );
}
```

##### Class Component Lifecycle {p2}
> Class components expose lifecycle methods for mounting, updating and unmounting. Although function components with hooks are preferred, you still meet classes in older code and error boundaries.
- Mounting: `constructor` then `render` then `componentDidMount` (fetch, subscribe here).
- Updating: `componentDidUpdate(prevProps, prevState)` - compare before acting to avoid loops.
- Unmounting: `componentWillUnmount` clears timers and listeners.
- `this.setState` merges partial state; use the updater form when depending on previous state.
- Event handlers need binding or arrow-function class fields to keep `this`.
- Error boundaries still require a class with `componentDidCatch`.
```jsx
import React from 'react';

class Clock extends React.Component {
  state = { now: new Date() };

  componentDidMount() {
    this.timer = setInterval(() => this.setState({ now: new Date() }), 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timer); // prevent leaks after unmount
  }

  render() {
    return <p>{this.state.now.toLocaleTimeString()}</p>;
  }
}
```

##### React Context {p2}
> Context passes data through the tree without threading props at every level. It is suited to low-frequency global values such as theme, locale or the authenticated user.
- `createContext(default)`, wrap with `Provider value={...}`, read with `useContext`.
- Every consumer re-renders when the provider value changes; memoize the value object.
- Put the state in a provider component and expose it via a custom hook.
- Not a full state manager: frequent updates over a large tree cause wasted renders.
- Without a provider, consumers receive the default value.
```jsx
import { createContext, useContext, useMemo, useState } from 'react';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  const value = useMemo(
    () => ({ theme, toggle: () => setTheme((t) => (t === 'light' ? 'dark' : 'light')) }),
    [theme]
  );
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
```

##### React Hooks {p2}
> Hooks let function components use state, effects and other React features. They replace lifecycle methods with a model based on synchronising with dependencies.
- Call hooks only at the top level of components or custom hooks, never in loops or conditions.
- `useEffect(fn, deps)` runs after render; the cleanup runs before the next effect and on unmount.
- An empty dependency array runs once on mount; omitting it runs after every render.
- `useRef` holds a mutable value that does not trigger re-renders.
- `useMemo`/`useCallback` memoize values/functions; use only when profiling shows a need.
- Custom hooks (`useFetch`, `useInput`) share stateful logic between components.
? Why does a stale closure appear in an effect with missing dependencies?
```jsx
import { useEffect, useState } from 'react';

function useNote(id) {
  const [note, setNote] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/notes/${id}`, { signal: controller.signal })
      .then((r) => r.json())
      .then(setNote)
      .catch((e) => e.name !== 'AbortError' && console.error(e));
    return () => controller.abort(); // cancel when id changes/unmounts
  }, [id]);

  return note;
}
```


#### Becoming an Expert React Web Developer {p3} {#course-becoming-an-expert-react-web-developer}
> Focuses on code quality, Redux state management, automated testing and CI/CD deployment for React apps. Afterwards you can ship a tested, linted and continuously deployed application. (Advanced level · 70 h.)
- Enforce consistency with ESLint plus a style guide, and keep components small and readable.
- Redux centralises state in a store with predictable, testable reducers.
- Test at several levels: unit for logic, component tests for UI, end-to-end for flows.
- A pipeline (GitHub Actions) runs lint and tests on every push and deploys on green.
- **Final projects:** a forum app using Redux, then the same with automated tests and CI/CD deployment.
? What belongs in Redux and what should stay in local state?

##### Linting and Clean Code in React {p3}
> A linter statically analyses code to catch bugs and enforce style, while clean-code practices keep components understandable. They make teams consistent.
- ESLint with a shared config (Airbnb/recommended) and `eslint-plugin-react-hooks` to enforce the Rules of Hooks.
- `react-hooks/exhaustive-deps` flags stale-closure bugs.
- Use Prettier for formatting and let ESLint handle logic rules; avoid overlap.
- Meaningful names, small functions, single responsibility, no magic numbers.
- Extract repeated logic into custom hooks and presentational components.
- Run lint in a pre-commit hook (husky, lint-staged) and in CI.
```json
{
  "root": true,
  "env": { "browser": true, "es2022": true },
  "extends": [
    "eslint:recommended",
    "plugin:react/recommended",
    "plugin:react-hooks/recommended"
  ],
  "settings": { "react": { "version": "detect" } },
  "rules": {
    "react/prop-types": "warn",
    "no-unused-vars": "error"
  }
}
```

##### Redux State Management {p3}
> Redux keeps application state in one store, changed only by dispatching actions handled by pure reducers. Redux Toolkit is the modern way to write it.
- Three principles: single source of truth, state is read-only, changes via pure reducers.
- `configureStore`, `createSlice` and `createAsyncThunk` remove most boilerplate.
- Immer lets slice reducers "mutate" a draft safely.
- `useSelector` subscribes to a slice of state; `useDispatch` sends actions.
- Keep state normalized and derive data with selectors.
- Async flow: thunk dispatches pending/fulfilled/rejected actions.
```js
import { configureStore, createSlice } from '@reduxjs/toolkit';

const todos = createSlice({
  name: 'todos',
  initialState: [],
  reducers: {
    added: (state, action) => {
      state.push({ id: Date.now(), text: action.payload, done: false }); // Immer
    },
    toggled: (state, action) => {
      const t = state.find((x) => x.id === action.payload);
      if (t) t.done = !t.done;
    },
  },
});

export const { added, toggled } = todos.actions;
export const store = configureStore({ reducer: { todos: todos.reducer } });
```

##### Automated Testing in React {p3}
> Automated tests verify behaviour without manual clicking. For React that means unit tests with Jest/Vitest, component tests with React Testing Library and end-to-end tests with Cypress or Playwright.
- Test behaviour the user sees, not implementation details (query by role/text).
- React Testing Library: `render`, `screen.getByRole`, `userEvent`, `findBy*` for async.
- Mock network with MSW or `vi.fn()`/`jest.fn()` rather than hitting real servers.
- Test reducers and selectors as pure functions.
- E2E tests cover a few critical flows; they are slower and flakier.
- Aim for the testing pyramid: many unit, fewer integration, few E2E.
```jsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test, vi } from 'vitest';
import NoteInput from './NoteInput';

test('submits the typed title', async () => {
  const onAdd = vi.fn();
  render(<NoteInput onAdd={onAdd} />);

  await userEvent.type(screen.getByRole('textbox'), 'Hello');
  await userEvent.click(screen.getByRole('button', { name: /add/i }));

  expect(onAdd).toHaveBeenCalledWith('Hello');
});
```

##### CI/CD for React Apps {p3}
> Continuous integration runs checks on every change; continuous deployment publishes a passing build automatically. A pipeline defines these steps as code.
- CI steps: install with `npm ci`, lint, test, build.
- Cache `node_modules`/npm cache to speed up builds.
- Deploy the static build to a host (Netlify, Vercel, GitHub Pages, S3+CDN) only from `main`.
- Secrets (tokens) live in CI secret storage, never in the repo.
- Pull requests get preview deployments and required status checks.
```yaml
name: ci
on:
  push:
    branches: [main]
  pull_request:

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npm run lint
      - run: npm test -- --run
      - run: npm run build
```

##### React Ecosystem Libraries {p3}
> Beyond React itself, a mature ecosystem covers data fetching, forms, styling, and UI kits. Knowing what to reach for avoids reinventing solutions.
- Server state: TanStack Query handles caching, retries and revalidation.
- Forms: React Hook Form with a schema validator (Zod) minimises re-renders.
- Styling: CSS Modules, Tailwind or CSS-in-JS; choose one convention per project.
- Routing and data: React Router loaders, or a meta-framework like Next.js.
- Evaluate libraries by maintenance, bundle size and TypeScript support.
```jsx
import { useQuery } from '@tanstack/react-query';

function Notes() {
  const { data, isPending, error } = useQuery({
    queryKey: ['notes'], // cache key
    queryFn: () => fetch('/api/notes').then((r) => r.json()),
    staleTime: 30_000,
  });

  if (isPending) return <p>Loading...</p>;
  if (error) return <p>Failed: {error.message}</p>;
  return <ul>{data.map((n) => <li key={n.id}>{n.title}</li>)}</ul>;
}
```
