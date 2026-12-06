import { useState } from 'react';
import { Camera, Maximize2 } from 'lucide-react';
import type { PhotoPlate } from '../data/archiveData.ts';
import { resolveAssetUrl } from '../utils/assetUrl.ts';

interface PlateCardProps {
  plate: PhotoPlate;
  onInspect: (plate: PhotoPlate) => void;
}

export function PlateCard({ plate, onInspect }: PlateCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <article
      id={`plate-${plate.plateNumber}`}
      className="flex flex-col border-t-2 border-[#1c1917] pt-5"
    >
      <div className="flex flex-wrap items-center gap-2 text-xs text-[#9a3412]">
        <span className="font-mono-tabular font-medium tracking-wider">{plate.accessionId}</span>
        <span aria-hidden="true">·</span>
        <span>{plate.chapter}</span>
        <span aria-hidden="true">·</span>
        <span className="text-[#57534e]">{plate.dateLabel}</span>
      </div>

      <h3 className="mt-2 font-display text-2xl font-semibold leading-snug text-[#1c1917]">
        {plate.headline}
      </h3>

      <figure className="mt-4">
        <div
          onClick={() => onInspect(plate)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onInspect(plate);
            }
          }}
          aria-label={`Inspect ${plate.headline}`}
          className="group relative cursor-pointer overflow-hidden border border-[#d6cebe] bg-[#ebe6df] focus-visible:outline-2 focus-visible:outline-[#1e3a8a]"
        >
          {imageError ? (
            <div className="flex h-80 flex-col items-center justify-center bg-[#ebe6df] p-6 text-center text-[#57534e]">
              <Camera className="mb-3 h-7 w-7 text-[#9a3412]" />
              <p className="font-display text-base font-semibold text-[#1c1917]">
                {plate.headline}
              </p>
              <p className="mt-1 font-mono-tabular text-xs">{plate.seoFilename}</p>
            </div>
          ) : (
            <img
              src={resolveAssetUrl(plate.localUrl)}
              alt={plate.altText}
              title={`${plate.headline} — Tanay Haldar`}
              width={plate.width}
              height={plate.height}
              loading={plate.plateNumber <= 2 ? 'eager' : 'lazy'}
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-80 w-full object-cover transition-transform duration-300 group-hover:scale-[1.015] md:h-96"
            />
          )}
        </div>
        <figcaption className="mt-2.5 text-xs italic leading-relaxed text-[#57534e]">
          {plate.caption}
        </figcaption>
      </figure>

      <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2.5 border-y border-[#d6cebe] py-3.5 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-[11px] uppercase tracking-wider text-[#57534e]">Original Title</dt>
          <dd className="mt-0.5 text-[#1c1917] break-words">{plate.originalTitle.trim()}</dd>
        </div>
        <div>
          <dt className="text-[11px] uppercase tracking-wider text-[#57534e]">SEO Filename</dt>
          <dd className="mt-0.5 font-mono-tabular text-xs text-[#1e3a8a] break-all">
            {plate.seoFilename}
          </dd>
        </div>
        <div>
          <dt className="text-[11px] uppercase tracking-wider text-[#57534e]">Location</dt>
          <dd className="mt-0.5 text-[#1c1917]">{plate.location}</dd>
        </div>
        <div>
          <dt className="text-[11px] uppercase tracking-wider text-[#57534e]">Companions</dt>
          <dd className="mt-0.5 text-[#1c1917]">{plate.companions}</dd>
        </div>
        <div>
          <dt className="text-[11px] uppercase tracking-wider text-[#57534e]">Attire</dt>
          <dd className="mt-0.5 text-[#1c1917]">{plate.attire}</dd>
        </div>
        <div>
          <dt className="text-[11px] uppercase tracking-wider text-[#57534e]">
            Natural Dimensions
          </dt>
          <dd className="mt-0.5 font-mono-tabular text-xs text-[#1c1917]">
            {plate.width} × {plate.height} px
          </dd>
        </div>
      </dl>

      <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-[#1c1917]">
        {plate.longDescription.map((para, idx) => (
          <p key={idx}>{para}</p>
        ))}
      </div>

      <p className="mt-4 text-xs leading-relaxed text-[#57534e]">
        <span className="font-semibold text-[#1c1917]">Indexed Topics:</span>{' '}
        {plate.keywords.join(' · ')}
      </p>

      <div className="mt-5">
        <button
          type="button"
          onClick={() => onInspect(plate)}
          className="inline-flex min-h-[40px] items-center gap-2 border border-[#1c1917] bg-transparent px-4 py-2 text-xs font-semibold text-[#1c1917] transition-colors hover:bg-[#1c1917] hover:text-[#fbf9f5] focus-visible:outline-2 focus-visible:outline-[#1e3a8a] whitespace-nowrap shrink-0"
        >
          <Maximize2 className="h-3.5 w-3.5" />
          <span>Inspect Full Plate &amp; Metadata</span>
        </button>
      </div>
    </article>
  );
}
