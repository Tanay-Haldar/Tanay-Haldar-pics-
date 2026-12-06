import { useEffect, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Copy, X } from 'lucide-react';
import type { PhotoPlate } from '../data/archiveData.ts';
import { resolveAssetUrl } from '../utils/assetUrl.ts';

interface ArchiveLightboxProps {
  plate: PhotoPlate | null;
  totalPlates: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function ArchiveLightbox({
  plate,
  totalPlates,
  onClose,
  onPrev,
  onNext,
}: ArchiveLightboxProps) {
  const [copiedAlt, setCopiedAlt] = useState(false);

  useEffect(() => {
    if (!plate) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [plate, onClose, onPrev, onNext]);

  useEffect(() => {
    setCopiedAlt(false);
  }, [plate?.plateNumber]);

  if (!plate) return null;

  const handleCopyAlt = async () => {
    try {
      await navigator.clipboard.writeText(plate.altText);
      setCopiedAlt(true);
      window.setTimeout(() => setCopiedAlt(false), 2000);
    } catch {
      // Clipboard blocked in restricted context; silent fallback
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/90 p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-headline"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative grid max-h-[92vh] w-full max-w-6xl grid-cols-1 overflow-y-auto border border-[#d6cebe] bg-[#fbf9f5] text-[#1c1917] lg:grid-cols-12">
        <div className="flex items-center justify-center bg-[#161412] p-4 lg:col-span-7 lg:p-6">
          <img
            src={resolveAssetUrl(plate.localUrl)}
            alt={plate.altText}
            width={plate.width}
            height={plate.height}
            referrerPolicy="no-referrer"
            className="max-h-[76vh] w-auto max-w-full object-contain"
          />
        </div>

        <div className="flex flex-col justify-between p-6 lg:col-span-5 lg:p-8">
          <div>
            <div className="flex items-center justify-between gap-4 border-b border-[#d6cebe] pb-4">
              <div className="font-mono-tabular text-xs uppercase tracking-widest text-[#9a3412]">
                {plate.accessionId} · Plate {plate.plateNumber} of {totalPlates}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous plate"
                  className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center border border-[#d6cebe] bg-[#fbf9f5] text-[#1c1917] transition-colors hover:bg-[#ebe6df] focus-visible:outline-2 focus-visible:outline-[#1e3a8a]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next plate"
                  className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center border border-[#d6cebe] bg-[#fbf9f5] text-[#1c1917] transition-colors hover:bg-[#ebe6df] focus-visible:outline-2 focus-visible:outline-[#1e3a8a]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close plate viewer"
                  className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center border border-[#1c1917] bg-[#1c1917] text-[#fbf9f5] transition-colors hover:bg-[#9a3412] hover:border-[#9a3412] focus-visible:outline-2 focus-visible:outline-[#1e3a8a]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <h3
              id="lightbox-headline"
              className="mt-5 font-display text-2xl font-semibold leading-snug text-[#1c1917]"
            >
              {plate.headline}
            </h3>

            <p className="mt-2 text-sm italic text-[#57534e]">{plate.caption}</p>

            <dl className="mt-5 grid grid-cols-1 gap-2.5 border-y border-[#d6cebe] py-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-[#57534e]">
                  Drive Original Title
                </dt>
                <dd className="mt-0.5 font-medium text-[#1c1917] break-words">
                  {plate.originalTitle.trim()}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-[#57534e]">
                  SEO Filename
                </dt>
                <dd className="mt-0.5 font-mono-tabular text-xs text-[#1c1917] break-all">
                  {plate.seoFilename}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-[#57534e]">Location</dt>
                <dd className="mt-0.5 text-[#1c1917]">{plate.location}</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-[#57534e]">
                  Companions
                </dt>
                <dd className="mt-0.5 text-[#1c1917]">{plate.companions}</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-[#57534e]">Attire</dt>
                <dd className="mt-0.5 text-[#1c1917]">{plate.attire}</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-[#57534e]">
                  Resolution &amp; Format
                </dt>
                <dd className="mt-0.5 font-mono-tabular text-xs text-[#1c1917]">
                  {plate.width} × {plate.height} px · {plate.mimeType}
                </dd>
              </div>
            </dl>

            <div className="mt-5 space-y-3 text-sm leading-relaxed text-[#1c1917]">
              {plate.longDescription.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="mt-6 border-t border-[#d6cebe] pt-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-[#57534e]">
                Use Left/Right keys to browse · ESC to close
              </span>
              <button
                type="button"
                onClick={handleCopyAlt}
                className="inline-flex min-h-[40px] items-center gap-2 border border-[#d6cebe] bg-[#ebe6df] px-4 py-2 text-xs font-semibold text-[#1c1917] transition-colors hover:border-[#1c1917] whitespace-nowrap shrink-0"
              >
                {copiedAlt ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#1e3a8a]" />
                    <span>Alt Text Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy SEO Alt Text</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
