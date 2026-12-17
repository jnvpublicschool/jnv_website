# Google Search Console (GSC) Setup Guide

**Target Property:** `https://www.jnvpublicschool.com/` (or Domain property `jnvpublicschool.com`)
**Code Support Added:** `VITE_GSC_VERIFICATION` in `.env.example` and `src/seo/SeoManager.jsx`

---

## 1. Supported Verification Methods (No Token Fabricated)

1. **Recommended — DNS TXT Verification (Domain Property `jnvpublicschool.com`):**
   - Open Google Search Console (`https://search.google.com/search-console`) signed in with the school's Google account.
   - Add a **Domain** property: `jnvpublicschool.com`.
   - Copy the `google-site-verification=...` TXT record provided by Google and add it to the domain's DNS records.
   - Click **Verify**. (Covers `http`, `https`, `www`, and non-`www` together.)
2. **Alternative — HTML Meta Tag Verification (`VITE_GSC_VERIFICATION`):**
   - Choose **URL prefix** -> `https://www.jnvpublicschool.com/` -> **HTML tag**.
   - Copy only the `content` token value (not the full `<meta>` tag) into `.env` / production build environment variable `VITE_GSC_VERIFICATION=<token>`.
   - `SeoManager.jsx` automatically injects `<meta name="google-site-verification" content="..." />`.
3. **Alternative — HTML Verification File:**
   - Download Google's `googleXXXXXXXXXXXX.html` file and place it in `public/` before building.

---

## 2. Post-Verification Actions (Owner Account Required)

1. **Submit Sitemap:** In GSC -> **Sitemaps**, submit `https://www.jnvpublicschool.com/sitemap.xml`.
2. **Inspect & Request Indexing:** Use **URL Inspection** for all 8 routes:
   - `https://www.jnvpublicschool.com/`
   - `https://www.jnvpublicschool.com/about-us`
   - `https://www.jnvpublicschool.com/academics`
   - `https://www.jnvpublicschool.com/admissions`
   - `https://www.jnvpublicschool.com/facilities`
   - `https://www.jnvpublicschool.com/school-life`
   - `https://www.jnvpublicschool.com/gallery`
   - `https://www.jnvpublicschool.com/contact-us`
3. **Monitor Weekly:** Page Indexing report, Crawl Stats, Core Web Vitals, Mobile Usability, Enhancements (Breadcrumbs), and Search Queries (`JNV Public School`, `JNVPS`, `Charthari`).
