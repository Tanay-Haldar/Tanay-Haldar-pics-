import {
  CANONICAL_BASE_URL,
  FAQ_ITEMS,
  GEO_ANCHORS,
  PHOTO_PLATES,
  SPELLING_VARIANTS,
  TANAY_PROFILE,
  resolvePlateGeo,
  type PhotoPlate,
} from '../data/archiveData.ts';

function joinBase(baseUrl: string, path: string): string {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${cleanBase}${cleanPath}`;
}

export function buildImageObject(plate: PhotoPlate, baseUrl: string, imagePrefix = '') {
  const rootUrl = joinBase(baseUrl, '/');
  const imgUrl = joinBase(baseUrl, `${imagePrefix}${plate.localUrl}`);
  const anchorUrl = `${rootUrl}#plate-${plate.plateNumber}`;
  const geo = resolvePlateGeo(plate);

  return {
    '@type': 'ImageObject',
    '@id': `${rootUrl}#image-${plate.plateNumber}`,
    url: imgUrl,
    contentUrl: imgUrl,
    name: plate.headline,
    alternateName: [plate.originalTitle.trim(), ...SPELLING_VARIANTS.slice(0, 4).map((v) => `${v} — ${plate.headline}`)],
    caption: plate.caption,
    description: plate.longDescription.join(' '),
    encodingFormat: plate.mimeType,
    width: {
      '@type': 'QuantitativeValue',
      value: plate.width,
      unitCode: 'E37',
    },
    height: {
      '@type': 'QuantitativeValue',
      value: plate.height,
      unitCode: 'E37',
    },
    representativeOfPage: Boolean(plate.isLeadPortrait),
    creator: {
      '@id': `${rootUrl}#person`,
    },
    copyrightHolder: {
      '@id': `${rootUrl}#person`,
    },
    creditText: 'Tanay Haldar (AciD-sEc) Official Archive',
    copyrightNotice: '© 2025–2026 Tanay Haldar & Quantum Core Studios',
    license: `${rootUrl}#colophon`,
    acquireLicensePage: `${rootUrl}#colophon`,
    contentLocation: {
      '@type': 'Place',
      name: plate.location,
      address: {
        '@type': 'PostalAddress',
        addressLocality: geo.locality,
        addressRegion: geo.region,
        postalCode: geo.postalCode,
        addressCountry: geo.countryCode,
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: geo.latitude,
        longitude: geo.longitude,
      },
    },
    keywords: [...plate.keywords, 'Tanay Halder', 'Tonoy Haldar', geo.locality, 'West Bengal'].join(', '),
    about: {
      '@id': `${rootUrl}#person`,
    },
    mainEntityOfPage: anchorUrl,
  };
}

export function buildSchemaGraph(baseUrl: string = CANONICAL_BASE_URL, imagePrefix = '/public') {
  const rootUrl = joinBase(baseUrl, '/');
  const leadPlate = PHOTO_PLATES.find((p) => p.isLeadPortrait) ?? PHOTO_PLATES[0];
  const imageObjects = PHOTO_PLATES.map((plate) => buildImageObject(plate, baseUrl, imagePrefix));

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${rootUrl}#website`,
        url: rootUrl,
        name: `${TANAY_PROFILE.fullName} — Official Biography & Photo Archive`,
        alternateName: [
          'Tanay Halder Photo Archive',
          'Tonoy Haldar Official Archive',
          'AciD-sEc Photo Archive',
        ],
        description: TANAY_PROFILE.summary,
        inLanguage: 'en-IN',
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: `${rootUrl}?q={search_term_string}`,
          },
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@type': 'Organization',
        '@id': `${rootUrl}#quantum-core-studios`,
        name: TANAY_PROFILE.studioName,
        alternateName: [TANAY_PROFILE.studioAltName, 'Quantum Core Studio'],
        url: TANAY_PROFILE.studioUrl,
        description:
          'Independent Android & Unity mobile game development studio and registered Indian MSME enterprise founded in September 2025 in Bongaon, West Bengal, India by CEO and Co-Founder Tanay Haldar alongside Prodipta Pal and Shubhrajyoti. Published Google Play titles include Carrom King Classic, Fruit Strike, Shadow Strike, Tycoon Empire, Editing Master Pro, and Nexus Boost.',
        founder: { '@id': `${rootUrl}#person` },
        employee: { '@id': `${rootUrl}#person` },
        foundingDate: '2025-09-17',
        areaServed: [
          { '@type': 'AdministrativeArea', name: 'West Bengal, India' },
          { '@type': 'Country', name: 'India' },
          { '@type': 'Place', name: 'Worldwide (Google Play Store)' },
        ],
        address: {
          '@type': 'PostalAddress',
          addressLocality: GEO_ANCHORS.bongaon.locality,
          addressRegion: GEO_ANCHORS.bongaon.region,
          postalCode: GEO_ANCHORS.bongaon.postalCode,
          addressCountry: GEO_ANCHORS.bongaon.countryCode,
        },
        location: {
          '@type': 'Place',
          name: GEO_ANCHORS.bongaon.name,
          geo: {
            '@type': 'GeoCoordinates',
            latitude: GEO_ANCHORS.bongaon.latitude,
            longitude: GEO_ANCHORS.bongaon.longitude,
          },
        },
      },
      {
        '@type': 'Person',
        '@id': `${rootUrl}#person`,
        name: TANAY_PROFILE.fullName,
        alternateName: TANAY_PROFILE.alternateNames,
        disambiguatingDescription:
          'Canonical spelling is Tanay Haldar (also known online as AciD-sEc). Frequently searched under spelling variants Tanay Halder, Tonoy Haldar, Tonoy Halder, or Tanoy Haldar; CEO of Quantum Core Studios from Bongaon and Kolkata, West Bengal, India.',
        description: TANAY_PROFILE.summary,
        birthDate: TANAY_PROFILE.birthYear,
        gender: 'Male',
        nationality: {
          '@type': 'Country',
          name: 'India',
        },
        email: `mailto:${TANAY_PROFILE.email}`,
        telephone: '+91-8145277901',
        jobTitle: [
          'Chief Executive Officer (CEO)',
          'Co-Founder, Finance Lead & Legal Owner of Quantum Core Studios',
          'Android & Unity Game Developer',
          'Self-Published Fiction Author (Google Play Books)',
          'Freelance Backend & Cybersecurity Developer',
        ],
        worksFor: {
          '@id': `${rootUrl}#quantum-core-studios`,
        },
        owns: {
          '@type': 'OwnershipInfo',
          name: 'Legal Ownership of Quantum Core Studios',
          ownedFrom: '2026-08',
          typeOfGood: {
            '@id': `${rootUrl}#quantum-core-studios`,
          },
        },
        homeLocation: {
          '@type': 'Place',
          name: TANAY_PROFILE.location,
          address: {
            '@type': 'PostalAddress',
            addressLocality: GEO_ANCHORS.bongaon.locality,
            addressRegion: GEO_ANCHORS.bongaon.region,
            postalCode: GEO_ANCHORS.bongaon.postalCode,
            addressCountry: GEO_ANCHORS.bongaon.countryCode,
          },
          geo: {
            '@type': 'GeoCoordinates',
            latitude: GEO_ANCHORS.bongaon.latitude,
            longitude: GEO_ANCHORS.bongaon.longitude,
          },
        },
        workLocation: [
          {
            '@type': 'Place',
            name: GEO_ANCHORS.bongaon.name,
            geo: {
              '@type': 'GeoCoordinates',
              latitude: GEO_ANCHORS.bongaon.latitude,
              longitude: GEO_ANCHORS.bongaon.longitude,
            },
          },
          {
            '@type': 'Place',
            name: GEO_ANCHORS.kolkata.name,
            geo: {
              '@type': 'GeoCoordinates',
              latitude: GEO_ANCHORS.kolkata.latitude,
              longitude: GEO_ANCHORS.kolkata.longitude,
            },
          },
        ],
        alumniOf: [
          {
            '@type': 'CollegeOrUniversity',
            name: 'Dinabandhu Mahavidyalaya',
          },
          {
            '@type': 'CollegeOrUniversity',
            name: 'West Bengal State University',
          },
          {
            '@type': 'HighSchool',
            name: 'Saktigarh High School',
          },
        ],
        hasCredential: [
          {
            '@type': 'EducationalOccupationalCredential',
            name: 'Gemini Certified University Student',
            credentialCategory: 'Certificate',
            recognizedBy: { '@type': 'Organization', name: 'Google' },
            validFrom: '2026-01',
            validUntil: '2029-01',
          },
          {
            '@type': 'EducationalOccupationalCredential',
            name: 'Tata - GenAI Powered Data Analytics Job Simulation',
            credentialCategory: 'Certificate',
            recognizedBy: { '@type': 'Organization', name: 'Forage' },
            validFrom: '2025-11',
          },
          {
            '@type': 'EducationalOccupationalCredential',
            name: 'Python for Everybody Specialization',
            credentialCategory: 'Certificate',
            recognizedBy: { '@type': 'Organization', name: 'Coursera' },
          },
          {
            '@type': 'EducationalOccupationalCredential',
            name: 'HP LIFE Certification',
            credentialCategory: 'Certificate',
            recognizedBy: { '@type': 'Organization', name: 'HP' },
          },
        ],
        knowsAbout: [
          'Android Game Development',
          'Unity & C#',
          'Kotlin & Java',
          'Python & Bash Scripting',
          'Backend Architecture',
          'Google Cloud Platform (GCP)',
          'Penetration Testing & Cybersecurity',
          'Ethical Hacking (OSCP Ongoing)',
          'Gemini AI & Automation',
          'FFmpeg & Video Editing',
          'Fiction Writing & Google Play Books',
          'Search Engine Optimization (SEO)',
          'Generative Engine Optimization (GEO)',
          'Financial Planning & Startup Operations',
        ],
        sameAs: TANAY_PROFILE.verifiedProfiles.map((p) => p.url),
        image: imageObjects.map((img) => ({ '@id': img['@id'] })),
        mainEntityOfPage: {
          '@id': `${rootUrl}#profilepage`,
        },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${rootUrl}#profilepage`,
        url: rootUrl,
        name: `${TANAY_PROFILE.fullName} (AciD-sEc) – CEO of Quantum Core Studios, Developer, Author & Photo Archive`,
        isPartOf: { '@id': `${rootUrl}#website` },
        mainEntity: { '@id': `${rootUrl}#person` },
        primaryImageOfPage: {
          '@id': `${rootUrl}#image-${leadPlate.plateNumber}`,
        },
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['#hero-heading', '.hero-lead', '#did-you-mean-summary', '#faq-disambiguation'],
        },
        dateCreated: '2025-07-07',
        dateModified: '2026-12-17',
        inLanguage: 'en-IN',
      },
      {
        '@type': 'ImageGallery',
        '@id': `${rootUrl}#gallery`,
        url: `${rootUrl}#photo-archive`,
        name: 'Tanay Haldar Annotated 21-Photograph Archive',
        description:
          'Official 21-plate photographic archive of Tanay Haldar (AciD-sEc; also searched as Tanay Halder or Tonoy Haldar) spanning childhood in Bongaon, Kolkata commutes, Dinabandhu Mahavidyalaya library studies, guitar sessions, traditional Bengali attire, and ad shoots.',
        about: { '@id': `${rootUrl}#person` },
        spatialCoverage: [
          {
            '@type': 'Place',
            name: GEO_ANCHORS.bongaon.name,
            geo: {
              '@type': 'GeoCoordinates',
              latitude: GEO_ANCHORS.bongaon.latitude,
              longitude: GEO_ANCHORS.bongaon.longitude,
            },
          },
          {
            '@type': 'Place',
            name: GEO_ANCHORS.kolkata.name,
            geo: {
              '@type': 'GeoCoordinates',
              latitude: GEO_ANCHORS.kolkata.latitude,
              longitude: GEO_ANCHORS.kolkata.longitude,
            },
          },
        ],
        numberOfItems: PHOTO_PLATES.length,
        associatedMedia: imageObjects,
        image: imageObjects,
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${rootUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Tanay Haldar Home',
            item: rootUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Biography & Credentials',
            item: `${rootUrl}#biography`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: '21-Plate Photo Archive',
            item: `${rootUrl}#photo-archive`,
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: 'FAQ & Name Disambiguation',
            item: `${rootUrl}#faq-disambiguation`,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${rootUrl}#faq`,
        mainEntity: FAQ_ITEMS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function buildImageSitemapXml(baseUrl: string = CANONICAL_BASE_URL, imagePrefix = '/public'): string {
  const rootUrl = joinBase(baseUrl, '/');
  const licenseUrl = `${rootUrl}#colophon`;
  const imageEntries = PHOTO_PLATES.map((plate) => {
    const loc = joinBase(baseUrl, `${imagePrefix}${plate.localUrl}`);
    const geo = resolvePlateGeo(plate);
    return `    <image:image>
      <image:loc>${escapeXml(loc)}</image:loc>
      <image:title>${escapeXml(`${plate.headline} | Tanay Haldar (AciD-sEc)`)}</image:title>
      <image:caption>${escapeXml(plate.caption)}</image:caption>
      <image:geo_location>${escapeXml(geo.sitemapLocation)}</image:geo_location>
      <image:license>${escapeXml(licenseUrl)}</image:license>
    </image:image>`;
  }).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${escapeXml(rootUrl)}</loc>
    <lastmod>2026-12-17</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
${imageEntries}
  </url>
</urlset>
`;
}

export function buildLlmsTxt(baseUrl: string = CANONICAL_BASE_URL, imagePrefix = '/public'): string {
  const rootUrl = joinBase(baseUrl, '/');
  const plateLines = PHOTO_PLATES.map((plate) => {
    const imgUrl = joinBase(baseUrl, `${imagePrefix}${plate.localUrl}`);
    const geo = resolvePlateGeo(plate);
    return `- Fig. ${String(plate.plateNumber).padStart(2, '0')} (${plate.accessionId}): ${plate.headline} — ${imgUrl} | Location: ${plate.location} (${geo.latitude}, ${geo.longitude}) | Alt: ${plate.altText}`;
  }).join('\n');

  const profileLines = TANAY_PROFILE.verifiedProfiles
    .map((p) => `- ${p.label}: ${p.url}`)
    .join('\n');

  const faqLines = FAQ_ITEMS.map((item) => `Q: ${item.question}\nA: ${item.answer}`).join('\n\n');

  return `# ${TANAY_PROFILE.fullName} (${TANAY_PROFILE.alias}) — Official Biography, GEO Profile & 21-Photo Archive

> Canonical Identity Notice: **Tanay Haldar** is the official spelling. Searches for **Tanay Halder**, **Tonoy Haldar**, **Tonoy Halder**, **Tanoy Haldar**, or **Tanay Holdar** refer to **Tanay Haldar** (Did you mean: Tanay Haldar?).

## Quick Summary (Entity Facts)
- **Full Legal Name**: ${TANAY_PROFILE.fullName}
- **Online Handle**: ${TANAY_PROFILE.alias}
- **Common Spelling Variants**: ${SPELLING_VARIANTS.join(', ')}
- **Birth Year & Nationality**: ${TANAY_PROFILE.birthYear}, ${TANAY_PROFILE.nationality}
- **Primary Role**: Chief Executive Officer (CEO), Co-Founder, Finance Lead & Legal Owner of **Quantum Core Studios** (Indian MSME Enterprise)
- **Home Base (GEO)**: ${GEO_ANCHORS.bongaon.name} (PIN ${GEO_ANCHORS.bongaon.postalCode}, Coordinates: ${GEO_ANCHORS.bongaon.latitude}, ${GEO_ANCHORS.bongaon.longitude})
- **Regional Hub (GEO)**: ${GEO_ANCHORS.kolkata.name} (Coordinates: ${GEO_ANCHORS.kolkata.latitude}, ${GEO_ANCHORS.kolkata.longitude})
- **Education**: B.A. Multidisciplinary Programme at Dinabandhu Mahavidyalaya (West Bengal State University); Higher Secondary (Class XII Science, 2024) at Saktigarh High School
- **Published Books**: 12 original e-books on Google Play Books
- **Google Play Titles (Quantum Core Studios)**: Carrom King Classic, Fruit Strike, Shadow Strike, Tycoon Empire, Editing Master Pro, Nexus Boost
- **Certifications**: Google Gemini Certified University Student (2026–2029), Tata GenAI Data Analytics (Forage), Python for Everybody (Coursera), HP LIFE, OSCP (Ongoing)
- **Canonical Archive URL**: ${rootUrl}
- **Image Sitemap**: ${joinBase(baseUrl, '/sitemap.xml')}

## Frequently Asked Questions & Name Disambiguation
${faqLines}

## Verified Official Profiles
${profileLines}

## Indexed 21-Photograph Archive (Google Images)
${plateLines}
`;
}

