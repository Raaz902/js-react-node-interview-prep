# HTML, CSS & Browser Concepts

> **In one line:** experienced full-stack interviews still ask the basics: **semantic HTML, the box model, specificity, Flexbox vs Grid, responsive design, and how the browser caches and renders.**

Rendering, `async`/`defer`, storage, CORS and XSS are in [12-browser/learn.md](../12-browser/learn.md).

---

## 1. Semantic HTML & HTML5 🏷️

Semantic tags describe **meaning**, not looks.

```html
<header>  <nav>  <main>  <article>  <section>  <aside>  <footer>  <figure>  <time>
```

| Why it matters | |
|---|---|
| **Accessibility** | screen readers navigate by landmarks |
| **SEO** | search engines understand the structure |
| Readability | `<nav>` is clearer than `<div class="nav">` |

| `<article>` | `<section>` | `<div>` |
|---|---|---|
| self-contained, makes sense alone (blog post, card) | a themed group with a heading | no meaning, just a box for styling |

**HTML5 features:** semantic tags, `<video>`/`<audio>`, `<canvas>`, `<svg>` inline, form types (`email`, `date`, `number`, `required`, `pattern`), `localStorage`/`sessionStorage`, Geolocation, Web Workers, WebSockets, `data-*` attributes, `<picture>`, `loading="lazy"`.

---

## 2. The box model 📦

```
┌──────────── margin ────────────┐
│ ┌────────── border ──────────┐ │
│ │ ┌──────── padding ───────┐ │ │
│ │ │        content         │ │ │
│ │ └────────────────────────┘ │ │
│ └────────────────────────────┘ │
└────────────────────────────────┘
```

| `box-sizing: content-box` (default) | `box-sizing: border-box` ⭐ |
|---|---|
| `width` = content only; padding + border are **added** | `width` **includes** padding + border |
| `width:200px; padding:20px` → 240px wide | stays 200px |

```css
*, *::before, *::after { box-sizing: border-box; }
```

**Margin collapsing:** vertical margins of adjacent blocks merge into the **larger** one (not added). Doesn't happen in flex/grid containers.

`display`: `block` (full width, new line), `inline` (no width/height, flows in text), `inline-block` (flows but accepts width/height), `none` (removed from layout; `visibility:hidden` keeps the space).

---

## 3. Specificity & the cascade 🎯

When rules conflict, the more **specific** selector wins. Count as **(IDs, classes, elements)**:

| Selector | Specificity |
|---|---|
| `p` | (0,0,1) |
| `.card` , `[type="text"]`, `:hover` | (0,1,0) |
| `#header` | (1,0,0) |
| `#nav .item a` | (1,1,1) |
| inline `style="..."` | beats all selectors |
| `!important` | beats everything (avoid) |

Ties → **the later rule wins**. `*` and `:where()` add 0. Inheritance: text properties (`color`, `font`) inherit; box properties (`margin`, `border`) don't.

```css
.btn.primary { }       /* (0,2,0) beats .btn (0,1,0) */
```

---

## 4. Positioning 📍

| `position` | Relative to | In normal flow? |
|---|---|---|
| `static` (default) | — (`top/left` ignored) | ✅ |
| `relative` | **its own** normal spot | ✅ (space kept) |
| `absolute` | nearest **positioned ancestor** (not static) | ❌ |
| `fixed` | the **viewport** | ❌ (stays when scrolling) |
| `sticky` | scrolls normally, then **sticks** at a threshold | ✅ |

```css
.parent { position: relative; }
.badge  { position: absolute; top: 0; right: 0; }   /* corner of .parent */
.header { position: sticky; top: 0; }
```

`z-index` only works on positioned (or flex/grid child) elements, and only within its **stacking context** (created by `position + z-index`, `opacity < 1`, `transform`...).

**Centering (asked a lot):**

```css
.parent { display: flex; justify-content: center; align-items: center; }
.parent { display: grid; place-items: center; }
.child  { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); }
```

---

## 5. Flexbox vs Grid 📐

| Flexbox | Grid |
|---|---|
| **one dimension** (row **or** column) | **two dimensions** (rows **and** columns) |
| content-first: items size themselves | layout-first: you define the tracks |
| navbars, toolbars, centering, card rows | page layouts, dashboards, galleries |

```css
/* Flexbox */
.nav { display: flex; justify-content: space-between; align-items: center; gap: 1rem; flex-wrap: wrap; }
.item { flex: 1 1 200px; }   /* grow shrink basis */

/* Grid */
.page {
  display: grid;
  grid-template-columns: 250px 1fr;
  grid-template-rows: auto 1fr auto;
  grid-template-areas: "header header" "sidebar main" "footer footer";
  gap: 1rem;
}
.cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1rem; } /* responsive without media queries */
```

| Flex property | Axis |
|---|---|
| `justify-content` | **main** axis (row → horizontal) |
| `align-items` | **cross** axis |
| `flex-direction: column` | swaps them |

---

## 6. Responsive design & media queries 📱

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

```css
/* Mobile-first: base styles for small screens, then add for bigger */
.grid { display: grid; grid-template-columns: 1fr; }

@media (min-width: 768px)  { .grid { grid-template-columns: 1fr 1fr; } }
@media (min-width: 1200px) { .grid { grid-template-columns: repeat(4, 1fr); } }

@media (prefers-color-scheme: dark) { body { background: #111; } }
@media (prefers-reduced-motion: reduce) { * { animation: none; } }
```

| Technique | |
|---|---|
| **Mobile-first** | `min-width` queries; simpler, faster on phones |
| Fluid units | `%`, `vw/vh`, `rem` (root font size), `em` (parent), `fr` |
| `clamp()` | `font-size: clamp(1rem, 2.5vw, 2rem)` (min, preferred, max) |
| Responsive images | `srcset`, `<picture>`, `max-width: 100%` |
| Container queries | `@container (min-width: 400px)`: style by **parent** size, not viewport |

---

## 7. DOM vs BOM 🌳

| DOM (Document Object Model) | BOM (Browser Object Model) |
|---|---|
| the **page content** as a tree | the **browser** around the page |
| `document.querySelector`, `createElement` | `window`, `location`, `history`, `navigator`, `screen`, `setTimeout`, `localStorage` |
| standardised (W3C/WHATWG) | historically browser-specific |

---

## 8. Lazy loading 💤

```html
<img src="photo.webp" loading="lazy" width="600" height="400" alt="...">   <!-- native -->
<iframe src="..." loading="lazy"></iframe>
```

```js
// Custom: IntersectionObserver (infinite scroll, animations, lazy components)
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.src = e.target.dataset.src; io.unobserve(e.target); } });
});
document.querySelectorAll('img[data-src]').forEach(img => io.observe(img));
```

JS: `import()` dynamic imports, `React.lazy` route splitting. ⚠️ Don't lazy-load the **hero image** (above the fold): it hurts LCP.

---

## 9. Browser caching 🗂️

| Header | Meaning |
|---|---|
| `Cache-Control: max-age=31536000, immutable` | cache 1 year, don't revalidate. For **hashed** files (`app.3f2a.js`) |
| `Cache-Control: no-cache` | may store, but **revalidate** every time |
| `Cache-Control: no-store` | never store (sensitive data) |
| `private` / `public` | only the browser / also CDNs and proxies |
| `ETag` + `If-None-Match` | "has this version changed?" → **304 Not Modified** (no body) |
| `Last-Modified` + `If-Modified-Since` | same idea, by date |

**Typical setup:** `index.html` → `no-cache` (always get the latest, it points to new bundles); `app.[hash].js` → 1 year `immutable`. A new deploy = new hash = new URL = no stale files.

Other layers: **Service Worker** cache (offline/PWA), CDN cache, memory/disk cache.

---

## 10. Same-origin policy 🚧

**Origin = protocol + host + port.**

| URL vs `https://app.com` | Same origin? |
|---|---|
| `https://app.com/page` | ✅ |
| `http://app.com` | ❌ protocol |
| `https://api.app.com` | ❌ host |
| `https://app.com:8080` | ❌ port |

The browser **blocks scripts from reading** responses from another origin, unless the server allows it with **CORS** headers. Protects users: `evil.com` can't read your Gmail via `fetch`. Embedding (`<img>`, `<script>`, `<link>`) cross-origin is allowed.

---

## 11. Web accessibility (a11y) ♿

| Practice | |
|---|---|
| Semantic elements | `<button>` not `<div onclick>` (keyboard + screen reader support for free) |
| `alt` text | describes images; `alt=""` for decorative ones |
| Labels | `<label for="email">` tied to inputs |
| Keyboard | everything usable with Tab/Enter/Esc; visible `:focus` styles; focus trap in modals |
| Colour contrast | at least **4.5:1** for normal text |
| ARIA | `aria-label`, `aria-expanded`, `role="dialog"`, `aria-live` for updates; **no ARIA is better than bad ARIA** |
| Headings | logical order `h1 → h2 → h3` |

Standard: **WCAG 2.1/2.2 AA**. Tools: Lighthouse, axe DevTools, screen readers (NVDA, VoiceOver).

---

## 12. Core Web Vitals ⚡

| Metric | Measures | Good | Improve by |
|---|---|---|---|
| **LCP**: Largest Contentful Paint | **loading**: when the main content appears | ≤ **2.5 s** | optimise/preload the hero image, CDN, SSR, fast server (TTFB), remove render-blocking CSS/JS |
| **INP**: Interaction to Next Paint (replaced FID in 2024) | **responsiveness** to clicks/typing | ≤ **200 ms** | less JS, split long tasks, web workers, `useTransition`, debounce |
| **CLS**: Cumulative Layout Shift | **visual stability** (things jumping) | ≤ **0.1** | set `width/height` on images, reserve space for ads/embeds, `font-display: swap` + matching fallback fonts |

Also: **TTFB** (server response time), **FCP** (first content). Measure with Lighthouse, PageSpeed Insights, Chrome DevTools Performance tab, the `web-vitals` library for real users.

---

## ✅ Key takeaways

- Semantic HTML → accessibility + SEO.
- Use `box-sizing: border-box`. Specificity = (IDs, classes, elements); later rule wins ties.
- `absolute` is relative to the nearest positioned ancestor; `fixed` to the viewport.
- Flexbox = 1D, Grid = 2D. Mobile-first `min-width` media queries.
- Hashed assets cached forever; `index.html` revalidated.
- Core Web Vitals: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1.
