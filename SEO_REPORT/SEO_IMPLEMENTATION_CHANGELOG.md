# SEO Implementation Changelog

**Date:** 2026-12-17
**Scope:** Local codebase only (not pushed or deployed to production).

---

## Modified & Created Files

| File | Action | Summary of Change |
| :--- | :--- | :--- |
| `src/seo/seoConfig.js` | Created | Centralised SEO configuration (`https://www.jnvpublicschool.com`), per-route metadata for all 8 public routes + `NOT_FOUND_SEO`, `normalizePathname`, `getCanonicalUrl`, `getPageSeo`. |
| `src/seo/schemaBuilder.js` | Created | Schema.org JSON-LD `@graph` builder (`School`, `EducationalOrganization`, `WebSite`, `WebPage`/`AboutPage`/`ContactPage`/`CollectionPage`, `BreadcrumbList`, plus conditional `Event` & `ImageObject`). |
| `src/seo/SeoManager.jsx` | Created | Runtime head manager updating `<title>`, meta description, robots, canonical, OG/Twitter tags, optional GSC verification tag, JSON-LD `#seo-jsonld`, and GA4 page views. |
| `src/utils/analytics.js` | Created | Dormant privacy-safe GA4 integration (`VITE_GA_MEASUREMENT_ID`, zero PII, tracks key enquiry/contact interactions). |
| `src/pages/NotFound.jsx` | Created | Dedicated 404 fallback page replacing the soft-404 `<Route path="*" element={<Home />} />`. |
| `scripts/seo-build.mjs` | Created | Post-build static HTML pre-renderer (`dist/<route>/index.html`, `dist/404.html`, `dist/sitemap.xml`, `dist/robots.txt`) with zero extra dependencies. |
| `package.json` | Modified | Updated `"build"` script to `"vite build && node scripts/seo-build.mjs"`. |
| `index.html` | Modified | Updated title, meta description, `robots`, `canonical`, Open Graph, Twitter cards, LCP image preload, descriptive icon/OG filenames, and full `#seo-jsonld` `@graph`. |
| `public/robots.txt` | Modified | Declared `Sitemap: https://www.jnvpublicschool.com/sitemap.xml`. |
| `public/sitemap.xml` | Modified | Added all 8 canonical `https://www.jnvpublicschool.com/...` URLs and `<image:image>` entries. |
| `public/404.html` | Modified | Added `<meta name="robots" content="noindex, nofollow" />`. |
| `public/images/*` | Renamed | Renamed all 8 images (`hero-1.webp`..`hero-7.png`, `logo.jpeg`) to descriptive SEO filenames (`jnv-public-school-charthari-*.webp/png/jpeg`). |
| `src/App.jsx` | Modified | Mounted `<SeoManager />` and switched `*` route to `<NotFound />`. |
| `src/data/schoolInfo.js` | Modified | Added structured address fields (`streetAddress`, `locality`, `district`, `postalCode`, `countryCode`) and verified Google Maps directions URL (`mapsUrl`). |
| `.env.example` | Modified | Documented `VITE_SCHOOL_SITE_URL`, `VITE_GA_MEASUREMENT_ID`, and `VITE_GSC_VERIFICATION`. |
| `src/pages/About.jsx`, `Academics.jsx`, `Admissions.jsx`, `Facilities.jsx`, `SchoolLife.jsx`, `Gallery.jsx`, `Contact.jsx` | Modified | Removed redundant per-page `document.title` effects; updated image paths & hero titles/alts; added Google Maps directions link and event tracking in `Contact.jsx`. |
| `src/components/home/HeroSection.jsx` | Modified | Updated image paths, added explicit `width`/`height` & `decoding`, refined slide 1 eyebrow with brand + Charthari. |
| `src/components/common/InnerPageHero.jsx` | Modified | Updated default image path, added explicit `width`/`height` and `fetchPriority="high"`. |
| `src/components/layout/Header.jsx`, `Footer.jsx`, `TopUtilityBar.jsx` | Modified | Updated logo filename, added explicit `width`/`height`, added Footer Google Maps directions link and privacy-safe click event tracking. |
| `src/components/about/AboutIntroduction.jsx`, `ExperientialLearning.jsx`, `AboutAdmissionCTA.jsx` | Modified | Updated image filenames + dimensions; updated `Contact Our School` CTA to `/contact-us`. |
| `src/components/home/AdmissionEnquiry.jsx`, `CampusGallery.jsx` | Modified | Updated CTA link to `/contact-us`, added GA4 enquiry tracking, updated `CampusGallery` image loading/assetUrl. |
