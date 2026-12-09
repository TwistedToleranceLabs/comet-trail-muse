# Comet Trail Cycles — design concept (muse-v3) notes

Independent concept build in `muse-v3/`, from BRIEF.md and DESIGN-STANDARDS-V2.md only.
No other designer's folder was opened, and no photo/logo from comettrailcycles.com is used.

## Design concept

A *place* first, persuade second. The hero is a real Silver Comet Trail photograph
(John Phelan, Dallas GA) filling the first screen with one headline — the shop's own
tagline, "Bikes Make Smiles." — one supporting line, and one dominant action
(Complete the waiver). Address, phone, full hours, Get directions and an
"open now · based on regular hours" status sit immediately below the hero, so visit
info lands in the first two screens. Rentals follow as two editorial rows (Path Bike,
then Road Bike) with brief-exact prices; then a dark trail section with real Silver
Comet photos (Mableton rock cut, Smyrna trailhead sign, Nathan Dean Park) and honest
captions; then About (tagline, ~20 years, Jeph Burgoon and Tim Walters with no invented
roles, services listed plainly as "Bikes · Repairs · Rentals · Gear · Fuel", brands as
plain text pills) and a closing waiver CTA.

Swap test: the page only makes sense for this trailhead — Floyd Road Trailhead copy,
Mableton/Smyrna/Nathan Dean Park photos, and the trail-map line from "our shop" to the
Alabama line (no mile markers or town distances stated in copy).

Design system: Fraunces (display) + Public Sans (body) from Google Fonts; pine/ember/
sun tokens in `styles.css` (`:root`); 1.25-ish type scale, tight display leading,
18px-equivalent body copy with a ~65ch measure. Every heading has explicit bottom
margin before its paragraph; section padding is one clamp token throughout.

## Motion graphics (two moments, purposeful)

1. **Hero comet line** — a gold trail line draws itself across the bottom of the hero
   once on load, with a comet dot riding it to the end (GSAP, power2.out).
2. **Trail-map ride** — in the trail section, a comet dot travels the winding trail
   line as you scroll (ScrollTrigger scrub), from Floyd Road Trailhead to the Alabama
   line / Chief Ladiga Trail.

Plus small hover feedback only (button press, rental photo zoom). No marquees, cursor
trails, or fade-up-everything. `prefers-reduced-motion`: CSS transitions off and JS
skips both animations, leaving calm static lines (verified with
`--force-prefers-reduced-motion`). If GSAP fails to load, both lines simply render
fully drawn. No illustrated bicycle is used anywhere (no anatomy risk); the wordmark
mark is an original wheel-and-streak SVG.

## Libraries

- GSAP 3.12.5 + ScrollTrigger from cdnjs (pinned): `gsap.min.js`, `ScrollTrigger.min.js`
- Google Fonts: Fraunces 600/700, Public Sans 400/600/700
- No analytics, trackers, cookies, or forms. CTAs are only: waiver (Google Form link),
  `tel:` call, and Google Maps directions to the brief address.

## Safeguards (per brief)

- Preview banner at top linking to https://comettrailcycles.com, repeated in the footer.
- `<meta name="robots" content="noindex, nofollow">`.
- All facts/prices/hours/links taken exactly from BRIEF.md. Services with no facts
  (Gear, Fuel, Repairs) are listed plainly with no invented descriptions, prices,
  policies, testimonials, or stats. Multi-day rental wording follows the brief.

## Photos

Six photos, each opened and visually verified before use, each ≤ 250 KB
(total images ≈ 1.2 MB; whole local page ≈ 1.3 MB). Four are real Silver Comet Trail
photos from Wikimedia Commons with licenses verified via the Commons API
(`imageinfo`/`extmetadata`): John Phelan CC BY 4.0 ×3, Thomson200 CC0 ×1.
Two are Pexels (Pexels License): the Path Bike photo is a crop of RDNE Stock project's
family-ride photo showing the left rider on a pink cruiser with a front basket on a
paved path; the Road Bike photo (Markus Spiske) clearly shows a helmeted rider on a
drop-bar road bike. Candidate photos that mismatched (folding bike, mountain bike on
dirt, European city lanes, race shots) were rejected after viewing. Full source URLs,
authors and licenses: `CREDITS.md`; footer carries the one-line credit.

## Verification performed (headless Chrome screenshots, looked at each)

Used `--headless=new --timeout=9000` tall-window captures, cropped into tiles and
inspected visually at 1440, 1024, 768, and 390 widths.

Fixed during verification:
- Trail-section photos initially rendered portrait-cropped (grid stretch defeated
  `aspect-ratio` in Chrome); fixed with `align-items: start` + explicit `height: auto`.
  The trailhead-sign photo now shows the sign, matching its caption.
- Tightened the trail-map SVG viewBox/margins so the section has no empty band.
- Lightened the hero eyebrow gold for contrast on the photo.
- Mobile Path Bike crop cut off the rider's head at ≤768px; fixed with
  `object-position` so face, swept bars and basket stay in frame.
- Reduced hero `h1` minimum clamp size and added `overflow-x: clip` as a guard.

Checked and passing:
- 1440/1024: hero, visit band with working open-now status (America/New_York, labeled
  "based on regular hours"), both rental rows with correct prices, trail section,
  about, final CTA, footer credits.
- 768: hamburger button appears; stacked layout; full-width thumb CTAs.
- 390: Chrome's minimum window width is 500px, so a true 390px CSS layout was verified
  by loading the page in a 390px-wide iframe inside a 500px window — header toggle,
  wrapped hero type, hours table, rental rows, trail photos, brands and footer all fit
  with no horizontal overflow.
- Mobile menu: exercised through the real button (same-origin test harness over local
  HTTP): menu opens, `aria-expanded` flips to true, all links reachable; Escape/link
  click closes (code path reviewed; open state screenshot-verified).
- Reduced motion: `--force-prefers-reduced-motion` render shows static comet lines,
  no transitions.
- HTTP serving: all assets returned 200 from a local static server using relative paths.
- Weights: every image ≤ 250 KB; total page (HTML+CSS+JS+images, excl. fonts/CDN) < 2 MB;
  below-fold images use `loading="lazy"` with width/height attributes.

## Not verified / known limits

- Actual scroll animation smoothness (60fps) and the trail-map scrub feel were checked
  only in static screenshots at rest/end states, not in a live scrolling session.
- Keyboard-only walkthrough beyond focus-visible styling and the menu button's
  aria states was not exercised end-to-end with a screen reader.
- The waiver/Google Maps/Facebook/Instagram links were not clicked through to live
  destinations (kept offline-safe); URLs are copied exactly from BRIEF.md.
- iOS Safari rendering was not tested (Chrome headless only); CSS uses widely supported
  features (`overflow-x: clip` degrades gracefully where unsupported).
