import {
  ARCHIVE_CHAPTERS,
  PHOTO_PLATES,
  TANAY_PROFILE,
  type PhotoPlate,
} from '../data/archiveData.ts';
import { resolveAssetUrl } from './assetUrl.ts';
import { buildSchemaGraph } from './seoSchema.ts';

export type SingleHtmlExportMode = 'portable' | 'seo-host';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function imageUrlToCompactDataUri(url: string, maxDimension = 1280): Promise<string> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch ${url}`);
  }
  const blob = await response.blob();
  const bitmap = await createImageBitmap(blob);
  try {
    const scale = Math.min(1, maxDimension / Math.max(bitmap.width, bitmap.height));
    const targetW = Math.max(1, Math.round(bitmap.width * scale));
    const targetH = Math.max(1, Math.round(bitmap.height * scale));
    const canvas = document.createElement('canvas');
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Canvas 2D context unavailable');
    }
    ctx.drawImage(bitmap, 0, 0, targetW, targetH);
    return canvas.toDataURL('image/jpeg', 0.84);
  } finally {
    bitmap.close();
  }
}

export async function generateSingleHtmlDocument(
  mode: SingleHtmlExportMode,
  baseUrl: string,
  onProgress?: (completed: number, total: number) => void,
): Promise<string> {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const schemaGraph = buildSchemaGraph(cleanBase);
  const leadPlate = PHOTO_PLATES.find((p) => p.isLeadPortrait) ?? PHOTO_PLATES[0];

  const resolvedSrcMap = new Map<number, string>();
  if (mode === 'portable') {
    for (let i = 0; i < PHOTO_PLATES.length; i += 1) {
      const plate = PHOTO_PLATES[i];
      try {
        const dataUri = await imageUrlToCompactDataUri(resolveAssetUrl(plate.localUrl));
        resolvedSrcMap.set(plate.plateNumber, dataUri);
      } catch {
        resolvedSrcMap.set(plate.plateNumber, `${cleanBase}${plate.localUrl}`);
      }
      onProgress?.(i + 1, PHOTO_PLATES.length);
    }
  } else {
    PHOTO_PLATES.forEach((plate, idx) => {
      resolvedSrcMap.set(plate.plateNumber, `images/${plate.seoFilename}`);
      onProgress?.(idx + 1, PHOTO_PLATES.length);
    });
  }

  const getSrc = (plate: PhotoPlate) =>
    resolvedSrcMap.get(plate.plateNumber) ?? `images/${plate.seoFilename}`;

  const ogImageUrl = `${cleanBase}${leadPlate.localUrl}`;
  const allKeywords = Array.from(
    new Set([
      'Tanay Haldar',
      'AciD-sEc',
      'Tanay Haldar Quantum Core Studios',
      'Tanay Haldar Bongaon',
      'Tanay Haldar Dinabandhu Mahavidyalaya',
      'Tanay Haldar Google Play Books',
      'Tanay Haldar photos',
      'Tanay Haldar biography',
      ...PHOTO_PLATES.flatMap((p) => p.keywords),
    ]),
  ).join(', ');

  const chapterButtonsHtml = ARCHIVE_CHAPTERS.map(
    (chapter, idx) =>
      `<button type="button" class="filter-btn${idx === 0 ? ' is-active' : ''}" data-chapter="${escapeHtml(
        chapter,
      )}">${escapeHtml(chapter)}</button>`,
  ).join('\n          ');

  const venturesHtml = TANAY_PROFILE.venturesAndProjects
    .map(
      (item) =>
        `<li><strong>${escapeHtml(item.name)}:</strong> ${escapeHtml(item.detail)}</li>`,
    )
    .join('\n          ');

  const credentialsHtml = [
    ...TANAY_PROFILE.education.map(
      (edu) =>
        `<li><strong>${escapeHtml(edu.degree)}</strong> — ${escapeHtml(edu.institution)} (${escapeHtml(
          edu.period,
        )})</li>`,
    ),
    ...TANAY_PROFILE.credentials.map((cred) => `<li>${escapeHtml(cred)}</li>`),
    ...TANAY_PROFILE.civicRoles.map((role) => `<li>${escapeHtml(role)}</li>`),
  ].join('\n          ');

  const verifiedProfilesHtml = TANAY_PROFILE.verifiedProfiles
    .map(
      (p) =>
        `<li><a href="${escapeHtml(p.url)}" target="_blank" rel="me noopener noreferrer">${escapeHtml(
          p.label,
        )}</a></li>`,
    )
    .join('\n          ');

  const plateArticlesHtml = PHOTO_PLATES.map((plate) => {
    const paragraphs = plate.longDescription
      .map((para) => `<p>${escapeHtml(para)}</p>`)
      .join('\n            ');
    const keywordsLine = plate.keywords.map(escapeHtml).join(' · ');
    return `
      <article class="plate-card" id="plate-${plate.plateNumber}" data-chapter="${escapeHtml(
        plate.chapter,
      )}" data-search="${escapeHtml(
        `${plate.headline} ${plate.originalTitle} ${plate.companions} ${plate.location} ${plate.attire} ${plate.keywords.join(
          ' ',
        )} ${plate.longDescription.join(' ')}`.toLowerCase(),
      )}">
        <div class="plate-meta-row">
          <span class="mono-num">${escapeHtml(plate.accessionId)}</span>
          <span aria-hidden="true">·</span>
          <span>${escapeHtml(plate.chapter)}</span>
          <span aria-hidden="true">·</span>
          <span>${escapeHtml(plate.dateLabel)}</span>
        </div>
        <h3>${escapeHtml(plate.headline)}</h3>
        <figure>
          <div class="plate-frame">
            <img
              src="${escapeHtml(getSrc(plate))}"
              alt="${escapeHtml(plate.altText)}"
              title="${escapeHtml(plate.headline)} — Tanay Haldar"
              width="${plate.width}"
              height="${plate.height}"
              loading="${plate.plateNumber <= 3 ? 'eager' : 'lazy'}"
              decoding="async"
              data-seo-filename="${escapeHtml(plate.seoFilename)}"
            />
          </div>
          <figcaption>${escapeHtml(plate.caption)}</figcaption>
        </figure>
        <dl class="plate-facts">
          <div><dt>Archive Title</dt><dd>${escapeHtml(plate.originalTitle.trim())}</dd></div>
          <div><dt>SEO Filename</dt><dd class="mono-num">${escapeHtml(plate.seoFilename)}</dd></div>
          <div><dt>Location</dt><dd>${escapeHtml(plate.location)}</dd></div>
          <div><dt>Companions</dt><dd>${escapeHtml(plate.companions)}</dd></div>
          <div><dt>Attire</dt><dd>${escapeHtml(plate.attire)}</dd></div>
          <div><dt>Dimensions</dt><dd class="mono-num">${plate.width} × ${plate.height} px</dd></div>
        </dl>
        <div class="plate-essay">
          ${paragraphs}
        </div>
        <p class="plate-keywords">Indexed Topics: ${keywordsLine}</p>
        <button type="button" class="inspect-btn" data-open-plate="${plate.plateNumber}">Inspect Full Plate &amp; Metadata</button>
      </article>`;
  }).join('\n');

  const footerPlateLinksHtml = PHOTO_PLATES.map(
    (plate) =>
      `<li><a href="#plate-${plate.plateNumber}">Fig. ${String(plate.plateNumber).padStart(2, '0')} — ${escapeHtml(
        plate.headline,
      )}</a></li>`,
  ).join('\n            ');

  const safeJsonLd = JSON.stringify(schemaGraph, null, 2).replace(/<\//g, '<\\/');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Tanay Haldar (AciD-sEc) – CEO Quantum Core Studios, Biography &amp; Photo Archive</title>
  <meta name="description" content="Official archive and biography of Tanay Haldar (AciD-sEc), CEO of Quantum Core Studios, author of 12 Google Play Books, developer from Bongaon, with 21 SEO photos." />
  <meta name="keywords" content="${escapeHtml(allKeywords)}" />
  <meta name="author" content="Tanay Haldar" />
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
  <link rel="canonical" href="${escapeHtml(cleanBase)}/" />

  <meta property="og:type" content="profile" />
  <meta property="profile:first_name" content="Tanay" />
  <meta property="profile:last_name" content="Haldar" />
  <meta property="og:site_name" content="Tanay Haldar Official Archive" />
  <meta property="og:title" content="Tanay Haldar (AciD-sEc) – CEO Quantum Core Studios &amp; Photo Archive" />
  <meta property="og:description" content="Complete biography, Quantum Core Studios profile, and 21 documented photographs of Tanay Haldar from Bongaon, West Bengal." />
  <meta property="og:url" content="${escapeHtml(cleanBase)}/" />
  <meta property="og:image" content="${escapeHtml(ogImageUrl)}" />
  <meta property="og:image:width" content="${leadPlate.width}" />
  <meta property="og:image:height" content="${leadPlate.height}" />
  <meta property="og:image:alt" content="${escapeHtml(leadPlate.altText)}" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Tanay Haldar (AciD-sEc) – Official Biography &amp; 21-Plate Photo Archive" />
  <meta name="twitter:description" content="CEO of Quantum Core Studios, Android game developer, author, and 21-photograph archive from West Bengal, India." />
  <meta name="twitter:image" content="${escapeHtml(ogImageUrl)}" />
  <meta name="twitter:image:alt" content="${escapeHtml(leadPlate.altText)}" />

  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Lora:ital,wght@0,400;0,500;0,600;1,400&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&display=swap" rel="stylesheet" />

  <script type="application/ld+json">
${safeJsonLd}
  </script>

  <style>
    :root {
      --paper: #fbf9f5;
      --limestone: #ebe6df;
      --ink: #1c1917;
      --ink-muted: #57534e;
      --rule: #d6cebe;
      --lapis: #1e3a8a;
      --terracotta: #9a3412;
    }
    * { box-sizing: border-box; }
    html { scroll-behavior: smooth; background: var(--paper); color: var(--ink); }
    body {
      margin: 0;
      font-family: "Lora", Georgia, "Times New Roman", serif;
      background: var(--paper);
      color: var(--ink);
      line-height: 1.75;
      font-size: 16px;
    }
    h1, h2, h3, .display { font-family: "Playfair Display", Georgia, serif; line-height: 1.18; }
    .mono-num {
      font-family: "JetBrains Mono", ui-monospace, monospace;
      font-variant-numeric: tabular-nums;
      font-size: 12px;
      letter-spacing: 0.04em;
    }
    .container { max-width: 1200px; margin: 0 auto; padding: 0 24px; }
    a { color: inherit; }

    .site-header {
      border-bottom: 1px solid var(--rule);
      background: var(--paper);
      position: sticky;
      top: 0;
      z-index: 40;
    }
    .topbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 32px;
      padding: 16px 24px;
      max-width: 1200px;
      margin: 0 auto;
    }
    .brand {
      font-family: "Playfair Display", Georgia, serif;
      font-size: 22px;
      font-weight: 700;
      text-decoration: none;
      white-space: nowrap;
      flex-shrink: 0;
    }
    .nav-links {
      display: flex;
      align-items: center;
      gap: 24px;
      flex-wrap: wrap;
    }
    .nav-links a {
      text-decoration: none;
      font-size: 14px;
      color: var(--ink-muted);
      white-space: nowrap;
      border-bottom: 1px solid transparent;
      padding-bottom: 2px;
    }
    .nav-links a:hover { color: var(--ink); border-bottom-color: var(--ink); }
    .header-cta {
      background: var(--lapis);
      color: #fff;
      text-decoration: none;
      padding: 8px 16px;
      font-size: 13px;
      font-weight: 600;
      white-space: nowrap;
      flex-shrink: 0;
      border-radius: 4px;
    }

    .dateline {
      border-bottom: 2px solid var(--ink);
      padding: 12px 0;
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 12px;
      font-size: 12px;
      color: var(--ink-muted);
    }
    .hero-split {
      display: grid;
      grid-template-columns: 1.05fr 0.95fr;
      gap: 40px;
      padding: 40px 0 32px;
      border-bottom: 1px solid var(--rule);
      align-items: stretch;
    }
    .hero-kicker {
      font-size: 12px;
      color: var(--terracotta);
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      margin-bottom: 12px;
    }
    .hero-split h1 {
      font-size: clamp(2.2rem, 4vw, 3.5rem);
      margin: 0 0 18px;
      text-wrap: balance;
    }
    .drop-cap::first-letter {
      font-family: "Playfair Display", Georgia, serif;
      font-size: 3.4rem;
      font-weight: 700;
      float: left;
      line-height: 0.85;
      margin-right: 12px;
      margin-top: 4px;
    }
    .hero-figure { margin: 0; display: flex; flex-direction: column; height: 100%; }
    .hero-figure img {
      width: 100%;
      height: 100%;
      max-height: 520px;
      object-fit: cover;
      border: 1px solid var(--rule);
      background: var(--limestone);
    }
    .hero-figure figcaption {
      font-size: 13px;
      font-style: italic;
      color: var(--ink-muted);
      margin-top: 10px;
    }
    .kpi-strip {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      border-bottom: 1px solid var(--rule);
    }
    .kpi-cell {
      padding: 18px 16px;
      border-right: 1px solid var(--rule);
    }
    .kpi-cell:last-child { border-right: none; }
    .kpi-val { font-family: "Playfair Display", Georgia, serif; font-size: 26px; font-weight: 700; }
    .kpi-lbl { font-size: 12px; color: var(--ink-muted); margin-top: 4px; }

    .bio-section {
      display: grid;
      grid-template-columns: 7fr 3fr;
      gap: 40px;
      padding: 48px 0;
      border-bottom: 1px solid var(--rule);
    }
    .bio-main { max-width: 68ch; }
    .bio-main h2 { font-size: 30px; margin-top: 0; }
    .bio-subgrid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 24px;
      margin-top: 24px;
      padding-top: 20px;
      border-top: 1px solid var(--rule);
      font-size: 14px;
    }
    .bio-subgrid ul { padding-left: 18px; margin: 8px 0 0; }
    .bio-subgrid li { margin-bottom: 6px; }
    .margin-notes {
      background: var(--limestone);
      border: 1px solid var(--rule);
      padding: 24px;
      align-self: start;
    }
    .margin-notes h3 { margin-top: 0; font-size: 18px; border-bottom: 1px solid var(--rule); padding-bottom: 10px; }
    .margin-notes ul { padding-left: 18px; margin: 12px 0 0; font-size: 14px; }
    .margin-notes li { margin-bottom: 8px; }
    .margin-notes a { color: var(--lapis); }

    .archive-section { padding: 48px 0; border-bottom: 1px solid var(--rule); }
    .archive-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 20px;
      flex-wrap: wrap;
      margin-bottom: 24px;
    }
    .archive-header h2 { font-size: 32px; margin: 0; }
    .toolbar {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      align-items: center;
      justify-content: space-between;
      padding: 14px 16px;
      background: var(--limestone);
      border: 1px solid var(--rule);
      margin-bottom: 32px;
    }
    .filter-group { display: flex; flex-wrap: wrap; gap: 6px; }
    .filter-btn {
      background: transparent;
      border: 1px solid transparent;
      padding: 8px 14px;
      font-family: inherit;
      font-size: 13px;
      cursor: pointer;
      color: var(--ink-muted);
      white-space: nowrap;
      border-radius: 4px;
    }
    .filter-btn:hover { color: var(--ink); border-color: var(--rule); }
    .filter-btn.is-active {
      background: var(--paper);
      color: var(--ink);
      border-color: var(--ink);
      font-weight: 600;
    }
    .search-box {
      padding: 8px 12px;
      border: 1px solid var(--rule);
      background: var(--paper);
      color: var(--ink);
      font-family: inherit;
      font-size: 14px;
      min-width: 240px;
    }
    .archive-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 36px;
    }
    .plate-card {
      border-top: 2px solid var(--ink);
      padding-top: 18px;
      display: flex;
      flex-direction: column;
    }
    .plate-card.is-hidden { display: none; }
    .plate-meta-row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      align-items: center;
      font-size: 12px;
      color: var(--terracotta);
      margin-bottom: 8px;
    }
    .plate-card h3 { font-size: 22px; margin: 0 0 14px; }
    .plate-card figure { margin: 0 0 16px; }
    .plate-frame {
      background: var(--limestone);
      border: 1px solid var(--rule);
      overflow: hidden;
    }
    .plate-frame img {
      width: 100%;
      height: 360px;
      object-fit: cover;
      display: block;
    }
    .plate-card figcaption {
      font-size: 13px;
      font-style: italic;
      color: var(--ink-muted);
      margin-top: 8px;
    }
    .plate-facts {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 8px 16px;
      border-top: 1px solid var(--rule);
      border-bottom: 1px solid var(--rule);
      padding: 12px 0;
      margin: 0 0 16px;
      font-size: 13px;
    }
    .plate-facts dt { font-size: 11px; text-transform: uppercase; letter-spacing: 0.06em; color: var(--ink-muted); }
    .plate-facts dd { margin: 2px 0 0; word-break: break-word; }
    .plate-essay p { margin: 0 0 12px; font-size: 15px; }
    .plate-keywords { font-size: 12px; color: var(--ink-muted); margin: 4px 0 14px; }
    .inspect-btn {
      align-self: flex-start;
      background: transparent;
      border: 1px solid var(--ink);
      color: var(--ink);
      padding: 8px 16px;
      font-family: inherit;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
    }
    .inspect-btn:hover { background: var(--ink); color: var(--paper); }

    .site-footer {
      background: var(--limestone);
      padding: 48px 0;
      border-top: 2px solid var(--ink);
    }
    .footer-grid {
      display: grid;
      grid-template-columns: 1.2fr 1.8fr;
      gap: 40px;
    }
    .footer-index {
      columns: 2;
      column-gap: 24px;
      list-style: none;
      padding: 0;
      margin: 0;
      font-size: 13px;
    }
    .footer-index li { margin-bottom: 6px; break-inside: avoid; }
    .footer-index a { text-decoration: none; color: var(--ink-muted); }
    .footer-index a:hover { color: var(--ink); text-decoration: underline; }

    .lightbox {
      position: fixed;
      inset: 0;
      background: rgba(18, 16, 14, 0.92);
      color: var(--paper);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 24px;
      z-index: 100;
    }
    .lightbox.is-open { display: flex; }
    .lightbox-panel {
      background: var(--paper);
      color: var(--ink);
      max-width: 1040px;
      width: 100%;
      max-height: 92vh;
      overflow-y: auto;
      display: grid;
      grid-template-columns: 1.15fr 0.85fr;
      border: 1px solid var(--rule);
    }
    .lightbox-media {
      background: #141210;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
    }
    .lightbox-media img { max-width: 100%; max-height: 80vh; object-fit: contain; }
    .lightbox-body { padding: 28px; display: flex; flex-direction: column; gap: 12px; }
    .lightbox-controls { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
    .lb-btn {
      border: 1px solid var(--rule);
      background: var(--paper);
      color: var(--ink);
      padding: 6px 12px;
      cursor: pointer;
      font-family: inherit;
      font-size: 13px;
    }
    .lb-btn:hover { background: var(--limestone); }

    @media (max-width: 900px) {
      .hero-split, .bio-section, .bio-subgrid, .archive-grid, .footer-grid, .lightbox-panel { grid-template-columns: 1fr; }
      .kpi-strip { grid-template-columns: repeat(2, 1fr); }
      .footer-index { columns: 1; }
      .nav-links { display: none; }
    }
  </style>
</head>
<body>
  <header class="site-header">
    <div class="topbar">
      <a href="#front-page" class="brand">Tanay Haldar</a>
      <nav class="nav-links" aria-label="Primary sections">
        <a href="#front-page">Front Page</a>
        <a href="#biography">Biography</a>
        <a href="#photo-archive">Photo Archive</a>
        <a href="#colophon">Colophon</a>
      </nav>
      <a href="#photo-archive" class="header-cta">Browse 21 Plates</a>
    </div>
  </header>

  <main id="front-page" class="container">
    <div class="dateline mono-num">
      <span>VOL. I · BONGAON &amp; KOLKATA, WEST BENGAL · PERSONAL MONOGRAPH</span>
      <span>CEO QUANTUM CORE STUDIOS · 21 ANNOTATED PLATES · SCHEMA.ORG INDEXED</span>
    </div>

    <section class="hero-split" aria-labelledby="main-heading">
      <div>
        <div class="hero-kicker">Canonical Biography, Entity Profile &amp; Visual Archive</div>
        <h1 id="main-heading">Tanay Haldar — Game Studio Founder, Author, Developer &amp; Photo Archive</h1>
        <p class="drop-cap">${escapeHtml(TANAY_PROFILE.summary)}</p>
        <p>Every plate in this broadsheet retains its original archival title, descriptive figure caption, location metadata, companion credits, and full Schema.org ImageObject markup linked to Tanay Haldar’s official Knowledge Graph identity.</p>
      </div>
      <figure class="hero-figure">
        <img
          src="${escapeHtml(getSrc(leadPlate))}"
          alt="${escapeHtml(leadPlate.altText)}"
          title="${escapeHtml(leadPlate.headline)} — Tanay Haldar"
          width="${leadPlate.width}"
          height="${leadPlate.height}"
          loading="eager"
          fetchpriority="high"
        />
        <figcaption>${escapeHtml(leadPlate.caption)}</figcaption>
      </figure>
    </section>

    <section class="kpi-strip" aria-label="Archive overview">
      <div class="kpi-cell"><div class="kpi-val mono-num">21</div><div class="kpi-lbl">SEO-Indexed Archival Plates</div></div>
      <div class="kpi-cell"><div class="kpi-val mono-num">12</div><div class="kpi-lbl">Live Google Play Books</div></div>
      <div class="kpi-cell"><div class="kpi-val mono-num">6+</div><div class="kpi-lbl">Published Games &amp; Apps</div></div>
      <div class="kpi-cell"><div class="kpi-val mono-num">Bongaon</div><div class="kpi-lbl">North 24 Parganas, West Bengal</div></div>
    </section>

    <section id="biography" class="bio-section" aria-labelledby="bio-heading">
      <div class="bio-main">
        <h2 id="bio-heading">Who Is Tanay Haldar? Biography, Quantum Core Studios &amp; Credentials</h2>
        <p class="drop-cap">Born in 2006 and based in Bongaon, North 24 Parganas, West Bengal, Tanay Haldar (also known online as AciD-sEc) completed Higher Secondary Science at Saktigarh High School in 2024 and is pursuing a B.A. Multidisciplinary Programme at Dinabandhu Mahavidyalaya (West Bengal State University).</p>
        <p>In September 2025, he co-founded Quantum Core Studios alongside Prodipta Pal and Shubhrajyoti, serving as CEO, Finance Lead, and Legal Owner under Indian MSME registration, publishing titles including Carrom King Classic, Fruit Strike, Shadow Strike, Tycoon Empire, Editing Master Pro, and Nexus Boost on Google Play.</p>
        <div class="bio-subgrid">
          <div>
            <h3>Ventures &amp; Projects</h3>
            <ul>${venturesHtml}</ul>
          </div>
          <div>
            <h3>Education &amp; Credentials</h3>
            <ul>${credentialsHtml}</ul>
          </div>
        </div>
      </div>
      <aside class="margin-notes" aria-label="Official entity dossier">
        <h3>Official Entity Dossier</h3>
        <ul>
          <li><strong>Name:</strong> Tanay Haldar (${escapeHtml(TANAY_PROFILE.alias)})</li>
          <li><strong>Role:</strong> CEO &amp; Legal Owner, Quantum Core Studios</li>
          <li><strong>Location:</strong> ${escapeHtml(TANAY_PROFILE.location)}</li>
          <li><strong>Emails:</strong> ${escapeHtml(TANAY_PROFILE.email)} · ${escapeHtml(TANAY_PROFILE.secondaryEmail)}</li>
        </ul>
        <h3 style="margin-top:20px;">Verified Profiles</h3>
        <ul>
          ${verifiedProfilesHtml}
        </ul>
      </aside>
    </section>

    <section id="photo-archive" class="archive-section" aria-labelledby="archive-heading">
      <div class="archive-header">
        <div>
          <h2 id="archive-heading">Complete 21-Photograph Broadsheet Archive</h2>
          <p id="visible-count" class="mono-num">Showing 21 of 21 archival plates</p>
        </div>
      </div>

      <div class="toolbar">
        <div class="filter-group" role="tablist" aria-label="Filter archive chapters">
          ${chapterButtonsHtml}
        </div>
        <input type="search" id="archive-search" class="search-box" placeholder="Search Tanay Haldar plates..." aria-label="Search photographs" />
      </div>

      <div class="archive-grid" id="archive-grid">
        ${plateArticlesHtml}
      </div>
    </section>
  </main>

  <footer id="colophon" class="site-footer">
    <div class="container footer-grid">
      <div>
        <h3 class="display" style="margin-top:0;">Tanay Haldar — Archive Colophon</h3>
        <p style="font-size:14px;">Official personal photo monograph and search-indexed biography for Tanay Haldar (${escapeHtml(TANAY_PROFILE.alias)}), CEO of Quantum Core Studios. Contact: <a href="mailto:${escapeHtml(
          TANAY_PROFILE.email,
        )}">${escapeHtml(TANAY_PROFILE.email)}</a> · <a href="mailto:${escapeHtml(
          TANAY_PROFILE.secondaryEmail,
        )}">${escapeHtml(TANAY_PROFILE.secondaryEmail)}</a>.</p>
        <p class="mono-num" style="color:var(--ink-muted);">Standalone HTML Edition · Normal CSS &amp; Vanilla JavaScript · Schema.org Person, Organization &amp; ImageGallery Embedded</p>
      </div>
      <div>
        <h3 class="display" style="margin-top:0;">Complete 21-Plate Index</h3>
        <ul class="footer-index">
          ${footerPlateLinksHtml}
        </ul>
      </div>
    </div>
  </footer>

  <div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-labelledby="lb-title">
    <div class="lightbox-panel">
      <div class="lightbox-media">
        <img id="lb-img" src="" alt="" />
      </div>
      <div class="lightbox-body">
        <div class="lightbox-controls">
          <span id="lb-accession" class="mono-num"></span>
          <div>
            <button type="button" class="lb-btn" id="lb-prev">Prev</button>
            <button type="button" class="lb-btn" id="lb-next">Next</button>
            <button type="button" class="lb-btn" id="lb-close">Close</button>
          </div>
        </div>
        <h3 id="lb-title" style="margin:6px 0 0;"></h3>
        <p id="lb-caption" style="font-style:italic;font-size:14px;color:var(--ink-muted);margin:0;"></p>
        <div id="lb-essay" style="font-size:14px;"></div>
        <p id="lb-meta" class="mono-num" style="color:var(--ink-muted);margin-top:auto;"></p>
      </div>
    </div>
  </div>

  <script>
    (function () {
      var activeChapter = 'All Plates';
      var cards = Array.prototype.slice.call(document.querySelectorAll('.plate-card'));
      var filterButtons = Array.prototype.slice.call(document.querySelectorAll('.filter-btn'));
      var searchInput = document.getElementById('archive-search');
      var countEl = document.getElementById('visible-count');
      var lightbox = document.getElementById('lightbox');
      var lbImg = document.getElementById('lb-img');
      var lbTitle = document.getElementById('lb-title');
      var lbAcc = document.getElementById('lb-accession');
      var lbCap = document.getElementById('lb-caption');
      var lbEssay = document.getElementById('lb-essay');
      var lbMeta = document.getElementById('lb-meta');
      var currentPlateIndex = 0;

      function applyFilters() {
        var query = (searchInput && searchInput.value ? searchInput.value : '').trim().toLowerCase();
        var visible = 0;
        cards.forEach(function (card) {
          var chapterMatch = activeChapter === 'All Plates' || card.getAttribute('data-chapter') === activeChapter;
          var textMatch = !query || (card.getAttribute('data-search') || '').indexOf(query) !== -1;
          var show = chapterMatch && textMatch;
          card.classList.toggle('is-hidden', !show);
          if (show) visible += 1;
        });
        if (countEl) {
          countEl.textContent = 'Showing ' + visible + ' of ' + cards.length + ' archival plates';
        }
      }

      filterButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeChapter = btn.getAttribute('data-chapter') || 'All Plates';
          filterButtons.forEach(function (b) { b.classList.remove('is-active'); });
          btn.classList.add('is-active');
          applyFilters();
        });
      });

      if (searchInput) {
        searchInput.addEventListener('input', applyFilters);
      }

      function openPlate(index) {
        currentPlateIndex = (index + cards.length) % cards.length;
        var card = cards[currentPlateIndex];
        var img = card.querySelector('img');
        var title = card.querySelector('h3');
        var acc = card.querySelector('.mono-num');
        var cap = card.querySelector('figcaption');
        var essay = card.querySelector('.plate-essay');
        if (lbImg && img) { lbImg.src = img.src; lbImg.alt = img.alt; }
        if (lbTitle && title) lbTitle.textContent = title.textContent || '';
        if (lbAcc && acc) lbAcc.textContent = acc.textContent || '';
        if (lbCap && cap) lbCap.textContent = cap.textContent || '';
        if (lbEssay && essay) lbEssay.innerHTML = essay.innerHTML;
        if (lbMeta && img) lbMeta.textContent = 'SEO File: ' + (img.getAttribute('data-seo-filename') || '');
        if (lightbox) lightbox.classList.add('is-open');
      }

      function closeLightbox() {
        if (lightbox) lightbox.classList.remove('is-open');
      }

      document.querySelectorAll('[data-open-plate]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var num = parseInt(btn.getAttribute('data-open-plate') || '1', 10);
          openPlate(num - 1);
        });
      });

      var prevBtn = document.getElementById('lb-prev');
      var nextBtn = document.getElementById('lb-next');
      var closeBtn = document.getElementById('lb-close');
      if (prevBtn) prevBtn.addEventListener('click', function () { openPlate(currentPlateIndex - 1); });
      if (nextBtn) nextBtn.addEventListener('click', function () { openPlate(currentPlateIndex + 1); });
      if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
      if (lightbox) {
        lightbox.addEventListener('click', function (e) {
          if (e.target === lightbox) closeLightbox();
        });
      }
      document.addEventListener('keydown', function (e) {
        if (!lightbox || !lightbox.classList.contains('is-open')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') openPlate(currentPlateIndex - 1);
        if (e.key === 'ArrowRight') openPlate(currentPlateIndex + 1);
      });
    })();
  </script>
</body>
</html>`;
}
