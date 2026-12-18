# Dylan Devlin — The Discipline Project (concept)

An independent concept site for Dylan Devlin's personal training brand. Not an official or
approved website.

## Run

```
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

Stack: Next.js 16, TypeScript, Tailwind CSS 4, Framer Motion (sections, reveals) and GSAP + ScrollTrigger
(hero intro timeline and the pinned 12-week journey only).

## Where things live

- `content/site.ts`: all copy and links. Photos are detected from `public/media` (see below).
- `components/sections/*`: one file per page section, in page order.
- `components/ui/*`: shared pieces (masked text reveals, image frames, CTAs, the dust/light "footage").

## Adding Dylan's photos

Save the files into `public/media/` with these names (any of .jpg .jpeg .png .webp .avif). They are
picked up automatically. In dev just refresh the page; for production, re-run `npm run build`.

| File | Where it appears |
|---|---|
| `hero.jpg` | Full-bleed hero, graded with a slow Ken Burns drift |
| `hero.mp4` | Optional hero video loop (desktop only; `hero.jpg` is the poster/mobile fallback) |
| `philosophy.jpg` | "Strength isn't given" image |
| `pillar-1.jpg` … `pillar-3.jpg` | Build strength / muscle / confidence |
| `journey-1.jpg` … `journey-3.jpg` | Foundation / Progression / Development |
| `tribe.jpg` | Gym environment banner |
| `portrait.jpg` | About Dylan |

Any slot without a file keeps its labelled placeholder. Client stories stay placeholders until
clients approve their own images.

## Content guardrails

Only verified facts are used: name, Instagram, Tribe Belfast affiliation, the Sports and
Exercise Science degree, and the Belfast location with the branch still to be confirmed.
The 12-week phases are labelled as illustrative. Client stories and the testimonial are
placeholders. No prices, results, availability or booking flow are invented. The enquiry
composer sends nothing: it copies a message and opens Instagram.

## To request from Dylan

Portrait and training photos or video; approved client images and testimonials; exact
services, programme details, pricing and availability; current branch; approved biography
and qualification details.
