import { useState } from 'react';
import { WATERSHED_HOTSPOTS } from '../data/amdContent';

export function IntroductionSection() {
  const [scenario, setScenario] = useState<'untreated' | 'managed'>('untreated');
  const [activeSpotId, setActiveSpotId] = useState<string>(WATERSHED_HOTSPOTS[0].id);

  const activeSpot =
    WATERSHED_HOTSPOTS.find((spot) => spot.id === activeSpotId) ?? WATERSHED_HOTSPOTS[0];

  const isUntreated = scenario === 'untreated';

  return (
    <section
      id="introduction"
      aria-labelledby="intro-heading"
      className="py-16 sm:py-24 bg-white dark:bg-[#08111E] border-b border-slate-200 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-medium text-[#0E4D3B] dark:text-cyan-400">
            02. Foundational Overview
          </p>
          <h2
            id="intro-heading"
            className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0B192C] dark:text-white"
          >
            Introduction to Acid Mine Drainage
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Acid Mine Drainage (AMD) is acidic wastewater formed when sulfide minerals such as{' '}
            <strong className="font-semibold text-slate-900 dark:text-white">
              pyrite (FeS<sub>2</sub>)
            </strong>{' '}
            react with atmospheric oxygen and water during mining activities. Once triggered, these
            oxidation reactions can persist for decades—making AMD one of the most enduring
            environmental and ethical challenges in mineral engineering.
          </p>
        </div>

        {/* Core Explanatory Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <article className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-[#0D1A2E]">
            <h3 className="font-display text-base font-semibold text-[#0B192C] dark:text-white">
              What AMD Means
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Low-pH, sulfate-rich, metal-bearing drainage emanating from active or abandoned mines,
              waste-rock dumps, and tailings impoundments.
            </p>
          </article>

          <article className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-[#0D1A2E]">
            <h3 className="font-display text-base font-semibold text-[#0B192C] dark:text-white">
              Why It Forms
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Excavation fractures deep rock formations, exposing buried iron sulfides to oxygen and
              infiltrating water, which generate sulfuric acid.
            </p>
          </article>

          <article className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-[#0D1A2E]">
            <h3 className="font-display text-base font-semibold text-[#0B192C] dark:text-white">
              Why Untreated AMD Is Dangerous
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Acidic leachate dissolves toxic heavy metals and migrates into rivers, groundwater
              aquifers, and soils—harming aquatic life and threatening water supplies.
            </p>
          </article>

          <article className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-[#0D1A2E]">
            <h3 className="font-display text-base font-semibold text-[#0B192C] dark:text-white">
              Engineering Responsibility
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Environmental engineers hold a professional obligation to prevent acid generation,
              treat contaminated water reliably, and safeguard watersheds for future generations.
            </p>
          </article>
        </div>

        {/* Interactive Watershed Movement Illustration */}
        <div className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-7 dark:border-slate-800 dark:bg-[#0C182A]">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
            <div>
              <h3 className="font-display text-lg sm:text-xl font-semibold text-[#0B192C] dark:text-white">
                Interactive Watershed Pathway: From Mine Site to Receiving Waters
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Select any numbered pathway node below or switch between untreated migration and
                engineered containment.
              </p>
            </div>

            <div
              role="group"
              aria-label="Watershed pathway mode"
              className="inline-flex items-center gap-1 rounded-lg bg-slate-200/80 p-1 dark:bg-slate-900 shrink-0 self-start md:self-auto"
            >
              <button
                type="button"
                onClick={() => setScenario('untreated')}
                className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  isUntreated
                    ? 'bg-white text-[#9A3412] shadow-sm dark:bg-amber-950/80 dark:text-amber-200'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                Untreated AMD Pathway
              </button>
              <button
                type="button"
                onClick={() => setScenario('managed')}
                className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  !isUntreated
                    ? 'bg-white text-[#0E4D3B] shadow-sm dark:bg-emerald-950/80 dark:text-emerald-200'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                Engineered Containment
              </button>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Interactive Cross-Section SVG */}
            <div className="lg:col-span-8 rounded-xl border border-slate-200 bg-white p-3 sm:p-4 dark:border-slate-800 dark:bg-[#08111E]">
              <svg
                viewBox="0 0 840 340"
                className="w-full h-auto"
                role="img"
                aria-label="Interactive cross-section showing acid mine drainage movement from mining excavation through soil and groundwater into a receiving river"
              >
                <defs>
                  <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0891B2" stopOpacity="0.14" />
                    <stop offset="100%" stopColor="#0891B2" stopOpacity="0.02" />
                  </linearGradient>
                  <linearGradient id="acidFlow" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#D97706" />
                    <stop offset="100%" stopColor="#DC2626" />
                  </linearGradient>
                  <linearGradient id="cleanFlow" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#D97706" />
                    <stop offset="52%" stopColor="#0891B2" />
                    <stop offset="100%" stopColor="#059669" />
                  </linearGradient>
                </defs>

                {/* Sky backdrop */}
                <rect x="0" y="0" width="840" height="340" rx="10" fill="url(#skyGrad)" />

                {/* Rain & Oxygen indicators */}
                <g opacity="0.7" stroke="#0891B2" strokeWidth="1.5" strokeLinecap="round">
                  <line x1="125" y1="22" x2="118" y2="44" />
                  <line x1="155" y1="18" x2="148" y2="40" />
                  <line x1="255" y1="30" x2="248" y2="52" />
                  <line x1="285" y1="26" x2="278" y2="48" />
                </g>
                <text
                  x="195"
                  y="30"
                  textAnchor="middle"
                  className="fill-slate-600 dark:fill-slate-300 text-[11px] font-mono"
                >
                  Rainfall (H₂O) + Atmospheric O₂
                </text>

                {/* Mountain & terraced mine terrain */}
                <path
                  d="M0,120 L70,90 L110,128 L145,128 L168,158 L215,158 L245,130 L320,175 L480,210 L650,235 L735,255 L840,248 L840,340 L0,340 Z"
                  className="fill-slate-200 dark:fill-slate-800/90"
                />

                {/* Subsurface aquifer / groundwater strata */}
                <path
                  d="M0,260 Q220,255 430,275 T840,278 L840,340 L0,340 Z"
                  fill={isUntreated ? '#991B1B' : '#0E7490'}
                  fillOpacity={isUntreated ? '0.18' : '0.16'}
                />
                <text
                  x="420"
                  y="324"
                  textAnchor="middle"
                  className="fill-slate-600 dark:fill-slate-400 text-[11px] font-mono"
                >
                  {isUntreated
                    ? 'Subsurface Groundwater Aquifer (At Risk of Acidic Seepage)'
                    : 'Protected Groundwater Aquifer (Lined Containment & Borehole Monitoring)'}
                </text>

                {/* Tailings / Waste Rock Mound */}
                <polygon
                  points="235,155 290,118 350,180 235,175"
                  className="fill-amber-700/35 dark:fill-amber-600/35 stroke-amber-700/60"
                  strokeWidth="1.5"
                />

                {/* Surface Runoff Flow Line */}
                <path
                  d="M150,152 C215,165 280,172 355,192 C430,212 520,224 660,244"
                  fill="none"
                  stroke={isUntreated ? 'url(#acidFlow)' : 'url(#cleanFlow)'}
                  strokeWidth="5"
                  strokeLinecap="round"
                  className="animate-flow-dash"
                />

                {/* Subsurface Seepage Arrow */}
                <path
                  d={
                    isUntreated
                      ? 'M290,180 C305,225 360,268 480,282 C580,290 660,275 720,262'
                      : 'M290,180 C305,212 370,226 475,215'
                  }
                  fill="none"
                  stroke={isUntreated ? '#DC2626' : '#0891B2'}
                  strokeWidth="3"
                  strokeDasharray="6 6"
                  className="animate-flow-dash"
                />

                {/* Engineered Treatment Plant Box (visible prominently when managed, outline when untreated) */}
                <g transform="translate(472, 182)">
                  <rect
                    x="0"
                    y="0"
                    width="96"
                    height="40"
                    rx="6"
                    className={
                      isUntreated
                        ? 'fill-slate-100 stroke-slate-400 dark:fill-slate-900 dark:stroke-slate-600'
                        : 'fill-emerald-700/90 stroke-emerald-400'
                    }
                    strokeDasharray={isUntreated ? '4 3' : undefined}
                    strokeWidth="1.5"
                  />
                  <text
                    x="48"
                    y="18"
                    textAnchor="middle"
                    className={`text-[10px] font-semibold ${
                      isUntreated ? 'fill-slate-500 dark:fill-slate-400' : 'fill-white'
                    }`}
                  >
                    {isUntreated ? 'No Treatment' : 'AMD Treatment'}
                  </text>
                  <text
                    x="48"
                    y="31"
                    textAnchor="middle"
                    className={`text-[9px] font-mono ${
                      isUntreated ? 'fill-slate-400' : 'fill-emerald-100'
                    }`}
                  >
                    {isUntreated ? 'Direct Flow' : 'pH + Metals Ctrl'}
                  </text>
                </g>

                {/* Receiving River Basin */}
                <path
                  d="M655,244 Q730,272 840,248 L840,282 Q730,300 648,266 Z"
                  fill={isUntreated ? '#C2410C' : '#0891B2'}
                  fillOpacity="0.72"
                />
                <text
                  x="746"
                  y="236"
                  textAnchor="middle"
                  className="fill-slate-800 dark:fill-slate-200 text-[11px] font-semibold"
                >
                  Receiving River
                </text>

                {/* Interactive Numbered Pathway Nodes */}
                {[
                  { id: 'excavation', x: 145, y: 146, num: '1' },
                  { id: 'oxidation', x: 292, y: 152, num: '2' },
                  { id: 'groundwater', x: 375, y: 266, num: '3' },
                  { id: 'treatment-node', x: 520, y: 202, num: '4' },
                  { id: 'river', x: 740, y: 264, num: '5' },
                ].map((node) => {
                  const selected = activeSpotId === node.id;
                  return (
                    <g
                      key={node.id}
                      transform={`translate(${node.x}, ${node.y})`}
                      className="cursor-pointer"
                      onClick={() => setActiveSpotId(node.id)}
                    >
                      <circle
                        r={selected ? 17 : 14}
                        fill={
                          selected
                            ? isUntreated
                              ? '#DC2626'
                              : '#0E4D3B'
                            : '#0B192C'
                        }
                        stroke="#FFFFFF"
                        strokeWidth="2.5"
                      />
                      <text
                        y="4"
                        textAnchor="middle"
                        className="fill-white text-[11px] font-mono font-bold select-none"
                      >
                        {node.num}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Interactive Node Details & Accessible Selector Buttons */}
            <div className="lg:col-span-4 flex flex-col justify-between gap-4">
              <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#08111E]">
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span>{activeSpot.pathway}</span>
                  <span
                    className={`font-semibold ${
                      isUntreated
                        ? 'text-amber-700 dark:text-amber-400'
                        : 'text-[#0E4D3B] dark:text-emerald-400'
                    }`}
                  >
                    {isUntreated ? '▲ Untreated Risk' : '● Engineered Control'}
                  </span>
                </div>
                <h4 className="mt-2 font-display text-lg font-semibold text-[#0B192C] dark:text-white">
                  {activeSpot.label}
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {isUntreated ? activeSpot.untreatedText : activeSpot.treatedText}
                </p>
              </div>

              <div className="flex flex-col gap-1.5" role="tablist" aria-label="Watershed nodes">
                {WATERSHED_HOTSPOTS.map((spot, idx) => {
                  const selected = spot.id === activeSpotId;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveSpotId(spot.id)}
                      className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-left text-xs sm:text-sm transition-colors ${
                        selected
                          ? 'border-[#0E4D3B] bg-emerald-50/80 text-[#0E4D3B] font-semibold dark:border-cyan-500 dark:bg-cyan-950/50 dark:text-cyan-200'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-[#08111E] dark:text-slate-300 dark:hover:bg-slate-800/70'
                      }`}
                    >
                      <span className="truncate">{spot.label}</span>
                      <span className="font-mono text-xs tabular-nums opacity-70 ml-2">
                        0{idx + 1}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
