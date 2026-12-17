# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: families and couples living in **Vasto** and **San Salvo** (Abruzzo, IT), roughly 30–65, who care about food quality and their local territory. Many are not especially tech-savvy and browse **mostly from a smartphone**, so maximum readability and a mobile-first experience are a hard requirement, not a preference.

Secondary: a small base of **~10 customers from an earlier pilot** (~a year ago) that the founder intends to re-engage with the relaunch.

## Product Purpose

KM Zero sells a **weekly box ("cassetta") of fresh, in-season fruit and vegetables** from local producers, harvested within 24 hours and delivered to the customer's home. The product exists to make eating seasonal, genuinely local produce effortless and trustworthy for households in a specific area.

Success is defined as **growing recurring subscriptions**: the whole experience is meant to lead to one outcome — "choose a box and subscribe."

## Positioning

What a neighboring product could not truthfully copy:

- **Hyper-local and named**: service is tied to two specific towns (Vasto, San Salvo), and every product is shown with its producer, town, and **real distance travelled** — not a generic "local" or "bio" claim.
- **24-hour freshness**: producers harvest against the week's orders, in the 24 hours before delivery, straight from field to home with no warehouse or intermediate steps.
- **Reversible subscription**: skip a delivery, change day/format/frequency, or cancel at any time, with no lock-in or penalty.
- **Voice of the territory, not a startup**: trust is built on real producers (faces, names, provenance), not on scale or slick branding.

## Operating Context

- **Order cutoff:** Sunday 18:00 for the next delivery.
- **Delivery:** once a week, Monday from 17:00.
- **Frequencies:** weekly, fortnightly (every 2 weeks), or single one-off order.
- **Recurring discount:** applied from the second delivery onward (currently 10% weekly / 5% fortnightly; single order has none). First delivery is always full price.
- **Delivery fee:** a standard fee (currently €1.99), free above an order threshold (currently €30).
- **Payment:** card, PayPal, or cash on delivery.
- **Box composition:** varies week to week with the harvest; on variation the customer always receives an item of equivalent value. The customer may list **up to two products they prefer not to receive**.
- **Coverage check:** by comune (Vasto / San Salvo); note that a single CAP can span several comuni, so comune — not postcode — is the source of truth.
- **Usage scene:** a non-expert shopper deciding on a phone, who must understand *why subscribe* within the first screens.

## Capabilities and Constraints

**Current surfaces (incumbent site):** box catalog and box detail, producers index and producer detail, "how it works", about, FAQ, contacts, cart, checkout, personal area, and legal pages (privacy, cookie, terms).

**Subscription logic** (box formats, frequencies, discount-from-second-delivery, next-delivery date, coverage check) is already implemented in `src/data/km-zero.ts` as the single source of truth.

**Three box formats:** Piccola (1–2 people), Classica (2–3 people, currently flagged "La più scelta"), Famiglia (3–5 people).

**Extras catalog** (oil, honey, cheese, conserves, flours/legumes, bread, wine) exists in code but is **disabled** behind a single flag (`EXTRA_DISPONIBILI = false`); treat it as a planned future expansion, not a current capability.

**Business-model shift (durable):** the founder previously grew and delivered their **own garden produce** in the pilot; the relaunch moves to **curating/aggregating multiple local producers**. Future copy and design must reflect the curation model, not a single-grower model.

**Technical constraints:**
- Stack is already established — TanStack Start + React 19 + Vite + Tailwind CSS v4 + shadcn/ui-style components.
- The project is **connected to Lovable**: commits pushed to the connected branch sync back into the Lovable editor and must keep the branch in a working state; **do not rewrite published git history** (no force-push, rebase/amend/squash of pushed commits).
- **Mobile-first is mandatory.**

**Explicitly undecided / not yet real** (future work must not treat as settled): the actual producers, prices, box contents, distances, promo codes, delivery dates, and all contact/legal details.

## Brand Commitments

- **Name "KM Zero" is fixed** and must not change.
- **Voice:** warm, concrete, genuine, local — the voice of the territory, not of a startup.
- **Trust is the core brand promise:** real producers, real faces and names, real provenance and distance.
- **Binding visual constraint (given, not chosen here):** the current **Fraunces** typeface must be replaced; the visual replacement is decided later in design work, not in this record.
- **Anti-references the user made binding** — the design must avoid: the generic "made-with-AI" look; the farm-to-table cliché (cream background + elegant serif); and the corporate style of large national box-delivery services.

## Evidence on Hand

**Real:**
- A genuine **pilot run ~a year ago** by the founder, delivering their own garden produce to **~10 customers** — a real (if small) track record and an existing customer base to re-engage.
- Working incumbent codebase and subscription logic.

**Placeholder — must NOT be presented as real or verified:**
- All producers (Orto del Trigno, Frutteto Marina, Campo Alto, Cynara), producer stories, people names, towns, and distances.
- All prices, box contents, promo codes, delivery fee/threshold values.
- All imagery (producers, boxes, territory) — current assets are placeholders/AI-generated.
- The data file itself labels every company name, producer, price, and distance as an example to be replaced with real, verified information before launch.

**Deliberately absent (do not fabricate):**
- No real customer testimonials yet — the reviews array is intentionally empty and the homepage reviews section only appears when real reviews exist.
- No verified metrics beyond a producer count.
- No organic/bio or other certifications are claimed generically; a certification is shown only where verified per producer.

Future work must source real producers, prices, photography, contact and legal details before launch, and must keep placeholders clearly placeholder until then.

## Product Principles

1. **Transparency over labels.** Show the real producer, town, and distance for each product; never make generic "organic/bio" claims — only verified, per-producer facts.
2. **Flexibility is the pitch.** Subscribing must feel reversible at a glance — skip, change, or cancel in one tap, no lock-in — because that is the main objection to overcome.
3. **One clear path to subscribe.** Everything funnels to "choose a box and subscribe," with the *why* (savings + flexibility + freshness) stated up front.
4. **Mobile-first, maximum readability.** The primary visitor is on a phone and not tech-savvy; clarity and legibility outrank cleverness.
5. **Never fabricate proof.** No invented reviews, producers, metrics, or certifications; placeholder content stays visibly placeholder until it is real and verified.

## Accessibility & Inclusion

The primary audience is often **not tech-savvy and browses mostly on smartphones**. This establishes a product-specific requirement: large, readable type; strong contrast; generous tap targets; short, plain-language flows; and a layout that works first on small screens. Decisions should be legible and reassuring to a cautious, non-expert shopper.
