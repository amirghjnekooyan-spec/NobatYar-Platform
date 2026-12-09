# Project memory

## Product intent & audience

- **NobatYar (نوبت‌یار)** — Persian telemedicine / online medical appointment platform: doctor discovery, specialties browsing, appointment booking, online consultations.
- Landing page plus interactive doctor profile modals; architecture prepared for future Django REST Framework + PostgreSQL integration.
- Persian-speaking audience; all visible text in Farsi, no lorem ipsum.

## Brand personality & voice

- Premium, trustworthy, professional healthcare-startup tone — not childish or cartoonish.
- Friendly, accessible Persian copy (e.g., «سلامتی شما، در دسترس‌تر از همیشه»).
- Demo content (stats, testimonials, doctors, reviews) clearly marked as demo figures.

## Visual design & UX direction

- Colors: deep medical blue `#1769AA`, turquoise `#20B8A8`, white, very light blue backgrounds; soft gradients, subtle shadows, rounded cards. Blue-to-turquoise gradients for emphasized headers (e.g., modal profile header).
- Typography: Vazirmatn; clean, readable Persian typography. Full RTL layout; Lucide icons throughout.
- All 20 site images (hero, consultation section, 8 specialties, 6 doctors, 3 testimonials, 1 fallback) are **downloaded and stored locally in the project** — no external image CDNs (Pexels was inaccessible to the user's browser and replaced with internal paths). Prefer self-hosted images for reliability and speed.
- Landing sections: Hero (photo, headline, search bar + chips, dual CTAs), Specialties (8 photographic cards with hover zoom), Featured Doctors (6 cards with portrait, specialty, experience, rating, fee in toman, availability badge), How It Works (3 steps, dashed connector), E-consultation section, Testimonials, animated stats band (blue gradient, labeled demo), FAQ (expandable), Footer.
- **Doctor profile modal** (via «مشاهده پروفایل»): gradient header with verified badge, rating, live availability; fee + booking bar arming after slot selection; Persian bio with service chips; education list; weekly schedule grid (7 days, Friday closed; 4 slots/day — green=free/selectable, red=booked, gray=off); reviews tab with star ratings and Persian dates.
- Modal UX: closes via X, backdrop, Escape; scroll lock while open; rendered outside section container for correct overlay positioning.
- Interactions: card hover zoom, count-up counters on scroll, floating animations. Fully responsive.

## Decisions, constraints & rationale

- Vite + React + JSX + Tailwind; no extra UI/icon packages beyond lucide-react (per `.bolt/prompt`).
- `@/` path alias; reusable components under `src/components`.
- Content centralized in a single data file (bios, education, schedules, reviews per doctor) so API data can be swapped in later without redesign.
- Doctor profile modal chosen over separate page: instant detail view without routing; slot selection feeds booking action.
- **Images self-hosted** after external-host loading failures; build verified to copy images into output.
- Stale dev-server startup error seen once; builds verified passing.

## Open questions & assumptions

- Landing-page + modal scope only; actual booking flow, auth, payment pages not built — modal booking button action undefined.
- Backend endpoints/schema (Django + PostgreSQL) not defined — data model keyed off centralized data file.
- Doctor photos/reviews are realistic local placeholders; real provider profiles pending.
- Schedule slot statuses (booked/off) are demo data; real availability source TBD.
- Fee currency shown as toman; exact pricing/number formats unconfirmed.