# FRAMEVORA — Premium Digital Agency Website

## Original Problem Statement
Build an Awwwards-grade premium media agency website (originally requested as WordPress, adapted to React/FastAPI/MongoDB stack). Rebranded mid-build to FRAMEVORA (Dehradun, India) with expanded service catalogue covering video, SEO, web dev, and social media.

## Architecture
- Frontend: React 19 + React Router 7 + Tailwind + shadcn/ui
- Animations: GSAP + ScrollTrigger + Lenis smooth scroll + SplitType + Swiper
- Backend: FastAPI + MongoDB (motor)
- Custom cursor, magnetic buttons, fullscreen menu, pinned horizontal portfolio scroll, coverflow testimonials swiper

## Brand
- Name: FRAMEVORA · Tagline: "Crafting Digital Experiences That Drive Results"
- HQ: Dehradun, Uttarakhand, India · +91 9675434348 · support.framevora@gmail.com
- Logo + favicon: uploaded asset (circular gradient logo)

## Pages Implemented
- Home (hero, trusted marquee, stats, services grid, pinned horizontal portfolio, results, process stack, testimonials swiper, FAQ teaser)
- About (mission, vision, timeline, gallery)
- Services overview + 8 service detail pages (Video Editing, Short Form, Thumbnails, YouTube Growth, SEO, Web Dev, Website Ranking, Social Media)
- Academy (filterable lessons grid)
- Careers (positions + application form → backend)
- Contact (full form → backend, service & budget selectors, embedded Dehradun map)
- FAQ (searchable accordion)
- Blog (categorised grid + featured)
- Privacy / Terms / Refund (shared Legal component)

## Backend Endpoints
- POST /api/contact, GET /api/contact
- POST /api/newsletter
- POST /api/applications, GET /api/applications

## Verified
- All pages compile, site loads, logo + favicon active, contact + newsletter APIs return 200 with stored data.

## Backlog / Next
- P1: Individual blog post pages (currently grid only)
- P1: Testing-subagent end-to-end pass
- P2: Real client logo SVGs (currently typographic marquee)
- P2: Schema.org JSON-LD local business
- P2: Sitemap + robots.txt + per-page meta titles
