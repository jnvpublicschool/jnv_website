# Image SEO Report

**Inventory Source:** `public/images/` (served assets) & `Photos/` (source folder)

---

## 1. Renamed Public Images & Implemented Metadata

All 8 served images were renamed from generic filenames (`hero-1.webp`..`hero-7.png`, `logo.jpeg`) to descriptive SEO filenames, all code and sitemap references were updated, and explicit `width`/`height` attributes were added to prevent CLS.

| Old Filename | New SEO Filename | Dimensions | Size | Used On | Alt Text Implemented |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `hero-1.webp` | `jnv-public-school-charthari-assembly.webp` | 1672×941* | 401 KB | Home Hero #1, Admissions Hero, OG Default | Morning school assembly and students at J.N.V. Public School, Charthari |
| `hero-2.png` | `jnv-public-school-tricolor-assembly.png` | 1672×941 | 3,570 KB | Home Hero #2, School Life Hero | Indian school assembly with tricolor flags at J.N.V. Public School, Charthari |
| `hero-3.png` | `jnv-public-school-bus-fleet.png` | 1671×941 | 2,737 KB | Home Hero #3, Facilities Hero, About Experiential Learning | J.N.V. Public School, Charthari bus fleet for student transport |
| `hero-4.png` | `jnv-public-school-flag-salute.png` | 1672×941 | 2,878 KB | Home Hero #4, Gallery Hero | Students participating in morning assembly flag salute at J.N.V. Public School |
| `hero-5.png` | `jnv-public-school-charthari-courtyard.png` | 1672×941 | 3,230 KB | Home Hero #5, About Us Hero | Sunny school courtyard life at J.N.V. Public School, Charthari |
| `hero-6.png` | `jnv-public-school-classroom.png` | 1672×941 | 2,865 KB | Home Hero #6, Academics Hero, About Introduction | Classroom group portrait of students at J.N.V. Public School, Charthari |
| `hero-7.png` | `jnv-public-school-charthari-campus.png` | 1774×887 | 2,378 KB | Home Hero #7, Contact Us Hero | Campus view of J.N.V. Public School, Charthari, Siddharthnagar |
| `logo.jpeg` | `jnv-public-school-charthari-logo.jpeg` | 1254×1254 | 319 KB | Header, Footer, Favicon, Apple Touch Icon, Schema `logo` | J.N.V. Public School Logo |

*\*Note: `.webp` dimensions were not parsed by GDI+ in PowerShell; hero container renders 16:9 matching the 1672×941 set.*

---

## 2. Image Sitemap & Responsive Picture Readiness

- `public/sitemap.xml` and `scripts/seo-build.mjs` include `<image:image>` tags for every route's primary image.
- `ResponsiveImage.jsx` already supports `avifSrcSet`, `webpSrcSet`, `srcSet`, and Data-Saver mode (`useDevice()`).

---

## 3. Remaining Image Optimisations (Recommended)

1. **Convert PNGs to WebP/AVIF:** The 6 PNG images total **17.66 MB** (`2.38–3.57 MB` each). Converting them to WebP (quality 80–82) and creating 800px / 1280px responsive variants will reduce transfer size by ~80–90% and drastically improve mobile LCP.
2. **Downscale Logo for Web Display:** `jnv-public-school-charthari-logo.jpeg` is `1254×1254` (`319 KB`) while rendered at `36–48px` in Header/Footer. Serve a `192×192` or `256×256` WebP/PNG alongside a `512×512` version for Schema `logo`.
3. **Populate Approved Gallery & Manager Portrait:** `GALLERY_ITEMS` in `src/data/gallery.js` and the Manager portrait in `ManagerMessage.jsx` / `LeadershipSection.jsx` are still awaiting school-approved photographs.
4. **Source Folder Cleanup (`Photos/`):** `Photos/` contains duplicate unreferenced source files (`heri9.png`, etc.). Exclude or archive outside the active web root once confirmed.
