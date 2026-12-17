# Structured Data & Schema.org Report

**Implementation Files:**
- [src/seo/schemaBuilder.js](file:///d:/JNV%20School/Website/src/seo/schemaBuilder.js)
- [src/seo/SeoManager.jsx](file:///d:/JNV%20School/Website/src/seo/SeoManager.jsx)
- [index.html](file:///d:/JNV%20School/Website/index.html)
- [scripts/seo-build.mjs](file:///d:/JNV%20School/Website/scripts/seo-build.mjs)

---

## 1. Entity Graph Architecture

Every indexable page emits a unified JSON-LD `@graph` sharing consistent canonical `@id` references:

| Entity `@type` | `@id` | Where Emitted | Verified Properties |
| :--- | :--- | :--- | :--- |
| `["School", "EducationalOrganization"]` | `https://www.jnvpublicschool.com/#school` | All pages | `name`, `legalName`, `alternateName` (`JNV Public School`, `JNVPS`, `JNV PS`, `J.N.V.P.S.`, `जेएनवी पब्लिक स्कूल`), `url`, `logo` (`ImageObject` 1254×1254), `image`, `description`, `foundingDate` (`2011-06-03`), `identifier` (`UDISE+ Code: 09540608303`), `telephone`, `email`, `PostalAddress`, `areaServed`, `employee` (`Ravi Kumar Tripathi`, Manager), `hasMap`. Conditionally adds `sameAs` when `socialLinks` is populated. |
| `WebSite` | `https://www.jnvpublicschool.com/#website` | All pages | `url`, `name`, `alternateName` (`JNVPS`), `inLanguage` (`en-IN`, `hi-IN`), `publisher` (`#school`). |
| `WebPage` / `AboutPage` / `ContactPage` / `CollectionPage` | `<canonical>#webpage` | All 8 indexable routes | `url`, `name`, `description`, `isPartOf` (`#website`), `about` (`#school`), `primaryImageOfPage`, `breadcrumb`, `inLanguage`. |
| `BreadcrumbList` | `<canonical>#breadcrumb` | All 8 indexable routes | Ordered `ListItem` nodes matching page hierarchy. |
| `Event` *(Conditional)* | — | `/school-life` when `NEWS_AND_EVENTS` is populated | Emitted only when real events exist in `src/data/events.js`. |
| `ImageObject` *(Conditional)* | — | `/gallery` when `GALLERY_ITEMS` is populated | Emitted only when approved images exist in `src/data/gallery.js`. |

---

## 2. Integrity Guardrails Applied

- **No Fake Rich-Result Bait:** No `aggregateRating`, `review`, `FAQPage`, or unverified `award` markup added.
- **No Unverified GeoCoordinates:** `latitude`/`longitude` are omitted until exact campus coordinates are verified from Google Maps.
- **No Empty Arrays:** `sameAs` is omitted when `SCHOOL_INFO.contact.socialLinks` is empty (`[]`).

---

## 3. Validation Status

- **JSON-LD Syntax:** `index.html` `#seo-jsonld` parsed and verified with PowerShell `ConvertFrom-Json` (`2` `@graph` nodes).
- **Schema Markup Validator & Google Rich Results Test:** Pending deployment to live HTTPS URL (`https://www.jnvpublicschool.com/`) so external validators can fetch rendered & pre-rendered HTML.
