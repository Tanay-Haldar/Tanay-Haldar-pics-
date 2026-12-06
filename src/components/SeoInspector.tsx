import { useMemo, useState } from 'react';
import { Check, Copy, Download, Eye, EyeOff } from 'lucide-react';
import { PHOTO_PLATES } from '../data/archiveData.ts';
import { buildImageSitemapXml, buildSchemaGraph } from '../utils/seoSchema.ts';

export function SeoInspector() {
  const [showRawSchema, setShowRawSchema] = useState(false);
  const [copiedType, setCopiedType] = useState<'jsonld' | 'sitemap' | null>(null);

  const origin =
    typeof window !== 'undefined'
      ? window.location.origin
      : 'https://ais-pre-dm5d7dk3jrjyrol57hyegv-559453222668.asia-southeast1.run.app';

  const jsonLdString = useMemo(
    () => JSON.stringify(buildSchemaGraph(origin), null, 2),
    [origin],
  );

  const sitemapXmlString = useMemo(() => buildImageSitemapXml(origin), [origin]);

  const copyPayload = async (type: 'jsonld' | 'sitemap') => {
    const content = type === 'jsonld' ? jsonLdString : sitemapXmlString;
    try {
      await navigator.clipboard.writeText(content);
      setCopiedType(type);
      window.setTimeout(() => setCopiedType(null), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  const downloadSitemap = () => {
    const blob = new Blob([sitemapXmlString], { type: 'application/xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sitemap.xml';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <section
      id="seo-index"
      aria-labelledby="seo-index-heading"
      className="border-b border-[#d6cebe] py-14"
    >
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#1c1917] pb-6">
        <div>
          <p className="font-mono-tabular text-xs uppercase tracking-widest text-[#9a3412]">
            Appendix · Google Search &amp; Image Indexing Manifest
          </p>
          <h2
            id="seo-index-heading"
            className="mt-2 font-display text-3xl font-bold text-[#1c1917]"
          >
            SEO Metadata, Alt Text &amp; Image Sitemap Audit
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#57534e]">
            Transparent verification table confirming that all 21 photographs of Tanay Haldar carry
            hyphenated local filenames, descriptive alt attributes, multi-paragraph editorial prose,
            and structured Schema.org <code className="font-mono-tabular">ImageObject</code> data.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => copyPayload('jsonld')}
            className="inline-flex min-h-[40px] items-center gap-2 border border-[#d6cebe] bg-[#ebe6df] px-4 py-2 text-xs font-semibold text-[#1c1917] transition-colors hover:border-[#1c1917] whitespace-nowrap shrink-0"
          >
            {copiedType === 'jsonld' ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#1e3a8a]" />
                <span>JSON-LD Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy JSON-LD Graph</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={downloadSitemap}
            className="inline-flex min-h-[40px] items-center gap-2 border border-[#1c1917] bg-[#1c1917] px-4 py-2 text-xs font-semibold text-[#fbf9f5] transition-colors hover:bg-[#1e3a8a] hover:border-[#1e3a8a] whitespace-nowrap shrink-0"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download Image Sitemap</span>
          </button>

          <button
            type="button"
            onClick={() => setShowRawSchema((prev) => !prev)}
            className="inline-flex min-h-[40px] items-center gap-2 border border-[#d6cebe] bg-[#fbf9f5] px-4 py-2 text-xs font-semibold text-[#1c1917] transition-colors hover:bg-[#ebe6df] whitespace-nowrap shrink-0"
          >
            {showRawSchema ? (
              <>
                <EyeOff className="h-3.5 w-3.5" />
                <span>Hide Schema Source</span>
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5" />
                <span>Inspect Schema Source</span>
              </>
            )}
          </button>
        </div>
      </div>

      {showRawSchema && (
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="border border-[#d6cebe] bg-[#ebe6df] p-4">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono-tabular text-xs font-semibold text-[#1c1917]">
                Schema.org @graph JSON-LD (21 ImageObjects)
              </span>
              <span className="font-mono-tabular text-xs text-[#57534e]">
                {jsonLdString.length.toLocaleString()} chars
              </span>
            </div>
            <pre className="max-h-72 overflow-auto border border-[#d6cebe] bg-[#fbf9f5] p-3 font-mono-tabular text-xs leading-relaxed text-[#1c1917]">
              {jsonLdString}
            </pre>
          </div>
          <div className="border border-[#d6cebe] bg-[#ebe6df] p-4">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono-tabular text-xs font-semibold text-[#1c1917]">
                Google Image Sitemap XML (/sitemap.xml)
              </span>
              <button
                type="button"
                onClick={() => copyPayload('sitemap')}
                className="font-mono-tabular text-xs text-[#1e3a8a] underline"
              >
                {copiedType === 'sitemap' ? 'Copied XML' : 'Copy XML'}
              </button>
            </div>
            <pre className="max-h-72 overflow-auto border border-[#d6cebe] bg-[#fbf9f5] p-3 font-mono-tabular text-xs leading-relaxed text-[#1c1917]">
              {sitemapXmlString}
            </pre>
          </div>
        </div>
      )}

      <div className="mt-8 overflow-x-auto border border-[#d6cebe]">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#1c1917] bg-[#ebe6df] text-xs uppercase tracking-wider text-[#57534e]">
              <th className="px-4 py-3 font-semibold">Plate</th>
              <th className="px-4 py-3 font-semibold">Original Drive Title</th>
              <th className="px-4 py-3 font-semibold">SEO Image Filename</th>
              <th className="px-4 py-3 font-semibold text-right">Dimensions</th>
              <th className="px-4 py-3 font-semibold text-right">Alt Chars</th>
              <th className="px-4 py-3 font-semibold text-right">Essay Words</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#d6cebe]">
            {PHOTO_PLATES.map((plate) => {
              const wordCount = plate.longDescription
                .join(' ')
                .trim()
                .split(/\s+/).length;
              return (
                <tr key={plate.accessionId} className="hover:bg-[#ebe6df]/50">
                  <td className="px-4 py-3 font-mono-tabular text-xs text-[#9a3412] whitespace-nowrap">
                    <a href={`#plate-${plate.plateNumber}`} className="hover:underline">
                      {plate.accessionId}
                    </a>
                  </td>
                  <td className="px-4 py-3 text-[#1c1917]">{plate.originalTitle.trim()}</td>
                  <td className="px-4 py-3 font-mono-tabular text-xs text-[#1e3a8a]">
                    {plate.seoFilename}
                  </td>
                  <td className="px-4 py-3 font-mono-tabular text-xs text-right text-[#57534e] whitespace-nowrap">
                    {plate.width}×{plate.height}
                  </td>
                  <td className="px-4 py-3 font-mono-tabular text-xs text-right text-[#1c1917]">
                    {plate.altText.length}
                  </td>
                  <td className="px-4 py-3 font-mono-tabular text-xs text-right text-[#1c1917]">
                    {wordCount}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
