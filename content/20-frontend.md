## Frontend
> Frontend engineering builds the part of the product people actually touch, in an environment you don't control: thousands of device and browser combinations, slow networks, assistive technology. The depth is in the browser's rendering pipeline, JavaScript's runtime model, state and data flow, and performance budgets.
- **You own:** UI architecture, rendering strategy, client state, performance, accessibility, and the build toolchain
- **Typical stack:** TypeScript, React (or Vue, Svelte, Angular), a meta-framework (Next.js), a CSS approach, Vite or Webpack, Playwright
- **Suggested order:** Browser internals → JS runtime → Framework model → State & data → Rendering strategies → Performance → Testing
- **Core mindset:** the main thread is a shared, scarce resource

### How Browsers Work {p1}
> What happens between receiving HTML bytes and pixels on screen, and how JavaScript interleaves with rendering. Every performance and jank problem maps to a stage of this pipeline.
- Parse → style → layout → paint → composite
- JavaScript, layout and paint share the main thread
- Only `transform` and `opacity` animations can skip layout and paint

#### Critical Rendering Path {p1}
> The browser parses HTML into the DOM and CSS into the CSSOM, combines them into a render tree, computes layout, paints and composites layers. Render-blocking resources delay the first paint.
- CSS is render-blocking; a classic `<script>` is parser-blocking
- `defer` runs after parsing, in order; `async` runs as soon as it downloads
- Preload critical fonts and the hero image with `<link rel="preload">`
- Inline critical CSS for above-the-fold content

#### Event Loop {p1}
> JavaScript runs on one thread per page. The event loop takes a task, runs it to completion, drains the microtask queue (promise callbacks), then may render a frame. Long tasks block input and rendering.
- Order: task → all microtasks → (maybe) `requestAnimationFrame` callbacks → style, layout, paint
- Promise callbacks are microtasks; `setTimeout` schedules a task
- Tasks over 50 ms are **long tasks** and hurt INP
- Break up work with `scheduler.yield()` or `setTimeout`, or move it to a Web Worker
? Why can an endless chain of promise callbacks freeze the page even though no single callback is long?
~ Node.js
```js
console.log('1 sync');
setTimeout(() => console.log('4 task'), 0);
Promise.resolve().then(() => console.log('3 microtask'));
queueMicrotask(() => console.log('3b microtask'));
console.log('2 sync');
// Output: 1 sync, 2 sync, 3 microtask, 3b microtask, 4 task
```

#### Layout, Paint & Compositing {p2}
> Changing geometry triggers layout (reflow), changing visuals triggers paint, and some properties only need compositing on the GPU. Knowing which is which is the key to smooth 60 or 120 fps.
- Layout triggers: width, height, top, font-size, inserting DOM nodes
- **Layout thrashing**: interleaving reads (`offsetHeight`) and writes forces synchronous layout again and again
- Animate `transform` and `opacity`; `will-change` promotes an element to its own layer (use sparingly)
- `content-visibility: auto` skips rendering for off-screen sections

#### JS Engines & Memory {p3}
> Engines like V8 parse, interpret and JIT-compile JavaScript, optimising for the types they observe. Memory is garbage collected, but leaks are common in long-lived single-page apps.
- **Hidden classes and inline caches**: objects with consistent shapes run faster
- Deoptimisation happens when types change unexpectedly
- Leak sources: detached DOM nodes, forgotten listeners and intervals, closures holding large objects, unbounded caches
- Debug with DevTools heap snapshots and the allocation timeline

### JavaScript & TypeScript Depth {p1}
> The language features that matter for writing correct, large-scale frontend code: closures, async semantics, modules, and a type system that catches bugs before runtime.
- Understand the runtime model, not only the syntax
- TypeScript types are erased at runtime, so validate external data
- Prefer immutable updates for predictable UI state

#### Closures & Scope {p1}
> A closure is a function that remembers the variables from where it was defined. Closures power hooks, callbacks and module privacy, and they are behind classic stale-state bugs.
- Lexical scope: resolved where code is written, not where it's called
- Stale closures in React: effects and callbacks capturing old state
- `let` / `const` are block-scoped; `var` is function-scoped and hoisted
- `this` depends on the call site; arrow functions capture the surrounding `this`

#### Promises & async/await {p1}
> Promises represent future values; async/await is syntax on top of them. Mastery means handling concurrency, cancellation and errors on purpose.
- `Promise.all` fails fast; `allSettled` waits for everything; `race` / `any` take the first result
- Unhandled rejections crash Node and surface as errors in browsers
- Cancel with `AbortController` (fetch, event listeners, your own tasks)
- Sequential `await` in a loop is slow when the tasks are independent
```js
const ctrl = new AbortController();
const timer = setTimeout(() => ctrl.abort(), 5000);   // 5 s timeout
try {
  const [me, listings] = await Promise.all([
    fetch('/api/me', { signal: ctrl.signal }).then((r) => r.json()),
    fetch('/api/listings?mine=1', { signal: ctrl.signal }).then((r) => r.json()),
  ]);
  render(me, listings);
} catch (e) {
  if (e.name === 'AbortError') showTimeoutMessage();
  else throw e;
} finally {
  clearTimeout(timer);
}
```

#### Modules: ESM vs CommonJS {p2}
> ES Modules are static (imports resolved before execution), which enables tree shaking. CommonJS is dynamic and Node's legacy format. Interop between the two causes many build headaches.
- ESM: `import` / `export`, static structure, async loading, live bindings
- CJS: `require`, synchronous, hard to tree-shake
- Dynamic `import()` creates split points for lazy loading
- `package.json` `exports` and `"type": "module"` control how files resolve

#### TypeScript Type System {p1}
> A structural type system layered on JavaScript. Its advanced features let you encode API contracts, state machines and exhaustive handling directly in types.
- **Structural typing**: shape matters, not the declared name
- **Discriminated unions** + `never` for exhaustive `switch`
- Generics, conditional types, mapped types, `infer`, template literal types
- `unknown` over `any`; validate runtime data with zod or valibot
- Turn on `strict` mode, always
```ts
type FetchState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: Error };

function view(s: FetchState<Listing[]>) {
  switch (s.status) {
    case 'success': return list(s.data);        // s.data is typed here
    case 'error':   return toast(s.error.message);
    case 'loading': return spinner();
    case 'idle':    return null;
    default: {
      const unreachable: never = s;             // compile error if a case is missing
      return unreachable;
    }
  }
}
```

### Frameworks & Component Model {p1}
> Modern UI frameworks turn state into UI declaratively. They differ mostly in how they detect change and update the DOM: virtual DOM diffing, compiler-generated updates, or fine-grained signals.
- UI = f(state)
- Know exactly how your framework decides what to re-render
- Components are the unit of reuse, testing and ownership

#### Virtual DOM & Reconciliation {p1}
> React renders components into a lightweight tree, diffs it against the previous one, and applies the minimal DOM changes. The diff relies on heuristics: element type and `key` decide identity.
- Changing the element type at a position remounts the subtree, and its state is lost
- `key` gives list items stable identity; index keys break when items reorder
- A re-render is not a DOM update: React may render and find nothing changed
- **Fiber** splits rendering into interruptible units of work, enabling concurrent rendering

#### React Hooks & Rendering {p1}
> Hooks attach state and effects to function components by call order. Most React bugs are effects doing too much, stale closures, or unnecessary re-renders.
- Rules of hooks: same order on every render, so no conditional hooks
- `useEffect` is for syncing with external systems, not for deriving state
- A component re-renders when its state changes, its parent re-renders, or a context it reads changes
- `memo`, `useMemo`, `useCallback` help only when identity matters; the React Compiler now automates much of this
- Transitions (`useTransition`, `useDeferredValue`) keep typing responsive during heavy updates
? Why does passing a new object literal as a context value re-render every consumer?

#### Signals & Fine-grained Reactivity {p2}
> Signals (Solid, Vue refs, Svelte 5 runes, Angular signals, Preact) track exactly which DOM nodes depend on which state and update only those, with no tree diffing.
- Dependencies are tracked when values are read; updates propagate through a graph
- Components can run once (Solid) instead of on every change
- Derived values are cached and recomputed lazily
- A TC39 proposal aims to standardise a shared signal primitive

#### Meta-frameworks {p2}
> Frameworks on top of UI libraries that add routing, data loading, server rendering, bundling and deployment conventions: Next.js, React Router (Remix), Nuxt, SvelteKit, Astro.
- File-based routing and nested layouts
- Data loading on the server, co-located with routes
- Per-route rendering choice: static, server, streaming or client
- The deployment target (Node server, edge, static host) shapes which features you can use

#### Web Components {p3}
> Browser-native components built from Custom Elements, Shadow DOM and templates. Framework-agnostic, useful for design systems shared across stacks.
- Shadow DOM encapsulates markup and styles
- React 19 supports custom elements properly (props and events)
- Libraries: Lit, Stencil

### Rendering Strategies {p1}
> Where and when HTML gets generated: in the browser, on a server per request, at build time, or a mix. The choice drives SEO, time to first byte, interactivity and infrastructure cost.
- Static where you can, server where you must, client where it's interactive
- Hydration is the hidden tax of server rendering
- Modern frameworks mix strategies per route or even per component

#### CSR, SSR, SSG, ISR {p1}
> The four classic strategies. CSR renders in the browser from an empty shell; SSR renders HTML per request; SSG pre-renders at build time; ISR regenerates static pages in the background after a revalidation window.
- **CSR**: simple hosting, slow first load, weak SEO
- **SSR**: fast first paint and good SEO; server cost; TTFB depends on data fetching
- **SSG**: fastest, CDN-cacheable, stale until the next build
- **ISR**: SSG plus periodic or on-demand revalidation
? A marketplace listing page needs SEO and changes every few minutes. Which strategy, and why?

#### Hydration, Streaming & Islands {p2}
> Hydration attaches event handlers to server-rendered HTML by re-running components on the client. Streaming sends HTML in chunks as data resolves. Islands hydrate only the interactive parts of a page.
- Hydration mismatches happen when server and client output differ (dates, random IDs, locale)
- Streaming SSR with Suspense boundaries improves TTFB and LCP
- **Islands** (Astro): a static page with small hydrated widgets
- **Resumability** (Qwik) avoids hydration by serialising state into the HTML

#### React Server Components {p2}
> Components that run only on the server, fetch data directly, and send a serialised UI description to the client with no client JavaScript for themselves. Client Components (`'use client'`) handle interactivity.
- Server components can't use state or effects; client components can't run server-only code
- Heavy libraries stay on the server, shrinking bundles
- **Server Functions (Actions)** let forms call server code directly
- The server/client boundary now lives inside the component tree

### State & Data Management {p1}
> Where data lives on the client and how it stays in sync with the server. The biggest shift of recent years: treat server data as a cache, not as app state.
- Separate server state, UI state, form state and URL state
- One source of truth per piece of data
- Derive values instead of duplicating them

#### Server State & Data Fetching {p1}
> Data owned by the backend that the client caches: lists, profiles, feeds. TanStack Query, SWR, Apollo and RTK Query handle caching, deduplication, background refetching and invalidation.
- Stale-while-revalidate: show cached data, refetch in the background
- Query keys identify cache entries; mutations invalidate related keys
- Optimistic updates with rollback on error
- Avoid request waterfalls: fetch in parallel, prefetch on hover or on route change
```tsx
const qc = useQueryClient();
const { data } = useQuery({ queryKey: ['listing', id], queryFn: () => api.listing(id) });

const like = useMutation({
  mutationFn: () => api.like(id),
  onMutate: async () => {                              // optimistic update
    await qc.cancelQueries({ queryKey: ['listing', id] });
    const prev = qc.getQueryData(['listing', id]);
    qc.setQueryData(['listing', id], (l) => ({ ...l, liked: true }));
    return { prev };
  },
  onError: (_err, _vars, ctx) => qc.setQueryData(['listing', id], ctx?.prev),
  onSettled: () => qc.invalidateQueries({ queryKey: ['listing', id] }),
});
```

#### Client State Libraries {p2}
> Global UI state that isn't server data: theme, auth session, multi-step flows. Options range from React context to Redux Toolkit, Zustand, Jotai, MobX and Pinia.
- Context is dependency injection, not a performant store
- **Redux Toolkit**: predictable, great devtools, more ceremony
- **Zustand / Jotai**: minimal APIs with selector-based subscriptions
- Keep global state small; most state is local or server state

#### State Machines {p3}
> Modelling UI flows as explicit states and transitions (XState, or a reducer over a discriminated union) makes impossible states impossible: no "loading and error at the same time".
- Great for checkout, onboarding, media players and multi-step forms
- Statecharts add nested and parallel states
- Easy to visualise and test

#### Forms & Validation {p2}
> Forms hide most user-facing complexity: validation timing, async checks, dirty tracking, accessibility, and performance with many fields.
- Controlled vs uncontrolled inputs; React Hook Form uses uncontrolled inputs for speed
- Share schema validation between client and server (zod)
- Native constraint validation plus accessible error messages
- The server is the final authority; client validation is UX

### CSS & UI Architecture {p1}
> Styling at scale: layout systems, the cascade, and keeping CSS maintainable across hundreds of components and a design system.
- Learn the cascade and stacking contexts properly; most CSS bugs come from them
- Grid for two-dimensional layout, Flexbox for one dimension
- Design tokens connect design and code

#### Flexbox, Grid & Container Queries {p1}
> The modern layout toolbox. Grid handles two-dimensional page and component layouts; Flexbox distributes items along one axis; container queries let components respond to their container instead of the viewport.
- `grid-template-areas`, `minmax()` and `auto-fit` give responsive grids without media queries
- `min-width: 0` fixes flex children that refuse to shrink
- `@container` makes components responsive wherever they are placed
- Logical properties (`margin-inline`, `inset-inline-start`) support right-to-left layouts

#### Cascade, Specificity & Stacking {p2}
> How the browser decides which rule wins and which element sits on top. Cascade layers (`@layer`) give explicit control over precedence.
- Precedence: origin and importance → layers → specificity → source order
- `z-index` only works within a **stacking context**; `transform`, `opacity < 1` and `isolation: isolate` create new ones
- `:where()` has zero specificity; `:is()` takes its most specific argument
- `@layer reset, base, components, utilities;` ends specificity wars

#### Styling Approaches {p2}
> Ways to scope and organise styles: BEM naming, CSS Modules, CSS-in-JS (runtime or zero-runtime), and utility-first CSS (Tailwind).
- CSS Modules: locally scoped class names at build time
- Runtime CSS-in-JS (styled-components) costs performance and clashes with Server Components; zero-runtime options (vanilla-extract, Panda) avoid that
- Tailwind: utility classes, design constraints, tiny production CSS
- Consistency across the codebase matters more than the choice itself

#### Design Systems & Tokens {p2}
> A shared library of components, patterns and tokens (color, spacing, typography) that keeps product UIs consistent and speeds teams up.
- Tokens as the single source of truth, exported to CSS variables, iOS and Android
- Headless component libraries (Radix, React Aria) handle behaviour and accessibility
- Storybook for documentation and visual tests
- Versioning and migration paths for consuming teams

### Web Performance {p1}
> Making pages load fast and respond instantly on real users' devices, which are slower than yours. Measured with Core Web Vitals; improved by shipping less, earlier, and smarter.
- Trust field data (real-user monitoring) over a single Lighthouse run
- The fastest byte is the one you don't send
- Optimise for a mid-range phone on an average network

#### Core Web Vitals {p1}
> Google's user-centric metrics: LCP measures loading, INP measures responsiveness, CLS measures visual stability. They feed into search ranking and correlate with conversion.
- **LCP** (Largest Contentful Paint) ≤ 2.5 s: optimise the hero image, TTFB and render-blocking resources
- **INP** (Interaction to Next Paint) ≤ 200 ms: break up long tasks and ship less JavaScript
- **CLS** (Cumulative Layout Shift) ≤ 0.1: reserve space for images and ads, avoid late font swaps
- Judged at the 75th percentile of real users (CrUX, the `web-vitals` library)
? INP is 450 ms on Android devices. Where do you start looking?

#### Code Splitting & Bundle Size {p1}
> Shipping only the JavaScript a page needs. Byte for byte, JavaScript costs far more than images: it must be downloaded, parsed, compiled and executed.
- Split by route first, then heavy components (`React.lazy`, dynamic `import()`)
- **Tree shaking** needs ESM and side-effect-free modules
- Inspect bundles with a visualiser; hunt duplicate dependencies and bloated libraries
- Enforce performance budgets in CI

#### Asset & Network Optimisation {p2}
> Delivering images, fonts and data efficiently.
- Images: AVIF/WebP, responsive `srcset` + `sizes`, lazy-load below the fold, `fetchpriority="high"` on the LCP image
- Fonts: `font-display: swap`, subsetting, preloading, fewer families
- Immutable caching for hashed assets
- Resource hints: `preconnect`, `preload`, `prefetch`

#### Runtime Rendering Performance {p2}
> Keeping interactions and scrolling smooth once the page has loaded.
- **List virtualisation** (TanStack Virtual, react-window) for long lists
- Debounce or throttle expensive handlers
- Web Workers for heavy computation (parsing, image processing)
- Profile in the DevTools Performance panel: long tasks, forced reflows

### Build Tooling {p2}
> The pipeline that turns TypeScript, JSX and CSS into optimised assets: transpiling, bundling, minifying, and a dev server with hot reload.
- Tooling has moved to native-speed tools written in Go and Rust
- Know what your bundler does so you can debug it
- Monorepos need caching to stay fast

#### Bundlers {p2}
> Bundlers resolve the module graph and emit optimised chunks. Webpack dominated for years; Vite and Rust-based tools (Rolldown, Rspack, Turbopack) are now standard for speed.
- **Vite**: native-ESM dev server with no bundling in dev; Rollup/Rolldown for production
- **Webpack**: the most configurable (loaders, plugins, Module Federation)
- Chunk hashing, code splitting, source maps
- HMR swaps modules without losing app state

#### Transpilers & Compilers {p3}
> Tools that turn modern syntax, JSX and TypeScript into what browsers run.
- **Babel**: huge plugin ecosystem, slower
- **SWC / esbuild**: Rust / Go, 10–100× faster
- `tsc` for type checking, often separate from transpiling
- Browserslist targets decide what gets downleveled and polyfilled

#### Monorepos & Packages {p3}
> Many apps and packages in one repository with shared tooling. Needs task orchestration and caching.
- Workspaces: pnpm, npm, Yarn
- Orchestration with remote caching: Turborepo, Nx
- Changesets for versioning and publishing
- Lockfile hygiene and dependency review

### Browser Networking & APIs {p2}
> How the frontend talks to servers and what the browser enforces along the way.
- The browser's security model shapes every network call
- Cookies, CORS and caching headers are frontend concerns too

#### CORS & Same-Origin Policy {p1}
> The same-origin policy stops scripts from reading responses from other origins. CORS is the opt-in mechanism where servers declare which origins may read their responses.
- Origin = scheme + host + port
- **Preflight** (`OPTIONS`) for non-simple requests: custom headers, JSON content type, PUT or DELETE
- `Access-Control-Allow-Credentials: true` can't be combined with a `*` origin
- CORS is enforced by browsers; it is not a server-side access control
? Why does curl succeed while the browser shows a CORS error for the same request?

#### Cookies & Token Storage {p1}
> Where auth credentials live in the browser decides how exposed you are to XSS and CSRF.
- **HttpOnly** cookies can't be read by JavaScript (resists token theft via XSS)
- **SameSite=Lax/Strict** blocks most CSRF; `SameSite=None` requires `Secure`
- Tokens in `localStorage` are readable by any injected script
- Third-party cookie restrictions affect embeds and cross-site login

#### HTTP Caching {p1}
> Browser and CDN caching controlled by response headers. The right headers make repeat visits near-instant; the wrong ones serve a stale app or someone else's private data.
- `Cache-Control: max-age=31536000, immutable` for content-hashed assets
- `no-cache` means "revalidate every time", not "don't cache"; `no-store` means never store
- **ETag / Last-Modified** enable conditional requests answered with 304
- `private` for user-specific responses so shared caches don't keep them
- `stale-while-revalidate` for responses that are fast and still fresh

#### Service Workers & PWA {p3}
> A script between the page and the network that enables offline support, custom caching strategies, background sync and push notifications.
- Strategies: cache-first, network-first, stale-while-revalidate (Workbox)
- Lifecycle: install → waiting → activate; update bugs are common
- A Web App Manifest makes the site installable
- On iOS, web push only works once the PWA is added to the home screen

### Frontend Security {p1}
> The browser runs code from many sources inside your users' sessions. Frontend security is mostly about never letting untrusted data become executable.
- Treat all user content as hostile
- Framework auto-escaping covers most XSS; escape hatches undo it
- Your dependencies are part of your attack surface

#### XSS {p1}
> Cross-site scripting: attacker-controlled script runs in your origin with your user's session. It comes in stored, reflected and DOM-based forms.
- React escapes text by default; `dangerouslySetInnerHTML`, `innerHTML` and user-supplied `href` values (`javascript:` URLs) bypass it
- Sanitise rich HTML with DOMPurify
- Trusted Types lock down dangerous DOM sinks

#### Content Security Policy {p2}
> A response header that restricts where scripts, styles and other resources may load from, limiting the damage when XSS slips through.
- Nonce- or hash-based `script-src` with `strict-dynamic`
- Avoid `unsafe-inline` and `unsafe-eval`
- `frame-ancestors` prevents clickjacking
- Roll out in report-only mode first

#### CSRF & Clickjacking {p2}
> CSRF tricks a logged-in browser into sending state-changing requests to your site; clickjacking frames your site invisibly to steal clicks.
- SameSite cookies plus CSRF tokens for cookie-authenticated endpoints
- Never change state on GET
- Block framing with `frame-ancestors` (or `X-Frame-Options`)

#### Supply Chain Security {p2}
> npm packages run code at install time and inside your bundle. Compromised and typosquatted packages are a real, recurring threat.
- Lockfiles, `npm ci`, pinned versions
- Audit and minimise dependencies
- Restrict install scripts; prefer packages with provenance
- Subresource Integrity for third-party scripts

### Testing Frontend {p2}
> Confidence that the UI works for users, across components, integrations and full flows, without a brittle, slow test suite.
- Test behaviour, not implementation details
- Testing trophy: mostly integration-style tests for UI
- Mock the network, not your own modules

#### Unit & Component Tests {p2}
> Fast tests for logic and components, running in Node with a simulated DOM.
- Vitest or Jest with Testing Library
- Query like a user: `getByRole('button', { name: /buy/i })`
- MSW mocks the network at the request level
- Avoid snapshotting everything; big snapshots rot

#### End-to-End Tests {p2}
> Real browsers clicking through real flows. Highest confidence, highest cost.
- Playwright (multi-browser, auto-waiting, traces) or Cypress
- Reserve E2E for critical paths: login, search, checkout
- Fight flakiness: stable selectors, no fixed sleeps, isolated test data

#### Visual Regression {p3}
> Screenshot comparison to catch unintended UI changes.
- Chromatic, Percy, Playwright screenshots
- Stabilise fonts, animations and dates first
- Most valuable for design system components

### Accessibility & i18n {p1}
> Making the product usable by everyone, including screen reader and keyboard users, and in every market, including right-to-left languages. Often a legal requirement, always a quality signal.
- Semantic HTML gives you most accessibility for free
- If it works with a keyboard and a screen reader, it usually works for everyone
- Never concatenate translated strings

#### Semantic HTML & ARIA {p1}
> Native elements carry roles, states and keyboard behaviour. ARIA fills the gaps for custom widgets, but the first rule of ARIA is not to use it when a native element would work.
- `<button>`, not `<div onClick>`
- Accessible names from labels, `aria-label` or `aria-labelledby`
- Live regions (`aria-live`) announce dynamic updates
- Follow the ARIA Authoring Practices for complex widgets (combobox, tabs, dialog)

#### Keyboard & Focus Management {p1}
> Every action must be reachable and operable by keyboard, with a visible focus indicator and a logical order.
- Trap focus inside modals and restore it on close (native `<dialog>` helps)
- Move focus on route changes in single-page apps
- `:focus-visible` for keyboard-only focus styles
- Skip links past long navigation

#### WCAG & Testing {p2}
> WCAG 2.2 defines testable success criteria at levels A, AA and AAA; AA is the usual legal target.
- Contrast of at least 4.5:1 for body text
- Automated checkers (axe) catch only part of the problems; also test with VoiceOver, TalkBack or NVDA
- Respect `prefers-reduced-motion` and support zoom to 200%

#### Internationalisation {p2}
> Building UIs that adapt to language, script and regional formats.
- ICU MessageFormat for plurals, gender and select
- `Intl` APIs for numbers, currency, dates and relative time
- Right-to-left support with logical CSS properties and `dir`
- Plan for text expansion (German runs roughly 30% longer); avoid fixed widths
