import { useState } from 'react';
import { TREATMENT_TECHNOLOGIES, TreatmentTechnology } from '../data/amdContent';

function TreatmentSchematic({ techId }: { techId: TreatmentTechnology['id'] }) {
  const stageConfigs: Record<
    TreatmentTechnology['id'],
    {
      nodes: { title: string; sub: string; accent: string }[];
      byproduct: string;
      caption: string;
    }
  > = {
    chemical: {
      nodes: [
        { title: 'Raw AMD Inflow', sub: 'Low pH + Metals', accent: '#DC2626' },
        { title: 'Lime Dosing Tank', sub: 'Ca(OH)₂ Neutralization', accent: '#0891B2' },
        { title: 'Aeration & Floc', sub: 'Metal Hydroxides', accent: '#D97706' },
        { title: 'Clarifier Tank', sub: 'Gravity Settling', accent: '#0E4D3B' },
      ],
      byproduct: 'Metal-Rich Sludge → Dewatering & Lined Disposal',
      caption: 'Active alkaline neutralization schematic showing lime addition and clarifier separation.',
    },
    biological: {
      nodes: [
        { title: 'Pre-Conditioned AMD', sub: 'SO₄²⁻ + Metals', accent: '#DC2626' },
        { title: 'Organic Substrate', sub: 'Electron Donor Feed', accent: '#0891B2' },
        { title: 'Anaerobic SRB Zone', sub: 'SO₄²⁻ → H₂S + Alkalinity', accent: '#0E4D3B' },
        { title: 'Sulfide Settler', sub: 'Metal Sulfide Capture', accent: '#059669' },
      ],
      byproduct: 'Dense Metal-Sulfide Precipitates → Potential Resource Recovery',
      caption: 'Anaerobic bioreactor schematic illustrating sulfate-reducing bacteria converting sulfates to metal sulfides.',
    },
    membrane: {
      nodes: [
        { title: 'Pre-Filtered AMD', sub: 'Solids Removed', accent: '#D97706' },
        { title: 'High-Pressure Pump', sub: 'Driving Gradient', accent: '#0284C7' },
        { title: 'Selective Membrane', sub: 'NF / RO Rejection', accent: '#0E4D3B' },
        { title: 'Clean Permeate', sub: 'Water Reuse / Discharge', accent: '#059669' },
      ],
      byproduct: 'Concentrated Reject Brine → Engineered Containment / Treatment',
      caption: 'Pressure-driven membrane filtration schematic separating clean permeate from sulfates and heavy metals.',
    },
    adsorption: {
      nodes: [
        { title: 'Clarified AMD Feed', sub: 'Dissolved Metals', accent: '#D97706' },
        { title: 'Packed Bed Column', sub: 'Activated Carbon / Biochar', accent: '#0E4D3B' },
        { title: 'Surface Binding', sub: 'Ion Capture Sites', accent: '#0891B2' },
        { title: 'Polished Effluent', sub: 'Monitored Outflow', accent: '#059669' },
      ],
      byproduct: 'Saturated Sorbent Media → Regeneration or Safe Stabilization',
      caption: 'Packed-bed adsorption schematic capturing dissolved heavy metals onto activated carbon or biochar.',
    },
    wetlands: {
      nodes: [
        { title: 'Mine Seepage Entry', sub: 'Gravity Inflow', accent: '#D97706' },
        { title: 'Limestone / Compost', sub: 'Alkalinity & Microbes', accent: '#0891B2' },
        { title: 'Aquatic Vegetation', sub: 'Root Zone Attenuation', accent: '#0E4D3B' },
        { title: 'Passive Outflow', sub: 'Polished Water', accent: '#059669' },
      ],
      byproduct: 'Metal-Retaining Wetland Sediments → Periodic Long-Term Stewardship',
      caption: 'Constructed wetland schematic combining aquatic plants, microorganisms, and substrate attenuation.',
    },
  };

  const config = stageConfigs[techId];

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/90 p-3 sm:p-4 dark:border-slate-800 dark:bg-[#08111E]">
      <svg
        viewBox="0 0 760 190"
        className="w-full h-auto"
        role="img"
        aria-label={config.caption}
      >
        {/* Main animated process stream */}
        <line
          x1="80"
          y1="66"
          x2="680"
          y2="66"
          stroke="#0891B2"
          strokeWidth="3"
          className="animate-flow-dash"
        />

        {/* Secondary residue / recovery branch from stage 3 */}
        <path
          d="M475,104 L475,148 L508,148"
          fill="none"
          stroke="#D97706"
          strokeWidth="2"
          strokeDasharray="5 4"
        />

        {/* Four horizontal process unit boxes */}
        {config.nodes.map((node, i) => {
          const x = 18 + i * 186;
          return (
            <g key={node.title} transform={`translate(${x}, 28)`}>
              <rect
                width="164"
                height="76"
                rx="9"
                className="fill-white dark:fill-[#0F1E36]"
                stroke={node.accent}
                strokeWidth="1.75"
              />
              <text
                x="14"
                y="24"
                className="fill-slate-400 font-mono text-[10px] font-semibold"
              >
                STAGE 0{i + 1}
              </text>
              <text
                x="14"
                y="45"
                className="fill-slate-900 dark:fill-white text-[12.5px] font-semibold"
              >
                {node.title}
              </text>
              <text
                x="14"
                y="63"
                className="fill-slate-500 dark:fill-slate-400 font-mono text-[10px]"
              >
                {node.sub}
              </text>
            </g>
          );
        })}

        {/* Residue / Circular Management Box */}
        <g transform="translate(18, 128)">
          <rect
            width="724"
            height="42"
            rx="8"
            className="fill-amber-50/80 stroke-amber-300 dark:fill-amber-950/30 dark:stroke-amber-800"
            strokeWidth="1.25"
          />
          <text
            x="16"
            y="25"
            className="fill-amber-950 dark:fill-amber-200 font-mono text-[11px] font-medium"
          >
            Residual &amp; Circular Pathway: {config.byproduct}
          </text>
        </g>
      </svg>
    </div>
  );
}

export function TreatmentTechSection() {
  const [activeTechId, setActiveTechId] = useState<TreatmentTechnology['id']>('chemical');
  const [categoryFilter, setCategoryFilter] = useState<'All' | 'Active' | 'Active / Passive' | 'Passive'>('All');

  const activeTech =
    TREATMENT_TECHNOLOGIES.find((t) => t.id === activeTechId) ?? TREATMENT_TECHNOLOGIES[0];

  const filteredTableRows =
    categoryFilter === 'All'
      ? TREATMENT_TECHNOLOGIES
      : TREATMENT_TECHNOLOGIES.filter((t) => t.category === categoryFilter);

  return (
    <section
      id="treatment-technologies"
      aria-labelledby="treatments-heading"
      className="py-16 sm:py-24 bg-white dark:bg-[#08111E] border-b border-slate-200 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-medium text-[#0E4D3B] dark:text-cyan-400">
            06. Remediation Engineering Systems
          </p>
          <h2
            id="treatments-heading"
            className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0B192C] dark:text-white"
          >
            AMD Treatment Technologies
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            No single treatment method is universally superior across every mine site. Selecting an
            ethically and technically sound system depends on water acidity, sulfate load, metal
            composition, flow volume, land availability, and long-term sludge stewardship.
          </p>
        </div>

        {/* 5 Interactive Module Tabs */}
        <div
          className="mt-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Treatment technology modules"
        >
          {TREATMENT_TECHNOLOGIES.map((tech) => {
            const selected = tech.id === activeTechId;
            return (
              <button
                key={tech.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTechId(tech.id)}
                className={`rounded-lg border px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600 ${
                  selected
                    ? 'border-[#0E4D3B] bg-[#0E4D3B] text-white dark:border-cyan-500 dark:bg-cyan-600'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-[#0D1A2E] dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                {tech.code}. {tech.name}
              </button>
            );
          })}
        </div>

        {/* Active Treatment Technology Deep Dive */}
        <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:p-8 dark:border-slate-800 dark:bg-[#0D1A2E]">
          <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2 pb-5 border-b border-slate-200 dark:border-slate-800">
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Module {activeTech.code} · System Classification: {activeTech.category}
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#0B192C] dark:text-white">
                {activeTech.name}
              </h3>
            </div>
            <p className="text-xs sm:text-sm font-medium text-[#0E4D3B] dark:text-cyan-300">
              {activeTech.primaryMechanism}
            </p>
          </div>

          {/* Interactive Process Schematic */}
          <div className="mt-6">
            <TreatmentSchematic techId={activeTech.id} />
          </div>

          {/* How It Works + Step-by-Step */}
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#08111E]">
              <h4 className="font-display text-base font-semibold text-[#0B192C] dark:text-white">
                How It Works
              </h4>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {activeTech.howItWorks}
              </p>
              <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Primary Target Contaminants
                </p>
                <p className="mt-1 font-mono text-xs text-[#0E4D3B] dark:text-cyan-300">
                  {activeTech.targetContaminants}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#08111E]">
              <h4 className="font-display text-base font-semibold text-[#0B192C] dark:text-white">
                Step-by-Step Engineering Process
              </h4>
              <ol className="mt-3 space-y-2.5">
                {activeTech.steps.map((stepText, idx) => (
                  <li key={stepText} className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300">
                    <span className="font-mono text-xs font-semibold tabular-nums text-[#0E4D3B] dark:text-cyan-400 mt-0.5 shrink-0">
                      0{idx + 1}.
                    </span>
                    <span className="leading-relaxed">{stepText}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Advantages / Limitations / Environmental Benefits */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#08111E]">
              <h4 className="text-sm font-semibold text-[#0E4D3B] dark:text-emerald-400">
                Key Advantages
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300 list-disc pl-4">
                {activeTech.advantages.map((item) => (
                  <li key={item} className="leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#08111E]">
              <h4 className="text-sm font-semibold text-amber-800 dark:text-amber-300">
                Engineering Limitations
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300 list-disc pl-4">
                {activeTech.limitations.map((item) => (
                  <li key={item} className="leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#08111E]">
              <h4 className="text-sm font-semibold text-cyan-800 dark:text-cyan-300">
                Environmental Benefits
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300 list-disc pl-4">
                {activeTech.environmentalBenefits.map((item) => (
                  <li key={item} className="leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Treatment Comparison Table */}
        <div className="mt-12 rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0D1A2E] overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#0B192C] dark:text-white">
                Comparative Matrix of AMD Treatment Pathways
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Qualitative engineering comparison—performance depends on site water chemistry,
                design, and maintenance rather than a single universal optimum.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter comparison table by treatment category"
              className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-900 self-start sm:self-auto"
            >
              {(['All', 'Active', 'Active / Passive', 'Passive'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    categoryFilter === cat
                      ? 'bg-white text-[#0B192C] shadow-sm dark:bg-slate-800 dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-[#08111E] dark:text-slate-300">
                  <th className="py-3 px-4">Technology</th>
                  <th className="py-3 px-4">Mode</th>
                  <th className="py-3 px-4">Targets</th>
                  <th className="py-3 px-4">Residual / Sludge Profile</th>
                  <th className="py-3 px-4">Energy Demand</th>
                  <th className="py-3 px-4">Typical Site Fit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {filteredTableRows.map((row) => (
                  <tr
                    key={row.id}
                    onClick={() => setActiveTechId(row.id)}
                    className={`cursor-pointer transition-colors ${
                      activeTechId === row.id
                        ? 'bg-emerald-50/70 dark:bg-cyan-950/40'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                    }`}
                  >
                    <td className="py-3.5 px-4 font-semibold text-[#0B192C] dark:text-white whitespace-nowrap">
                      {row.code}. {row.name}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-slate-600 dark:text-slate-300 whitespace-nowrap">
                      {row.category}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs text-[#0E4D3B] dark:text-cyan-300">
                      {row.targetContaminants}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-slate-600 dark:text-slate-300">
                      {row.sludgeProfile}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-slate-600 dark:text-slate-300 whitespace-nowrap">
                      {row.energyRequirement}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-slate-600 dark:text-slate-300">
                      {row.bestSuitedContext}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
