# DRiSe Foundation Website (SEO-Ready)

Clean, static multi-page website rebuilt without Strikingly branding or boilerplate.

## What's Included
- `index.html` — Home (Hero, Our Commitment, 5,000+ Impact, Upcoming Workshops)
- `about.html` — About Us (Our Story, 5,000+ Milestone, Leadership: Druhi Sarupria & Drishti Gupta)
- `programs.html` — Programs (AI Fundamentals, Digital & STEM Foundations, Computer Awareness)
- `books.html` — All 7 books by Druhi Sarupria with exact Pothi.com & Amazon links
- `get-involved.html` — Team Member, Volunteer & Donation Google Forms
- `contact.html` — Direct email/phone + contact form
- `sitemap.xml` & `robots.txt` — Ready for Google Search Console submission
- `styles.css` & `script.js` — Responsive theme (`#295334` forest green, `#f3f2ed` cream, `#c8e4d0` sage)

## Deploy & Index
1. Push all files to a GitHub repo and deploy on Vercel (Framework Preset: **Other**).
2. If you deploy on a custom domain other than `https://drisefoundation.vercel.app`, replace that URL in `sitemap.xml`, `robots.txt`, and the `<link rel="canonical">` / JSON-LD tags.
3. Submit `sitemap.xml` in Google Search Console.

## Local Assets Included
- `assets/logo.png` — DRiSe Foundation logo & favicon
- `assets/community-women.png` — Field photo with women & learners

## Optional Video Frames to Drop in `assets/`
Because this sandbox does not have `ffmpeg` installed, export your preferred screenshots from `video_1.mp4` and `video_2.mp4` on your Mac into `assets/` (for example `teaching-group.jpg`, `drise-board-writing.jpg`, `drise-board-group.jpg`, `field-teaching.jpg`) and swap them into `index.html` or `programs.html`.
