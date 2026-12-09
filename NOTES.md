# Comet Trail Cycles — Design Concept Preview (Muse take)

Static concept redesign. Entry: `index.html`. No build step, no analytics, no tracking, no data-collecting forms.

## Design concept

"Ride from night into day." The hero opens under a deep-navy comet sky with a twinkling starfield, shooting comets, a rising sun, suburb rooftops and a pine tree line — then the page turns sunny: cream paper, coral, sunshine yellow and trail teal. A hand-drawn inline-SVG bike with spinning wheels anchors the hero card, and the same winding-trail motif carries through the rentals, the animated trail map, and the visit section. Playful offset shadows, rotated badges and dashed price rules give it weekend energy without reading as childish. Wordmark and all illustrations are original inline SVG (no shop logo or photos copied, no stock images).

## Motion graphics

1. Spinning-wheel loader (fades out on load; removed entirely under `prefers-reduced-motion`).
2. Canvas starfield with gentle twinkle in the hero.
3. Looping comet streaks across the hero sky (GSAP).
4. Parallax hero layers — sky/suburbs drift slower than the foreground tree line (GSAP ScrollTrigger scrub).
5. Hero and card bike wheels spin continuously; rental-card wheels spin faster on hover.
6. Comet sparkle trail follows the cursor over CTA buttons (fine pointers only, gold dots that drift and fade).
7. Animated counters in the hero stats (61 miles, 20 years) counting up when scrolled into view.
8. Scroll-driven bike on the winding trail map (`#trail`): as you scroll, a small bike rides the trail path (GSAP MotionPath + ScrollTrigger scrub) while the trail line draws on beneath it, from the Smyrna area to the Alabama line / Chief Ladiga connection.
9. Tagline marquee strip ("Bikes Make Smiles ✦ Silver Comet Trail ✦ Bikes · Repairs · Rentals · Gear · Fuel…").

All motion is disabled or reduced to static states under `prefers-reduced-motion: reduce` (CSS media query kills animations/transitions and hides comets/marquee/loader; JS checks `matchMedia` and parks the trail bike mid-trail with final counter values).

## Libraries used (pinned versions)

- GSAP 3.12.5 — `https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js`
- ScrollTrigger 3.12.5 — `https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js`
- MotionPathPlugin 3.12.5 — `https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/MotionPathPlugin.min.js`
- Google Fonts: Bricolage Grotesque (display) + DM Sans (body) via fonts.googleapis.com.

Everything degrades gracefully if the CDN is unreachable: content, counters and the trail map remain readable statically.

## Content safeguards followed

- All facts, prices, hours, links and names come only from BRIEF.md (no invented prices, policies, email or booking).
- Slim preview banner at top and a repeat in the footer; `<meta name="robots" content="noindex, nofollow">` in `<head>`.
- CTAs only: `tel:+17708193279`, Google Maps directions to the address, and the waiver Google Form.
- All asset paths are relative (`style.css`, `script.js`) so the folder works served from a sub-path.

## Known issues

- GSAP CDN features (parallax, comet loops, scroll bike) need network access to cdnjs; without it the page still works statically.
- The trail map is an illustration, not to scale, with no mile markers (per brief).
- Nav links collapse away below 920px (no hamburger menu); primary Call/Waiver actions stay visible, and all sections remain reachable by scrolling. At 360px the hero buttons stack full-width.
