# Comet Trail Cycles — Round 2 design concept (muse-v2)

## Concept

A place-first trailhead page: real Silver Comet Trail photography carries the hero and the visit section sits immediately below it, so a visitor can answer "where, when, how much" within the first two screens. One primary action dominates everywhere — complete the waiver online, then walk in. Deep pine green and trail-side amber, with Fraunces display type for warmth and Public Sans for plain, specific copy. No offset-shadow card theme, no marquee, no stats strip, no loader, no cursor effects.

## What changed from round 1 (per reviewer critique)

- Real photography (6 licensed photos, see CREDITS.md) replaces the illustrated hero and card art. The hero and visit photos are actual Silver Comet Trail photographs from Wikimedia Commons.
- The stick-figure rider and tandem-looking bike drawings are gone. The only illustrated bike is the small trail-map pictogram, drawn as a correct diamond frame (two equal wheels, top/down/seat tubes, chain and seat stays, fork, saddle, stem/drop bars, chainring and crank).
- Thick offset "neo-brutalist" shadows removed everywhere; replaced with hairline borders and one soft shadow on rental cards.
- Hero stats strip and marquee removed. Hours card empty area removed — visit info is now a full two-column section (photo + address + directions/call + complete 7-day hours table) directly under the hero, plus an address/hours bar anchored to the hero's bottom edge.
- Working mobile menu button (≤1024px) with animated icon, aria-expanded, Esc-to-close, closes on link click and on resize to desktop.
- Palette kept from round 1's night-to-day idea but grounded: daylight pine/amber instead of navy/coral night sky.

## Motion (purposeful, three items total)

1. Hero entrance: photo settles from a slight scale and copy fades/rises once (ease-out, ~0.9s). Signature hero moment.
2. Trail map ride: as the Plan Your Ride section scrolls through center screen, the gold trail line draws on and the bike pictogram rides it, rotating with the path tangent (ScrollTrigger scrub). This is the signature scroll moment kept from round 1.
3. Small hover feedback only: rental card lift + photo zoom (1.04), button press depth, nav link background.

`prefers-reduced-motion`: all animation disabled; the trail map renders fully drawn with the bike parked at the Floyd Road Trailhead marker; hero is static. If the GSAP CDN fails, the same calm static trail fallback applies.

## Libraries

- GSAP 3.12.5 (cdnjs) + ScrollTrigger 3.12.5 — pinned, used only for the trail-map scrub and hero entrance.
- Google Fonts: Fraunces (display) + Public Sans (body).
- No other dependencies. No analytics, trackers, cookies, or forms. All CTAs are tel:, Google Maps directions, or the waiver form link.

## Files

- `index.html` — single page (Hero → Visit & Hours → Rentals → Plan Your Ride → About → Waiver → Footer)
- `style.css`, `script.js`
- `images/` — 6 photos, each ≤ 250 KB (largest hero-trail.jpg at 248 KB); total page ≈ 1.42 MB including HTML/CSS/JS. Below-fold images are lazy-loaded with width/height set.
- `CREDITS.md` — per-photo source, author, license.

## Verification (looked, then fixed)

Rendered locally (python http.server) in the T3 preview browser and inspected screenshots section by section at 1440 (CSS width, 900px viewport height), 1024, 768, and 390. Fixed after looking:

- Path Bike photo crop: first two crops showed mostly a stone pillar / cut-off bikes. Re-cropped twice onto the cruisers and added object-position so the card's 4:3 frame keeps the bikes.
- Trail-map labels: "Smyrna area" was clipped at the left edge and the Chief Ladiga label ran off the right edge. Re-anchored/shortened both and enlarged label type for small screens.
- Confirmed: hero at all four widths (full-bleed photo, scrim, visit bar); visit section with today's row highlighted and "(today)" label; rentals at desktop/768/390 (single column at 390); trail map mid-ride with bike correctly aligned to path; about, waiver band, footer; mobile menu open/close and X animation at 1024; "Open today / Opens today at 10AM · based on regular hours" hero text computed from regular hours (honest label, never claims live status).

Fact/link re-check (scripted against BRIEF.md): name, both taglines, services list, address + Floyd Road Trailhead, tel: links (8), waiver URL (7 links), Google Maps directions URL, Facebook/Instagram URLs, Monday 10–5 and Tue–Sun 10–6 hours, all rental prices ($10/$40 Path; $40/+$10/$80 Road; multi-day call-ahead), walk-in wording, brands (Twin Six · Felt · Marin · Linus · Jamis, text only), Jeph Burgoon and Tim Walters, ~20 years, ~61 miles Smyrna→Alabama line→Chief Ladiga context, preview banner + link, robots noindex, no form elements. All present and correct.

## Known issues / honest limits

- Hero photo needed a slight blur at 1440px wide to stay under the 250 KB limit against dense foliage; it reads fine behind the scrim and text but is softer than the source at 100% zoom.
- The Path Bike lifestyle photo was taken at a French harbor; it is cropped to the two cruisers and neither caption nor alt text claims a location. A Georgia trailhead cruiser shot would be a better eventual swap.
- Trail-map text is small at 390px (the map is illustrative; the same facts are in the adjacent copy and the SVG has an aria-label).
- Screenshots were taken in a desktop browser preview at set viewport widths, not on a physical phone; touch targets were checked by size (≥44px) rather than by finger.
- Not deployed, per instructions. Round-1 folder untouched.
