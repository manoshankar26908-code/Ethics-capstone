import { useState } from 'react';
import {
  Activity,
  Check,
  Copy,
  Download,
  FlaskConical,
  Leaf,
  Printer,
  Recycle,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import {
  ACADEMIC_REFERENCES,
  CLOSING_STATEMENT,
  CONCLUSION_PILLARS,
  NAV_SECTIONS,
  PROJECT_METADATA,
  RECOMMENDATIONS,
} from '../data/amdContent';

interface ClosingSectionsProps {
  onNavigate: (sectionId: string) => void;
  onDownloadSummary: () => void;
  onPrint: () => void;
}

const REC_ICONS = [Leaf, FlaskConical, Trash2, Recycle, Activity, ShieldCheck];

export function ClosingSections({
  onNavigate,
  onDownloadSummary,
  onPrint,
}: ClosingSectionsProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyCitation = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <>
      {/* SECTION 13: RECOMMENDATIONS */}
      <section
        id="recommendations"
        aria-labelledby="recommendations-heading"
        className="py-16 sm:py-24 bg-white dark:bg-[#08111E] border-b border-slate-200 dark:border-slate-800/80"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-[#0E4D3B] dark:text-cyan-400">
              10. Actionable Engineering Guidance
            </p>
            <h2
              id="recommendations-heading"
              className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0B192C] dark:text-white"
            >
              Recommendations for Responsible AMD Management
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Translating environmental ethics into mining practice requires practical engineering
              discipline across treatment selection, water testing, waste containment, and
              post-closure stewardship.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {RECOMMENDATIONS.map((rec, index) => {
              const Icon = REC_ICONS[index % REC_ICONS.length];
              return (
                <article
                  key={rec.number}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-6 transition-colors hover:border-slate-300 dark:border-slate-800 dark:bg-[#0D1A2E] dark:hover:border-slate-700"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0E4D3B]/10 text-[#0E4D3B] dark:bg-cyan-950 dark:text-cyan-300">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs font-semibold tabular-nums text-slate-400">
                      {rec.number}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#0B192C] dark:text-white">
                    {rec.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {rec.detail}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 14: CONCLUSION */}
      <section
        id="conclusion"
        aria-labelledby="conclusion-heading"
        className="py-16 sm:py-24 bg-[#0B192C] text-white border-b border-slate-800"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-cyan-300">11. Synthesis &amp; Commitment</p>
            <h2
              id="conclusion-heading"
              className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-white"
            >
              Conclusion: Water Justice &amp; Enduring Responsibility
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {CONCLUSION_PILLARS.map((pillar, idx) => (
              <article
                key={pillar.title}
                className="rounded-xl border border-white/15 bg-white/[0.04] p-6"
              >
                <span className="font-mono text-xs text-cyan-300">0{idx + 1}</span>
                <h3 className="mt-2 font-display text-xl font-bold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-200">
                  {pillar.body}
                </p>
              </article>
            ))}
          </div>

          <figure className="mt-12 rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-[#0E4D3B]/45 to-[#0D1E36]/80 p-8 sm:p-10 text-center">
            <blockquote className="mx-auto max-w-4xl font-display text-xl sm:text-3xl font-semibold leading-snug text-white">
              “{CLOSING_STATEMENT}”
            </blockquote>
            <figcaption className="mt-4 text-xs sm:text-sm text-cyan-200">
              {PROJECT_METADATA.fullAcademicTitle} · {PROJECT_METADATA.institution}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* SECTION 15: REFERENCES */}
      <section
        id="references"
        aria-labelledby="references-heading"
        className="py-16 sm:py-24 bg-slate-50 dark:bg-[#0B1626] border-b border-slate-200 dark:border-slate-800"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-[#0E4D3B] dark:text-cyan-400">
              12. Academic Bibliography
            </p>
            <h2
              id="references-heading"
              className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0B192C] dark:text-white"
            >
              References
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300">
              Primary scholarly reviews, geotechnical texts, and professional ethics codes cited in
              this study.
            </p>
          </div>

          <ol className="mt-8 space-y-4">
            {ACADEMIC_REFERENCES.map((ref) => {
              const isCopied = copiedId === ref.id;
              return (
                <li
                  key={ref.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-[#0D1A2E]"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <span className="font-mono text-sm font-semibold tabular-nums text-[#0E4D3B] dark:text-cyan-400 shrink-0 mt-0.5">
                        [{ref.number}]
                      </span>
                      <div>
                        <p className="text-sm sm:text-base font-medium leading-relaxed text-[#0B192C] dark:text-slate-100">
                          {ref.citation}
                        </p>
                        <p className="mt-1.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                          {ref.focus}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopyCitation(ref.id, ref.citation)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 self-start no-print"
                      aria-label={`Copy citation ${ref.number}`}
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* QUIET ACADEMIC FOOTER */}
      <footer className="bg-white dark:bg-[#08111E] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-8 border-b border-slate-200 dark:border-slate-800">
            <div className="lg:col-span-5">
              <p className="font-display text-lg font-bold text-[#0B192C] dark:text-white">
                AMD Ethics Atlas
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400 max-w-md">
                {PROJECT_METADATA.fullAcademicTitle}. Academic digital learning platform presented
                at {PROJECT_METADATA.institution}.
              </p>
              <div className="mt-4 text-xs text-slate-500 dark:text-slate-400 space-y-1">
                <p>
                  Student: <strong className="text-slate-800 dark:text-slate-200">{PROJECT_METADATA.student}</strong> · Reg. No.:{' '}
                  <span className="font-mono tabular-nums">{PROJECT_METADATA.registerNumber}</span>
                </p>
                <p>
                  Guide: <strong className="text-slate-800 dark:text-slate-200">{PROJECT_METADATA.guide}</strong>
                </p>
              </div>
            </div>

            <div className="lg:col-span-4">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Section Directory
              </p>
              <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-xs sm:text-sm">
                {NAV_SECTIONS.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(sec.id);
                    }}
                    className="text-slate-600 hover:text-[#0E4D3B] dark:text-slate-400 dark:hover:text-cyan-300 transition-colors"
                  >
                    {sec.number}. {sec.shortLabel}
                  </a>
                ))}
              </div>
            </div>

            <div className="lg:col-span-3 flex flex-col justify-between no-print">
              <div>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Export &amp; Evaluation Tools
                </p>
                <div className="mt-3 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={onDownloadSummary}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0E4D3B] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0A3B2D] dark:bg-cyan-600 dark:hover:bg-cyan-500 transition-colors"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download Project Summary</span>
                  </button>
                  <button
                    type="button"
                    onClick={onPrint}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 transition-colors"
                  >
                    <Printer className="h-4 w-4" aria-hidden="true" />
                    <span>Print-Friendly View</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <p>
              Educational Environmental Engineering Platform · {PROJECT_METADATA.institution}
            </p>
            <p>
              Illustrative dashboard samples and health/legal summaries are strictly for academic
              education.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
