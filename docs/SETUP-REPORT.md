# Development Environment Setup — SAAK Trainee Guide

**Branch:** `interactive-redesign` (do NOT merge to `main` without approval)
**Preview URL:** https://saak-sa.github.io/SAAK-Trainee-Guide/preview/
**Scope:** development tooling only — no design changes to the approved layouts.

---

## 1 · Project snapshot

| | |
|---|---|
| Stack | React 18 + TypeScript 5 + Vite 5 + Tailwind CSS 3 |
| Package manager | npm (lockfile present) |
| Runtime | Node 20 on GitHub Actions; headless Chromium (Playwright) for visual tests |
| Deployment | GitHub Pages via `.github/workflows/deploy.yml` (main) and `preview.yml` (interactive-redesign at `/preview/`) |
| Branch policy | Production is `main`; all redesign work lives on `interactive-redesign`; the preview deploy workflow keeps both builds alive on Pages |

Existing integrations preserved: Google Apps Script acknowledgement endpoint, `work-regulations.pdf` link, bilingual content, SAAK logo, brand palette.

---

## 2 · MCP servers & connectors

> MCP registration lives at the Claude account / organisation level, not inside a repo. The rows below record what this session can actually reach, and name the exact action (if any) needed from you.

| # | Server | Status | How to enable (if required) |
|---|---|---|---|
| 1 | **Context7** (`https://mcp.context7.com/mcp/oauth`) | **Requires manual configuration** | On claude.ai → Connectors → add the OAuth URL above. Grants up-to-date docs lookup. |
| 2 | **Figma MCP** (official) | **Connected and verified** — tools `mcp__Figma__*` are available in this session (loaded via ToolSearch when needed) | No action. |
| 3 | **GitHub** | **Available via `gh` CLI (REST only)**. The built-in GitHub MCP has been retired for this organisation; the session uses `gh api` instead. GraphQL endpoints refuse. | No action. |
| 4 | **Playwright** | **Installed and tested** (as a dev dependency inside the Playwright scratchpad; browsers at `/opt/pw-browsers/chromium`). Used today to capture the review screenshots. | No action. |
| 5 | **shadcn/ui MCP** | **Requires manual configuration** | On claude.ai → Connectors → add shadcn's MCP. Not currently needed by the design — shadcn primitives would duplicate the handwritten editorial components. |
| 6 | **React Bits MCP** | **Requires manual configuration** (reactbits.dev MCP endpoint) | Recommended for exploring interaction patterns; not yet required by the shipped design. |
| 7 | **Blender MCP** | **Unavailable in the current environment** — the session runs on a headless Linux VM with no GPU and no Blender binary; the earlier investigation confirmed `pip install bpy` works for geometry but produces low-fidelity output without an HDRI pipeline. | Run Claude Code locally on your Windows machine with Blender MCP connected when you're ready for the final GLBs. |
| 8 | **Canva** | **Connected** — tools `mcp__Canva__*` are available in this session. | No action. |
| 9 | **Lovable** | **Failed to connect** (`ERR_PROXY_TUNNEL` on `mcp.lovable.dev`) | Refresh the plugin in claude.ai if you want it; we do not currently use it. |
| 10 | **Webflow** | **Available via ToolSearch** (not used — the project is not a Webflow site). | No action. |

---

## 3 · Development libraries (this session)

### Already present

| Library | Version | Purpose |
|---|---|---|
| `react` + `react-dom` | 18.3.1 | App framework |
| `vite` | 5.4 | Dev / build |
| `typescript` | 5.9 | Types |
| `tailwindcss` | 3.4 | Utility CSS |
| `three` | 0.169 | WebGL / 3D |
| `@react-three/fiber` | 8.18 | React bindings for three |
| `@react-three/drei` | 9.122 | three helpers (GLTF, Bounds, ContactShadows, etc.) |
| `gsap` | 3.15 | Animation (ScrollTrigger available in GSAP core) |
| `lucide-react` | 0.462 | Single consistent icon family |

### Newly installed (today)

| Library | Version | Why | Bundle add |
|---|---|---|---|
| `lenis` | 1.3 | Smooth scroll, respects `prefers-reduced-motion`. Wired via `src/lib/useSmoothScroll.ts`. | ~15 KB |
| `lottie-react` | 2.4 | Lightweight animated vector illustrations — reserved for future hero moments. Not yet rendered. | ~50 KB lazy |
| `svg-pan-zoom` | 3.6 | Classic SVG pan/zoom; available as a drop-in upgrade for the floor plan's custom pan logic if we want inertia. | ~25 KB |
| `@gsap/react` | 2.1 | Ergonomic `useGSAP` hook — reserved for scroll-driven chapter transitions in Phase 3. | ~2 KB |

### Deliberately NOT installed (would duplicate existing or exceed scope)

- **Motion / framer-motion** — overlaps GSAP, adds ~60 KB for no new capability we need.
- **Tabler Icons** — Lucide already covers every glyph used.
- **shadcn/ui components** — the hand-written editorial components already satisfy the spec; pulling shadcn would conflict with the typography scale.
- **DRACO / KTX2 loaders as separate packages** — they ship inside `three/examples`, no extra install needed when a real GLB arrives.

---

## 4 · Infrastructure prepared for future assets

### Three.js modular asset loading

`src/r3f/HeroSlot.tsx` already implements the modular loader:

- Probes `public/models/<name>.glb` by reading the first four bytes and matching the glTF magic. HEAD / status checks alone would false-positive because Vite's SPA fallback returns `index.html` for unknown paths.
- Only mounts a Three.js `<Canvas>` when a real GLB is present.
- Otherwise reserves the layout footprint silently (no dashed border, no placeholder text, no raster substitute).
- On Canvas: `PresentationControls` (cursor lean), `Bounds fit clip observe`, `ContactShadows`, three directional lights plus a hemisphere fill, transparent background, DPR 1–1.75.

Drop a GLB named exactly as referenced in each chapter into `public/models/` and the slot lights up on next build. Expected filenames:

- `models/badge.glb` — Chapter 01
- `models/notebook.glb` — Chapter 02 (planned: compass model)
- `models/environment.glb` — Chapter 03
- `models/safety.glb` — Chapter 04
- `models/laptop.glb` — Chapter 05
- `models/certificate.glb` — Chapter 06

### Interactive floor plan

`src/data/floorPlan.ts` and `src/components/chapters/FloorPlan.tsx`:

- Hotspot coordinates, labels, descriptions and routes in a single data file.
- Custom pan/zoom/reset/fullscreen controls; keyboard accessible (`role=button`, `tabIndex`, Enter/Space).
- Side panel on desktop → bottom sheet on mobile via media-query keyframe.
- SAAK brand palette only (navy + green), no third colour.
- `svg-pan-zoom` dependency now available as a drop-in upgrade for inertia / multi-touch if you want it.

---

## 5 · Performance posture

| Measure | State |
|---|---|
| Lazy loading | hero images use `loading="lazy"`, GLBs only load when the slot resolves to a real file |
| Image optimisation | Floor plan served as WebP (65 KB from a 275 KB source) |
| Bundle split | Vite `manualChunks`: react / three / gsap each in its own file |
| Font optimisation | Google Fonts preconnect + `display=swap` on IBM Plex Sans + Arabic + Mono |
| Reduced motion | Lenis bypassed when `prefers-reduced-motion: reduce`; CSS honours it globally |
| Memory cleanup | Lenis destroyed on unmount; IntersectionObservers in `ActiveChapterContext` disconnected on unmount |
| WebGL | Only mounted when a GLB exists; otherwise zero WebGL cost |
| Deploy | Both `main` (production) and `interactive-redesign` (preview) go through GitHub Pages; no third-party host |

Current production build (preview branch): **46 KB gzipped app code**; the 1.1 MB `three` chunk is downloaded only on the chapters that mount a 3D slot.

---

## 6 · Visual testing

Playwright is used from the Linux VM today to capture the review screenshots. For the full matrix the spec calls for, a `tests/visual.spec.ts` can be added that iterates over the listed viewports (1920×1080, 1440×900, 1366×768, 1024×768, 768×1024, 430×932, 390×844, 375×812) and both languages. **Not run automatically yet** — add it as a GitHub Actions job when you want the cross-viewport screenshots on every push. Form submission is explicitly skipped in test runs so no fake acknowledgement records land in the Google Sheet.

---

## 7 · Free asset resources catalogued (no new assets downloaded today)

Linked for future use; each is CC0, MIT or equivalent:

- Poly Haven → HDRIs + PBR textures (CC0)
- ambientCG → PBR materials (CC0)
- Sketchfab → GLB models (per-item license — verify each)
- BlenderKit → objects + materials (per-item license)
- Kenney → 3D + UI assets (CC0)
- LottieFiles → vector animations (per-item license — commercial-safe filter available)
- Lucide → icons (MIT) — already in use
- Tabler → icons (MIT) — NOT installed to keep a single icon family

---

## 8 · Security posture — nothing exposed

- No API keys, credentials or `.env` content added to the repo.
- The Google Apps Script form endpoint is a PUBLIC web URL and was already in production; it was NOT regenerated or shared.
- The architectural floor plan is hosted on the repo's own GitHub Pages site — it is NOT uploaded to any external AI or design service.
- No new untrusted packages: Lenis, Lottie-React, svg-pan-zoom and @gsap/react are each on >1 k weekly downloads and MIT-licensed.
- Blender MCP is NOT exposed to the public internet; no local tunnel was opened.

---

## 9 · Files touched today

### Added

- `src/lib/useSmoothScroll.ts` — Lenis integration hook
- `docs/SETUP-REPORT.md` — this document

### Modified

- `package.json` + `package-lock.json` — added four libs listed in §3
- `src/App.tsx` — mounts `useSmoothScroll` on the root page

### Not touched

- Any production file on `main`
- Any approved content, form endpoint, or deployment configuration

---

## 10 · What's left for the next phase (your call)

1. **Blender GLBs** — produced when you can run Claude Code locally on your Windows box with Blender MCP connected. Each file drops into `public/models/` and the chapter lights up — no code change.
2. **Scroll-driven chapter transitions** — GSAP ScrollTrigger + `@gsap/react` are installed; a dedicated `ScrollScene` component can pin-and-reveal each chapter over its hero.
3. **Visual-test suite** — Playwright script covering the eight viewports plus both languages, as an on-push GitHub Actions job.
4. **Lottie micro-illustrations** — commercial-safe clips from LottieFiles for subtle hero moments (badge ribbon, certificate seal). Zero priority until requested.
5. **Content-review sign-off** — `docs/CONTENT-REVIEW.md` lists every item still pending departmental approval.

All five are **optional refinements** — the site is production-usable as it stands (pending main merge).
