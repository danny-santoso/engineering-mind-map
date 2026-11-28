# Engineering Mind Map

An interactive mind map of what backend, frontend, mobile and data engineering actually involve beyond syntax: load balancing, isolation levels, ARC and retain cycles, Swift actors, Compose recomposition, Retrofit and OkHttp, Kafka internals, hydration, A/B testing pitfalls, and around 300 more topics. Click a node to read about it and reveal what's inside; keep drilling until a topic is concrete enough to study or build.

![Screenshot of the mind map with the Retrofit topic open](docs/screenshot.png)

Built with Vite and TypeScript, with no UI framework. The map is hand-rolled SVG with its own layout, animation and pan/zoom.

## Quick start

Requires **Node.js 20.19+** (22 LTS recommended; there's an `.nvmrc`).

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server with hot reload. Editing anything in `content/` reloads the page. |
| `npm run build` | Type-checks, then builds a static site into `dist/`. |
| `npm run preview` | Serves `dist/` locally at http://localhost:4173 to check the production build. |
| `npm test` | Runs the unit tests (content parser, layout, search, highlighting) once. |
| `npm run test:watch` | Same tests in watch mode. |
| `npm run typecheck` | TypeScript only, no build. |

## Using the map

- **Click** a node to open it in the side panel and expand it. Click it again to fold it. The small numbered knob on a node folds or unfolds it without opening the panel.
- **Go deeper** in the panel lists the subtopics. Breadcrumbs, *Connected topics* and *Prev / Next* move you around.
- **Show: Domains / Areas / Topics / Everything** sets how much of the tree is visible. The domain buttons in the header focus one domain.
- **Drag** to pan, **pinch** or **Ctrl/⌘ + scroll** to zoom, **double-click** the background to fit everything.
- **/** focuses search, **Esc** closes the panel. Every topic has its own URL (`#mobile-retrofit`), and the browser's Back button returns to the previous topic.
- Dots show priority: **Core** (know it well), **Important** (know how it works), **Deep dive** (specialist depth).
- **I understand this** tracks progress per domain. It's stored in your browser's `localStorage`, so it doesn't sync between browsers or devices.

## Project structure

```
content/              Topic outlines in Markdown, one file per domain (edit these)
plugins/topics.ts     Vite plugin: parses content/ into the `virtual:topics` module
src/
  content/parse.ts    Outline parser and validator (shared by the plugin and tests)
  app.ts              Wires everything: selection, expansion, levels, URL hash
  tree.ts             Builds the linked topic tree from parsed records
  layout.ts           Two-sided tree layout (pure function, unit-tested)
  map/renderer.ts     Keyed SVG renderer with enter/exit animation
  map/viewport.ts     Pan/zoom state, fit and reveal
  map/gestures.ts     Mouse, wheel, trackpad and touch handling
  panel.ts            Detail panel (summary, key ideas, code, questions, subtopics)
  search.ts           Search ranking and the result list
  highlight.ts        Small syntax highlighter for the code samples
  storage.ts          "I understand this" progress in localStorage
  config.ts           Domain colours and sides, node metrics, layout spacing
  styles.css          Theme tokens (light and dark) and all styles
tests/                Vitest unit tests
index.html            Page shell
```

## Editing and adding topics

Topics live in `content/*.md`. Files are read in name order and form one tree, so `00-root.md` holds the root and each other file holds a domain. The format is a strict outline: the number of `#` sets the depth.

````markdown
## Backend                        ← domain (depth 1)
> Summary paragraph. Several "> " lines are joined.

### Caching {p1}                  ← area (depth 2), priority 1 = Core
> Keeping copies of expensive results closer to where they're needed.
- **Cache-aside**: load from the DB on a miss, then populate   ← key idea
- Inline `code` and **bold** are supported
? Why is deleting the key on write safer than overwriting it?   ← self-check question
~ HTTP Caching; Consistent Hashing                              ← related topics, by title
```python
# One code block per topic, copied verbatim.
```

#### Stampedes & Hot Keys {p2} {#cache-stampede}   ← optional custom id
> ...
````

Rules the parser enforces (errors show in the dev overlay and fail the build, with `file:line`):

- Every heading needs a summary (`> `) line.
- Headings can't skip a level, and only one `#` root is allowed.
- Lines must start with `> `, `- `, `? `, `~ `, a heading, or be inside a code block.
- Related topics must exist. Refer to them by exact title, or by `#id` when a title appears more than once.
- Priorities are `{p1}` Core, `{p2}` Important, `{p3}` Deep dive.

IDs are generated from titles (`backend-caching`) and used in URLs, so renaming a topic changes its link. Add `{#your-id}` to keep a stable one. Repeated titles get the parent's slug appended.

### Adding a domain

Add a file such as `60-security.md` starting with `## Security`. It gets a fallback colour automatically. To choose its colour and side, add it to `DOMAIN_STYLES` in `src/config.ts` and define the colour variable in `src/styles.css` for both the light and dark themes.

## Deploying

`npm run build` produces a fully static `dist/` folder with relative paths, so it works on any static host and under a sub-path:

- **GitHub Pages**: push `dist/` to a `gh-pages` branch, or use the official `actions/deploy-pages` workflow with `npm ci && npm run build`.
- **Netlify / Vercel / Cloudflare Pages**: build command `npm run build`, output directory `dist`.

Opening `dist/index.html` directly from disk won't work, because browsers block module scripts on `file://`. Use `npm run preview` or any static file server.

## Notes

- Fonts (Kalam, IBM Plex Sans, IBM Plex Mono) are self-hosted from `@fontsource` packages, so the app makes no third-party requests and works offline.
- Light and dark themes follow the operating system setting.
- The retry example under *Backend → Architecture & Design → Resilience Patterns* is adapted from the AWS Architecture Blog post [Exponential Backoff and Jitter](https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/), credited in the snippet itself.
