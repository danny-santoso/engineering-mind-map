# Engineering Mind Map

An interactive study map of software engineering career paths. The root opens into five categories (AI, Data, Web Development, Mobile Development, Cloud & DevOps), each category into its learning paths, each path into its courses in order, each course into its modules, and each module into the sub-topics it covers (about 2,000 topics in all). Every module and sub-topic explains the concept, lists the key points to master, uses tables for comparisons, and shows a runnable example in the language the course teaches: Python and TensorFlow, JavaScript and Node.js, React, Django, Kotlin, Swift, Dart and Flutter, SQL, bash, Docker and Kubernetes. Click a node to read about it and reveal what's inside.

![Screenshot of the mind map with the Data Scientist path open](docs/screenshot.png)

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
- **/** focuses search, **Esc** closes the panel. Every topic has its own URL (`#data-data-analyst`), and the browser's Back button returns to the previous topic.
- Dots show priority: **Core** (know it well), **Important** (know how it works), **Deep dive** (specialist depth).
- A **dashed outline** marks a shared course: one that appears in more than one learning path. It is written in full once, and the other paths link to it.
- **I understand this** tracks progress per domain. It's stored in your browser's `localStorage`, so it doesn't sync between browsers or devices.

## Project structure

```
content/              Topic outlines in Markdown, one file per category (edit these)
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
## Data                           ← category (depth 1)
> Summary paragraph. Several "> " lines are joined.

### Data Analyst {p1}             ← learning path (depth 2), priority 1 = Core
> Read, clean and analyse data to produce business insight.
| Step | Course | Level |                                   ← one table per topic; first row is the header
| --- | --- | --- |
| 1 | Data Visualization Fundamentals | Foundation |

#### Data Analysis for Beginners {p1} {#course-data-analysis-for-beginners}   ← course, optional custom id
> ...

##### Cleaning Data {p1}          ← module
> Fixing missing values, duplicates and inconsistent types before analysis.
- **Missing values**: drop, fill or flag, and say which you chose   ← key idea
- Inline `code` and **bold** are supported
? Why can filling with the mean distort a distribution?            ← self-check question
= It pulls values toward the centre, shrinking the spread.          ← its answer, hidden until revealed
~ Exploratory Data Analysis; #course-data-analysis-fundamentals    ← related topics, by title or #id
```python
# A code block, copied verbatim. One per language: several become tabs.
```
````

Rules the parser enforces (errors show in the dev overlay and fail the build, with `file:line`):

- Every heading needs a summary (`> `) line.
- Headings can't skip a level, and only one `#` root is allowed.
- Lines must start with `> `, `- `, `? `, `= `, `~ `, `|`, a heading, or be inside a code block.
- An answer (`= `) must come right after its question (`? `); each question has at most one.
- One code block per language per topic. A shared mobile course gives the same example in Swift, Kotlin and Dart, and the panel shows them as tabs.
- One table per topic, every row with the same number of cells. Use `\|` for a literal pipe inside a cell. Use tables, not code blocks, for anything tabular.
- Related topics must exist. Refer to them by exact title, or by `#id` when a title appears more than once.
- Priorities are `{p1}` Core, `{p2}` Important, `{p3}` Deep dive.

IDs are generated from titles (`data-data-analyst`) and used in URLs, so renaming a topic changes its link. Add `{#your-id}` to keep a stable one. Repeated titles get the parent's slug appended.

### Adding a category

Add a file such as `60-security.md` starting with `## Security`. It gets a fallback colour automatically. To choose its colour and side, add it to `DOMAIN_STYLES` in `src/config.ts` and define the colour variable in `src/styles.css` for both the light and dark themes.

## Deploying

`npm run build` produces a fully static `dist/` folder with relative paths, so it works on any static host and under a sub-path:

- **GitHub Pages**: push `dist/` to a `gh-pages` branch, or use the official `actions/deploy-pages` workflow with `npm ci && npm run build`.
- **Netlify / Vercel / Cloudflare Pages**: build command `npm run build`, output directory `dist`.

Opening `dist/index.html` directly from disk won't work, because browsers block module scripts on `file://`. Use `npm run preview` or any static file server.

## Notes

- Fonts (Kalam, IBM Plex Sans, IBM Plex Mono) are self-hosted from `@fontsource` packages, so the app makes no third-party requests and works offline.
- Light and dark themes follow the operating system setting.
