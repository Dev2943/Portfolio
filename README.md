# Dev Golakiya · Portfolio

Personal site for **Dev Golakiya**: quantitative developer and data scientist (M.S. Business Analytics, UMass Amherst). It covers low-latency C++ trading systems, derivatives pricing, credit risk, and open-source work on mlpack and CVXPY.

Built with **React 19 + Vite 6** and plain CSS, with a motion layer using GSAP, Lenis and Vanta. The HTML is pre-rendered at build time, so the page paints instantly and search engines and link previews see real content. Deployed on **Vercel**.

Lighthouse (local build): desktop 100 / 100 / 100 / 100 · mobile 97 / 100 / 100 / 100 (Performance / Accessibility / Best Practices / SEO).

## Editing content

All text, projects, roles, and links live in **`src/data.js`**. Components only read from it, so most updates touch that one file:

| To change | Edit in `src/data.js` |
|---|---|
| Name, email, links, résumé path | `profile` |
| Hero stats | `readouts` |
| Projects (add/remove/reorder, mark `featured: true`) | `projects` |
| Jobs and internships | `experience` |
| Open-source contributions | `openSource` |
| Skills | `skills` |
| Degrees | `education` |

`**text**` inside a string renders bold. Set `github: null` or `demo: null` to hide a project's button.

**Updating the résumé:** replace `public/Dev-Golakiya-Resume.pdf` with a new file of the same name.

## Features

- Dark/light theme (dark by default, choice remembered)
- ⌘K / Ctrl+K (or `/`) command palette to jump to any section or project
- Project filters by area, with featured projects shown first
- Experience timeline plus expandable role cards
- Animated implied-volatility surface in the hero on phones and tablets (pauses off-screen)
- Responsive from 320px phones to wide desktops; keyboard and screen-reader friendly
- SEO: canonical URL, Open Graph / Twitter card image, JSON-LD `Person`, sitemap.xml and robots.txt generated at build

## Motion

All motion lives in `src/motion/index.js`. It is loaded after the page renders and skipped entirely for visitors with *reduce motion* turned on, so the page never depends on it.

| Effect | Library | Where | Desktop | Touch devices |
|---|---|---|---|---|
| Smooth scrolling | [Lenis](https://github.com/darkroomengineering/lenis) | whole page, in-page links, ⌘K jumps | ✓ | native scrolling |
| Name rises letter by letter | GSAP SplitText | hero | ✓ | ✓ |
| Name recedes on scroll | GSAP ScrollTrigger | hero | ✓ | ✓ |
| Statement sharpens word by word | GSAP ScrollTrigger + SplitText | About | ✓ | ✓ |
| Masked headline reveal | GSAP SplitText | Contact | ✓ | ✓ |
| Organization strip follows scroll speed | GSAP ticker | below hero | ✓ | ✓ |
| 3D globe that follows the cursor | [Vanta](https://github.com/tengbao/vanta) GLOBE + three.js r134 | hero | ✓ (loaded lazily) | volatility surface instead |
| Grid spotlight under the cursor | CSS mask | background | ✓ | – |
| Magnetic buttons | React Bits *Magnet* pattern | Résumé button, Get in touch | ✓ | – |
| Cards tilt toward the cursor | React Bits *TiltedCard* pattern (GSAP quickTo) | project and experience cards | ✓ | – |
| Glass highlight follows the cursor | CSS | every glass card | ✓ | – |
| Click sparks | React Bits *ClickSpark* pattern | anywhere | ✓ | ✓ |

To turn an effect off, delete its block in `src/motion/index.js`. To make more elements tilt or magnetic, add `data-tilt` or wrap them in `<span className="magnet" data-magnet="hero">`.

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build
```

Requires Node 18+.

## Deploy (Vercel)

1. On [vercel.com](https://vercel.com), click **Add New → Project** and import the `Dev2943/Portfolio` GitHub repo.
2. Vercel reads `vercel.json` (framework: Vite, output: `dist`), so no settings need changing. Click **Deploy**.
3. Every push to `main` redeploys automatically.

The canonical URL, social-preview image URLs, and sitemap use your Vercel production domain automatically. If you add a custom domain, set an environment variable `SITE_URL=https://yourdomain.com` in Vercel → Project → Settings → Environment Variables and redeploy.

## Structure

```
index.html              # head: meta tags, JSON-LD, theme pre-paint script
src/data.js             # ← all content
src/styles.css          # design tokens + all styles
src/App.jsx             # page layout, scroll reveal, shortcuts
src/components/         # Nav, Hero, SurfaceCanvas, Projects, Experience, Sections, CommandPalette
src/motion/index.js     # Lenis, GSAP, Vanta, spotlight, magnet, tilt, sparks
src/lib/scroll.js       # shared smooth-scroll helper
src/entry-server.jsx    # used at build time for pre-rendering
scripts/prerender.mjs   # injects pre-rendered HTML, writes sitemap/robots
public/                 # résumé PDF, favicon, social image
vercel.json             # build + caching + security headers
```
