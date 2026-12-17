import { SCHOOL_INFO } from '../data/schoolInfo.js';
import { NEWS_AND_EVENTS } from '../data/events.js';
import { GALLERY_ITEMS } from '../data/gallery.js';
import {
  SCHOOL_ENTITY_IDS,
  SITE_URL,
  toAbsoluteSiteUrl,
} from './seoConfig.js';

/** Builds the canonical School / EducationalOrganization entity node from verified data. */
export function buildSchoolEntity() {
  const entity = {
    '@type': ['School', 'EducationalOrganization'],
    '@id': SCHOOL_ENTITY_IDS.school,
    name: SCHOOL_INFO.brandName,
    legalName: SCHOOL_INFO.fullName,
    alternateName: [
      'JNV Public School',
      'JNVPS',
      'JNV PS',
      'J.N.V.P.S.',
      SCHOOL_INFO.fullName,
      'जेएनवी पब्लिक स्कूल',
    ],
    url: `${SITE_URL}/`,
    logo: {
      '@type': 'ImageObject',
      url: toAbsoluteSiteUrl('/images/jnv-public-school-charthari-logo.jpeg'),
      width: 1254,
      height: 1254,
    },
    image: toAbsoluteSiteUrl('/images/jnv-public-school-charthari-assembly.webp'),
    description:
      'Janardan Nath Vaidya Junior High School (J.N.V. Public School / JNVPS), established on 3 June 2011 and recognised in 2014 in Charthari, Bansi, Siddharthnagar, committed to education and social welfare.',
    foundingDate: SCHOOL_INFO.establishedDate,
    identifier: {
      '@type': 'PropertyValue',
      propertyID: 'UDISE+ Code',
      value: SCHOOL_INFO.udiseCode,
    },
    telephone: [`+91-${SCHOOL_INFO.contact.phone}`, `+91-${SCHOOL_INFO.contact.secondaryPhone}`],
    email: SCHOOL_INFO.contact.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SCHOOL_INFO.contact.streetAddress,
      addressLocality: SCHOOL_INFO.contact.locality,
      addressRegion: SCHOOL_INFO.contact.district,
      postalCode: SCHOOL_INFO.contact.postalCode,
      addressCountry: SCHOOL_INFO.contact.countryCode,
    },
    areaServed: {
      '@type': 'AdministrativeArea',
      name: 'Charthari, Bansi, Siddharthnagar',
    },
    employee: {
      '@type': 'Person',
      name: SCHOOL_INFO.managerName,
      jobTitle: 'Manager',
    },
    hasMap: SCHOOL_INFO.contact.mapsUrl,
  };

  if (SCHOOL_INFO.contact.socialLinks?.length > 0) {
    entity.sameAs = SCHOOL_INFO.contact.socialLinks;
  }

  return entity;
}

/** Builds a Schema.org @graph payload for the current route using verified entities only. */
export function buildPageSchemaGraph(pageSeo) {
  const graph = [
    buildSchoolEntity(),
    {
      '@type': 'WebSite',
      '@id': SCHOOL_ENTITY_IDS.website,
      url: `${SITE_URL}/`,
      name: `${SCHOOL_INFO.brandName}, ${SCHOOL_INFO.location}`,
      alternateName: 'JNVPS',
      inLanguage: ['en-IN', 'hi-IN'],
      publisher: { '@id': SCHOOL_ENTITY_IDS.school },
    },
  ];

  if (pageSeo.isNotFound) {
    return { '@context': 'https://schema.org', '@graph': graph };
  }

  const webpageId = `${pageSeo.canonicalUrl}#webpage`;
  const breadcrumbId = `${pageSeo.canonicalUrl}#breadcrumb`;

  graph.push({
    '@type': pageSeo.schemaType || 'WebPage',
    '@id': webpageId,
    url: pageSeo.canonicalUrl,
    name: pageSeo.title,
    description: pageSeo.description,
    isPartOf: { '@id': SCHOOL_ENTITY_IDS.website },
    about: { '@id': SCHOOL_ENTITY_IDS.school },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: pageSeo.ogImageUrl,
    },
    breadcrumb: { '@id': breadcrumbId },
    inLanguage: 'en-IN',
  });

  if (pageSeo.breadcrumbs?.length > 0) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': breadcrumbId,
      itemListElement: pageSeo.breadcrumbs.map((crumb, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: crumb.name,
        item: toAbsoluteSiteUrl(crumb.path),
      })),
    });
  }

  if (pageSeo.route === '/school-life' && NEWS_AND_EVENTS.length > 0) {
    NEWS_AND_EVENTS.forEach((event) => {
      if (event.title && event.date) {
        graph.push({
          '@type': 'Event',
          name: event.title,
          startDate: event.date,
          description: event.description || event.title,
          location: {
            '@type': 'Place',
            name: `${SCHOOL_INFO.brandName}, ${SCHOOL_INFO.location}`,
            address: SCHOOL_INFO.contact.address,
          },
          organizer: { '@id': SCHOOL_ENTITY_IDS.school },
        });
      }
    });
  }

  if (pageSeo.route === '/gallery' && GALLERY_ITEMS.length > 0) {
    GALLERY_ITEMS.forEach((item) => {
      if (item.src) {
        graph.push({
          '@type': 'ImageObject',
          contentUrl: toAbsoluteSiteUrl(item.src),
          caption: item.caption || `${SCHOOL_INFO.brandName}, ${SCHOOL_INFO.location}`,
          creator: { '@id': SCHOOL_ENTITY_IDS.school },
        });
      }
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
