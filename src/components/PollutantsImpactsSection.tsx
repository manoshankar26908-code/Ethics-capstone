import { useState } from 'react';
import { Droplets, HeartPulse, ShieldAlert } from 'lucide-react';
import {
  ENVIRONMENTAL_IMPACTS,
  HUMAN_HEALTH_IMPACTS,
  POLLUTANTS,
} from '../data/amdContent';

export function PollutantsImpactsSection() {
  const [selectedId, setSelectedId] = useState<string>(POLLUTANTS[0].id);

  const selectedPollutant =
    POLLUTANTS.find((item) => item.id === selectedId) ?? POLLUTANTS[0];

  return (
    <section
      id="pollutants-impacts"
      aria-labelledby="pollutants-heading"
      className="py-16 sm:py-24 bg-white dark:bg-[#08111E] border-b border-slate-200 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-medium text-[#0E4D3B] dark:text-cyan-400">
            04. Contaminants &amp; Watershed Impacts
          </p>
          <h2
            id="pollutants-heading"
            className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0B192C] dark:text-white"
          >
            Sulfates, Heavy Metals &amp; Systemic Impacts
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Explore the primary inorganic contaminants mobilized by acid mine drainage—dissolved
            sulfates (SO<sub>4</sub>
            <sup>2−</sup>) and five key heavy metals—and examine their distinct ecological and
            potential public-health risks.
          </p>
        </div>

        {/* Interactive Pollutant Explorer */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Selectable Pollutant Cards */}
          <div
            className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-3"
            role="tablist"
            aria-label="Acid mine drainage pollutants"
          >
            {POLLUTANTS.map((item) => {
              const isSelected = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(item.id)}
                  className={`flex flex-col items-start rounded-xl border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600 ${
                    isSelected
                      ? 'border-[#0E4D3B] bg-[#0E4D3B] text-white dark:border-cyan-500 dark:bg-cyan-950/80'
                      : 'border-slate-200 bg-slate-50/70 text-slate-900 hover:bg-slate-100 dark:border-slate-800 dark:bg-[#0D1A2E] dark:text-slate-100 dark:hover:bg-slate-800/80'
                  }`}
                >
                  <span
                    className={`font-mono text-xl font-bold ${
                      isSelected ? 'text-cyan-200' : 'text-[#0E4D3B] dark:text-cyan-400'
                    }`}
                  >
                    {item.symbol}
                  </span>
                  <span className="mt-2 font-display text-sm font-semibold">{item.name}</span>
                  <span
                    className={`mt-0.5 text-xs ${
                      isSelected ? 'text-emerald-100/90' : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {item.category}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Selected Pollutant Inspection Panel */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-7 dark:border-slate-800 dark:bg-[#0D1A2E]">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {selectedPollutant.category} · Chemical Notation:{' '}
                  <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">
                    {selectedPollutant.symbol}
                  </span>
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#0B192C] dark:text-white">
                  {selectedPollutant.name}
                </h3>
              </div>
              <span className="font-mono text-3xl font-bold text-[#0E4D3B] dark:text-cyan-400">
                {selectedPollutant.symbol}
              </span>
            </div>

            <dl className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Origin in Acid Mine Drainage
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  {selectedPollutant.sourceNote}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Environmental Significance
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  {selectedPollutant.environmentalSignificance}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Potential Health Concerns
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  {selectedPollutant.potentialHealthConcerns}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Mobility &amp; Remediation Considerations
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  {selectedPollutant.mobilityBehavior} {selectedPollutant.treatmentNotes}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Visual Pollutant Comparison Matrix */}
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0D1A2E] overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-base sm:text-lg font-semibold text-[#0B192C] dark:text-white">
              Pollutant Characteristics Comparison
            </h3>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Qualitative geochemical behavior across AMD contaminants
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-[#08111E] dark:text-slate-300">
                  <th className="py-3 px-4">Contaminant</th>
                  <th className="py-3 px-4">Formula</th>
                  <th className="py-3 px-4">Class</th>
                  <th className="py-3 px-4">Primary Environmental Risk</th>
                  <th className="py-3 px-4">Key Treatment Consideration</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {POLLUTANTS.map((p) => (
                  <tr
                    key={p.id}
                    onClick={() => setSelectedId(p.id)}
                    className={`cursor-pointer transition-colors ${
                      selectedId === p.id
                        ? 'bg-emerald-50/70 dark:bg-cyan-950/40'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                    }`}
                  >
                    <td className="py-3 px-4 font-semibold text-[#0B192C] dark:text-white whitespace-nowrap">
                      {p.name}
                    </td>
                    <td className="py-3 px-4 font-mono text-xs font-semibold text-[#0E4D3B] dark:text-cyan-300 whitespace-nowrap">
                      {p.symbol}
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-600 dark:text-slate-300 whitespace-nowrap">
                      {p.category}
                    </td>
                    <td className="py-3 px-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-xs">
                      {p.environmentalSignificance}
                    </td>
                    <td className="py-3 px-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-xs">
                      {p.treatmentNotes}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Two-Category Impacts: Environmental vs Human Health */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Environmental Impacts */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-6 sm:p-7 dark:border-slate-800 dark:bg-[#0D1A2E]">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0E4D3B]/10 text-[#0E4D3B] dark:bg-cyan-950 dark:text-cyan-300">
                <Droplets className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-[#0B192C] dark:text-white">
                  Environmental Impacts
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Watershed, soil, and aquatic ecosystem degradation
                </p>
              </div>
            </div>

            <ul className="mt-5 space-y-4">
              {ENVIRONMENTAL_IMPACTS.map((impact) => (
                <li key={impact.title} className="pb-4 border-b border-slate-200/70 last:border-0 last:pb-0 dark:border-slate-800/80">
                  <h4 className="text-sm font-semibold text-[#0B192C] dark:text-white">
                    {impact.title}
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {impact.detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Human Health Impacts */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-6 sm:p-7 dark:border-slate-800 dark:bg-[#0D1A2E] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-600/10 text-amber-700 dark:bg-amber-950/70 dark:text-amber-300">
                  <HeartPulse className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-[#0B192C] dark:text-white">
                    Human Health Impacts
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Potential health risks associated with prolonged exposure to contaminated water
                  </p>
                </div>
              </div>

              <ul className="mt-5 space-y-4">
                {HUMAN_HEALTH_IMPACTS.map((impact) => (
                  <li key={impact.title} className="pb-4 border-b border-slate-200/70 last:border-0 last:pb-0 dark:border-slate-800/80">
                    <h4 className="text-sm font-semibold text-[#0B192C] dark:text-white">
                      {impact.title}
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {impact.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Mandatory Scientific Risk vs Confirmed Outcome Disclaimer */}
            <div className="mt-6 rounded-xl border border-amber-300/80 bg-amber-50/80 p-4 dark:border-amber-800/70 dark:bg-amber-950/30">
              <div className="flex items-start gap-2.5">
                <ShieldAlert
                  className="h-4 w-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="text-xs leading-relaxed text-amber-950 dark:text-amber-100">
                  <p className="font-semibold flex items-center gap-1.5">
                    <span>Distinguishing Potential Risk from Confirmed Clinical Outcomes</span>
                  </p>
                  <p className="mt-1 opacity-90">
                    Health effects depend on contaminant concentration, chemical form, exposure
                    pathway, duration, and individual susceptibility. The information above
                    summarizes documented environmental-health risk associations for educational
                    purposes and is <strong>not a medical diagnostic tool</strong> or clinical
                    guidance.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
