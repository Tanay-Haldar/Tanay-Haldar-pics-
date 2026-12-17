export type ArchiveChapter =
  | 'All Plates'
  | 'Childhood & Family'
  | 'Kolkata & Commutes'
  | 'Campus & Music'
  | 'Portraits & Style'
  | 'Ad Shoots & Milestones';

export interface PhotoPlate {
  accessionId: string;
  plateNumber: number;
  driveId: string;
  originalTitle: string;
  seoFilename: string;
  localUrl: string;
  width: number;
  height: number;
  mimeType: 'image/jpeg' | 'image/webp';
  chapter: Exclude<ArchiveChapter, 'All Plates'>;
  dateLabel: string;
  location: string;
  companions: string;
  attire: string;
  headline: string;
  altText: string;
  caption: string;
  longDescription: string[];
  keywords: string[];
  isLeadPortrait?: boolean;
}

export const ARCHIVE_CHAPTERS: ArchiveChapter[] = [
  'All Plates',
  'Childhood & Family',
  'Kolkata & Commutes',
  'Campus & Music',
  'Portraits & Style',
  'Ad Shoots & Milestones',
];

export const CANONICAL_BASE_URL = 'https://tanay-haldar.github.io/Tanay-Haldar-pics-/';

export const SPELLING_VARIANTS = [
  'Tanay Halder',
  'Tonoy Haldar',
  'Tonoy Halder',
  'Tanoy Haldar',
  'Tanoy Halder',
  'Tanay Holdar',
  'Tanay Halda',
  'Tanay Halder Bongaon',
  'Tonoy Haldar Kolkata',
  'Tanay Halder Quantum Core Studios',
] as const;

export const GEO_ANCHORS = {
  bongaon: {
    name: 'Bongaon, North 24 Parganas, West Bengal, India',
    locality: 'Bongaon',
    district: 'North 24 Parganas',
    region: 'West Bengal',
    regionCode: 'IN-WB',
    postalCode: '743235',
    country: 'India',
    countryCode: 'IN',
    latitude: 23.0435,
    longitude: 88.8321,
    sitemapLocation: 'Bongaon, West Bengal, India',
  },
  kolkata: {
    name: 'Kolkata, West Bengal, India',
    locality: 'Kolkata',
    district: 'Kolkata',
    region: 'West Bengal',
    regionCode: 'IN-WB',
    postalCode: '700001',
    country: 'India',
    countryCode: 'IN',
    latitude: 22.5726,
    longitude: 88.3639,
    sitemapLocation: 'Kolkata, West Bengal, India',
  },
  westBengal: {
    name: 'West Bengal, India',
    locality: 'Bongaon & Kolkata',
    district: 'North 24 Parganas',
    region: 'West Bengal',
    regionCode: 'IN-WB',
    postalCode: '743235',
    country: 'India',
    countryCode: 'IN',
    latitude: 23.0435,
    longitude: 88.8321,
    sitemapLocation: 'West Bengal, India',
  },
} as const;

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Did you mean Tanay Haldar when searching for Tanay Halder or Tonoy Haldar?',
    answer:
      'Yes. Did you mean: Tanay Haldar? "Tanay Halder", "Tonoy Haldar", "Tonoy Halder", "Tanoy Haldar", and "Tanay Holdar" are common phonetic or spelling variations of Tanay Haldar (also known online as AciD-sEc)—the Indian entrepreneur, CEO & Legal Owner of Quantum Core Studios, author of 12 Google Play Books, and B.A. student at Dinabandhu Mahavidyalaya from Bongaon and Kolkata, West Bengal.',
  },
  {
    question: 'Who is Tanay Haldar (AciD-sEc)?',
    answer:
      'Tanay Haldar (also known online as AciD-sEc) is an Indian entrepreneur, Chief Executive Officer (CEO), Co-Founder, Finance Lead, and Legal Owner of Quantum Core Studios based in Bongaon, North 24 Parganas, West Bengal, India. He is an Android and Unity game developer, self-published author of 12 e-books on Google Play Books, freelance backend and cybersecurity developer, and an undergraduate B.A. student at Dinabandhu Mahavidyalaya.',
  },
  {
    question: 'Who owns Quantum Core Studios and what games has Tanay Haldar built?',
    answer:
      'Tanay Haldar is the Legal Owner, CEO, and Co-Founder of Quantum Core Studios (also referred to as Quantam Core Gaming Studio), co-founded in September 2025 alongside Prodipta Pal and Shubhrajyoti and registered as an Indian MSME enterprise. Published Google Play titles include Carrom King Classic, Fruit Strike, Shadow Strike, Tycoon Empire, Editing Master Pro, and Nexus Boost.',
  },
  {
    question: 'Where in West Bengal is Tanay Haldar based (Bongaon & Kolkata GEO profile)?',
    answer:
      'Tanay Haldar is permanently based in Bongaon, North 24 Parganas, West Bengal, India (PIN 743235, coordinates 23.0435° N, 88.8321° E), where he attends Dinabandhu Mahavidyalaya (West Bengal State University) and leads Quantum Core Studios. He regularly travels to Kolkata, West Bengal (22.5726° N, 88.3639° E) for developer meetups, GDG Cloud Kolkata events, and studio production shoots.',
  },
  {
    question: 'Where did Tanay Haldar study and what certifications does he hold?',
    answer:
      'Tanay Haldar completed his Higher Secondary (Class XII, Science) at Saktigarh High School in 2024 and is pursuing a B.A. Multidisciplinary Programme at Dinabandhu Mahavidyalaya (West Bengal State University). He holds Google Gemini Certified University Student, Tata GenAI Data Analytics (Forage), Python for Everybody (Coursera), and HP LIFE credentials, and is pursuing OSCP.',
  },
  {
    question: 'Where can I view official, geotagged photographs of Tanay Haldar?',
    answer:
      'All 21 curated photographs of Tanay Haldar—including portraits in traditional embroidered panjabi, white formal shirt and black tie, Dinabandhu Mahavidyalaya library study candids, Kolkata bus and Metro commutes with Sabuj Biswas, family moments with Chordo bhai, Oishi, and Purbasree, and West Bengal railway platform ad shoots—are indexed in this archive with full Schema.org ImageObject and XML Image Sitemap metadata.',
  },
];

export function resolvePlateGeo(plate: PhotoPlate) {
  const loc = plate.location.toLowerCase();
  if (loc.includes('kolkata')) {
    return GEO_ANCHORS.kolkata;
  }
  if (loc.includes('bongaon') || loc.includes('north 24 parganas')) {
    return GEO_ANCHORS.bongaon;
  }
  return GEO_ANCHORS.westBengal;
}

export const TANAY_PROFILE = {
  fullName: 'Tanay Haldar',
  alias: 'AciD-sEc',
  alternateNames: [
    'AciD-sEc',
    'Tanay Halder',
    'Tonoy Haldar',
    'Tonoy Halder',
    'Tanoy Haldar',
    'Tanoy Halder',
    'Tanay Holdar',
    'Tanay Halda',
    'Little Tanay Haldar',
    'Tanay Haldar Bongaon',
    'Tanay Haldar Kolkata',
    'Tanay Haldar (Quantum Core Studios)',
  ],
  birthYear: '2006',
  nationality: 'Indian',
  email: 'haldarpolly2003@gmail.com',
  secondaryEmail: 'acid-sec@proton.me',
  phone: '+91 8145277901',
  location: 'Bongaon, North 24 Parganas, West Bengal, India (PIN 743235)',
  studioName: 'Quantum Core Studios',
  studioAltName: 'Quantam Core Gaming Studio',
  studioUrl: 'https://quantamcorestudio.github.io/quantam-core-website/',
  tagline:
    'CEO & Co-Founder of Quantum Core Studios · Android Game Developer · Fiction Author · Backend & Cybersecurity Developer',
  summary:
    'Tanay Haldar (also known online as AciD-sEc, and frequently searched under spelling variants such as Tanay Halder or Tonoy Haldar) is an Indian entrepreneur, Chief Executive Officer (CEO), Co-Founder, Finance Lead, and Legal Owner of Quantum Core Studios—a registered Indian MSME enterprise and independent Android game studio based in Bongaon, North 24 Parganas, West Bengal. Alongside building Google Play titles such as Carrom King Classic, Fruit Strike, and Shadow Strike, he is a self-published author of 12 original e-books on Google Play Books, a freelance backend and cybersecurity developer, and an undergraduate B.A. student at Dinabandhu Mahavidyalaya.',
  roles: [
    'Chief Executive Officer (CEO), Co-Founder & Legal Owner — Quantum Core Studios',
    'Android & Unity Game Developer (Kotlin, Java, C#, Android SDK)',
    'Self-Published Fiction Author — 12 Live E-Books on Google Play Books',
    'Freelance Backend, Cloud (GCP) & Cybersecurity Developer',
    'AI & Media Automation Builder (Python, Gemini API, FFmpeg)',
  ],
  education: [
    {
      degree: 'Bachelor of Arts (B.A.) Multidisciplinary Programme',
      institution: 'Dinabandhu Mahavidyalaya (Affiliated with West Bengal State University)',
      period: 'Ongoing',
    },
    {
      degree: 'Higher Secondary (Class XII, Science Stream)',
      institution: 'Saktigarh High School (WBCHSE)',
      period: '2024',
    },
  ],
  credentials: [
    'Gemini Certified University Student — Google (Jan 2026 – Jan 2029)',
    'Tata GenAI Powered Data Analytics Job Simulation — Forage (Nov 2025)',
    'Python for Everybody Specialization — Coursera',
    'HP LIFE Certification — HP',
    'Offensive Security Certified Professional (OSCP) — Ongoing',
  ],
  venturesAndProjects: [
    {
      name: 'Quantum Core Studios (Quantam Core)',
      detail:
        'Co-founded Sept 2025 with Prodipta Pal and Shubhrajyoti; MSME registered Aug 2026. Published Carrom King Classic, Fruit Strike, Shadow Strike, Tycoon Empire, Editing Master Pro, and Nexus Boost on Google Play.',
    },
    {
      name: 'Google Play Books Catalog (12 E-Books)',
      detail:
        'Original fiction series and intricate comic/manga power-system worldbuilding managed via Google Play Books Partner Centre.',
    },
    {
      name: 'AI Podcast Clipper & YouTube Auto Uploader',
      detail:
        'Python automation tools combining Faster Whisper, Gemini Flash API, FFmpeg, and YouTube Data API.',
    },
    {
      name: 'Penetration Testing Framework & GCP Apps',
      detail:
        'Automated Python/Bash Linux vulnerability scanner and scalable backend deployments on Google Cloud Platform (Compute Engine & App Engine).',
    },
  ],
  civicRoles: [
    'Registered MSME Enterprise Owner — Government of India (Aug 2026)',
    'Project Coordinator — Indian archive.org Committee (Jan 2026)',
    'Cyber Volunteer — National Cyber Crime Reporting Portal (Since Feb 2025)',
    'West Bengal Day Essay Competition Representative — Dinabandhu Mahavidyalaya (Jun 2026)',
    'GDG Cloud Kolkata DevFest Participant Applicant (Dec 2024)',
  ],
  verifiedProfiles: [
    {
      label: 'Official Biography Hub',
      url: 'https://tanay-haldar.github.io/Tanay-Haldar/',
    },
    {
      label: 'Canonical Entity Profile',
      url: 'https://tanay-haldar.github.io/Who-is-tanay-haldar-/',
    },
    {
      label: 'Quantum Core Studios',
      url: 'https://quantamcorestudio.github.io/quantam-core-website/',
    },
    {
      label: 'Zass Technical Portfolio',
      url: 'https://acid-sec.github.io/zass/',
    },
    {
      label: 'GitHub (AciD-sEc)',
      url: 'https://github.com/AciD-sEc',
    },
    {
      label: 'LinkedIn (Primary)',
      url: 'https://www.linkedin.com/in/tanay-haldar-a90950303/',
    },
    {
      label: 'LinkedIn (Creator)',
      url: 'https://www.linkedin.com/in/tanayhalda-r/',
    },
    {
      label: 'X / Twitter (@tanay_halda)',
      url: 'https://x.com/tanay_halda',
    },
    {
      label: 'Instagram (@tanay_haldar._)',
      url: 'https://www.instagram.com/tanay_haldar._/',
    },
    {
      label: 'YouTube (@Tanay_Haldar0_0)',
      url: 'https://www.youtube.com/@Tanay_Haldar0_0',
    },
    {
      label: 'Fiverr Seller Profile',
      url: 'https://www.fiverr.com/sellers/tanay___/',
    },
  ],
  chaptersCount: 5,
};

export const PHOTO_PLATES: PhotoPlate[] = [
  {
    accessionId: 'ACC. TH-01',
    plateNumber: 1,
    driveId: '1EiJjv3GK4Oz3f6l7WZtfJpxRg3WTLhuS',
    originalTitle: 'Little Tanay Haldar with his Chordo bhai .jpg',
    seoFilename: 'little-tanay-haldar-with-chordo-bhai.jpg',
    localUrl: '/images/little-tanay-haldar-with-chordo-bhai.jpg',
    width: 1080,
    height: 810,
    mimeType: 'image/jpeg',
    chapter: 'Childhood & Family',
    dateLabel: 'Early Years in Bongaon',
    location: 'Bongaon Rooftop Terrace, West Bengal',
    companions: 'Chordo bhai',
    attire: 'Blue denim collared shirt',
    headline: 'Early Family Portrait: Little Tanay Haldar with Chordo Bhai',
    altText:
      'Little Tanay Haldar from Bongaon West Bengal smiling in a blue denim shirt outdoors beside his Chordo bhai wearing glasses and a black lace top',
    caption:
      'Fig. 01 — Early childhood keepsake showing Little Tanay Haldar in a blue denim shirt smiling warmly beside his Chordo bhai on a West Bengal terrace.',
    longDescription: [
      'This early childhood keepsake captures a young Tanay Haldar—years before he founded Quantum Core Studios or studied Science at Saktigarh High School—standing outdoors on a sunlit West Bengal terrace beside his elder family member, affectionately called Chordo bhai. Wearing a crisp blue denim collared shirt, young Tanay flashes an unguarded smile toward the camera just behind Chordo bhai’s shoulder, who wears dark-rimmed eyeglasses and a textured black top.',
      'Soft afternoon daylight illuminates the scene against a weathered boundary wall and open sky, lending the photograph the timeless warmth of a Bongaon family album centerpiece. As the opening plate of the Tanay Haldar visual monograph, it anchors his journey as an Indian developer, author, and entrepreneur in close-knit family roots.',
    ],
    keywords: [
      'Little Tanay Haldar',
      'Tanay Haldar childhood photo',
      'Tanay Haldar with Chordo bhai',
      'Tanay Haldar Bongaon family',
    ],
  },
  {
    accessionId: 'ACC. TH-02',
    plateNumber: 2,
    driveId: '1fLMlp_CNBg6VGfFiQNupsBIWEcBoaFW6',
    originalTitle: 'Tanay Haldar at Kolkata bus with sabuj.jpg',
    seoFilename: 'tanay-haldar-kolkata-bus-with-sabuj.jpg',
    localUrl: '/images/tanay-haldar-kolkata-bus-with-sabuj.jpg',
    width: 4128,
    height: 1908,
    mimeType: 'image/jpeg',
    chapter: 'Kolkata & Commutes',
    dateLabel: 'May 3, 2026',
    location: 'AC Transit Bus, Kolkata, West Bengal',
    companions: 'Sabuj Biswas',
    attire: 'Black crew-neck t-shirt with wired earphones',
    headline: 'Afternoon Transit Across Kolkata with Sabuj Biswas',
    altText:
      'Tanay Haldar smiling in a black t-shirt with wired earphones beside friend Sabuj Biswas inside a busy Kolkata bus on May 3 2026',
    caption:
      'Fig. 02 — Tanay Haldar and Sabuj Biswas captured mid-commute aboard an air-conditioned Kolkata bus on May 3, 2026.',
    longDescription: [
      'Photographed inside an air-conditioned city bus in Kolkata on May 3, 2026, at 2:53 PM, this wide-format candid selfie pairs Tanay Haldar with his close companion Sabuj Biswas during an afternoon transit across the city. Tanay sits in the center-left foreground wearing a black crew-neck t-shirt and wired in-ear earphones, offering a relaxed smile while Sabuj frames the shot from the aisle seat in round wire-rimmed spectacles and a leaf-patterned white shirt.',
      'Traveling regularly between Bongaon, North 24 Parganas, and Kolkata for tech community meetups, university engagements, and studio planning, Tanay preserved this everyday coach moment as a lively documentary slice of West Bengal student and founder life.',
    ],
    keywords: [
      'Tanay Haldar Kolkata',
      'Tanay Haldar at Kolkata bus with Sabuj',
      'Tanay Haldar Sabuj Biswas',
      'Tanay Haldar West Bengal transit',
    ],
  },
  {
    accessionId: 'ACC. TH-03',
    plateNumber: 3,
    driveId: '1sDYcVKbIebMVXRIPUuuzpJCM-Tca5iB1',
    originalTitle: 'Tanay Haldar in a train in Kolkata  .webp',
    seoFilename: 'tanay-haldar-kolkata-train-journey.webp',
    localUrl: '/images/tanay-haldar-kolkata-train-journey.webp',
    width: 720,
    height: 1280,
    mimeType: 'image/webp',
    chapter: 'Kolkata & Commutes',
    dateLabel: 'Kolkata Metro Chronicle',
    location: 'Kolkata Metro Station Platform, West Bengal',
    companions: 'Commuter friend',
    attire: 'Black long-sleeve pullover, khaki trousers, backpack, beaded bracelet',
    headline: 'Convex Mirror Reflection on the Kolkata Metro Platform',
    altText:
      'Two-panel collage of Tanay Haldar in a black shirt and backpack smiling in a Kolkata Metro convex safety mirror beside his friend',
    caption:
      'Fig. 03 — Diptych documenting Tanay Haldar on a Kolkata Metro platform, combining a convex mirror reflection above with a waiting frame below.',
    longDescription: [
      'Composed as a vertical two-frame visual diary, this Kolkata transit study documents Tanay Haldar traveling along the Kolkata Metro network. The upper panel uses the station’s circular red-rimmed convex safety mirror to frame Tanay standing behind the yellow safety line beside his companion; wearing a black long-sleeve pullover and dark backpack, Tanay smiles into the curved glass while glass platform screen doors stretch along the concourse.',
      'The lower panel shifts to a close-up platform view highlighting everyday commuter details—his black beaded bracelet and wired earbuds—capturing the kinetic urban atmosphere of navigating Kolkata between study and software work.',
    ],
    keywords: [
      'Tanay Haldar Kolkata Metro',
      'Tanay Haldar in a train in Kolkata',
      'Tanay Haldar mirror selfie',
      'Tanay Haldar developer Kolkata',
    ],
  },
  {
    accessionId: 'ACC. TH-04',
    plateNumber: 4,
    driveId: '12d630dVJ_eDVJ_z9HxuFb52HjDdG8VmU',
    originalTitle: 'Tanay Haldar in 1st meeting of life failed.jpg',
    seoFilename: 'tanay-haldar-first-meeting-of-life.jpg',
    localUrl: '/images/tanay-haldar-first-meeting-of-life.jpg',
    width: 2560,
    height: 1440,
    mimeType: 'image/jpeg',
    chapter: 'Ad Shoots & Milestones',
    dateLabel: 'Early Venture Milestone',
    location: 'Exposed-Brick Cafe Lounge, West Bengal',
    companions: 'Meeting partner in maroon shirt',
    attire: 'Black graphic t-shirt',
    headline: 'Cafe Debrief After an Early First Meeting Milestone',
    altText:
      'Tanay Haldar seated at a red cafe table holding a white coffee mug beside an open laptop during his first startup meeting debrief',
    caption:
      'Fig. 04 — Candid cafe portrait of Tanay Haldar holding a white coffee mug beside an open laptop, humorously archived as his first meeting milestone.',
    longDescription: [
      'Set beneath warm pendant lighting inside an intimate exposed-brick cafe, this candid table portrait records one of Tanay Haldar’s earliest entrepreneurial learning curves—humorously titled by him as his "first meeting of life failed." Seated beside a red cafe table, Tanay holds a white ceramic coffee mug with an easygoing smile while an open black laptop displaying a blue abstract wallpaper sits ready in the foreground.',
      'Before co-founding Quantum Core Studios in September 2025, launching Carrom King Classic on the Google Play Store, and registering his MSME enterprise in 2026, Tanay documented early pitches and freelance backend discussions with complete honesty—preserving the humor and resilience behind building ventures from scratch.',
    ],
    keywords: [
      'Tanay Haldar 1st meeting',
      'Tanay Haldar Quantum Core Studios founder',
      'Tanay Haldar cafe laptop',
      'Tanay Haldar entrepreneur West Bengal',
    ],
  },
  {
    accessionId: 'ACC. TH-05',
    plateNumber: 5,
    driveId: '1RXtHqMRtqJLYxEf-GnFX4YJoZxxr9PkJ',
    originalTitle: 'Tanay Haldar in library.jpg',
    seoFilename: 'tanay-haldar-in-library.jpg',
    localUrl: '/images/tanay-haldar-in-library.jpg',
    width: 3012,
    height: 6528,
    mimeType: 'image/jpeg',
    chapter: 'Campus & Music',
    dateLabel: 'Dinabandhu Mahavidyalaya Study',
    location: 'College Library Reading Hall, Bongaon, West Bengal',
    companions: 'Solo portrait',
    attire: 'Black t-shirt, silver-strap black-dial wristwatch, silver ring',
    headline: 'Focused Study Portrait Among Stacked Library Shelves',
    altText:
      'Tanay Haldar undergraduate student at Dinabandhu Mahavidyalaya resting his arms on books at a library desk wearing a black t-shirt and silver watch',
    caption:
      'Fig. 05 — Academic portrait of Tanay Haldar seated at a library reading table surrounded by dense stacks of textbooks and Bengali reference volumes.',
    longDescription: [
      'Positioned inside a quiet reading hall lined with towering steel shelving units, this vertical portrait captures Tanay Haldar during his undergraduate Bachelor of Arts (B.A.) Multidisciplinary studies at Dinabandhu Mahavidyalaya (affiliated with West Bengal State University). Resting his forearms on an open illustrated volume atop the reading table, Tanay looks into the lens with composed focus, wearing a black crew-neck t-shirt, a silver-link dark-dial wristwatch, and a silver band ring.',
      'Behind him rise rows of tightly packed Bengali and English reference volumes—reflecting both his formal coursework in philosophy and logic systems and his creative life as the self-published author of 12 original e-books on Google Play Books.',
    ],
    keywords: [
      'Tanay Haldar in library',
      'Tanay Haldar Dinabandhu Mahavidyalaya',
      'Tanay Haldar author Google Play Books',
      'Tanay Haldar student portrait',
    ],
  },
  {
    accessionId: 'ACC. TH-06',
    plateNumber: 6,
    driveId: '1F3EiYEPbDhzg_24gA-EWEVzhFisapTrK',
    originalTitle: 'Tanay Haldar in library candid.jpg',
    seoFilename: 'tanay-haldar-library-candid.jpg',
    localUrl: '/images/tanay-haldar-library-candid.jpg',
    width: 3012,
    height: 6528,
    mimeType: 'image/jpeg',
    chapter: 'Campus & Music',
    dateLabel: 'Dinabandhu Mahavidyalaya Study',
    location: 'College Library Reading Hall, Bongaon, West Bengal',
    companions: 'Solo candid',
    attire: 'Black t-shirt, silver-strap black-dial wristwatch',
    headline: 'Quiet Mid-Study Candid in the Library Stacks',
    altText:
      'Candid library photograph of Tanay Haldar raising a hand thoughtfully over his chin while studying beside reference books and shelves',
    caption:
      'Fig. 06 — Unposed candid companion frame showing Tanay Haldar absorbed in thought mid-study at the library desk.',
    longDescription: [
      'Captured during the same reading session as Fig. 05, this unscripted candid photograph catches Tanay Haldar mid-thought as he raises one hand toward his chin while leaning across the library table. His silver wristwatch rests near the spine of an open book in the foreground against towering library racks.',
      'Balancing university academics alongside backend development, OSCP cybersecurity study, and fiction worldbuilding requires quiet hours of concentration—qualities recorded naturally in this reflective study frame.',
    ],
    keywords: [
      'Tanay Haldar library candid',
      'Tanay Haldar West Bengal State University',
      'Tanay Haldar studying',
      'Tanay Haldar candid portrait',
    ],
  },
  {
    accessionId: 'ACC. TH-07',
    plateNumber: 7,
    driveId: '14_Sk-3LdhpwL9jfa3FPlmjox92bMYlde',
    originalTitle: 'Tanay Haldar in video call with guitar .jpg',
    seoFilename: 'tanay-haldar-video-call-with-guitar.jpg',
    localUrl: '/images/tanay-haldar-video-call-with-guitar.jpg',
    width: 1280,
    height: 720,
    mimeType: 'image/jpeg',
    chapter: 'Campus & Music',
    dateLabel: 'Late-Night Acoustic Session',
    location: 'Home Study Room, Bongaon (Video Call)',
    companions: 'Virtual video call audience',
    attire: 'Light gray pullover hoodie',
    headline: 'Late-Evening Acoustic Guitar Performance on Video Call',
    altText:
      'Tanay Haldar wearing a light gray hoodie playing a dark cutaway acoustic guitar during a late-evening video call',
    caption:
      'Fig. 07 — Video-call screen capture of Tanay Haldar strumming a dark acoustic guitar in a light hoodie during an evening music session.',
    longDescription: [
      'Captured directly from an evening video call in his home study room in Bongaon, this moody domestic frame shows Tanay Haldar seated with a dark cutaway acoustic guitar slung across his chest on a black shoulder strap. Dressed in a light gray hoodie, he gazes toward the fretboard as his left hand forms a chord near the capo.',
      'Beyond coding in Kotlin and Python or editing content for his YouTube channel, late-night acoustic guitar sessions serve as an essential creative unwind shared across distance with friends.',
    ],
    keywords: [
      'Tanay Haldar guitar',
      'Tanay Haldar video call with guitar',
      'Tanay Haldar music',
      'Tanay Haldar Bongaon home',
    ],
  },
  {
    accessionId: 'ACC. TH-08',
    plateNumber: 8,
    driveId: '19PCsu_TxnsHZikCBFwUmTXwv74gG5V-F',
    originalTitle: 'Tanay Haldar laughing in video call .jpg',
    seoFilename: 'tanay-haldar-laughing-video-call.jpg',
    localUrl: '/images/tanay-haldar-laughing-video-call.jpg',
    width: 1280,
    height: 720,
    mimeType: 'image/jpeg',
    chapter: 'Campus & Music',
    dateLabel: 'Late-Night Acoustic Session',
    location: 'Home Study Room, Bongaon (Video Call)',
    companions: 'Virtual video call friends',
    attire: 'Light gray pullover hoodie',
    headline: 'Shared Laughter Mid-Song During Evening Video Call',
    altText:
      'Tanay Haldar laughing brightly into the webcam while holding an acoustic guitar in a light gray hoodie on a video call',
    caption:
      'Fig. 08 — Joyful video-call moment capturing Tanay Haldar laughing mid-performance with his acoustic guitar.',
    longDescription: [
      'Moments after strumming through chords in Fig. 07, Tanay Haldar looks straight into the webcam and breaks into an open laugh while still cradling his acoustic guitar. His relaxed posture and the warm shadows across his study room underline the spontaneity of connecting with friends online after a day of coding and writing.',
      'Paired with the focused playing frame, this joyful portrait conveys warmth, humor, and approachable energy across Tanay’s informal digital appearances.',
    ],
    keywords: [
      'Tanay Haldar laughing',
      'Tanay Haldar video call',
      'Tanay Haldar smiling guitar',
      'Tanay Haldar creator',
    ],
  },
  {
    accessionId: 'ACC. TH-09',
    plateNumber: 9,
    driveId: '1MnjXTo5H8f5k7em68iholOEWjqRiVerd',
    originalTitle: 'Tanay Haldar in a foreign video call .webp',
    seoFilename: 'tanay-haldar-foreign-video-call.webp',
    localUrl: '/images/tanay-haldar-foreign-video-call.webp',
    width: 1080,
    height: 608,
    mimeType: 'image/webp',
    chapter: 'Campus & Music',
    dateLabel: 'International Video Call',
    location: 'Home Desk, Bongaon (Evening Webcam Capture)',
    companions: 'Overseas conversation partner',
    attire: 'Black crew-neck t-shirt',
    headline: 'Cross-Border Conversation Captured on Evening Video Call',
    altText:
      'Webcam portrait of Tanay Haldar smiling gently in a black t-shirt during an international video call at night',
    caption:
      'Fig. 09 — Evening webcam still of Tanay Haldar wearing a black t-shirt during an international video call.',
    longDescription: [
      'Preserved as a low-light webcam still, this photograph documents Tanay Haldar connecting across international time zones during an overseas video call. Dressed in a black crew-neck t-shirt, he leans toward the screen with an attentive smile as ambient room light contours his face.',
      'Reflecting his work with international freelance clients on Fiverr, global open-source collaborators on GitHub (as AciD-sEc), and overseas readers, the image underscores his global digital reach from West Bengal.',
    ],
    keywords: [
      'Tanay Haldar foreign video call',
      'Tanay Haldar AciD-sEc',
      'Tanay Haldar international call',
      'Tanay Haldar remote developer',
    ],
  },
  {
    accessionId: 'ACC. TH-10',
    plateNumber: 10,
    driveId: '1FdAPUZF38k7VKwiNlAJCXVHm6RrmPE9X',
    originalTitle: 'Tanay Haldar in traditional .jpg',
    seoFilename: 'tanay-haldar-traditional-attire.jpg',
    localUrl: '/images/tanay-haldar-traditional-attire.jpg',
    width: 2448,
    height: 3264,
    mimeType: 'image/jpeg',
    chapter: 'Portraits & Style',
    dateLabel: 'Festive Celebration',
    location: 'Decorated Bengali Celebration Pandal, West Bengal',
    companions: 'Relative / guest in pink saree',
    attire: 'Black traditional panjabi with crimson embroidery and gold chain',
    headline: 'Traditional Black Embroidered Panjabi at Festive Gathering',
    altText:
      'Tanay Haldar wearing a black embroidered kurta panjabi standing beside a smiling woman in a bright pink saree at a Bengali wedding event',
    caption:
      'Fig. 10 — Formal portrait of Tanay Haldar in a crimson-embroidered black panjabi beneath warm celebration tent drapery.',
    longDescription: [
      'Captured inside a brightly draped festive pandal in West Bengal, this portrait showcases Tanay Haldar dressed in classic Bengali traditional attire: a tailored black panjabi accented with intricate crimson embroidery along the placket and shoulder, paired with a slender gold chain. He stands with composed poise beside a smiling companion wearing a vibrant magenta-pink saree and traditional gold-and-pearl jewelry.',
      'Soft pleated cloth drapes glow behind them alongside hints of festive foliage decor, framing a quintessential cultural celebration portrait in the Tanay Haldar archive.',
    ],
    keywords: [
      'Tanay Haldar traditional',
      'Tanay Haldar in panjabi',
      'Tanay Haldar Bengali attire',
      'Tanay Haldar festive portrait',
    ],
  },
  {
    accessionId: 'ACC. TH-11',
    plateNumber: 11,
    driveId: '1Lq6dFE66EQcXnGJS4oK9uBEoNg64nHGg',
    originalTitle: 'Tanay Haldar in wedding function wedding friends.jpg',
    seoFilename: 'tanay-haldar-wedding-function-friends.jpg',
    localUrl: '/images/tanay-haldar-wedding-function-friends.jpg',
    width: 4080,
    height: 1836,
    mimeType: 'image/jpeg',
    chapter: 'Childhood & Family',
    dateLabel: 'July 7, 2025',
    location: 'Evening Wedding Reception Tent, West Bengal',
    companions: 'Wedding friends and younger family members',
    attire: 'Black and crimson embroidered traditional panjabi',
    headline: 'Wedding Reception Gathering with Friends and Family',
    altText:
      'Tanay Haldar in a black embroidered kurta sitting in the foreground with wedding friends and smiling family under pink tent lights on July 7 2025',
    caption:
      'Fig. 11 — Group portrait from July 7, 2025 showing Tanay Haldar seated alongside friends and young relatives inside a bustling Bengali wedding pandal.',
    longDescription: [
      'Dated July 7, 2025, at 8:48 PM, this panoramic group portrait captures the lively energy of an evening Bengali wedding reception. Tanay Haldar anchors the left foreground in his black-and-red embroidered panjabi, while three friends seated beside him in olive green, royal blue, and patterned navy shirts turn toward the camera amidst glowing pink canopy lighting and pedestal fans.',
      'Behind them, younger relatives flash cheerful peace signs with henna-adorned hands, preserving a celebratory summer evening just two months before Tanay co-founded Quantum Core Studios in September 2025.',
    ],
    keywords: [
      'Tanay Haldar wedding function',
      'Tanay Haldar with wedding friends',
      'Tanay Haldar July 2025',
      'Tanay Haldar Bengali wedding',
    ],
  },
  {
    accessionId: 'ACC. TH-12',
    plateNumber: 12,
    driveId: '1rZ213xKdHOxqGya0c5zCYGWdTHo3dYhs',
    originalTitle: 'Tanay Haldar in white shirt black tie .webp',
    seoFilename: 'tanay-haldar-white-shirt-black-tie.webp',
    localUrl: '/images/tanay-haldar-white-shirt-black-tie.webp',
    width: 720,
    height: 1280,
    mimeType: 'image/webp',
    chapter: 'Portraits & Style',
    dateLabel: 'Formal Styling Study',
    location: 'Apparel Fitting Room',
    companions: 'Solo portrait',
    attire: 'Crisp white dress shirt, textured black tie, black belt, stone chinos',
    headline: 'Adjusting the Cuff in Crisp White Shirt and Black Tie',
    altText:
      'Tanay Haldar CEO of Quantum Core Studios smiling brightly while buttoning his sleeve cuff in a crisp white dress shirt, black tie, and beige chinos',
    caption:
      'Fig. 12 — Full-frame vertical portrait of Tanay Haldar smiling mid-fitting in a white dress shirt, textured black tie, and stone-beige trousers.',
    longDescription: [
      'This upbeat portrait captures Tanay Haldar inside an apparel fitting room while trying on sharp executive formalwear. Dressed in a crisp white button-down shirt tucked neatly into stone-beige chino trousers with a classic black belt and textured black necktie, Tanay smiles broadly to the side as his fingers naturally adjust the left shirt cuff.',
      'As CEO and Finance Lead of Quantum Core Studios and a speaker-ready student developer, this tailored look represents the polished, business-facing side of Tanay Haldar.',
    ],
    keywords: [
      'Tanay Haldar white shirt black tie',
      'Tanay Haldar CEO Quantum Core Studios',
      'Tanay Haldar formal portrait',
      'Tanay Haldar smiling portrait',
    ],
  },
  {
    accessionId: 'ACC. TH-13',
    plateNumber: 13,
    driveId: '1evZUAoEy6hnibcBDh-hAYdViPhygOj6O',
    originalTitle: 'Tanay Haldar in white shirt masculine looks .jpg',
    seoFilename: 'tanay-haldar-white-shirt-portrait.jpg',
    localUrl: '/images/tanay-haldar-white-shirt-portrait.jpg',
    width: 443,
    height: 1435,
    mimeType: 'image/jpeg',
    chapter: 'Portraits & Style',
    dateLabel: 'Editorial Mirror Study',
    location: 'Home Interior Mirror, Bongaon',
    companions: 'Solo mirror portrait',
    attire: 'White collared shirt layered over dark sleeves, dark tailored trousers',
    headline: 'Full-Length Mirror Study in Layered White Shirt',
    altText:
      'Full-length mirror portrait of Tanay Haldar holding a smartphone in a layered white collared shirt and dark slim trousers',
    caption:
      'Fig. 13 — Tall vertical mirror portrait framing Tanay Haldar in a crisp white collared shirt layered with dark rolled cuffs and slim trousers.',
    longDescription: [
      'Framed in a tall, narrow vertical composition, this dramatic mirror portrait presents Tanay Haldar standing indoors in front of a patterned red-and-white leaf curtain. He wears an unbuttoned-collar white shirt with rolled sleeves revealing a dark inner layer, paired with slim charcoal trousers while holding his lilac smartphone steady for the full-length reflection.',
      'High-contrast directional light sculpts strong shadows across the shirt folds and jawline, giving this personal photograph the stark aesthetic of a magazine lookbook plate.',
    ],
    keywords: [
      'Tanay Haldar white shirt looks',
      'Tanay Haldar mirror portrait',
      'Tanay Haldar fashion portrait',
      'Tanay Haldar full length photo',
    ],
  },
  {
    accessionId: 'ACC. TH-14',
    plateNumber: 14,
    driveId: '1K-nuIwZSqvaP8g8pfvtyot8wyWSgK7Fr',
    originalTitle: 'Tanay Haldar in blue jeans and black shirt.jpg',
    seoFilename: 'tanay-haldar-blue-jeans-black-shirt.jpg',
    localUrl: '/images/tanay-haldar-blue-jeans-black-shirt.jpg',
    width: 3000,
    height: 4000,
    mimeType: 'image/jpeg',
    chapter: 'Portraits & Style',
    dateLabel: 'Outdoor Rooftop Session',
    location: 'Bongaon Rooftop Overlooking Tropical Trees, West Bengal',
    companions: 'Solo full-length portrait',
    attire: 'Black button-down shirt, light-wash wide-leg blue jeans, black dress shoes',
    headline: 'Full-Length Rooftop Portrait in Black Shirt & Blue Denim',
    altText:
      'Full-length outdoor portrait of Tanay Haldar adjusting his cuff in a black shirt, light-wash blue jeans, and black shoes on a Bongaon rooftop',
    caption:
      'Fig. 14 — High-resolution rooftop portrait of Tanay Haldar wearing a black button-down shirt and light-wash blue jeans beneath an open sky.',
    longDescription: [
      'Shot outdoors on a sunlit concrete rooftop overlooking lush green North 24 Parganas treetops, this full-length 3000×4000 portrait captures Tanay Haldar in crisp smart-casual styling. Wearing a black button-down shirt with rolled cuffs, relaxed light-wash blue denim jeans, and polished black shoes, he turns in a three-quarter profile while adjusting his sleeve.',
      'Generous negative space above the figure emphasizes silhouette and natural posture, making this plate one of the cleanest high-resolution outdoor portraits in the entire Tanay Haldar archive.',
    ],
    keywords: [
      'Tanay Haldar blue jeans black shirt',
      'Tanay Haldar rooftop photo',
      'Tanay Haldar Bongaon portrait',
      'Tanay Haldar smart casual',
    ],
  },
  {
    accessionId: 'ACC. TH-15',
    plateNumber: 15,
    driveId: '1slIZqSfzQP5gNyGWFoa0Ghy1LEkqlQgE',
    originalTitle: 'Tanay Haldar in gray greyhodi black t-shirt.jpg',
    seoFilename: 'tanay-haldar-gray-hoodie-black-tshirt.jpg',
    localUrl: '/images/tanay-haldar-gray-hoodie-black-tshirt.jpg',
    width: 3000,
    height: 4000,
    mimeType: 'image/jpeg',
    chapter: 'Portraits & Style',
    dateLabel: 'Casual Layering Study',
    location: 'Minimalist White Fitting Room',
    companions: 'Solo mirror portrait',
    attire: 'Heather gray zip-up hoodie, black t-shirt, light-blue denim jeans',
    headline: 'Minimalist Fitting Room Selfie in Gray Zip Hoodie',
    altText:
      'Mirror portrait of Tanay Haldar wearing an open heather-gray zip hoodie over a black t-shirt and light-wash jeans inside a white fitting room',
    caption:
      'Fig. 15 — Clean minimalist mirror photograph of Tanay Haldar styling an open heather-gray zip hoodie over a black crew-neck t-shirt.',
    longDescription: [
      'Set inside a bright, minimalist white fitting room bathed in recessed overhead spotlighting, this mirror portrait highlights Tanay Haldar’s everyday developer-casual layering aesthetic. An unzipped heather-gray fleece hoodie sits over a solid black t-shirt and light-wash blue jeans while Tanay holds his smartphone at eye level, showing a subtle silver ring on his finger.',
      'The stark white backdrop and soft circular ceiling halo create clean editorial geometry, putting focus squarely on garment drape and relaxed everyday confidence.',
    ],
    keywords: [
      'Tanay Haldar gray hoodie',
      'Tanay Haldar black t-shirt jeans',
      'Tanay Haldar mirror selfie',
      'Tanay Haldar casual outfit',
    ],
  },
  {
    accessionId: 'ACC. TH-16',
    plateNumber: 16,
    driveId: '1DemrGE9nChWqIWBuia9mSljLcr5Lj9SJ',
    originalTitle: 'Tanay Haldar fit check .jpg',
    seoFilename: 'tanay-haldar-fit-check-portrait.jpg',
    localUrl: '/images/tanay-haldar-fit-check-portrait.jpg',
    width: 3120,
    height: 4160,
    mimeType: 'image/jpeg',
    chapter: 'Portraits & Style',
    dateLabel: 'Evening Fit Check',
    location: 'Home Wood-Framed Mirror, Bongaon',
    companions: 'Solo portrait',
    attire: 'Fitted white long-sleeve top, dark trousers',
    headline: 'Warm-Toned Wood-Framed Mirror Fit Check Portrait',
    altText:
      'Tanay Haldar posing in an arched wooden mirror wearing a fitted white long-sleeve shirt and dark trousers under warm ambient lighting',
    caption:
      'Fig. 16 — Atmospheric fit-check mirror frame capturing Tanay Haldar in an arched wooden wardrobe mirror under warm amber light.',
    longDescription: [
      'Framed inside the curved arch of a polished wooden wardrobe mirror, this warm-toned evening photograph captures Tanay Haldar checking his silhouette in a fitted white long-sleeve top and dark trousers. Reflected behind him are softly lit patterned curtains, bathing the composition in warm amber and rose hues.',
      'With one hand raised near his jawline and the other resting at his waist, the photograph exudes the unhurried ritual of an evening fit check before stepping out.',
    ],
    keywords: [
      'Tanay Haldar fit check',
      'Tanay Haldar mirror photo',
      'Tanay Haldar evening outfit',
      'Tanay Haldar style archive',
    ],
  },
  {
    accessionId: 'ACC. TH-17',
    plateNumber: 17,
    driveId: '1MaoNhyAKupgISLQO1jeJTPz4jC3MxlDH',
    originalTitle: 'Tanay Haldar in appron .jpg',
    seoFilename: 'tanay-haldar-in-apron.jpg',
    localUrl: '/images/tanay-haldar-in-apron.jpg',
    width: 3000,
    height: 4000,
    mimeType: 'image/jpeg',
    chapter: 'Portraits & Style',
    dateLabel: 'Everyday Store Candid',
    location: 'Home & Kitchen Retail Aisle, West Bengal',
    companions: 'Solo candid',
    attire: 'Black t-shirt with blue-and-white gingham "I Love Cooking" apron',
    headline: 'Candid Storefront Moment in Checkered Cooking Apron',
    altText:
      'Side profile candid of Tanay Haldar wearing a blue-and-white gingham cooking apron over a black t-shirt while browsing kitchen linens',
    caption:
      'Fig. 17 — Playful store-aisle candid of Tanay Haldar trying on a blue-and-white checkered "I Love Cooking" apron while browsing home textiles.',
    longDescription: [
      'Captured in side profile amid neatly folded kitchen towels, rugs, and household goods, this lighthearted candid shows Tanay Haldar trying on a blue-and-white gingham apron emblazoned with an "I ♥ Cooking" front pocket over his black crew-neck t-shirt. Leaning forward with one hand resting on his hip and the other inspecting folded textiles along the shelf, he brings effortless everyday humor to a casual shopping trip.',
      'High-resolution 3000×4000 clarity preserves crisp retail signage, fabric weaves, and natural expression, balancing his technical persona with relatable off-screen charm.',
    ],
    keywords: [
      'Tanay Haldar in apron',
      'Tanay Haldar cooking apron',
      'Tanay Haldar candid shopping',
      'Tanay Haldar lifestyle photo',
    ],
  },
  {
    accessionId: 'ACC. TH-18',
    plateNumber: 18,
    driveId: '1cYBypmCPdCDtxWgf0cJMXwzoQzFbMBs8',
    originalTitle: 'Tanay Haldar with oishi .jpg',
    seoFilename: 'tanay-haldar-with-oishi.jpg',
    localUrl: '/images/tanay-haldar-with-oishi.jpg',
    width: 6528,
    height: 3012,
    mimeType: 'image/jpeg',
    chapter: 'Childhood & Family',
    dateLabel: 'Evening Festival Gathering',
    location: 'Illuminated Fairground, West Bengal',
    companions: 'Oishi',
    attire: 'Black crew-neck t-shirt',
    headline: 'Evening Fairground Portrait of Tanay Haldar with Oishi',
    altText:
      'Tanay Haldar in a black t-shirt standing beside smiling Oishi in a patterned white top beneath colorful night fairground lights',
    caption:
      'Fig. 18 — Wide evening portrait of Tanay Haldar with Oishi beneath vibrant festival lights and night foliage.',
    longDescription: [
      'Photographed outdoors against a canopy of dark trees and glowing violet and crimson festival lights, this ultra-wide 6528×3012 portrait pairs Tanay Haldar with Oishi during a lively evening cultural gathering. Tanay stands on the left in a classic black t-shirt with a calm, composed expression, while Oishi smiles brightly in the right foreground wearing a white ethnic top edged with geometric coral-and-teal embroidery and stud earrings.',
      'Colorful fairground bulbs and ambient neon reflections softly frame their shoulders, capturing the celebratory warmth of an evening out in West Bengal.',
    ],
    keywords: [
      'Tanay Haldar with Oishi',
      'Tanay Haldar Oishi photo',
      'Tanay Haldar festival night',
      'Tanay Haldar friends portrait',
    ],
  },
  {
    accessionId: 'ACC. TH-19',
    plateNumber: 19,
    driveId: '1OvuRyxqT_6uHxMgs5QfotJCdFf1tZeW8',
    originalTitle: 'Tanay Haldar with purbasree.jpg',
    seoFilename: 'tanay-haldar-with-purbasree.jpg',
    localUrl: '/images/tanay-haldar-with-purbasree.jpg',
    width: 1160,
    height: 522,
    mimeType: 'image/jpeg',
    chapter: 'Childhood & Family',
    dateLabel: 'April 15, 2026',
    location: 'Evening Community Fairground, North 24 Parganas, West Bengal',
    companions: 'Purbasree',
    attire: 'Black collared shirt and rectangular black-framed spectacles',
    headline: 'Pohela Boishakh Evening Portrait with Purbasree',
    altText:
      'Tanay Haldar wearing rectangular eyeglasses and a black collared shirt beside Purbasree at a lively evening fairground on April 15 2026',
    caption:
      'Fig. 19 — Evening fairground selfie from April 15, 2026 featuring Tanay Haldar in black-rimmed glasses alongside Purbasree.',
    longDescription: [
      'Timestamped April 15, 2026, at 7:23 PM—coinciding with Pohela Boishakh (Bengali New Year) festivities—this candid outdoor selfie shows Tanay Haldar wearing rectangular dark-framed spectacles and a crisp black collared button-down shirt while standing beside Purbasree. Purbasree smiles warmly in a striped pastel garment with a patterned geometric collar and pearl-drop earrings.',
      'Behind them, crowds mingle across illuminated green fairgrounds bordered by bamboo barricades and parked motorcycles, encapsulating the community bustle of spring evenings in North 24 Parganas.',
    ],
    keywords: [
      'Tanay Haldar with Purbasree',
      'Tanay Haldar glasses portrait',
      'Tanay Haldar April 2026',
      'Tanay Haldar Pohela Boishakh',
    ],
  },
  {
    accessionId: 'ACC. TH-20',
    plateNumber: 20,
    driveId: '1M-OSJ8nOy-OwjgtnpdHphnq4Sy29E5zW',
    originalTitle: 'Tanay Haldar with shades for ad shoot .jpg',
    seoFilename: 'tanay-haldar-shades-ad-shoot.jpg',
    localUrl: '/images/tanay-haldar-shades-ad-shoot.jpg',
    width: 4032,
    height: 3024,
    mimeType: 'image/jpeg',
    chapter: 'Ad Shoots & Milestones',
    dateLabel: 'Studio & Promotional Shoot',
    location: 'Suburban Railway Station Platform, West Bengal',
    companions: 'Quantum Core Studios / Creative Shoot Teammates',
    attire: 'Black crew-neck t-shirt, dark geometric sunglasses, silver wristwatch',
    headline: 'Lead Ad Shoot Frame: Tanay Haldar in Shades on Platform',
    altText:
      'Tanay Haldar CEO of Quantum Core Studios wearing dark sunglasses and a black t-shirt standing center between two teammates on a railway platform ad shoot',
    caption:
      'Fig. 20 — Primary production frame showing Tanay Haldar in dark geometric shades flanked by teammates on an arched-canopy railway platform during an ad shoot.',
    longDescription: [
      'Selected as the lead front-page visual of this monograph, this crisp 4032×3024 production still features Tanay Haldar on location at an open-air suburban railway station in West Bengal during a promotional ad shoot. Standing confidently in the center frame beneath a sweeping steel-truss platform canopy, Tanay wears dark geometric sunglasses with slim metallic rims, a fitted black t-shirt, and a silver link watch.',
      'He is flanked by two creative teammates—one on the left in a crisp olive-green button-down shirt and another on the right in a maroon mandarin-collar kurta wearing thick black glasses—while a passenger train sits along the adjacent track. Combining his visual editing and promotional experience with creative direction, this frame stands as the signature portrait of Tanay Haldar.',
    ],
    keywords: [
      'Tanay Haldar',
      'Tanay Haldar Quantum Core Studios',
      'Tanay Haldar shades ad shoot',
      'Tanay Haldar official photo',
    ],
    isLeadPortrait: true,
  },
  {
    accessionId: 'ACC. TH-21',
    plateNumber: 21,
    driveId: '17qU7CzJoN9JClioKDrxS2Fb5s3ZMidQx',
    originalTitle: 'Tanay Haldar with teammates for ad shoot .jpg',
    seoFilename: 'tanay-haldar-teammates-ad-shoot.jpg',
    localUrl: '/images/tanay-haldar-teammates-ad-shoot.jpg',
    width: 3088,
    height: 2316,
    mimeType: 'image/jpeg',
    chapter: 'Ad Shoots & Milestones',
    dateLabel: 'Studio & Promotional Shoot',
    location: 'Suburban Railway Station Platform, West Bengal',
    companions: 'Creative ad shoot teammates',
    attire: 'Black crew-neck t-shirt',
    headline: 'Behind-the-Scenes Smiles with the Ad Shoot Team',
    altText:
      'Tanay Haldar smiling brightly without sunglasses beside his olive-shirt and maroon-kurta teammates on a railway platform during a promotional shoot',
    caption:
      'Fig. 21 — Companion behind-the-scenes frame showing Tanay Haldar smiling openly alongside his promotional shoot collaborators on the railway platform.',
    longDescription: [
      'Photographed moments apart from Fig. 20 on the same arched-canopy railway platform, this behind-the-scenes team frame captures Tanay Haldar without his sunglasses, smiling broadly beside his two creative collaborators. Trading eyewear for the shot—now worn by his teammate in the olive shirt while the maroon-kurta teammate snaps the group selfie—the trio radiates collaborative camaraderie between takes.',
      'Mirroring the teamwork that powers Quantum Core Studios alongside co-founders Prodipta Pal and Shubhrajyoti, this final plate closes the 21-photograph archive with warmth and creative momentum.',
    ],
    keywords: [
      'Tanay Haldar teammates ad shoot',
      'Tanay Haldar behind the scenes',
      'Tanay Haldar Quantum Core team',
      'Tanay Haldar smiling portrait',
    ],
  },
];
