# Widget Quotes

A premium Progressive Web App that delivers daily inspiration through beautifully designed quote widgets — built for Android phones.

<p align="center">
  <strong>140+ curated quotes &bull; 11 categories &bull; 6 collections &bull; 5 color themes</strong>
</p>

---

## Features

### Core Experience
- **Quote of the Day** — deterministic daily quote with swipe-to-refresh for random
- **140+ handpicked quotes** across 11 categories: Motivation, Wisdom, Success, Love, Life, Courage, Creativity, Mindfulness, Humor, Gratitude
- **6 curated collections** — Morning Boost, Evening Calm, Power Quotes, Love & Kindness, Hustle Mode, Great Thinkers
- **Favorites system** — heart any quote, stored persistently in localStorage
- **Search** — real-time filtering with highlighted matches across quotes and authors
- **Widget preview mode** — 4 visual styles (Glass, Solid, Minimal, Gradient) to screenshot for your home screen

### Android-Optimized UI
- **Material Design 3** color system with full light/dark theme support
- **5 accent color themes** — Purple, Blue, Teal, Rose, Amber
- **Bottom navigation** with Material 3 pill indicator and auto-hide on scroll
- **Bottom sheet modals** with drag handle and gradient accent bar
- **Swipe gestures** on featured card to load new quotes
- **Pull-to-refresh** on home screen
- **Haptic feedback** via Vibration API on key interactions
- **Safe area support** for notched and edge-to-edge displays
- **44px minimum touch targets** throughout

### Engagement
- **Onboarding flow** — 3-screen animated welcome experience on first launch
- **Daily streak tracker** — fire badge tracking consecutive days of use
- **Time-based greeting** — dynamic Good morning/afternoon/evening header
- **Stats dashboard** — quotes viewed, favorites count, streak counter
- **Confetti animation** when favoriting a quote

### PWA & Performance
- **Installable** — Add to Home Screen via Web App Manifest
- **Offline-first** — Service Worker with cache-first strategy
- **IntersectionObserver** — scroll-reveal animations, cards render lazily
- **Spring-physics animations** with reduced motion accessibility support
- **Glassmorphism** effects with backdrop-filter

### Accessibility
- **Reduce motion** toggle in Settings
- **Adjustable font sizes** — Small, Medium, Large, X-Large
- **Semantic HTML** with ARIA labels
- **Keyboard navigation** support (Escape to close modals)

### Data & Sharing
- **Share** via native Web Share API (Android share sheet) with clipboard fallback
- **Copy** any quote to clipboard
- **Export favorites** as downloadable text file
- **Clear all data** option in Settings

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Structure | Semantic HTML5 |
| Styling | CSS3 with Custom Properties, CSS Grid, Flexbox |
| Typography | Inter, Playfair Display, DM Serif Display (Google Fonts) |
| Logic | Vanilla JavaScript (ES6+, no frameworks) |
| Storage | localStorage |
| Offline | Service Worker (Cache API) |
| Install | Web App Manifest |
| Icons | SVG + Generated PNG (192px, 512px) |

## Project Structure

```
Widget-Quotes/
├── index.html              # Main app shell
├── manifest.json           # PWA manifest
├── sw.js                   # Service worker
├── css/
│   └── styles.css          # Complete design system
├── js/
│   ├── quotes.js           # Quote database, categories, collections
│   └── app.js              # Application logic
└── assets/
    └── icons/
        ├── icon.svg         # Vector icon
        ├── icon-192.png     # PWA icon 192x192
        └── icon-512.png     # PWA icon 512x512
```

## Getting Started

### Quick Start
Open `index.html` in any modern browser. That's it.

### With a Local Server (for full PWA features)
```bash
# Python
python3 -m http.server 8000

# Node.js
npx serve .
```

Then open `http://localhost:8000` on your Android phone (same network) or in Chrome DevTools mobile emulation.

### Install on Android
1. Open the app in Chrome on your Android phone
2. Tap the browser menu (three dots)
3. Tap **"Add to Home Screen"** or **"Install app"**
4. The app now runs as a standalone app with its own icon

## Customization

### Adding Quotes
Edit `js/quotes.js` and add entries to the `QUOTES` array:
```js
{ id: 141, text: "Your quote here.", author: "Author Name", category: "motivation" }
```

### Adding Categories
Add to the `CATEGORIES` array in `js/quotes.js`:
```js
{ id: 'philosophy', name: 'Philosophy', icon: '🤔', color: '#8b5cf6' }
```

### Adding Collections
Add to the `COLLECTIONS` array in `js/quotes.js`:
```js
{ id: 'focus', name: 'Deep Focus', gradient: 'linear-gradient(135deg, #1e3a5f, #0d9488)', quoteIds: [2, 5, 19, 75, 79] }
```

## Browser Support

- Chrome/Edge 80+
- Firefox 75+
- Safari 13.1+
- Samsung Internet 12+

Optimized for Android Chrome with full PWA support.

## License

MIT
