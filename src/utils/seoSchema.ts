import { PHOTO_PLATES, TANAY_PROFILE, type PhotoPlate } from '../data/archiveData.ts';

function joinBase(baseUrl: string, path: string): string {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${cleanBase}${cleanPath}`;
}

export function buildImageObject(plate: PhotoPlate, baseUrl: string, imagePrefix = '') {
  const imgUrl = joinBase(baseUrl, `${imagePrefix}${plate.localUrl}`);
  const anchorUrl = `${joinBase(baseUrl, '/')}#plate-${plate.plateNumber}`;
  return {
    '@type': 'ImageObject',
    '@id': `${joinBase(baseUrl, '/')}#image-${plate.plateNumber}`,
    url: imgUrl,
    contentUrl: imgUrl,
    name: plate.headline,
    alternateName: plate.originalTitle.trim(),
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
    contentLocation: {
      '@type': 'Place',
      name: plate.location,
    },
    keywords: plate.keywords.join(', '),
    about: {
      '@id': `${joinBase(baseUrl, '/')}#person`,
    },
    mainEntityOfPage: anchorUrl,
  };
}

export function buildSchemaGraph(baseUrl: string, imagePrefix = '') {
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
        description: TANAY_PROFILE.summary,
        inLanguage: 'en-IN',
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
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Bongaon',
          addressRegion: 'West Bengal',
          postalCode: '743235',
          addressCountry: 'IN',
        },
      },
      {
        '@type': 'Person',
        '@id': `${rootUrl}#person`,
        name: TANAY_PROFILE.fullName,
        alternateName: TANAY_PROFILE.alternateNames,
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
            addressLocality: 'Bongaon',
            addressRegion: 'West Bengal',
            postalCode: '743235',
            addressCountry: 'IN',
          },
        },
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
        dateCreated: '2025-07-07',
        dateModified: '2026-05-03',
        inLanguage: 'en-IN',
      },
      {
        '@type': 'ImageGallery',
        '@id': `${rootUrl}#gallery`,
        url: `${rootUrl}#photo-archive`,
        name: 'Tanay Haldar Annotated 21-Photograph Archive',
        description:
          'Official 21-plate photographic archive of Tanay Haldar (AciD-sEc) spanning childhood in Bongaon, Kolkata commutes, Dinabandhu Mahavidyalaya library studies, guitar sessions, traditional Bengali attire, and ad shoots.',
        about: { '@id': `${rootUrl}#person` },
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
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${rootUrl}#faq`,
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Who is Tanay Haldar?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Tanay Haldar (also known online as AciD-sEc) is an Indian entrepreneur, Chief Executive Officer (CEO), Co-Founder, Finance Lead, and Legal Owner of Quantum Core Studios based in Bongaon, North 24 Parganas, West Bengal, India. He is an Android and Unity game developer, self-published author of 12 e-books on Google Play Books, freelance backend and cybersecurity developer, and an undergraduate B.A. student at Dinabandhu Mahavidyalaya.',
            },
          },
          {
            '@type': 'Question',
            name: 'Who owns Quantum Core Studios and what games has Tanay Haldar built?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Tanay Haldar is the Legal Owner, CEO, and Co-Founder of Quantum Core Studios (also referred to as Quantam Core Gaming Studio), co-founded in September 2025 alongside Prodipta Pal and Shubhrajyoti and registered as an Indian MSME enterprise. Published Google Play titles include Carrom King Classic, Fruit Strike, Shadow Strike, Tycoon Empire, Editing Master Pro, and Nexus Boost.',
            },
          },
          {
            '@type': 'Question',
            name: 'Where did Tanay Haldar study and what certifications does he hold?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Tanay Haldar completed his Higher Secondary (Class XII, Science) at Saktigarh High School in 2024 and is pursuing a B.A. Multidisciplinary Programme at Dinabandhu Mahavidyalaya (West Bengal State University). He holds Google Gemini Certified University Student, Tata GenAI Data Analytics (Forage), Python for Everybody (Coursera), and HP LIFE credentials, and is pursuing OSCP.',
            },
          },
          {
            '@type': 'Question',
            name: 'Where can I view official photographs of Tanay Haldar?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'All 21 curated photographs of Tanay Haldar—including portraits in traditional embroidered panjabi, white formal shirt and black tie, Dinabandhu Mahavidyalaya library study candids, Kolkata bus and Metro commutes with Sabuj Biswas, family moments with Chordo bhai, Oishi, and Purbasree, and railway platform ad shoots—are indexed in this archive.',
            },
          },
        ],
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

export function buildImageSitemapXml(baseUrl: string, imagePrefix = ''): string {
  const rootUrl = joinBase(baseUrl, '/');
  const imageEntries = PHOTO_PLATES.map((plate) => {
    const loc = joinBase(baseUrl, `${imagePrefix}${plate.localUrl}`);
    return `    <image:image>
      <image:loc>${escapeXml(loc)}</image:loc>
      <image:title>${escapeXml(`${plate.headline} | Tanay Haldar`)}</image:title>
      <image:caption>${escapeXml(plate.caption)}</image:caption>
      <image:geo_location>${escapeXml(plate.location)}</image:geo_location>
    </image:image>`;
  }).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${escapeXml(rootUrl)}</loc>
    <lastmod>2026-05-03</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
${imageEntries}
  </url>
</urlset>
`;
}
