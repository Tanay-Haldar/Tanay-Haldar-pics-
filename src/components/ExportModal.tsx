import { useEffect, useState } from 'react';
import { Check, Download, FileCode2, Globe, X } from 'lucide-react';
import { resolveSiteBaseUrl } from '../utils/assetUrl.ts';
import {
  generateSingleHtmlDocument,
  type SingleHtmlExportMode,
} from '../utils/singleHtmlExporter.ts';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ExportModal({ isOpen, onClose }: ExportModalProps) {
  const [mode, setMode] = useState<SingleHtmlExportMode>('portable');
  const [isBuilding, setIsBuilding] = useState(false);
  const [progress, setProgress] = useState<{ done: number; total: number }>({
    done: 0,
    total: 21,
  });
  const [completedMessage, setCompletedMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isBuilding) onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, isBuilding, onClose]);

  if (!isOpen) return null;

  const handleDownload = async () => {
    setIsBuilding(true);
    setErrorMessage(null);
    setCompletedMessage(null);
    setProgress({ done: 0, total: 21 });

    try {
      const origin = resolveSiteBaseUrl();
      const htmlContent = await generateSingleHtmlDocument(mode, origin, (done, total) => {
        setProgress({ done, total });
      });

      const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
      const blobUrl = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = blobUrl;
      anchor.download =
        mode === 'portable' ? 'tanay-haldar-archive-portable.html' : 'tanay-haldar-archive-seo.html';
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(blobUrl);

      const kbSize = Math.round(blob.size / 1024);
      setCompletedMessage(
        `Downloaded ${anchor.download} (${kbSize.toLocaleString()} KB) with normal CSS, vanilla JS, and full Schema.org metadata.`,
      );
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to assemble the HTML archive file.',
      );
    } finally {
      setIsBuilding(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/75 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && !isBuilding) onClose();
      }}
    >
      <div className="w-full max-w-xl border border-[#1c1917] bg-[#fbf9f5] p-6 text-[#1c1917] md:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-[#d6cebe] pb-4">
          <div>
            <p className="font-mono-tabular text-xs uppercase tracking-widest text-[#9a3412]">
              Standalone Single-File Edition
            </p>
            <h3 id="export-modal-title" className="mt-1 font-display text-2xl font-bold">
              Download Single HTML File
            </h3>
          </div>
          <button
            type="button"
            disabled={isBuilding}
            onClick={onClose}
            aria-label="Close download modal"
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center border border-[#d6cebe] text-[#1c1917] transition-colors hover:bg-[#ebe6df] disabled:opacity-50"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#57534e]">
          Generates one self-contained <code className="font-mono-tabular">.html</code> file using
          standard CSS, vanilla JavaScript, semantic <code className="font-mono-tabular">&lt;figure&gt;</code>{' '}
          essays for all 21 photographs, OpenGraph cards, and full Schema.org JSON-LD.
        </p>

        <div className="mt-5 space-y-3">
          <button
            type="button"
            disabled={isBuilding}
            onClick={() => setMode('portable')}
            className={`w-full border p-4 text-left transition-colors ${
              mode === 'portable'
                ? 'border-[#1e3a8a] bg-[#ebe6df]'
                : 'border-[#d6cebe] bg-[#fbf9f5] hover:border-[#1c1917]'
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 font-display text-base font-semibold">
                <FileCode2 className="h-4 w-4 text-[#1e3a8a]" />
                <span>Portable Single File (Embedded Photos)</span>
              </div>
              <span className="font-mono-tabular text-xs text-[#9a3412]">
                {mode === 'portable' ? 'Selected' : 'Select'}
              </span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#57534e]">
              Embeds all 21 photos directly inside the single HTML file so it opens offline anywhere
              with zero external asset dependencies.
            </p>
          </button>

          <button
            type="button"
            disabled={isBuilding}
            onClick={() => setMode('seo-host')}
            className={`w-full border p-4 text-left transition-colors ${
              mode === 'seo-host'
                ? 'border-[#1e3a8a] bg-[#ebe6df]'
                : 'border-[#d6cebe] bg-[#fbf9f5] hover:border-[#1c1917]'
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 font-display text-base font-semibold">
                <Globe className="h-4 w-4 text-[#1e3a8a]" />
                <span>SEO Web Host Edition (Linked Filenames)</span>
              </div>
              <span className="font-mono-tabular text-xs text-[#9a3412]">
                {mode === 'seo-host' ? 'Selected' : 'Select'}
              </span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#57534e]">
              Lightweight HTML referencing clean <code className="font-mono-tabular">images/tanay-haldar-*.jpg</code>{' '}
              filenames for hosting alongside the image folder on any web server for Google Image indexing.
            </p>
          </button>
        </div>

        {isBuilding && (
          <div className="mt-4 border border-[#d6cebe] bg-[#ebe6df] p-3">
            <div className="flex items-center justify-between text-xs font-medium">
              <span>Assembling plates and Schema.org graph...</span>
              <span className="font-mono-tabular">
                {progress.done} / {progress.total}
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full bg-[#d6cebe]">
              <div
                className="h-1.5 bg-[#1e3a8a] transition-all duration-150"
                style={{ width: `${Math.round((progress.done / progress.total) * 100)}%` }}
              />
            </div>
          </div>
        )}

        {completedMessage && (
          <div className="mt-4 flex items-start gap-2.5 border border-[#1e3a8a] bg-[#ebe6df] p-3 text-xs text-[#1c1917]">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1e3a8a]" />
            <span>{completedMessage}</span>
          </div>
        )}

        {errorMessage && (
          <div className="mt-4 border border-[#9a3412] bg-[#ebe6df] p-3 text-xs text-[#9a3412]">
            {errorMessage}
          </div>
        )}

        <div className="mt-6 flex items-center justify-end gap-3 border-t border-[#d6cebe] pt-4">
          <button
            type="button"
            disabled={isBuilding}
            onClick={onClose}
            className="min-h-[40px] border border-[#d6cebe] px-4 py-2 text-xs font-semibold text-[#1c1917] transition-colors hover:bg-[#ebe6df] whitespace-nowrap shrink-0"
          >
            Close
          </button>
          <button
            type="button"
            disabled={isBuilding}
            onClick={handleDownload}
            className="inline-flex min-h-[40px] items-center gap-2 bg-[#1e3a8a] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#172e6e] disabled:opacity-60 whitespace-nowrap shrink-0"
          >
            <Download className="h-4 w-4" />
            <span>{isBuilding ? 'Building HTML...' : 'Generate & Download HTML'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
