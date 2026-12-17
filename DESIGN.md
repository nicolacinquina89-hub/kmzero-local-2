---
name: KM Zero
description: Il banco del mercato settimanale di Vasto e San Salvo, consegnato a casa.
colors:
  mkt-red: "#d23b2e"
  mkt-red-deep: "#a5281f"
  mkt-green: "#2f6b3a"
  mkt-green-deep: "#1e4a28"
  mkt-wood: "#8a5a33"
  mkt-wood-deep: "#603c20"
  mkt-wood-light: "#bd9161"
  mkt-sun: "#f2b01e"
  mkt-sun-deep: "#d6930a"
  mkt-paper: "#f1e7cd"
  mkt-paper-light: "#fbf6e7"
  mkt-ink: "#231a12"
  background: "#f1e7cd"
  surface: "#f7f0dd"
  card: "#fbf6e7"
  foreground: "#231a12"
  primary: "#2f6b3a"
  primary-foreground: "#fbf6e7"
  accent: "#c5342b"
  muted-foreground: "#6b5536"
  border: "#d8c69d"
  ring: "#2f6b3a"
typography:
  display:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.3rem"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.1
  body:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.06em"
  hand:
    fontFamily: "Caveat, ui-serif, cursive"
    fontSize: "1.7rem"
    fontWeight: 700
    lineHeight: 0.85
rounded:
  sm: "0.4rem"
  md: "0.6rem"
  lg: "0.8rem"
  xl: "1rem"
  pill: "999px"
  price: "4px"
  plate: "6px"
spacing:
  section-y: "4rem"
  section-y-lg: "6rem"
  container-pad: "1.25rem"
  container-max: "80rem"
  card-pad: "1rem"
components:
  button-primary:
    backgroundColor: "{colors.mkt-sun}"
    textColor: "{colors.mkt-ink}"
    rounded: "{rounded.pill}"
    padding: "0.95rem 1.6rem"
  button-primary-hover:
    backgroundColor: "#ffc02f"
    textColor: "{colors.mkt-ink}"
  button-secondary:
    backgroundColor: "{colors.mkt-green}"
    textColor: "{colors.mkt-paper-light}"
    rounded: "{rounded.pill}"
    padding: "0.95rem 1.6rem"
  button-secondary-hover:
    backgroundColor: "#357b43"
    textColor: "{colors.mkt-paper-light}"
  button-outline:
    backgroundColor: "{colors.mkt-paper-light}"
    textColor: "{colors.mkt-green-deep}"
    rounded: "{rounded.pill}"
    padding: "0.95rem 1.6rem"
  crate:
    backgroundColor: "{colors.mkt-wood}"
    textColor: "{colors.mkt-paper-light}"
    rounded: "{rounded.lg}"
    padding: "1rem"
  price-sign:
    backgroundColor: "{colors.mkt-sun}"
    textColor: "{colors.mkt-ink}"
    rounded: "{rounded.price}"
    padding: "0.35rem 0.9rem 0.3rem"
  paper-tag:
    backgroundColor: "{colors.mkt-paper-light}"
    textColor: "{colors.mkt-ink}"
    rounded: "0.44rem"
    padding: "0.35rem 0.7rem"
---

# Design System: KM Zero

## Overview

**Creative North Star: "Il Banco del Mercato" (The Market Stall)**

KM Zero is the weekly produce stall of Vasto and San Salvo rebuilt as a webpage — a *banco*, not a farm-to-table brochure. The whole system is assembled from three physical market props you could photograph at an open-air market: a red-and-white scalloped awning (*tenda*) that caps the hero and major breaks, wooden crates (*cassette*) that physically hold the box formats and photography, and hand-painted sign-yellow price tags lettered in a marker script. These props carry the identity; the warm market paper behind them is only the reading substrate, never the brand. The design is deliberately recognisable with every word of copy removed: red scalloped awning + wood crates + yellow price signs could only be this product.

The tone is warm, tactile, and confidently un-corporate. Fields of saturated colour — red awning, green trust bands, wood crates — do the work, separated by calm paper. It is the opposite of the three references PRODUCT.md makes binding: it refuses the generic made-with-AI look, it refuses the farm-to-table cliché of cream ground plus elegant serif (this world replaced exactly that incumbent look), and it refuses the slick corporate style of national box-delivery brands. Legibility outranks cleverness throughout, because the primary visitor is a cautious, non-expert shopper on a phone.

**Key Characteristics:**
- Red scalloped awning + wooden crates + hand-lettered yellow price signs as the irreducible signature.
- Saturated colour fields (red / green / wood) carried on warm market paper — paper is substrate, never identity.
- Three-voice type: grotesque display, grotesque body, Caveat marker script for every price and flourish.
- Role-locked colour: green = trust, yellow = price/action, red = awning/identity, wood = containers.
- Tactile depth — crates lift on hover, signs sit at a hand-pinned tilt — with one authored hero entrance.

## Colors

A saturated market palette of four working hues (red, green, sun-yellow, wood) read against two warm papers and a near-black ink. Colour is assigned by role, not decoration.

### Primary
- **Market Green** (#2f6b3a): The brand and trust colour. Anchors full-bleed proof bands and the "Come funziona" section, the primary-foreground icon accents (Sprout, Users, Weight), the focus ring, the secondary CTA button, and `theme-color`. Its deep shade **Green Deep** (#1e4a28) is the button border and emphasis text on paper.

### Secondary
- **Sun Yellow** (#f2b01e): The price-and-action colour. Fills every price sign, the "offerta" burst, the primary CTA button, and the step numerals on green fields. Its deep shade **Sun Deep** (#d6930a) is the sign border. Buttons brighten to **#ffc02f** on hover.

### Tertiary
- **Awning Red** (#d23b2e): The identity colour of the scalloped tenda, the painted heading underline (`mkt-brush`), the hand-script hero line, and the flow arrows. Deep shade **Red Deep** (#a5281f) is reserved for stripe/shadow depth.
- **Crate Wood** (#8a5a33) with **Wood Deep** (#603c20) and **Wood Light** (#bd9161): The container material — the gradient and 3px frame of every crate, plate borders, paper-tag strokes, and the themed scrollbar thumb.

### Neutral
- **Market Paper** (#f1e7cd): The page background — the reading substrate between saturated fields.
- **Paper Light** (#fbf6e7): Cards, stencil plates, paper tags, and the inner produce panels pinned inside crates; also the light text on green and wood fields.
- **Surface** (#f7f0dd): Sidebar / secondary surface tint.
- **Market Ink** (#231a12): All body and heading text on paper; also the dark-script text on yellow signs.
- **Border Sand** (#d8c69d): Hairline borders, inputs, and dividers on paper.

### Named Rules
**The Paper-Is-Substrate Rule.** Warm paper is only the ground you read on. It never carries the brand — identity lives in the red awning, the wood crates, and the yellow signs. If a screen reads as "cream background with elegant type," the world has failed.

**The Role-Lock Rule.** Each hue owns one job: green = trust/role, sun-yellow = price and primary action, red = awning/identity flourish, wood = containers. Never paint a price green or a CTA red.

## Typography

**Display Font:** Bricolage Grotesque (with ui-sans-serif, system-ui fallback) — weights 600/700/800.
**Body Font:** Hanken Grotesk (with ui-sans-serif, system-ui fallback) — weights 400/500/600/700.
**Script Font:** Caveat (with ui-serif, cursive fallback) — weights 600/700.

**Character:** A sturdy market-sign pairing. Bricolage Grotesque gives headings a hand-cut, slightly condensed grotesque weight (set tight at -0.02em, line-height 1.04); Hanken Grotesk keeps body copy plain and highly legible for a phone-first, non-expert reader; Caveat is the painter's marker that letters every price and flourish, the single most market-specific type move.

### Hierarchy
- **Display** (700, clamp ~2rem→3.3rem, line-height 1.04): Hero H1 only. Mixes in a Caveat line at 1.2em in Awning Red for the hand-painted middle phrase.
- **Headline** (700, 1.875rem→2.25rem, line-height 1.04): Section H2s. Often carries a `mkt-brush` red underline on a key word.
- **Title** (700, 1.25rem): Card and step H3s.
- **Body** (400, 1.0625–1.125rem, line-height ~1.6): Paragraph copy, usually at 75–80% ink opacity for calm; constrained to `max-w-xl`/`max-w-2xl` measures.
- **Label** (700, 0.75rem, letter-spacing 0.06em, uppercase): Stencil name-plates on crates, the "Questa settimana" micro-heading, and footer column headers.
- **Script** (700, Caveat, 1.1–2.5em contextual): Prices, "offerta", step numerals, "+ altri N", and figure captions on crates.

### Named Rules
**The Marker-For-Money Rule.** Caveat is the hand of the market painter: use it for prices, offers, tallies, and short painted flourishes — never for body copy or UI labels. Every price on the site is Caveat on sun-yellow.

**The Tight-Display Rule.** Display and headline type is always set tight (-0.02em, line-height ~1.04) and heavy (700); this is the sign-painter weight, not an elegant serif.

## Layout

A single centred column governs the page: `container-km` is `max-width: 80rem` with `1.25rem` inline padding, margin-auto. Content alternates between contained sections on paper and full-bleed saturated bands (green proof strip, "Come funziona", image CTA) that break the rhythm and signal a change of voice.

Vertical rhythm is generous and phone-first: sections run `py-16` (4rem) on mobile, opening to `py-24` (6rem) at `md`. Hero and feature rows use two-column grids at `lg`/`md` (`1.05fr 1fr`) that collapse to a single stacked column on mobile, with the crate/figure reordered after the copy. Spacing steps follow Tailwind's scale; gaps cluster around 1.5rem (`gap-6`) for card grids and 2rem+ for section internals. Breakpoints are Tailwind defaults: sm 640px, md 768px, lg 1024px. Mobile-first is mandatory — every layout is authored at the narrow width first and progressively widened.

## Elevation & Depth

Hybrid, and warm. Depth is conveyed by a family of soft **brown-tinted** shadows (never neutral grey or black) plus physical props (crate frames, inset slats, pinned signs). Surfaces are not flat: crates read as real objects with inner highlights and bottom shade. Shadows are structural as well as ambient — they make the crate a container and lift it toward the reader on hover.

### Shadow Vocabulary
- **Soft** (`box-shadow: 0 2px 10px -3px rgba(45,28,12,0.14)`): Resting lift for signs, tags, and the awning band.
- **Card** (`box-shadow: 0 16px 34px -20px rgba(45,28,12,0.42)`): The default crate and primary/secondary button resting shadow.
- **Lift** (`box-shadow: 0 24px 48px -22px rgba(45,28,12,0.5)`): Crate-hover and button-hover elevation.

### Named Rules
**The Warm-Shadow Rule.** Every shadow is tinted with ink-brown `rgba(45,28,12,…)`. A cool grey or pure-black shadow is foreign to this world.

**The Lift-On-Touch Rule.** Crates and buttons rest with Card shadow and rise to Lift shadow with a `-6px`/`-2px` translate on hover (eased `cubic-bezier(0.16,1,0.3,1)`); it is the only interactive elevation change, and it is disabled under `prefers-reduced-motion`.

## Shapes

Softly rounded, never sharp, never fully pill except where a thing is genuinely pill-shaped. Base radius is `0.8rem` (`--radius`), expanded into a scale (`sm` ≈0.4rem through `4xl`). Crates use `radius + 2px` with a heavy 3px Wood-Deep frame and an absolutely-positioned top-slat pseudo-element; inner produce/photo panels nest at a smaller `0.6rem` radius with their own 2px frame, so containment reads literally. Buttons and the "offerta" burst are fully pill (`999px`). Price signs are near-square (`4px`) and tilted `-2deg` with a punched-hole pseudo-element; the "offerta" tag tilts `+4deg`. Headings can wear the `mkt-brush` underline: a skewed, clip-pathed red brushstroke. The recurring silhouette is "a framed wooden box holding a lighter paper panel."

## Components

### Buttons
- **Shape:** Fully pill (`999px`), `0.95rem 1.6rem` padding, 600 weight Hanken, 2px border, inline-flex with a `0.55rem` gap for trailing lucide arrows.
- **Primary (`mkt-btn-sun`, or a shadcn `Button` with the `border-2 border-mkt-sun-deep !bg-mkt-sun !text-mkt-ink hover:!bg-[#ffc02f]` override):** Sun-yellow fill, ink text, Sun-Deep border, Card shadow. The one action colour for the whole buy path — the hero "Scegli la tua cassetta", "Prenota questa raccolta", the listing "Scegli la X", and every funnel step ("Attiva", "Procedi al checkout", "Continua", "Conferma ordine").
- **Green (`mkt-btn-green`):** Green fill, paper-light text, Green-Deep border — reserved for genuinely secondary / alternative actions on paper, kept off the buy path so the sun-yellow action stays unmistakable. Selected-state controls (e.g. the cart frequency pills) also read green.
- **Outline (`mkt-btn-outline`):** Paper-light fill, Green-Deep text, green border — tertiary/ghost actions ("Conosci chi coltiva").
- **Hover / Active:** Sun brightens to #ffc02f, green to #357b43; both translate `-2px` to Lift shadow. Active presses `+1px`. Transitions eased `cubic-bezier(0.16,1,0.3,1)`.

### Cards / Containers (the Crate — signature component)
- **Corner Style:** `radius + 2px` (~0.9rem), 3px Wood-Deep frame.
- **Background:** Layered wood gradient (Wood-Light → Wood → Wood-Deep) with repeating-linear vertical plank striations; a top-slat pseudo-element.
- **Shadow Strategy:** Card at rest, Lift on hover with `-6px` translate (see Elevation).
- **Internal Padding:** `p-4 pt-6` (extra top room for the slat); photos and copy nest in a Paper-Light panel at `0.6rem` radius with its own 2px frame.
- **Furniture:** Stencil name-plate (`mkt-plate`, uppercase Bricolage on paper with double inset border) top-left; Caveat price sign top-right; optional "offerta" burst pinned at `-top-3`.

### Price Sign (signature component)
- **Style:** Caveat 700 ink on Sun-Yellow, Sun-Deep 2px border, `4px` radius, rotated `-2deg`, Soft shadow, with a punched-hole pseudo-element on the left edge (paper-filled, sun-deep ring). Every price uses it.

### Chips / Tags
- **Paper Tag (`mkt-tag`):** Paper-Light fill, 1.5px Wood border, `~7px` radius, Soft shadow, inline-flex with a lucide MapPin — carries producer name + town + real distance. Also used (flex-col) for testimonial cards and info notes.
- **Offerta burst (`mkt-offerta`):** Caveat on Sun, pill, tilted `+4deg` — the "most-chosen" flag.

### Navigation & page chrome (extended site-wide)
The market world now runs across the whole site, not just the homepage.
- **Header (`Header.tsx`):** sticky, paper-translucent bar over the green market-week announcement strip ("Consegniamo a… · Ordina entro domenica alle 18:00"), capped at its lower edge by a thin `mkt-awning` candy stripe (`h-1.5`) — the recurring awning signature on every page. The "Ordina ora" CTA (desktop + mobile sheet) is the Sun-Yellow price-action button; the mobile Sheet title is grotesque display.
- **Footer (`Footer.tsx`):** green ground capped by a scalloped `mkt-valance`; the tagline "Il buono di qui, a casa tua." is set in Caveat (`font-hand`, large) beside the logo.
- **Page header (`PageHeader.tsx`):** interior-page banner rebuilt as a compact awning cap — a thin `mkt-awning` stripe + hanging `mkt-valance` over a `secondary` paper band, then the grotesque H1 and a subtitle at 75% ink. The eyebrow/kicker above the heading was **removed** (banned); the heading carries its own weight. Used by cassette, produttori, come-funziona, chi-siamo, faq, contatti, area-personale, and the legal pages.

### Produce placeholder & broken-image convention
Real produce/producer photography is not yet available (the project's `*.asset.json` CDN images 404; only four local `.jpg` imports resolve). Rather than show broken images, every photo slot falls back to an on-world treatment:
- **`CassettaCardCompact`** (the cassette listing/related card) and the **product-detail hero** are built entirely from the crate vocabulary — wood crate + stencil plate + Caveat price sign + a Paper-Light panel listing *this week's* contents + the "dalla 2ª consegna" saving — with no photo at all.
- **`CassettaMiniatura`** is the shared small line-item placeholder (wood tile, 2px Wood-Deep frame, centred `Salad` lucide icon in paper) used in the cart, checkout summary, and area-personale orders.
- **Producer cards/hero** render the real photo only when it is a resolvable local import; a CDN asset (`immagine.startsWith("/__l5e")`) falls back to a crate front with the farm's name on a stencil plate. Swap these fallbacks for real imagery when it exists — do not present placeholder produce as real.

### Signature props
- **Awning (`mkt-awning` + `mkt-valance`):** 90° repeating red / paper-light stripes with an inset bottom shadow, capping into a scalloped valance (stacked radial-gradient scallops with a drop-shadow). Caps the hero and the final CTA.
- **Brush underline (`mkt-brush`):** Skewed, clip-pathed Awning-Red stroke under a key heading word.

## Do's and Don'ts

### Do:
- **Do** build every surface from the three props — awning, wood crate, yellow sign — so it is recognisable with the copy removed.
- **Do** letter every price, offer, and tally in Caveat on sun-yellow (the Marker-For-Money Rule).
- **Do** keep colour role-locked: green = trust, yellow = price/action, red = awning/identity, wood = containers.
- **Do** tint every shadow ink-brown `rgba(45,28,12,…)` and rest crates/buttons on Card shadow, lifting to Lift on hover.
- **Do** author mobile-first with large, high-contrast type and generous tap targets; paper is the calm substrate between saturated fields.
- **Do** keep the one authored hero entrance (awning drop, staggered rises on `cubic-bezier(0.16,1,0.3,1)`) and honour `prefers-reduced-motion`.

### Don't:
- **Don't** let paper become the identity — no "cream ground + elegant serif" farm-to-table look (this world was built to replace exactly that).
- **Don't** set display or body type in a serif; Fraunces and all serifs are retired here.
- **Don't** use Caveat for body copy, UI labels, or navigation — only for money and short painted flourishes.
- **Don't** introduce cool-grey, pure-black, or hard offset shadows; this world has no neobrutalist drop-shadows.
- **Don't** fabricate proof — producer names, prices, distances, and reviews are placeholder; the reviews section renders only when real reviews exist.
