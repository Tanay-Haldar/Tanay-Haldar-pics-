import { useEffect, useMemo, useState } from 'react';
import { ArrowDownRight, Download, ExternalLink, Search, X } from 'lucide-react';
import { ArchiveLightbox } from './components/ArchiveLightbox.tsx';
import { ExportModal } from './components/ExportModal.tsx';
import { PlateCard } from './components/PlateCard.tsx';
import { SeoInspector } from './components/SeoInspector.tsx';
import {
  ARCHIVE_CHAPTERS,
  PHOTO_PLATES,
  TANAY_PROFILE,
  type ArchiveChapter,
  type PhotoPlate,
} from './data/archiveData.ts';
import { resolveAssetUrl, resolveSiteBaseUrl } from './utils/assetUrl.ts';
import { buildSchemaGraph } from './utils/seoSchema.ts';

export default function App() {
  const [activeChapter, setActiveChapter] = useState<ArchiveChapter>('All Plates');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlate, setSelectedPlate] = useState<PhotoPlate | null>(null);
  const [exportOpen, setExportOpen] = useState(false);

  const leadPlate = useMemo(
    () => PHOTO_PLATES.find((p) => p.isLeadPortrait) ?? PHOTO_PLATES[0],
    [],
  );

  useEffect(() => {
    const baseUrl = resolveSiteBaseUrl();
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) {
      canonical.href = `${baseUrl}/`;
    }
    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[type="application/ld+json"]',
    );
    const payload = JSON.stringify(buildSchemaGraph(baseUrl));
    if (existingScript) {
      existingScript.textContent = payload;
    }
  }, []);

  const filteredPlates = useMemo(() => {
    const normalized = searchQuery.trim().toLowerCase();
    return PHOTO_PLATES.filter((plate) => {
      const matchesChapter = activeChapter === 'All Plates' || plate.chapter === activeChapter;
      if (!matchesChapter) return false;
      if (!normalized) return true;
      const haystack = [
        plate.headline,
        plate.originalTitle,
        plate.seoFilename,
        plate.location,
        plate.companions,
        plate.attire,
        plate.caption,
        ...plate.keywords,
        ...plate.longDescription,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalized);
    });
  }, [activeChapter, searchQuery]);

  const handleSelectRelative = (delta: number) => {
    if (!selectedPlate) return;
    const currentIdx = PHOTO_PLATES.findIndex(
      (p) => p.plateNumber === selectedPlate.plateNumber,
    );
    const nextIdx = (currentIdx + delta + PHOTO_PLATES.length) % PHOTO_PLATES.length;
    setSelectedPlate(PHOTO_PLATES[nextIdx]);
  };

  return (
    <div className="min-h-screen bg-[#fbf9f5] text-[#1c1917]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 border-b border-[#d6cebe] bg-[#fbf9f5]/95 backdrop-blur-xs">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-3.5">
          <a
            href="#front-page"
            className="font-display text-xl font-bold tracking-tight text-[#1c1917] whitespace-nowrap shrink-0"
          >
            Tanay Haldar
          </a>

          <nav
            aria-label="Primary sections"
            className="hidden items-center gap-6 text-sm font-medium text-[#57534e] md:flex"
          >
            <a
              href="#front-page"
              className="border-b border-transparent pb-0.5 transition-colors hover:border-[#1c1917] hover:text-[#1c1917] whitespace-nowrap shrink-0"
            >
              Front Page
            </a>
            <a
              href="#biography"
              className="border-b border-transparent pb-0.5 transition-colors hover:border-[#1c1917] hover:text-[#1c1917] whitespace-nowrap shrink-0"
            >
              Biography
            </a>
            <a
              href="#photo-archive"
              className="border-b border-transparent pb-0.5 transition-colors hover:border-[#1c1917] hover:text-[#1c1917] whitespace-nowrap shrink-0"
            >
              Photo Archive
            </a>
            <a
              href="#seo-index"
              className="border-b border-transparent pb-0.5 transition-colors hover:border-[#1c1917] hover:text-[#1c1917] whitespace-nowrap shrink-0"
            >
              SEO Index
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setExportOpen(true)}
            className="inline-flex min-h-[40px] items-center gap-2 bg-[#1e3a8a] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#172e6e] focus-visible:outline-2 focus-visible:outline-[#1e3a8a] whitespace-nowrap shrink-0"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download Single HTML</span>
          </button>
        </div>
      </header>

      <main id="front-page" className="mx-auto max-w-[1200px] px-6">
        {/* Newspaper Masthead Dateline */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#1c1917] py-3 font-mono-tabular text-xs text-[#57534e]">
          <span>VOL. I · BONGAON &amp; KOLKATA, WEST BENGAL · PERSONAL MONOGRAPH</span>
          <span>CEO QUANTUM CORE STUDIOS · 21 ANNOTATED PLATES · SCHEMA.ORG INDEXED</span>
        </div>

        {/* Front-Page Lead Story Split */}
        <section
          aria-labelledby="hero-title"
          className="grid grid-cols-1 items-stretch gap-10 border-b border-[#d6cebe] py-10 lg:grid-cols-12 lg:py-12"
        >
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="font-mono-tabular text-xs font-medium uppercase tracking-widest text-[#9a3412]">
                Canonical Biography, Entity Profile &amp; Photo Archive
              </p>
              <h1
                id="hero-title"
                className="mt-3 font-display text-4xl font-bold leading-[1.12] tracking-tight text-[#1c1917] sm:text-5xl [text-wrap:balance]"
              >
                Tanay Haldar — Game Studio Founder, Author, Developer &amp; Visual Archive
              </h1>
              <p className="drop-cap mt-6 text-base leading-relaxed text-[#1c1917]">
                {TANAY_PROFILE.summary}
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#57534e]">
                Combining his official biographical record with 21 locally hosted archival
                photographs, this broadsheet links every image directly to Tanay Haldar’s verified
                identity across Google Play, Google Play Books, GitHub ({TANAY_PROFILE.alias}),
                and West Bengal.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-[#d6cebe] pt-5">
              <a
                href="#photo-archive"
                className="inline-flex min-h-[40px] items-center gap-2 font-display text-base font-semibold text-[#1e3a8a] underline-offset-4 hover:underline whitespace-nowrap shrink-0"
              >
                <span>Browse All 21 Annotated Plates</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => setSelectedPlate(leadPlate)}
                className="min-h-[40px] border border-[#d6cebe] bg-[#ebe6df] px-4 py-2 text-xs font-semibold text-[#1c1917] transition-colors hover:border-[#1c1917] whitespace-nowrap shrink-0"
              >
                Inspect Front-Page Portrait
              </button>
            </div>
          </div>

          <figure className="flex flex-col lg:col-span-6">
            <div className="flex-1 overflow-hidden border border-[#d6cebe] bg-[#ebe6df]">
              <img
                src={resolveAssetUrl(leadPlate.localUrl)}
                alt={leadPlate.altText}
                title={`${leadPlate.headline} — Tanay Haldar`}
                width={leadPlate.width}
                height={leadPlate.height}
                loading="eager"
                fetchPriority="high"
                referrerPolicy="no-referrer"
                className="h-full max-h-[500px] w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 text-xs italic leading-relaxed text-[#57534e]">
              {leadPlate.caption}
            </figcaption>
          </figure>
        </section>

        {/* Full-Width 4-Column Archive Strip Below Hero Split */}
        <section
          aria-label="Entity and archive summary metrics"
          className="grid grid-cols-2 border-b border-[#d6cebe] md:grid-cols-4"
        >
          <div className="border-b border-r border-[#d6cebe] py-5 pr-4 md:border-b-0">
            <div className="font-display text-3xl font-bold tabular-nums text-[#1c1917]">21</div>
            <div className="mt-1 text-xs text-[#57534e]">SEO-Indexed Archival Plates</div>
          </div>
          <div className="border-b border-[#d6cebe] py-5 pl-4 md:border-b-0 md:border-r md:px-6">
            <div className="font-display text-3xl font-bold tabular-nums text-[#1c1917]">12</div>
            <div className="mt-1 text-xs text-[#57534e]">Live E-Books on Google Play Books</div>
          </div>
          <div className="border-r border-[#d6cebe] py-5 pr-4 md:px-6">
            <div className="font-display text-3xl font-bold tabular-nums text-[#1c1917]">6+</div>
            <div className="mt-1 text-xs text-[#57534e]">Shipped Games &amp; Android Apps</div>
          </div>
          <div className="py-5 pl-4 md:pl-6">
            <div className="font-display text-3xl font-bold text-[#1c1917]">Bongaon</div>
            <div className="mt-1 text-xs text-[#57534e]">North 24 Parganas, West Bengal</div>
          </div>
        </section>

        {/* Asymmetric 70 / 30 Biography & Margin Notes */}
        <section
          id="biography"
          aria-labelledby="biography-heading"
          className="grid grid-cols-1 gap-10 border-b border-[#d6cebe] py-14 lg:grid-cols-12"
        >
          <div className="max-w-prose space-y-6 lg:col-span-8">
            <div>
              <p className="font-mono-tabular text-xs uppercase tracking-widest text-[#9a3412]">
                Section I · Canonical Biography &amp; Ventures
              </p>
              <h2
                id="biography-heading"
                className="mt-2 font-display text-3xl font-bold leading-tight text-[#1c1917]"
              >
                Who Is Tanay Haldar? From Bongaon Roots to Quantum Core Studios
              </h2>
            </div>

            <p className="drop-cap text-base leading-relaxed text-[#1c1917]">
              Born in 2006 and based in Bongaon, North 24 Parganas, West Bengal, Tanay Haldar—also
              known across GitHub and security circles as <strong>AciD-sEc</strong>—completed his
              Higher Secondary (Class XII, Science Stream) at Saktigarh High School under WBCHSE in
              2024 and is pursuing a Bachelor of Arts (B.A.) Multidisciplinary Programme at
              Dinabandhu Mahavidyalaya, affiliated with West Bengal State University.
            </p>
            <p className="text-base leading-relaxed text-[#1c1917]">
              In September 2025, Tanay Haldar co-founded <strong>Quantum Core Studios</strong>{' '}
              (also referenced as Quantam Core Gaming Studio) alongside Prodipta Pal and
              Shubhrajyoti, serving as Chief Executive Officer, Finance Lead, and Legal Owner under
              Indian MSME enterprise registration. Together, the studio has shipped Android games
              and utilities on the Google Play Store including <em>Carrom King Classic</em>,{' '}
              <em>Fruit Strike</em>, <em>Shadow Strike</em>, <em>Tycoon Empire</em>,{' '}
              <em>Editing Master Pro</em>, and <em>Nexus Boost</em>.
            </p>

            <blockquote className="my-6 border-y border-[#d6cebe] py-5 font-display text-xl italic leading-relaxed text-[#1c1917]">
              “Whether shipping Android games with Quantum Core Studios, authoring 12 e-books on
              Google Play Books, or commuting across West Bengal, every photograph preserves a real
              chapter behind the code.”
            </blockquote>

            <p className="text-base leading-relaxed text-[#1c1917]">
              Beyond game development in Kotlin, Java, C#, and Unity, Tanay builds Python and AI
              automation pipelines (such as <em>AI Podcast Clipper</em> powered by Faster Whisper,
              Gemini Flash, and FFmpeg, and <em>YouTube Auto Uploader</em>), deploys scalable cloud
              applications on Google Cloud Platform, authors original fiction and comic power
              systems across 12 Google Play Books titles, and contributes to civic digital efforts
              as a Cyber Volunteer on the National Cyber Crime Reporting Portal and Project
              Coordinator for the Indian archive.org Committee.
            </p>

            {/* Ventures, Education & Credentials Grid */}
            <div className="grid grid-cols-1 gap-8 border-t border-[#d6cebe] pt-6 sm:grid-cols-2">
              <div>
                <h3 className="font-display text-lg font-semibold text-[#1c1917]">
                  Ventures &amp; Key Software
                </h3>
                <ul className="mt-3 space-y-3 text-sm leading-relaxed text-[#1c1917]">
                  {TANAY_PROFILE.venturesAndProjects.map((item) => (
                    <li key={item.name}>
                      <span className="font-semibold">{item.name}:</span>{' '}
                      <span className="text-[#57534e]">{item.detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-display text-lg font-semibold text-[#1c1917]">
                  Education, Credentials &amp; Civic Roles
                </h3>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#1c1917]">
                  {TANAY_PROFILE.education.map((edu) => (
                    <li key={edu.degree}>
                      <span className="font-semibold">{edu.degree}</span> —{' '}
                      <span className="text-[#57534e]">
                        {edu.institution} ({edu.period})
                      </span>
                    </li>
                  ))}
                  {TANAY_PROFILE.credentials.map((cred) => (
                    <li key={cred} className="text-[#57534e]">
                      · {cred}
                    </li>
                  ))}
                  {TANAY_PROFILE.civicRoles.map((role) => (
                    <li key={role} className="text-[#57534e]">
                      · {role}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <aside
            aria-label="Entity fact sheet and verified profiles"
            className="self-start border border-[#d6cebe] bg-[#ebe6df] p-6 lg:col-span-4"
          >
            <h3 className="border-b border-[#d6cebe] pb-3 font-display text-xl font-semibold text-[#1c1917]">
              Official Entity Dossier
            </h3>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-[#57534e]">Full Name</dt>
                <dd className="mt-0.5 font-semibold text-[#1c1917]">
                  {TANAY_PROFILE.fullName} ({TANAY_PROFILE.alias})
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-[#57534e]">
                  Enterprise &amp; Title
                </dt>
                <dd className="mt-0.5 text-[#1c1917]">
                  CEO, Co-Founder &amp; Legal Owner · {TANAY_PROFILE.studioName}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-[#57534e]">Hometown</dt>
                <dd className="mt-0.5 text-[#1c1917]">{TANAY_PROFILE.location}</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-[#57534e]">University</dt>
                <dd className="mt-0.5 text-[#1c1917]">
                  Dinabandhu Mahavidyalaya (West Bengal State University)
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-[#57534e]">
                  Named Photo Companions
                </dt>
                <dd className="mt-0.5 text-[#1c1917]">
                  Chordo bhai, Sabuj Biswas, Oishi, Purbasree, Wedding Friends &amp; Shoot Team
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-[#57534e]">
                  Direct Contact
                </dt>
                <dd className="mt-0.5 space-y-1">
                  <div>
                    <a
                      href={`mailto:${TANAY_PROFILE.email}`}
                      className="text-[#1e3a8a] underline-offset-2 hover:underline"
                    >
                      {TANAY_PROFILE.email}
                    </a>
                  </div>
                  <div>
                    <a
                      href={`mailto:${TANAY_PROFILE.secondaryEmail}`}
                      className="text-[#1e3a8a] underline-offset-2 hover:underline"
                    >
                      {TANAY_PROFILE.secondaryEmail}
                    </a>
                  </div>
                </dd>
              </div>
            </dl>

            <div className="mt-5 border-t border-[#d6cebe] pt-4">
              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-[#57534e]">
                Verified Official Links (rel=&quot;me&quot;)
              </h4>
              <ul className="mt-2.5 space-y-1.5 text-xs">
                {TANAY_PROFILE.verifiedProfiles.map((profile) => (
                  <li key={profile.url}>
                    <a
                      href={profile.url}
                      target="_blank"
                      rel="me noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#1e3a8a] underline-offset-2 hover:underline"
                    >
                      <span>{profile.label}</span>
                      <ExternalLink className="h-3 w-3 shrink-0" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </section>

        {/* Complete 21-Plate Annotated Broadsheet Archive */}
        <section id="photo-archive" aria-labelledby="archive-heading" className="py-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono-tabular text-xs uppercase tracking-widest text-[#9a3412]">
                Section II · Complete Annotated Plates
              </p>
              <h2
                id="archive-heading"
                className="mt-2 font-display text-3xl font-bold text-[#1c1917]"
              >
                The 21-Photograph Archive of Tanay Haldar
              </h2>
            </div>
            <p className="font-mono-tabular text-xs text-[#57534e]">
              Showing {filteredPlates.length} of {PHOTO_PLATES.length} archival plates
            </p>
          </div>

          {/* Filter Tabs & Search Bar */}
          <div className="mt-6 flex flex-col gap-4 border border-[#d6cebe] bg-[#ebe6df] p-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="Filter photographs by life chapter"
              className="flex flex-wrap items-center gap-1.5"
            >
              {ARCHIVE_CHAPTERS.map((chapter) => {
                const isActive = activeChapter === chapter;
                return (
                  <button
                    key={chapter}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveChapter(chapter)}
                    className={`min-h-[40px] px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'border border-[#1c1917] bg-[#fbf9f5] font-semibold text-[#1c1917]'
                        : 'border border-transparent text-[#57534e] hover:border-[#d6cebe] hover:text-[#1c1917]'
                    }`}
                  >
                    {chapter}
                  </button>
                );
              })}
            </div>

            <div className="relative flex items-center">
              <Search className="pointer-events-none absolute left-3 h-4 w-4 text-[#57534e]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by title, friend, outfit, place..."
                aria-label="Search Tanay Haldar photographs"
                className="min-h-[40px] w-full border border-[#d6cebe] bg-[#fbf9f5] py-2 pr-9 pl-9 text-sm text-[#1c1917] placeholder:text-[#57534e] focus:border-[#1e3a8a] focus:outline-none lg:w-72"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 p-1 text-[#57534e] hover:text-[#1c1917]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {filteredPlates.length === 0 ? (
            <div className="mt-8 border border-[#d6cebe] bg-[#ebe6df] p-10 text-center">
              <p className="font-display text-xl font-semibold text-[#1c1917]">
                No archival plates matched “{searchQuery}”
              </p>
              <p className="mt-2 text-sm text-[#57534e]">
                Try clearing the search query or switching back to All Plates.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveChapter('All Plates');
                  setSearchQuery('');
                }}
                className="mt-4 min-h-[40px] border border-[#1c1917] bg-[#1c1917] px-5 py-2 text-xs font-semibold text-[#fbf9f5] transition-colors hover:bg-[#1e3a8a] hover:border-[#1e3a8a]"
              >
                Reset Archive Filters
              </button>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-12 lg:grid-cols-2">
              {filteredPlates.map((plate) => (
                <PlateCard
                  key={plate.accessionId}
                  plate={plate}
                  onInspect={(p) => setSelectedPlate(p)}
                />
              ))}
            </div>
          )}
        </section>

        {/* SEO & Metadata Audit Section */}
        <SeoInspector />
      </main>

      {/* Broadsheet Archive Footer */}
      <footer className="border-t-2 border-[#1c1917] bg-[#ebe6df] py-12 text-[#1c1917]">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <h2 className="font-display text-2xl font-bold">Tanay Haldar — Archive Colophon</h2>
            <p className="text-sm leading-relaxed text-[#57534e]">
              Official personal archive, entity biography, and Google Image SEO catalog preserving
              21 documented photographs of Tanay Haldar ({TANAY_PROFILE.alias}), CEO of Quantum Core
              Studios.
            </p>
            <div className="space-y-1.5 text-sm">
              <p>
                <span className="font-semibold">Location:</span> {TANAY_PROFILE.location}
              </p>
              <p>
                <span className="font-semibold">Email:</span>{' '}
                <a
                  href={`mailto:${TANAY_PROFILE.email}`}
                  className="text-[#1e3a8a] underline-offset-2 hover:underline"
                >
                  {TANAY_PROFILE.email}
                </a>{' '}
                ·{' '}
                <a
                  href={`mailto:${TANAY_PROFILE.secondaryEmail}`}
                  className="text-[#1e3a8a] underline-offset-2 hover:underline"
                >
                  {TANAY_PROFILE.secondaryEmail}
                </a>
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-medium">
              <a
                href="./sitemap.xml"
                target="_blank"
                rel="noreferrer"
                className="text-[#1e3a8a] underline-offset-2 hover:underline"
              >
                XML Image Sitemap
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="./robots.txt"
                target="_blank"
                rel="noreferrer"
                className="text-[#1e3a8a] underline-offset-2 hover:underline"
              >
                robots.txt
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="https://tanay-haldar.github.io/Who-is-tanay-haldar-/"
                target="_blank"
                rel="me noopener noreferrer"
                className="text-[#1e3a8a] underline-offset-2 hover:underline"
              >
                Canonical Entity Profile
              </a>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => setExportOpen(true)}
                className="text-[#1e3a8a] underline-offset-2 hover:underline"
              >
                Download Single HTML
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h3 className="font-display text-lg font-semibold">
              Direct Index to All 21 Annotated Plates
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2 text-xs text-[#57534e] sm:grid-cols-2">
              {PHOTO_PLATES.map((plate) => (
                <li key={plate.accessionId}>
                  <a
                    href={`#plate-${plate.plateNumber}`}
                    onClick={() => setActiveChapter('All Plates')}
                    className="hover:text-[#1c1917] hover:underline"
                  >
                    <span className="font-mono-tabular text-[#9a3412]">
                      Fig. {String(plate.plateNumber).padStart(2, '0')}
                    </span>{' '}
                    — {plate.headline}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </footer>

      <ArchiveLightbox
        plate={selectedPlate}
        totalPlates={PHOTO_PLATES.length}
        onClose={() => setSelectedPlate(null)}
        onPrev={() => handleSelectRelative(-1)}
        onNext={() => handleSelectRelative(1)}
      />

      <ExportModal isOpen={exportOpen} onClose={() => setExportOpen(false)} />
    </div>
  );
}
