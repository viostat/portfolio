/*
 * Schema.org structured data. One persistent Person entity (@id below) is referenced by every page,
 * so search engines can connect the site, its write-ups and the external profiles in `sameAs`.
 * Only list facts that are true and visible on the site; never add credentials or publications.
 */
import { site } from '../data/site';

const base = site.url.replace(/\/$/, '');
export const personId = `${base}/#person`;
export const websiteId = `${base}/#website`;

export function person() {
  return {
    '@type': 'Person',
    '@id': personId,
    name: site.nativeName,
    alternateName: [site.fullName, site.name],
    givenName: site.givenName,
    familyName: site.familyName,
    url: `${base}/`,
    mainEntityOfPage: `${base}/about/`,
    image: {
      '@type': 'ImageObject',
      url: `${base}/aidan-can-erguner.jpg`,
      width: 800,
      height: 1000,
      caption: site.nativeName,
    },
    description: site.description,
    jobTitle: 'Mechanical engineering student',
    affiliation: {
      '@type': 'CollegeOrUniversity',
      name: 'Worcester Polytechnic Institute',
      url: 'https://www.wpi.edu/',
      sameAs: 'https://en.wikipedia.org/wiki/Worcester_Polytechnic_Institute',
    },
    knowsAbout: [
      'Mechanical engineering',
      'Mechanical design',
      'Computer-aided design',
      'Finite element analysis',
      'Numerical methods',
      'Number theory',
      'Robotics',
    ],
    ...(site.email ? { email: `mailto:${site.email}` } : {}),
    sameAs: [site.orcid, site.linkedin, site.github].filter(Boolean),
  };
}

export function website() {
  return {
    '@type': 'WebSite',
    '@id': websiteId,
    url: `${base}/`,
    name: site.name,
    inLanguage: site.locale,
    author: { '@id': personId },
    publisher: { '@id': personId },
  };
}

export function article(o: {
  url: string;
  headline: string;
  description: string;
  date: Date;
  image?: string;
  keywords?: string[];
}) {
  return {
    '@type': 'Article',
    '@id': `${o.url}#article`,
    url: o.url,
    mainEntityOfPage: o.url,
    headline: o.headline,
    description: o.description,
    datePublished: o.date.toISOString().slice(0, 10),
    ...(o.image ? { image: o.image } : {}),
    ...(o.keywords?.length ? { keywords: o.keywords.join(', ') } : {}),
    inLanguage: site.locale,
    author: { '@id': personId },
    publisher: { '@id': personId },
    isPartOf: { '@id': websiteId },
  };
}

export function profilePage(url: string) {
  return {
    '@type': 'ProfilePage',
    '@id': `${url}#profile`,
    url,
    name: `About ${site.nativeName}`,
    inLanguage: site.locale,
    mainEntity: { '@id': personId },
    isPartOf: { '@id': websiteId },
  };
}

/** Serialise a @graph for a <script type="application/ld+json"> tag, safe to inline in HTML. */
export function graph(nodes: object[]) {
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replace(/</g, '\\u003c');
}
