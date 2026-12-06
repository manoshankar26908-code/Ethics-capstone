import { useState } from 'react';
import { AlertCircle, CheckCircle2, Info, Scale } from 'lucide-react';
import {
  INDIAN_LEGAL_FRAMEWORK,
  MONITORING_CHALLENGES,
  MONITORING_SAMPLES,
} from '../data/amdContent';

function StatusLabel({ status }: { status: 'Nominal' | 'Watch' | 'Elevated' }) {
  if (status === 'Nominal') {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0E4D3B] dark:text-emerald-400">
        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Nominal</span>
      </span>
    );
  }
  if (status === 'Watch') {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 dark:text-amber-300">
        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Watch</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 dark:text-red-400">
      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
      <span>Elevated</span>
    </span>
  );
}

export function LegalMonitoringSection() {
  const [selectedStationId, setSelectedStationId] = useState<string>(MONITORING_SAMPLES[1].id);
  const [activeChartMetric, setActiveChartMetric] = useState<'ph' | 'sulfate'>('ph');

  const station =
    MONITORING_SAMPLES.find((s) => s.id === selectedStationId) ?? MONITORING_SAMPLES[0];

  const series = activeChartMetric === 'ph' ? station.monthlyPh : station.monthlySulfate;
  const maxY = activeChartMetric === 'ph' ? 9 : 2000;
  const minY = activeChartMetric === 'ph' ? 1 : 0;

  const chartPoints = series.map((pt, index) => {
    const x = 56 + index * 96;
    const norm = (pt.value - minY) / (maxY - minY);
    const y = 172 - norm * 136;
    return { ...pt, x, y };
  });

  const polylinePoints = chartPoints.map((p) => `${p.x},${p.y}`).join(' ');

  return (
    <>
      {/* SECTION 11: LEGAL FRAMEWORK IN INDIA */}
      <section
        id="legal-framework"
        aria-labelledby="legal-heading"
        className="py-16 sm:py-24 bg-white dark:bg-[#08111E] border-b border-slate-200 dark:border-slate-800/80"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-[#0E4D3B] dark:text-cyan-400">
              08. Statutory &amp; Regulatory Governance
            </p>
            <h2
              id="legal-heading"
              className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0B192C] dark:text-white"
            >
              Legal Framework in India
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Ethical environmental engineering operates alongside statutory obligations governing
              water pollution control, project appraisal, effluent authorizations, and safe
              hazardous-sludge disposal.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {INDIAN_LEGAL_FRAMEWORK.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-6 dark:border-slate-800 dark:bg-[#0D1A2E]"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#0E4D3B] dark:text-cyan-400 font-medium">
                    <Scale className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{item.authorityOrScope}</span>
                  </div>
                  <h3 className="mt-2.5 font-display text-lg font-bold text-[#0B192C] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Engineering Responsibility
                  </p>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    {item.engineeringRelevance}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Mandatory Non-Legal-Advice Notice */}
          <div className="mt-8 rounded-xl border border-slate-300 bg-slate-50 p-4 sm:p-5 dark:border-slate-700 dark:bg-[#0D1A2E]">
            <div className="flex items-start gap-3">
              <Info
                className="h-4 w-4 text-[#0E4D3B] dark:text-cyan-400 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                <strong className="font-semibold text-[#0B192C] dark:text-white">
                  Compliance Scope Notice:
                </strong>{' '}
                This section provides an academic overview of Indian environmental frameworks and
                does not constitute legal advice. Specific statutory permits, discharge limits,
                sludge classifications, and compliance duties depend on current applicable
                regulations, notifications, and site-specific project circumstances.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 12: MONITORING AND CHALLENGES */}
      <section
        id="monitoring"
        aria-labelledby="monitoring-heading"
        className="py-16 sm:py-24 bg-slate-50 dark:bg-[#0B1626] border-b border-slate-200 dark:border-slate-800/80"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            <div className="max-w-3xl">
              <p className="text-xs font-medium text-[#0E4D3B] dark:text-cyan-400">
                09. Surveillance &amp; Operational Realities
              </p>
              <h2
                id="monitoring-heading"
                className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0B192C] dark:text-white"
              >
                Environmental Monitoring &amp; Engineering Challenges
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                Explore how multi-parameter watershed surveillance tracks treatment integrity across
                influent drainage, plant discharges, receiving rivers, and groundwater boreholes.
              </p>
            </div>
          </div>

          {/* Explicit Illustrative Sample Data Banner */}
          <div className="mt-6 rounded-xl border border-cyan-300/80 bg-cyan-50/70 px-4 py-3 text-xs sm:text-sm text-cyan-950 dark:border-cyan-800/80 dark:bg-cyan-950/35 dark:text-cyan-100">
            <strong className="font-semibold">Illustrative Sample Data Notice:</strong> All figures
            and trend charts in this dashboard are <strong>simulated sample datasets</strong> built
            strictly to demonstrate environmental monitoring parameters and decision workflows. They
            do not represent actual field or laboratory measurements from any real mine.
          </div>

          {/* Monitoring Dashboard Container */}
          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 dark:border-slate-800 dark:bg-[#0D1A2E]">
            {/* Station Selector Tabs */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 pb-5 border-b border-slate-200 dark:border-slate-800">
              <div>
                <h3 className="font-display text-lg font-semibold text-[#0B192C] dark:text-white">
                  Illustrative Monitoring Station Console
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">{station.role}</p>
              </div>
              <div
                className="flex flex-wrap gap-1.5"
                role="tablist"
                aria-label="Sample monitoring stations"
              >
                {MONITORING_SAMPLES.map((st) => {
                  const active = st.id === selectedStationId;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedStationId(st.id)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'border-[#0E4D3B] bg-[#0E4D3B] text-white dark:border-cyan-500 dark:bg-cyan-600'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                      }`}
                    >
                      {st.name.split('—')[0].trim()}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 7 Core Monitoring Parameters Grid */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-[#08111E]">
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  1. Water pH (Sample)
                </div>
                <div className="mt-1.5 flex items-baseline gap-2">
                  <span className="font-mono text-2xl font-bold tabular-nums text-[#0B192C] dark:text-white">
                    {station.ph.toFixed(1)}
                  </span>
                  <span className="font-mono text-xs text-slate-400">pH units</span>
                </div>
                <div className="mt-1.5">
                  <StatusLabel
                    status={station.ph < 5.0 ? 'Elevated' : station.ph < 6.5 ? 'Watch' : 'Nominal'}
                  />
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-[#08111E]">
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  2. Sulfate Concentration (SO₄²⁻ Sample)
                </div>
                <div className="mt-1.5 flex items-baseline gap-2">
                  <span className="font-mono text-2xl font-bold tabular-nums text-[#0B192C] dark:text-white">
                    {station.sulfateMgL}
                  </span>
                  <span className="font-mono text-xs text-slate-400">mg/L (sample)</span>
                </div>
                <div className="mt-1.5">
                  <StatusLabel
                    status={
                      station.sulfateMgL > 1000
                        ? 'Elevated'
                        : station.sulfateMgL > 400
                        ? 'Watch'
                        : 'Nominal'
                    }
                  />
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-[#08111E]">
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  3. Heavy-Metal Load Index (Sample)
                </div>
                <div className="mt-1.5 flex items-baseline gap-2">
                  <span className="font-mono text-2xl font-bold tabular-nums text-[#0B192C] dark:text-white">
                    {station.heavyMetalIndex}
                  </span>
                  <span className="font-mono text-xs text-slate-400">/ 100 scale</span>
                </div>
                <div className="mt-1.5">
                  <StatusLabel
                    status={
                      station.heavyMetalIndex > 60
                        ? 'Elevated'
                        : station.heavyMetalIndex > 25
                        ? 'Watch'
                        : 'Nominal'
                    }
                  />
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-[#08111E]">
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  4–7. Compartment Status Summary
                </div>
                <dl className="mt-2 space-y-1 text-xs">
                  <div className="flex items-center justify-between">
                    <dt className="text-slate-600 dark:text-slate-300">Groundwater Quality</dt>
                    <dd>
                      <StatusLabel status={station.groundwaterStatus} />
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-slate-600 dark:text-slate-300">River-Water Quality</dt>
                    <dd>
                      <StatusLabel status={station.riverStatus} />
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-slate-600 dark:text-slate-300">Soil Quality</dt>
                    <dd>
                      <StatusLabel status={station.soilStatus} />
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-slate-600 dark:text-slate-300">Treatment Plant</dt>
                    <dd>
                      <StatusLabel status={station.plantStatus} />
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Interactive SVG Time-Series Chart */}
            <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-8 rounded-xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-[#08111E]">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div>
                    <h4 className="text-sm font-semibold text-[#0B192C] dark:text-white">
                      6-Month Illustrative Trend — {station.name}
                    </h4>
                    <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      Simulated educational time series (not field telemetry)
                    </p>
                  </div>
                  <div className="inline-flex rounded-lg bg-slate-200/80 p-0.5 dark:bg-slate-900">
                    <button
                      type="button"
                      onClick={() => setActiveChartMetric('ph')}
                      className={`rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                        activeChartMetric === 'ph'
                          ? 'bg-white text-[#0B192C] shadow-sm dark:bg-slate-800 dark:text-white'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      Water pH
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveChartMetric('sulfate')}
                      className={`rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                        activeChartMetric === 'sulfate'
                          ? 'bg-white text-[#0B192C] shadow-sm dark:bg-slate-800 dark:text-white'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      Sulfate (SO₄²⁻)
                    </button>
                  </div>
                </div>

                <svg
                  viewBox="0 0 600 205"
                  className="w-full h-auto"
                  role="img"
                  aria-label={`Illustrative 6-month ${activeChartMetric} trend chart for ${station.name}`}
                >
                  {/* Horizontal gridlines */}
                  {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
                    const y = 172 - frac * 136;
                    const labelVal =
                      activeChartMetric === 'ph'
                        ? (minY + frac * (maxY - minY)).toFixed(1)
                        : Math.round(minY + frac * (maxY - minY)).toString();
                    return (
                      <g key={frac}>
                        <line
                          x1="48"
                          y1={y}
                          x2="565"
                          y2={y}
                          className="stroke-slate-200 dark:stroke-slate-800"
                          strokeWidth="1"
                        />
                        <text
                          x="42"
                          y={y + 4}
                          textAnchor="end"
                          className="fill-slate-500 dark:fill-slate-400 font-mono text-[10px]"
                        >
                          {labelVal}
                        </text>
                      </g>
                    );
                  })}

                  {/* Reference neutral line for pH */}
                  {activeChartMetric === 'ph' && (
                    <line
                      x1="48"
                      y1={172 - ((7 - minY) / (maxY - minY)) * 136}
                      x2="565"
                      y2={172 - ((7 - minY) / (maxY - minY)) * 136}
                      stroke="#059669"
                      strokeDasharray="4 4"
                      strokeWidth="1.25"
                    />
                  )}

                  {/* Data line */}
                  <polyline
                    fill="none"
                    stroke={activeChartMetric === 'ph' ? '#0891B2' : '#0E4D3B'}
                    strokeWidth="2.5"
                    points={polylinePoints}
                  />

                  {/* Data points & X-axis labels */}
                  {chartPoints.map((pt) => (
                    <g key={pt.month}>
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r="4.5"
                        fill={activeChartMetric === 'ph' ? '#0891B2' : '#10B981'}
                        stroke="#FFFFFF"
                        strokeWidth="2"
                      />
                      <text
                        x={pt.x}
                        y={pt.y - 10}
                        textAnchor="middle"
                        className="fill-slate-700 dark:fill-slate-200 font-mono text-[10px] font-semibold"
                      >
                        {pt.value}
                      </text>
                      <text
                        x={pt.x}
                        y="194"
                        textAnchor="middle"
                        className="fill-slate-500 dark:fill-slate-400 font-mono text-[10px]"
                      >
                        {pt.month}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>

              <div className="lg:col-span-4 rounded-xl border border-slate-200 bg-slate-50/80 p-5 dark:border-slate-800 dark:bg-[#08111E] flex flex-col justify-between">
                <div>
                  <h4 className="font-display text-base font-semibold text-[#0B192C] dark:text-white">
                    Station Interpretation
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {station.notes}
                  </p>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                  All seven core parameters—water pH, sulfates, heavy metals, groundwater, river
                  water, soil, and treatment plant performance—must be tracked together so local
                  compliance never masks subsurface drift.
                </div>
              </div>
            </div>
          </div>

          {/* 4 Common Engineering Challenges */}
          <div className="mt-10">
            <h3 className="font-display text-xl font-bold text-[#0B192C] dark:text-white">
              Persistent Challenges in AMD Management
            </h3>
            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {MONITORING_CHALLENGES.map((challenge, idx) => (
                <article
                  key={challenge.title}
                  className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1A2E]"
                >
                  <span className="font-mono text-xs font-semibold text-[#0E4D3B] dark:text-cyan-400">
                    Challenge 0{idx + 1}
                  </span>
                  <h4 className="mt-2 font-display text-base font-semibold text-[#0B192C] dark:text-white">
                    {challenge.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {challenge.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
