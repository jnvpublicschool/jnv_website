# J.N.V. Public School — 90-Day SEO Roadmap & Monitoring Plan

*(Note: Ranking and traffic improvements are measurable objectives, not guaranteed outcomes.)*

---

## Phase 1: Days 1–30 (Technical Deployment, Verification & Asset Optimisation)
- [ ] Run `npm run build` and `npx playwright test` in a Node-enabled environment / CI and deploy to `https://www.jnvpublicschool.com/`.
- [ ] Configure `301` redirects (`http -> https`, `jnvpublicschool.com -> www.jnvpublicschool.com`) and true HTTP `404` status for `/404.html`.
- [ ] Verify ownership in Google Search Console and submit `https://www.jnvpublicschool.com/sitemap.xml`.
- [ ] Request indexing for all 8 canonical routes via GSC URL Inspection.
- [ ] Set `VITE_GA_MEASUREMENT_ID` and verify `page_view`, `admission_enquiry_submit`, `phone_click`, and `directions_click` in GA4 Realtime.
- [ ] Claim and verify **Google Business Profile** (`J.N.V. Public School`) and confirm exact map pin coordinates.
- [ ] Convert the 6 large PNG images in `public/images/` (`2.38–3.57 MB`) into compressed WebP/AVIF (`< 200 KB`).

## Phase 2: Days 31–60 (Content Enrichment & Local Trust Signals)
- [ ] Publish verified academic programme & class levels in `src/data/academics.js`.
- [ ] Publish approved campus & excursion photos in `src/data/gallery.js` (with descriptive filenames and alt text).
- [ ] Publish Manager Ravi Kumar Tripathi's approved portrait and message in `ManagerMessage.jsx` and `LeadershipSection.jsx`.
- [ ] Add verified `GeoCoordinates` (`lat`/`lng`) and Google Maps embed on `/contact-us` once GBP pin is verified.
- [ ] Add official social media URLs (`sameAs`) to `SCHOOL_INFO.contact.socialLinks`.
- [ ] Review GSC Coverage, Core Web Vitals, and Rich Results / Breadcrumb reports; fix any reported warnings.

## Phase 3: Days 61–90 (Authority, Queries & Conversion Review)
- [ ] Review 60-day GSC queries for branded (`JNV Public School`, `JNVPS`, `जेएनवी पब्लिक स्कूल`) and local (`Charthari`, `Bansi`, `Siddharthnagar`) search impressions & CTR.
- [ ] Publish genuine school notices and event updates in `src/data/announcements.js` and `src/data/events.js` (auto-emitting `Event` schema).
- [ ] Build legitimate local educational & district citations with consistent NAP.
- [ ] Run monthly Lighthouse (Desktop & Mobile) and broken-link checks; review GA4 admission conversion funnel (`admission_enquiry_open` -> `admission_enquiry_submit`).
