import { useState } from 'react';
import { MapPin } from 'lucide-react';
import { CASE_STUDIES } from '../data/amdContent';

export function CaseStudiesSection() {
  const [selectedCaseId, setSelectedCaseId] = useState<string>(CASE_STUDIES[0].id);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeCase =
    CASE_STUDIES.find((c) => c.id === selectedCaseId) ?? CASE_STUDIES[0];

  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-heading"
      className="py-16 sm:py-24 bg-slate-50 dark:bg-[#0B1626] border-b border-slate-200 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-medium text-[#0E4D3B] dark:text-cyan-400">
            05. Global Remediation Evidence
          </p>
          <h2
            id="case-studies-heading"
            className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0B192C] dark:text-white"
          >
            Real-World Acid Mine Drainage Case Studies
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Examine three landmark mining incidents across the United Kingdom and the United States
            to understand how hydrology, chemical treatment engineering, and long-term ethical
            accountability intersect.
          </p>
        </div>

        {/* Interactive World Location Map */}
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-[#0D1A2E]">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-4 border-b border-slate-200 dark:border-slate-800">
            <div>
              <h3 className="font-display text-base sm:text-lg font-semibold text-[#0B192C] dark:text-white">
                Interactive Case Study Locations Map
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Select any location marker on the map or choose a case study card below to inspect
                full documentation.
              </p>
            </div>
            <div className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
              Active Coordinates: {activeCase.coordinatesLabel}
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/80 p-2 sm:p-4 dark:border-slate-800 dark:bg-[#08111E]">
            <svg
              viewBox="0 0 1000 420"
              className="w-full h-auto"
              role="img"
              aria-label="Interactive world map marking Wheal Jane Mine in Cornwall UK, Berkeley Pit in Montana USA, and Iron Mountain Mine in California USA"
            >
              {/* Subtle lat/lon graticule */}
              <g className="stroke-slate-200 dark:stroke-slate-800" strokeWidth="1">
                <line x1="0" y1="84" x2="1000" y2="84" />
                <line x1="0" y1="168" x2="1000" y2="168" />
                <line x1="0" y1="252" x2="1000" y2="252" />
                <line x1="0" y1="336" x2="1000" y2="336" />
                <line x1="200" y1="0" x2="200" y2="420" />
                <line x1="400" y1="0" x2="400" y2="420" />
                <line x1="600" y1="0" x2="600" y2="420" />
                <line x1="800" y1="0" x2="800" y2="420" />
              </g>

              {/* Simplified clean cartographic continental silhouettes */}
              <g className="fill-slate-200/90 stroke-slate-300 dark:fill-slate-800/80 dark:stroke-slate-700" strokeWidth="1.2">
                {/* North America */}
                <path d="M72,92 L120,74 L218,76 L285,112 L272,158 L244,185 L210,206 L176,216 L154,194 L142,162 L106,134 Z" />
                {/* Greenland */}
                <path d="M312,48 L368,42 L390,74 L354,96 L318,82 Z" />
                {/* South America */}
                <path d="M236,244 L286,258 L322,298 L294,368 L262,394 L248,348 L226,292 Z" />
                {/* Europe + UK */}
                <path d="M466,132 L480,126 L484,148 L468,150 Z" />
                <path d="M488,118 L544,94 L608,98 L618,144 L568,166 L526,168 L494,154 Z" />
                {/* Africa */}
                <path d="M482,184 L558,182 L606,220 L586,314 L544,352 L506,308 L478,242 Z" />
                {/* Asia */}
                <path d="M614,94 L738,80 L842,108 L866,162 L816,204 L768,224 L720,214 L676,228 L636,192 L614,152 Z" />
                {/* Australia */}
                <path d="M792,286 L878,284 L904,328 L874,364 L810,356 L786,322 Z" />
              </g>

              {/* Connecting research study arcs */}
              <path
                d="M168,184 Q182,165 196,158"
                fill="none"
                stroke="#0891B2"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <path
                d="M196,158 Q335,108 472,142"
                fill="none"
                stroke="#0891B2"
                strokeWidth="1.5"
                strokeDasharray="5 5"
              />

              {/* Interactive Location Markers */}
              {CASE_STUDIES.map((cs, idx) => {
                const isSelected = cs.id === selectedCaseId;
                const labelOffsetY = idx === 2 ? 26 : -18;
                const labelOffsetX = idx === 0 ? 14 : idx === 1 ? 14 : -14;
                const anchor = idx === 2 ? 'end' : 'start';
                return (
                  <g
                    key={cs.id}
                    transform={`translate(${cs.mapX}, ${cs.mapY})`}
                    className="cursor-pointer"
                    onClick={() => setSelectedCaseId(cs.id)}
                  >
                    {isSelected && (
                      <circle
                        r="18"
                        fill="#0891B2"
                        fillOpacity="0.22"
                        stroke="#0891B2"
                        strokeWidth="1.5"
                      />
                    )}
                    <circle
                      r={isSelected ? 8 : 6.5}
                      fill={isSelected ? '#0E4D3B' : '#0B192C'}
                      stroke="#FFFFFF"
                      strokeWidth="2.5"
                    />
                    <text
                      x={labelOffsetX}
                      y={labelOffsetY}
                      textAnchor={anchor}
                      className={`text-[12px] font-semibold select-none ${
                        isSelected
                          ? 'fill-[#0E4D3B] dark:fill-cyan-300'
                          : 'fill-slate-700 dark:fill-slate-300'
                      }`}
                    >
                      {cs.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Interactive 3-Card Selector */}
        <div
          className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4"
          role="tablist"
          aria-label="Case study selector"
        >
          {CASE_STUDIES.map((cs, index) => {
            const isSelected = cs.id === selectedCaseId;
            return (
              <button
                key={cs.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCaseId(cs.id)}
                className={`rounded-xl border p-5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600 ${
                  isSelected
                    ? 'border-[#0E4D3B] bg-[#0E4D3B] text-white dark:border-cyan-500 dark:bg-cyan-950/85'
                    : 'border-slate-200 bg-white text-slate-900 hover:bg-slate-100/70 dark:border-slate-800 dark:bg-[#0D1A2E] dark:text-slate-100 dark:hover:bg-slate-800/70'
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className={isSelected ? 'text-emerald-100' : 'text-slate-500 dark:text-slate-400'}>
                    Case Study 0{index + 1} · {cs.yearHighlight}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-lg font-bold">{cs.name}</h3>
                <p
                  className={`mt-1 flex items-center gap-1.5 text-xs ${
                    isSelected ? 'text-cyan-100' : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{cs.location}</span>
                </p>
                <div
                  className={`mt-3 pt-3 border-t text-xs font-mono ${
                    isSelected
                      ? 'border-white/20 text-cyan-200'
                      : 'border-slate-200 text-[#0E4D3B] dark:border-slate-800 dark:text-cyan-400'
                  }`}
                >
                  {cs.keyMetricLabel}: <strong className="font-semibold">{cs.keyMetricValue}</strong>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Case Study Deep-Dive Panel */}
        <article className="mt-6 rounded-2xl border border-slate-200 bg-white overflow-hidden dark:border-slate-800 dark:bg-[#0D1A2E]">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Location Photograph */}
            <div className="lg:col-span-5 relative min-h-[260px] bg-slate-900">
              {!failedImages[activeCase.id] ? (
                <img
                  src={activeCase.imagePath}
                  alt={activeCase.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [activeCase.id]: true }))
                  }
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[260px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B192C] to-[#0E4D3B] p-6 text-center text-white">
                  <MapPin className="h-8 w-8 text-cyan-300" aria-hidden="true" />
                  <p className="mt-2 font-display text-lg font-semibold">{activeCase.name}</p>
                  <p className="text-xs text-slate-300">{activeCase.location}</p>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-5 text-white">
                <p className="text-xs text-cyan-200 font-mono">{activeCase.coordinatesLabel}</p>
                <h3 className="mt-0.5 font-display text-xl sm:text-2xl font-bold">
                  {activeCase.name}
                </h3>
                <p className="text-xs text-slate-200">
                  {activeCase.location} · {activeCase.yearHighlight}
                </p>
              </div>
            </div>

            {/* Structured Engineering & Ethical Analysis */}
            <div className="lg:col-span-7 p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Affected Waterways
                  </span>
                  <p className="text-sm font-semibold text-[#0B192C] dark:text-white">
                    {activeCase.affectedWaterBodies}
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Documented Contaminants
                  </span>
                  <p className="font-mono text-xs font-medium text-[#0E4D3B] dark:text-cyan-300">
                    {activeCase.pollutantsPresent.join(' · ')}
                  </p>
                </div>
              </div>

              <dl className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <dt className="text-xs font-semibold text-[#0E4D3B] dark:text-cyan-400">
                    Problem Overview
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {activeCase.problemOverview}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-semibold text-[#0E4D3B] dark:text-cyan-400">
                    Environmental Impact
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {activeCase.environmentalImpact}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-semibold text-[#0E4D3B] dark:text-cyan-400">
                    Engineering Solution
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {activeCase.engineeringSolution}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-semibold text-[#0E4D3B] dark:text-cyan-400">
                    Ethical Issues
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {activeCase.ethicalIssues}
                  </dd>
                </div>
              </dl>

              <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800">
                <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Lessons Learned for Environmental Engineers
                </h4>
                <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#0B192C] dark:text-slate-100">
                  {activeCase.lessonsLearned}
                </p>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
