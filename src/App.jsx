import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Academics } from './pages/Academics';
import { Admissions } from './pages/Admissions';
import { Facilities } from './pages/Facilities';
import { SchoolLife } from './pages/SchoolLife';
import { Gallery } from './pages/Gallery';
import { Contact } from './pages/Contact';
import { Faculty } from './pages/Faculty';
import { FacultyProfile } from './pages/FacultyProfile';

const BASE_URL = 'https://www.jnvpublicschool.com';
const OG_IMAGE = `${BASE_URL}/images/og-banner.jpg`;

const ROUTE_SEO = {
  '/': {
    title: 'J.N.V. Public School (Janardan Nath Vaidh Public School), Charthari',
    description:
      'Janardan Nath Vaidh Public School (J.N.V. Public School), Charthari, Bansi, Siddharthnagar - 272152. Established 3 June 2011 | Recognised 2014 | UDISE+: 09540608303. Call: 9918600933, 9918600944.',
  },
  '/about-us': {
    title: 'About Us | Janardan Nath Vaidh Public School (J.N.V. Public School), Charthari',
    description:
      'Heritage, vision, mission, leadership and 5 student welfare initiatives of Janardan Nath Vaidh Public School (J.N.V. Public School), Charthari, Bansi, Siddharthnagar - 272152. Established 2011.',
  },
  '/academics': {
    title: 'Academics | Janardan Nath Vaidh Public School (J.N.V. Public School), Charthari',
    description:
      'Academic approach and experiential learning at Janardan Nath Vaidh Public School (J.N.V. Public School), Charthari, Bansi, Siddharthnagar - 272152.',
  },
  '/faculty': {
    title: 'Faculty & Educators | Janardan Nath Vaidh Public School (J.N.V. Public School)',
    description:
      'Meet the Principal, Vice Principal, Subject Heads and Teachers of Janardan Nath Vaidh Public School (J.N.V. Public School), Charthari, Bansi, Siddharthnagar.',
  },
  '/admissions': {
    title: 'Admissions & Fee Welfare | Janardan Nath Vaidh Public School, Charthari',
    description:
      'Admissions open enquiry at Janardan Nath Vaidh Public School (J.N.V. Public School), Charthari. 10-month school fees, 10-month van fees, one-time admission fee. Call: 9918600933.',
  },
  '/facilities': {
    title: 'Facilities & Student Welfare | Janardan Nath Vaidh Public School, Charthari',
    description:
      'School transportation, free emergency medical support and annual educational excursions at Janardan Nath Vaidh Public School (J.N.V. Public School), Charthari.',
  },
  '/school-life': {
    title: 'School Life & Events | Janardan Nath Vaidh Public School, Charthari',
    description:
      'Morning assemblies, celebrations, excursions and student life at Janardan Nath Vaidh Public School (J.N.V. Public School), Charthari, Bansi, Siddharthnagar.',
  },
  '/gallery': {
    title: 'Photo Gallery | Janardan Nath Vaidh Public School (J.N.V. Public School)',
    description:
      'Explore campus, classroom, Republic Day and student activity photographs of Janardan Nath Vaidh Public School (J.N.V. Public School), Charthari, Siddharthnagar.',
  },
  '/contact-us': {
    title: 'Contact Us | Janardan Nath Vaidh Public School (J.N.V. Public School), Charthari',
    description:
      'Contact Janardan Nath Vaidh Public School, 4XGM+3F8, Deenanath Marg, Charthari, Bansi, Siddharthnagar - 272152. Phone: 9918600933, 9918600944 | Email: jnvpublicschoolcharthari@gmail.com.',
  },
};

function setMeta(selector, attr, value) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

function ScrollHandler() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const seo = ROUTE_SEO[pathname];
    if (seo) {
      const canonical = `${BASE_URL}${pathname === '/' ? '/' : pathname}`;
      document.title = seo.title;
      setMeta('meta[name="description"]', 'content', seo.description);
      setMeta('link[rel="canonical"]', 'href', canonical);
      setMeta('meta[property="og:url"]', 'content', canonical);
      setMeta('meta[property="og:title"]', 'content', seo.title);
      setMeta('meta[property="og:description"]', 'content', seo.description);
      setMeta('meta[property="og:image"]', 'content', OG_IMAGE);
      setMeta('meta[name="twitter:title"]', 'content', seo.title);
      setMeta('meta[name="twitter:description"]', 'content', seo.description);
      setMeta('meta[name="twitter:image"]', 'content', OG_IMAGE);
    }

    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export function App() {
  return (
    <>
      <ScrollHandler />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about-us" element={<About />} />
        <Route path="/academics" element={<Academics />} />
        <Route path="/admissions" element={<Admissions />} />
        <Route path="/facilities" element={<Facilities />} />
        <Route path="/school-life" element={<SchoolLife />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/faculty" element={<Faculty />} />
        <Route path="/faculty/:slug" element={<FacultyProfile />} />
        <Route path="/contact-us" element={<Contact />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </>
  );
}

export default App;
