import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getPageSeo } from './seoConfig';
import { buildPageSchemaGraph } from './schemaBuilder';
import { initAnalytics, trackPageView } from '../utils/analytics';

function upsertMetaTag(attributeName, attributeValue, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attributeName}="${attributeValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attributeName, attributeValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLinkTag(rel, href) {
  if (!href) return;
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function upsertJsonLd(schemaPayload) {
  let script = document.getElementById('seo-jsonld');
  if (!script) {
    script = document.createElement('script');
    script.id = 'seo-jsonld';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(schemaPayload);
}

/**
 * Synchronises page title, meta tags, canonical link, Open Graph, Twitter Card,
 * JSON-LD structured data and optional GA4 page views on every route change.
 */
export function SeoManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    initAnalytics();

    const gscToken = import.meta.env?.VITE_GSC_VERIFICATION;
    if (gscToken) {
      upsertMetaTag('name', 'google-site-verification', gscToken);
    }
  }, []);

  useEffect(() => {
    const pageSeo = getPageSeo(pathname);
    document.title = pageSeo.title;

    upsertMetaTag('name', 'description', pageSeo.description);
    upsertMetaTag('name', 'robots', pageSeo.robots);

    if (!pageSeo.isNotFound) {
      upsertLinkTag('canonical', pageSeo.canonicalUrl);
    } else {
      const existingCanonical = document.head.querySelector('link[rel="canonical"]');
      if (existingCanonical) existingCanonical.remove();
    }

    upsertMetaTag('property', 'og:type', pageSeo.ogType);
    upsertMetaTag('property', 'og:site_name', 'J.N.V. Public School, Charthari');
    upsertMetaTag('property', 'og:locale', 'en_IN');
    upsertMetaTag('property', 'og:title', pageSeo.title);
    upsertMetaTag('property', 'og:description', pageSeo.description);
    upsertMetaTag('property', 'og:url', pageSeo.canonicalUrl);
    upsertMetaTag('property', 'og:image', pageSeo.ogImageUrl);
    upsertMetaTag('property', 'og:image:alt', pageSeo.ogImageAlt);

    upsertMetaTag('name', 'twitter:card', 'summary_large_image');
    upsertMetaTag('name', 'twitter:title', pageSeo.title);
    upsertMetaTag('name', 'twitter:description', pageSeo.description);
    upsertMetaTag('name', 'twitter:image', pageSeo.ogImageUrl);

    upsertJsonLd(buildPageSchemaGraph(pageSeo));

    if (!pageSeo.isNotFound) {
      trackPageView(pageSeo.route, pageSeo.title);
    }
  }, [pathname]);

  return null;
}
