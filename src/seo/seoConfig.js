/**
 * Centralised SEO configuration and route-level metadata for J.N.V. Public School.
 * Canonical production domain: https://www.jnvpublicschool.com/
 */

export const SITE_URL = (
  import.meta.env?.VITE_SCHOOL_SITE_URL || 'https://www.jnvpublicschool.com'
).replace(/\/+$/, '');

export const SITE_NAME = 'J.N.V. Public School, Charthari';
export const DEFAULT_OG_IMAGE = '/images/jnv-public-school-charthari-assembly.webp';
export const DEFAULT_LOCALE = 'en_IN';

export const SCHOOL_ENTITY_IDS = {
  school: `${SITE_URL}/#school`,
  website: `${SITE_URL}/#website`,
};

export const PAGE_SEO = {
  '/': {
    route: '/',
    pageName: 'Home',
    title: 'JNV Public School, Charthari | Official Website (JNVPS)',
    description:
      'Explore the official website of J.N.V. Public School (JNVPS), Charthari, Bansi, Siddharthnagar. Discover academics, student welfare facilities, admissions and contact details.',
    primaryKeyword: 'JNV Public School Charthari',
    schemaType: 'WebPage',
    ogType: 'website',
    ogImage: '/images/jnv-public-school-charthari-assembly.webp',
    ogImageAlt: 'Morning school assembly at J.N.V. Public School, Charthari',
    robots: 'index, follow',
    changefreq: 'weekly',
    priority: '1.0',
    breadcrumbs: [{ name: 'Home', path: '/' }],
  },
  '/about-us': {
    route: '/about-us',
    pageName: 'About Us',
    title: 'About JNV Public School, Charthari | History, Vision & Mission',
    description:
      'Discover the history, Pandit Janardan Nath Tripathi heritage, leadership of Manager Ravi Kumar Tripathi, vision, mission and student welfare philosophy of J.N.V. Public School, Charthari (Est. 2011).',
    primaryKeyword: 'About JNV Public School',
    schemaType: 'AboutPage',
    ogType: 'website',
    ogImage: '/images/jnv-public-school-charthari-courtyard.png',
    ogImageAlt: 'Courtyard and students at J.N.V. Public School, Charthari',
    robots: 'index, follow',
    changefreq: 'monthly',
    priority: '0.9',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About Us', path: '/about-us' },
    ],
  },
  '/academics': {
    route: '/academics',
    pageName: 'Academics',
    title: 'Academics & Learning | JNV Public School, Charthari',
    description:
      'Explore the academic approach, curiosity-driven learning and grade-appropriate educational excursions at J.N.V. Public School (JNVPS), Charthari, Siddharthnagar.',
    primaryKeyword: 'JNV Public School Academics',
    schemaType: 'WebPage',
    ogType: 'website',
    ogImage: '/images/jnv-public-school-classroom.png',
    ogImageAlt: 'Classroom learning at J.N.V. Public School, Charthari',
    robots: 'index, follow',
    changefreq: 'monthly',
    priority: '0.8',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Academics', path: '/academics' },
    ],
  },
  '/admissions': {
    route: '/admissions',
    pageName: 'Admissions',
    title: 'Admissions & Fee Welfare | JNV Public School, Charthari',
    description:
      'Enquire about school admissions at J.N.V. Public School (JNVPS), Charthari. Learn about our 10-month school fee, 10-month van fee, one-time admission fee and student welfare initiatives.',
    primaryKeyword: 'JNV Public School Admission Charthari',
    schemaType: 'WebPage',
    ogType: 'website',
    ogImage: '/images/jnv-public-school-charthari-assembly.webp',
    ogImageAlt: 'Students gathered at J.N.V. Public School, Charthari',
    robots: 'index, follow',
    changefreq: 'monthly',
    priority: '0.9',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Admissions', path: '/admissions' },
    ],
  },
  '/facilities': {
    route: '/facilities',
    pageName: 'Facilities',
    title: 'Campus & Student Welfare Facilities | JNV Public School, Charthari',
    description:
      'View verified student welfare facilities at J.N.V. Public School, Charthari including dedicated school van transport, free emergency medical care on campus and annual educational excursions.',
    primaryKeyword: 'JNV Public School Facilities',
    schemaType: 'WebPage',
    ogType: 'website',
    ogImage: '/images/jnv-public-school-bus-fleet.png',
    ogImageAlt: 'J.N.V. Public School bus fleet for student transportation',
    robots: 'index, follow',
    changefreq: 'monthly',
    priority: '0.8',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Facilities', path: '/facilities' },
    ],
  },
  '/school-life': {
    route: '/school-life',
    pageName: 'School Life',
    title: 'School Life & Student Activities | JNV Public School, Charthari',
    description:
      'Learn about morning assemblies, national celebrations, annual educational excursions and student life at J.N.V. Public School (JNVPS), Charthari.',
    primaryKeyword: 'JNV Public School Student Activities',
    schemaType: 'WebPage',
    ogType: 'website',
    ogImage: '/images/jnv-public-school-tricolor-assembly.png',
    ogImageAlt: 'School assembly with tricolor flags at J.N.V. Public School',
    robots: 'index, follow',
    changefreq: 'weekly',
    priority: '0.8',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'School Life', path: '/school-life' },
    ],
  },
  '/gallery': {
    route: '/gallery',
    pageName: 'Gallery',
    title: 'Campus Photo Gallery | JNV Public School, Charthari',
    description:
      'View approved campus photographs, school assemblies, classroom portraits and educational excursion highlights at J.N.V. Public School, Charthari.',
    primaryKeyword: 'JNV Public School Gallery',
    schemaType: 'CollectionPage',
    ogType: 'website',
    ogImage: '/images/jnv-public-school-flag-salute.png',
    ogImageAlt: 'School assembly flag salute at J.N.V. Public School',
    robots: 'index, follow',
    changefreq: 'weekly',
    priority: '0.7',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Gallery', path: '/gallery' },
    ],
  },
  '/contact-us': {
    route: '/contact-us',
    pageName: 'Contact Us',
    title: 'Contact Number, Address & Directions | JNV Public School, Charthari',
    description:
      'Contact J.N.V. Public School, JNV PS Charthari, Bansi, Siddharthnagar - 272152. Call 9918600933 or 9918600944, email jnvpublicschoolcharthari@gmail.com or open Google Maps directions.',
    primaryKeyword: 'JNV Public School Contact Number Charthari',
    schemaType: 'ContactPage',
    ogType: 'website',
    ogImage: '/images/jnv-public-school-charthari-campus.png',
    ogImageAlt: 'J.N.V. Public School, Charthari campus view',
    robots: 'index, follow',
    changefreq: 'monthly',
    priority: '0.9',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact Us', path: '/contact-us' },
    ],
  },
};

export const NOT_FOUND_SEO = {
  route: '/404',
  pageName: 'Page Not Found',
  title: 'Page Not Found | JNV Public School, Charthari',
  description:
    'The page you requested on J.N.V. Public School, Charthari could not be found. Return to the official homepage or contact our school office.',
  schemaType: 'WebPage',
  ogType: 'website',
  ogImage: DEFAULT_OG_IMAGE,
  ogImageAlt: 'J.N.V. Public School, Charthari campus',
  robots: 'noindex, nofollow',
  breadcrumbs: [{ name: 'Home', path: '/' }],
};

export function normalizePathname(pathname = '/') {
  const clean = (pathname || '/').split(/[?#]/)[0].trim();
  if (!clean || clean === '/') return '/';
  const lower = clean.toLowerCase().replace(/\/+$/, '');
  return lower || '/';
}

export function getCanonicalUrl(routePath) {
  const normalized = normalizePathname(routePath);
  return normalized === '/' ? `${SITE_URL}/` : `${SITE_URL}${normalized}`;
}

export function toAbsoluteSiteUrl(path) {
  if (!path) return SITE_URL;
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

export function getPageSeo(pathname) {
  const normalized = normalizePathname(pathname);
  const config = PAGE_SEO[normalized];
  if (!config) {
    return {
      ...NOT_FOUND_SEO,
      isNotFound: true,
      canonicalUrl: getCanonicalUrl(normalized),
      ogImageUrl: toAbsoluteSiteUrl(NOT_FOUND_SEO.ogImage),
    };
  }
  return {
    ...config,
    isNotFound: false,
    canonicalUrl: getCanonicalUrl(config.route),
    ogImageUrl: toAbsoluteSiteUrl(config.ogImage || DEFAULT_OG_IMAGE),
  };
}
