# CLAUDE.md — Widget Quotes

## Project Overview
Widget Quotes is a Progressive Web App (PWA) that displays inspirational quotes, optimized for Android phone screens. It uses vanilla HTML/CSS/JS with no build tools or frameworks.

## Architecture
- **No build step** — all files are served directly, no bundling or compilation
- **Single-page app** — tab switching is handled via JS DOM manipulation (show/hide sections), not routing
- **State management** — plain object (`state`) in `js/app.js` IIFE closure, persisted to `localStorage`
- **Styling** — CSS Custom Properties for theming, Material Design 3 tokens, all in `css/styles.css`

## Key Files
| File | Purpose |
|------|---------|
| `index.html` | App shell — all UI markup lives here |
| `css/styles.css` | Complete design system — tokens, components, animations, themes |
| `js/quotes.js` | Data layer — `QUOTES`, `CATEGORIES`, `COLLECTIONS` arrays and color constants |
| `js/app.js` | All application logic inside a single IIFE |
| `sw.js` | Service worker — offline caching |
| `manifest.json` | PWA manifest for installability |

## Conventions
- **Quote IDs** — each quote has a unique numeric `id`. When adding quotes, use the next available number
- **Categories** — each quote has a `category` string matching a `CATEGORIES[].id`
- **Collections** — reference quotes by their `id` in the `quoteIds` array
- **CSS naming** — flat BEM-ish classes (e.g., `.quote-card-text`, `.modal-action-btn`)
- **Theme tokens** — all colors use `--md-*` CSS custom properties; accent colors use `--accent`
- **DOM access** — cached in `dom` object via `cacheDom()`, accessed as `dom.elementId`

## localStorage Keys
| Key | Type | Description |
|-----|------|-------------|
| `wq_favorites` | `number[]` | Array of favorited quote IDs |
| `wq_theme` | `string` | `"light"`, `"dark"`, or `"auto"` |
| `wq_accent` | `string` | Accent color name (e.g., `"purple"`, `"blue"`) |
| `wq_fontSize` | `string` | Font size label (e.g., `"medium"`, `"large"`) |
| `wq_viewed` | `number[]` | Array of viewed quote IDs |
| `wq_streak` | `object` | `{ count: number, lastDate: string }` |
| `wq_onboarded` | `string` | `"true"` if onboarding completed |
| `wq_reduceMotion` | `string` | `"true"` if reduce motion enabled |

## Common Tasks

### Adding a new quote
1. Open `js/quotes.js`
2. Add an entry to `QUOTES` with a unique `id`, `text`, `author`, and `category`

### Adding a new category
1. Add to `CATEGORIES` in `js/quotes.js` with `id`, `name`, `icon` (emoji), `color` (hex)
2. Add quotes with matching `category` value

### Adding a new accent color
1. Add a `[data-accent="name"]` rule in `css/styles.css` with `--accent`, `--accent-end`, `--accent-light`, `--accent-container`
2. Add a `.color-dot` button in the settings section of `index.html`

### Adding a new settings toggle
1. Add HTML in the settings panel in `index.html`
2. Cache the DOM element in `cacheDom()` in `js/app.js`
3. Add event listener in `bindEvents()`
4. Add localStorage key to the clear list in `clearAll()`

## Testing
No test framework — open `index.html` in a browser and verify manually. Chrome DevTools mobile emulation (Pixel 5 or similar) is the primary testing target.

## Important Notes
- No external JS dependencies — everything is vanilla
- Fonts loaded from Google Fonts CDN (Inter, Playfair Display, DM Serif Display)
- SVG icons are inline in HTML — no icon library
- Service worker caches app shell for offline use
- The app is fully functional without a server (just open `index.html`) but PWA features (install, offline) require HTTPS or localhost
