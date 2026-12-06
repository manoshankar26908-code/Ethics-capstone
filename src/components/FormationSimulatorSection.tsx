import { useEffect, useMemo, useState } from 'react';
import { Pause, Play, RotateCcw, SkipBack, SkipForward } from 'lucide-react';
import { FORMATION_STAGES, REACTION_SPECIES } from '../data/amdContent';
import { simulateAmdChemistry } from '../utils/amdLogic';

export function FormationSimulatorSection() {
  const [activeStep, setActiveStep] = useState<number>(1);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [selectedSpeciesIdx, setSelectedSpeciesIdx] = useState<number>(0);

  // Interactive geochemical factor sliders (Educational Model)
  const [pyriteExposure, setPyriteExposure] = useState<number>(75);
  const [oxygenLevel, setOxygenLevel] = useState<number>(70);
  const [waterInfiltration, setWaterInfiltration] = useState<number>(65);

  const simResult = useMemo(
    () =>
      simulateAmdChemistry({
        pyriteExposure,
        oxygenLevel,
        waterInfiltration,
      }),
    [pyriteExposure, oxygenLevel, waterInfiltration]
  );

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev >= 6 ? 1 : prev + 1));
    }, 2400);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const currentStage =
    FORMATION_STAGES.find((stage) => stage.step === activeStep) ?? FORMATION_STAGES[0];
  const activeSpecies = REACTION_SPECIES[selectedSpeciesIdx] ?? REACTION_SPECIES[0];

  const handleReset = () => {
    setIsPlaying(false);
    setActiveStep(1);
    setPyriteExposure(75);
    setOxygenLevel(70);
    setWaterInfiltration(65);
  };

  return (
    <section
      id="amd-formation"
      aria-labelledby="formation-heading"
      className="py-16 sm:py-24 bg-slate-50 dark:bg-[#0B1626] border-b border-slate-200 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-medium text-[#0E4D3B] dark:text-cyan-400">
            03. Geochemical Mechanism &amp; Interactive Simulator
          </p>
          <h2
            id="formation-heading"
            className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0B192C] dark:text-white"
          >
            Formation of Acid Mine Drainage
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Step through the six geochemical stages of sulfide mineral oxidation, inspect each
            species in the primary pyrite reaction, and adjust environmental variables to explore
            how source controls suppress acid generation.
          </p>
        </div>

        {/* Prominent Interactive Chemical Equation Card */}
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 dark:border-slate-800 dark:bg-[#0D1A2E]">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Primary Pyrite Oxidation Reaction (Click any species to inspect its role)
              </p>
              <div
                className="mt-3 flex flex-wrap items-center gap-2 font-mono text-base sm:text-xl font-semibold text-[#0B192C] dark:text-white"
                role="group"
                aria-label="Interactive chemical reaction components"
              >
                {REACTION_SPECIES.map((sp, idx) => {
                  const selected = idx === selectedSpeciesIdx;
                  return (
                    <span key={sp.formula} className="inline-flex items-center gap-2">
                      {idx === 1 || idx === 2 || idx === 4 ? (
                        <span className="text-slate-400" aria-hidden="true">
                          +
                        </span>
                      ) : null}
                      {idx === 3 ? (
                        <span
                          className="mx-1 text-[#0E4D3B] dark:text-cyan-400 font-bold"
                          aria-label="yields"
                        >
                          →
                        </span>
                      ) : null}
                      <button
                        type="button"
                        onClick={() => setSelectedSpeciesIdx(idx)}
                        aria-pressed={selected}
                        className={`rounded-lg border px-3 py-1.5 transition-colors whitespace-nowrap shrink-0 ${
                          selected
                            ? 'border-[#0E4D3B] bg-[#0E4D3B] text-white dark:border-cyan-500 dark:bg-cyan-600'
                            : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-600'
                        }`}
                      >
                        {sp.formula}
                      </button>
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="lg:max-w-md rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#08111E]">
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-mono font-semibold text-[#0E4D3B] dark:text-cyan-300">
                  {activeSpecies.formula}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeSpecies.role}</span>
              </div>
              <p className="mt-1 text-sm font-semibold text-[#0B192C] dark:text-white">
                {activeSpecies.name}
              </p>
              <p className="mt-1 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {activeSpecies.explanation}
              </p>
            </div>
          </div>
        </div>

        {/* Two-Zone Educational Sandbox */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left / Top Zone: Interactive 6-Stage Process Diagram */}
          <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-[#0D1A2E]">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div>
                <h3 className="font-display text-lg font-semibold text-[#0B192C] dark:text-white">
                  Step-by-Step Formation Process
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Stage {activeStep} of 6 · {currentStage.shortTitle}
                </p>
              </div>

              {/* Playback controls */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setActiveStep((s) => (s <= 1 ? 6 : s - 1));
                  }}
                  aria-label="Previous formation step"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <SkipBack className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0E4D3B] px-3.5 text-xs font-semibold text-white hover:bg-[#0A3B2D] dark:bg-cyan-600 dark:hover:bg-cyan-500 whitespace-nowrap shrink-0"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Play Steps</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setActiveStep((s) => (s >= 6 ? 1 : s + 1));
                  }}
                  aria-label="Next formation step"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <SkipForward className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Reset simulator"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Interactive SVG Process Flow */}
            <div className="my-5 rounded-xl border border-slate-200 bg-slate-50/80 p-3 dark:border-slate-800 dark:bg-[#08111E]">
              <svg
                viewBox="0 0 680 260"
                className="w-full h-auto"
                role="img"
                aria-label="Animated six-step acid mine drainage formation flow diagram"
              >
                {/* Connecting animated arrows row 1 -> row 2 */}
                <path
                  d="M175,68 L245,68 M395,68 L465,68 M565,112 L565,146 M465,188 L395,188 M245,188 L175,188"
                  fill="none"
                  stroke="#0891B2"
                  strokeWidth="2.5"
                  className="animate-flow-dash"
                />

                {/* Stage boxes laid out in S-flow 1->2->3 down to 4<-5<-6 (clean left-to-right 1-3, right-to-left 4-6) */}
                {[
                  { step: 1, x: 25, y: 26, label: '1. Mining', sub: 'Exposes FeS₂', color: '#475569' },
                  { step: 2, x: 245, y: 26, label: '2. Contact', sub: '+ O₂ & H₂O', color: '#0284C7' },
                  { step: 3, x: 465, y: 26, label: '3. Oxidation', sub: 'Forms H₂SO₄', color: '#D97706' },
                  { step: 4, x: 465, y: 146, label: '4. Acidification', sub: 'pH Drops', color: '#EA580C' },
                  { step: 5, x: 245, y: 146, label: '5. Leaching', sub: 'Fe Pb Cd Cu Zn', color: '#DC2626' },
                  { step: 6, x: 25, y: 146, label: '6. Migration', sub: 'Rivers & Aquifers', color: '#991B1B' },
                ].map((node) => {
                  const isCurrent = activeStep === node.step;
                  const isCompleted = activeStep > node.step;
                  return (
                    <g
                      key={node.step}
                      transform={`translate(${node.x}, ${node.y})`}
                      className="cursor-pointer"
                      onClick={() => {
                        setIsPlaying(false);
                        setActiveStep(node.step);
                      }}
                    >
                      <rect
                        width="190"
                        height="84"
                        rx="10"
                        className={
                          isCurrent
                            ? 'fill-[#0B192C] dark:fill-cyan-950/90'
                            : 'fill-white dark:fill-[#0F1E36]'
                        }
                        stroke={isCurrent ? '#06B6D4' : isCompleted ? '#059669' : '#CBD5E1'}
                        strokeWidth={isCurrent ? 2.5 : 1.25}
                      />
                      {/* Mineral / water icon accent */}
                      <circle
                        cx="24"
                        cy="26"
                        r="8"
                        fill={node.color}
                        fillOpacity={isCurrent ? 1 : 0.7}
                      />
                      <text
                        x="42"
                        y="30"
                        className={`text-[13px] font-semibold ${
                          isCurrent
                            ? 'fill-white'
                            : 'fill-slate-900 dark:fill-slate-100'
                        }`}
                      >
                        {node.label}
                      </text>
                      <text
                        x="18"
                        y="58"
                        className={`text-[11px] font-mono ${
                          isCurrent
                            ? 'fill-cyan-200'
                            : 'fill-slate-500 dark:fill-slate-400'
                        }`}
                      >
                        {node.sub}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Active Stage Detail Readout */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#08111E]">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-mono font-semibold text-[#0E4D3B] dark:text-cyan-300">
                  Stage 0{currentStage.step}
                </span>
                <span className="font-mono">{currentStage.dominantSpecies}</span>
              </div>
              <h4 className="mt-1.5 font-display text-base sm:text-lg font-semibold text-[#0B192C] dark:text-white">
                {currentStage.title}
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {currentStage.summary} {currentStage.mechanism}
              </p>
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                <strong className="font-semibold text-slate-700 dark:text-slate-200">
                  Environmental Shift:
                </strong>{' '}
                {currentStage.environmentalShift}
              </p>
            </div>
          </div>

          {/* Right / Bottom Zone: Interactive AMD Chemistry Parameter Simulator */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-[#0D1A2E]">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-[#0B192C] dark:text-white">
                  AMD Formation Simulator
                </h3>
                <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  Educational Model
                </span>
              </div>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                Adjust reactant availability to observe how excluding oxygen, water, or exposed
                pyrite alters illustrative acidity and metal leaching risk.
              </p>

              {/* Labeled Parameter Sliders */}
              <div className="mt-6 space-y-5">
                <div>
                  <div className="flex items-center justify-between text-sm">
                    <label
                      htmlFor="slider-pyrite"
                      className="font-medium text-slate-800 dark:text-slate-200"
                    >
                      Sulfide / Pyrite Exposure (FeS<sub>2</sub>)
                    </label>
                    <span className="font-mono text-xs font-semibold tabular-nums text-[#0E4D3B] dark:text-cyan-300">
                      {pyriteExposure}%
                    </span>
                  </div>
                  <input
                    id="slider-pyrite"
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={pyriteExposure}
                    onChange={(e) => setPyriteExposure(Number(e.target.value))}
                    className="mt-2 w-full accent-[#0E4D3B] dark:accent-cyan-500 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-sm">
                    <label
                      htmlFor="slider-oxygen"
                      className="font-medium text-slate-800 dark:text-slate-200"
                    >
                      Oxygen Availability (O<sub>2</sub>)
                    </label>
                    <span className="font-mono text-xs font-semibold tabular-nums text-[#0E4D3B] dark:text-cyan-300">
                      {oxygenLevel}%
                    </span>
                  </div>
                  <input
                    id="slider-oxygen"
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={oxygenLevel}
                    onChange={(e) => setOxygenLevel(Number(e.target.value))}
                    className="mt-2 w-full accent-[#0E4D3B] dark:accent-cyan-500 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-sm">
                    <label
                      htmlFor="slider-water"
                      className="font-medium text-slate-800 dark:text-slate-200"
                    >
                      Water Infiltration (H<sub>2</sub>O)
                    </label>
                    <span className="font-mono text-xs font-semibold tabular-nums text-[#0E4D3B] dark:text-cyan-300">
                      {waterInfiltration}%
                    </span>
                  </div>
                  <input
                    id="slider-water"
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={waterInfiltration}
                    onChange={(e) => setWaterInfiltration(Number(e.target.value))}
                    className="mt-2 w-full accent-[#0E4D3B] dark:accent-cyan-500 cursor-pointer"
                  />
                </div>
              </div>

              {/* Quick Scenario Presets */}
              <div className="mt-5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setPyriteExposure(90);
                    setOxygenLevel(85);
                    setWaterInfiltration(85);
                    setActiveStep(6);
                  }}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  Uncontrolled Open Pit
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPyriteExposure(75);
                    setOxygenLevel(0);
                    setWaterInfiltration(60);
                    setActiveStep(1);
                  }}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  Oxygen-Barrier Cover
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPyriteExposure(40);
                    setOxygenLevel(35);
                    setWaterInfiltration(20);
                    setActiveStep(2);
                  }}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  Water Diversion Applied
                </button>
              </div>
            </div>

            {/* Live Simulated Readout Panel */}
            <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#08111E]">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    Illustrative Modeled pH
                  </div>
                  <div
                    className={`mt-1 font-mono text-2xl font-bold tabular-nums ${
                      simResult.illustrativePh < 4.5
                        ? 'text-red-700 dark:text-red-400'
                        : simResult.illustrativePh < 6.2
                        ? 'text-amber-700 dark:text-amber-400'
                        : 'text-[#0E4D3B] dark:text-emerald-400'
                    }`}
                  >
                    {simResult.illustrativePh.toFixed(1)}
                  </div>
                  <div className="text-xs font-medium text-slate-600 dark:text-slate-300">
                    {simResult.acidityBand}
                  </div>
                </div>

                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    Metal Leaching Risk
                  </div>
                  <div
                    className={`mt-1 font-mono text-2xl font-bold tabular-nums ${
                      simResult.metalMobilityRisk === 'Severe'
                        ? 'text-red-700 dark:text-red-400'
                        : simResult.metalMobilityRisk === 'Elevated'
                        ? 'text-amber-700 dark:text-amber-400'
                        : 'text-[#0E4D3B] dark:text-emerald-400'
                    }`}
                  >
                    {simResult.metalMobilityRisk}
                  </div>
                  <div className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                    Acid Index: {simResult.sulfuricAcidIndex}/100
                  </div>
                </div>
              </div>

              <p className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-800 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {simResult.limitingFactorNote}
              </p>
              <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
                Note: Values above are illustrative educational model outputs demonstrating reactant
                interdependence, not site-specific laboratory measurements.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
