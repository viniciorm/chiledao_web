# ChileDAO landing — Design QA

**Source visual truth**
- `/workspace/scratch/678e85817782/generated_images/exec-e55b8573-05b9-4403-9fed-78b0c3db793b.png`

**Browser-rendered implementation evidence**
- `/tmp/chiledao-motion-hero.jpg` — first viewport after motion implementation
- `/tmp/chiledao-motion-rapa-nui.jpg` — Rapa Nui sticky cinematic chapter
- `/tmp/chiledao-motion-patagonia.jpg` — Patagonia motion-state capture
- `/tmp/chiledao-qa-participation.jpg` — participation conversion section

**Viewport and state**
- Cloud browser: 1363 × 936 CSS pixels.
- Desktop, dark cinematic theme, initial hero and scroll-progress journey states.
- Reference and browser-rendered implementation were opened together in the same comparison pass.

## Findings

- No remaining P0, P1, or P2 findings.
- The implementation intentionally uses the supplied stacked ChileDAO logo and the approved factual copy. The selected visual preview contained an invented horizontal logo and an inaccurate cooperative claim, so those two details were not copied.
- The implementation preserves the source composition: full-bleed high-desert night image, left editorial text block, restrained red accents, three route nodes, oversized chapter number, bottom rule, and sparse uppercase navigation.
- The cinematic motion layer preserves legibility and hierarchy: backgrounds move on a slower scroll-linked plane, chapter copy drifts by a smaller amount, and water is isolated to low-opacity image overlays in the Rapa Nui, Patagonia, and Antártica scenes.

## Required fidelity surfaces

- **Fonts and typography:** Geist/Helvetica-style grotesk matches the source character closely. Display weight, tight tracking, three-line headline wrap, small uppercase eyebrow, compact navigation, and body leading were checked in the browser. No clipping or truncation was observed.
- **Spacing and layout rhythm:** Header, hero content block, primary/secondary action spacing, bottom metadata line, journey chapter grid, and participation layout follow the source's disciplined editorial geometry. Sticky stages remain a full viewport while their wrappers provide the additional scroll distance needed for the cinematic transition.
- **Colors and visual tokens:** ChileDAO navy `#010127`, red `#F31E32`, warm off-white, restrained opacities, and fine border rules map consistently across the page. Contrast remained legible in the inspected hero, journey, and participation states.
- **Image quality and asset fidelity:** The supplied logo files are used without recoloring or recreation. All seven generated landscape assets loaded successfully at their intended native dimensions (hero 1800 × 1100; journey scenes 1600 × 1000). Water movement reuses the real landscape image with a masked, low-opacity treatment; no placeholders, CSS illustrations, handcrafted SVGs, or substituted emoji are present.
- **Copy and content:** Hero copy, conceptual Chile journey (including Rapa Nui and Antártica), activity lines, supported trajectory, cooperative status, participation options, and FAQ align with the approved narrative. The journey is explicitly described as conceptual.

## Full-view comparison evidence

- Source and implementation first viewports were compared together. Visual hierarchy, subject placement, dark-to-light balance, route motif, red nodes, typographic scale, CTA treatment, and lower metadata rule are materially aligned.
- The browser viewport is slightly taller than the conceptual 16:10 source, but the composition remains stable and keeps all primary hero content above the fold.
- The Rapa Nui journey capture confirms that the editorial two-column chapter composition remains stable while the landscape occupies the full frame.

## Focused region evidence

- A separate close crop was not needed because the header, hero typography, CTAs, route nodes, and supplied logo were clearly legible in the full-view comparison.
- The journey and participation sections were inspected in dedicated browser captures to verify image crop, text contrast, grid alignment, and conversion controls. Motion did not introduce visible seams or obscure chapter copy.

## Interaction and browser checks

- Primary anchor navigation: tested; smooth scroll reached `#recorrido` and `#participa`.
- Participation role tabs: tested; selecting “Quiero apoyar” updated `aria-selected` and the panel content.
- FAQ accordion: tested; “¿Qué es ChileDAO?” opened correctly.
- Scroll-linked hero motion: tested at `scrollY 0` and `scrollY 760`; the background changed from `translate3d(2.75vw, 3.5vh, 0) scale(1.06)` to `translate3d(-2.75vw, -3.5vh, 0) scale(1.17)`, while copy moved only `-27px` vertically.
- Sticky journey motion: tested in Rapa Nui and Patagonia. Stages computed as `position: sticky`; alternating mountain parallax transforms updated with scroll.
- Water motion: computed animation `waterFlow` was active on Rapa Nui and Patagonia with 5.5s duration and restrained opacity below 0.20. Antártica uses the same accessible motion system with its own ice/water mask.
- Reduced motion: stylesheet provides a `prefers-reduced-motion: reduce` branch that removes transforms, disables sticky overflow distance, and hides water overlays.
- Images: all loaded with non-zero natural dimensions.
- Console: no site-origin errors or warnings. Browser-extension metadata noise was excluded from the site check.
- Production build: passed, including Sites artifact validation.

## Comparison history

1. **Earlier P2 — hero eyebrow was abbreviated.**
   - Earlier evidence: first browser capture showed “Comunidad tecnológica · Chile”.
   - Fix: replaced it with the approved factual line “Comunidad tecnológica en proceso de conformación cooperativa”.
   - Post-fix evidence: `/tmp/chiledao-qa-hero-final.jpg` shows the full approved wording without clipping.

2. **Motion iteration — no P0/P1/P2 visual regressions found.**
   - Requested change: make the page feel cinematic through moving mountains, flowing water, and scroll-driven territorial chapters.
   - Implementation: added sticky full-screen scenes, alternating background parallax, subtle copy drift, scroll-linked scaling, low-opacity animated water layers, reveal transitions, and a reduced-motion fallback.
   - Post-change evidence: `/tmp/chiledao-motion-hero.jpg`, `/tmp/chiledao-motion-rapa-nui.jpg`, measured transform changes, active water animation styles, and a clean site-origin console.

## Follow-up polish

- P3: If future art direction provides layered source files or dedicated loop footage, the current single-image parallax can be upgraded to true foreground/midground depth without changing the page structure.

final result: passed
