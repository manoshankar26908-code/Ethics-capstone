import { useEffect, useState } from 'react';
import { ArrowRight, Download, Printer } from 'lucide-react';
import { PROJECT_METADATA } from '../data/amdContent';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
  onDownloadSummary: () => void;
  onPrint: () => void;
}

function useAnimatedCounter(target: number, durationMs = 1100): number {
  const [value, setValue] = useState(target);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setValue(target);
      return;
    }

    let rafId = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    setValue(0);
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, durationMs]);

  return value;
}

export function HeroSection({
  onNavigate,
  onDownloadSummary,
  onPrint,
}: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);
  const whealLitres = useAnimatedCounter(50, 900);
  const ironRemoval = useAnimatedCounter(99, 1000);
  const treatmentCount = useAnimatedCounter(5, 700);
  const ethicsPillars = useAnimatedCounter(4, 700);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#0B192C] text-white"
      aria-labelledby="hero-heading"
    >
      {/* Background photograph with resilient fallback */}
      <div className="absolute inset-0">
        {!imageError ? (
          <img
            src={PROJECT_METADATA.heroImage}
            alt="Acid mine drainage channels converging beside an environmental water treatment plant and deep forest river valley"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-center opacity-75"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-[#08111E] via-[#0E3A34] to-[#0B192C]" />
        )}
        {/* Measured multi-stop scrim guaranteeing >= 4.5:1 text contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#071220]/94 via-[#09182B]/72 to-[#09212A]/28" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071220] via-transparent to-[#071220]/35" />

        {/* Subtle animated hydrological water-flow contour overlay */}
        <svg
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 w-full opacity-35"
          viewBox="0 0 1440 200"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,120 C240,80 480,165 720,120 C960,75 1200,150 1440,105"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="1.5"
            className="animate-water-ripple"
          />
          <path
            d="M0,148 C300,115 540,185 840,140 C1100,105 1280,170 1440,136"
            fill="none"
            stroke="#10B981"
            strokeWidth="1.25"
            className="animate-flow-dash"
          />
          <path
            d="M0,175 C280,150 600,192 920,164 C1180,142 1320,182 1440,168"
            fill="none"
            stroke="#06B6D4"
            strokeWidth="1"
            opacity="0.6"
          />
        </svg>
      </div>

      {/* Main Hero Content */}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-12 sm:pt-24 sm:pb-16">
        <div className="max-w-3xl">
          <p className="text-xs sm:text-sm font-medium text-cyan-300/95 tracking-wide">
            Environmental Engineering Research Platform
            <span aria-hidden="true" className="mx-2 text-slate-400">
              ·
            </span>
            Sulfate &amp; Heavy-Metal Remediation
          </p>

          <h1
            id="hero-heading"
            className="mt-4 font-display text-3xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight leading-[1.1] text-white"
          >
            {PROJECT_METADATA.title}
          </h1>

          <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-200 max-w-2xl">
            {PROJECT_METADATA.subtitle}
          </p>

          <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300/90 max-w-2xl">
            When sulfide-bearing mine rock meets air and water, sulfuric acid and dissolved heavy
            metals can degrade watersheds for decades. This interactive study bridges geochemical
            fundamentals, global remediation lessons, treatment engineering, Indian environmental
            legislation, and core professional ethics.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onNavigate('introduction')}
              className="inline-flex items-center gap-2 rounded-lg bg-[#146B52] px-6 py-3 text-sm font-semibold text-white hover:bg-[#198264] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
            >
              <span>Explore Project</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('treatment-technologies')}
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/20 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
            >
              <span>View Treatment Technologies</span>
            </button>
          </div>
        </div>

        {/* Documented Case & Scope Highlights Strip */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 border-t border-white/15 pt-8">
          <div className="rounded-xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-sm">
            <div className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-cyan-300">
              ~{whealLitres}M <span className="text-xs font-normal text-slate-300">litres</span>
            </div>
            <p className="mt-1 text-xs text-slate-300 leading-snug">
              Acidic mine water released in the 1992 Wheal Jane incident (UK)
            </p>
          </div>

          <div className="rounded-xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-sm">
            <div className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-emerald-300">
              &gt;{ironRemoval}%{' '}
              <span className="text-xs font-normal text-slate-300">reported</span>
            </div>
            <p className="mt-1 text-xs text-slate-300 leading-snug">
              Removal of several metals via Iron Mountain lime treatment plant
            </p>
          </div>

          <div className="rounded-xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-sm">
            <div className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-white">
              {treatmentCount}{' '}
              <span className="text-xs font-normal text-slate-300">pathways</span>
            </div>
            <p className="mt-1 text-xs text-slate-300 leading-snug">
              Chemical, biological, membrane, adsorption &amp; wetland modules
            </p>
          </div>

          <div className="rounded-xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-sm">
            <div className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-white">
              {ethicsPillars}{' '}
              <span className="text-xs font-normal text-slate-300">ethical pillars</span>
            </div>
            <p className="mt-1 text-xs text-slate-300 leading-snug">
              Public safety, environmental duty, accountability &amp; sustainability
            </p>
          </div>
        </div>

        {/* Academic Project Information Strip */}
        <div className="mt-6 rounded-xl border border-white/15 bg-[#071322]/85 p-5 backdrop-blur-md">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-3 flex-1">
              <div>
                <dt className="text-xs text-slate-400">Student</dt>
                <dd className="mt-0.5 text-sm font-semibold text-white">
                  {PROJECT_METADATA.student}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">Register Number</dt>
                <dd className="mt-0.5 font-mono text-sm font-medium tabular-nums text-cyan-200">
                  {PROJECT_METADATA.registerNumber}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">Institution</dt>
                <dd className="mt-0.5 text-sm font-medium text-slate-100">
                  {PROJECT_METADATA.institution}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">Project Guide</dt>
                <dd className="mt-0.5 text-sm font-semibold text-white">
                  {PROJECT_METADATA.guide}
                </dd>
              </div>
            </dl>

            <div className="flex items-center gap-2 shrink-0 no-print">
              <button
                type="button"
                onClick={onDownloadSummary}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-100 hover:bg-white/15 transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download Summary</span>
              </button>
              <button
                type="button"
                onClick={onPrint}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-100 hover:bg-white/15 transition-colors whitespace-nowrap shrink-0"
              >
                <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Print Brief</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
