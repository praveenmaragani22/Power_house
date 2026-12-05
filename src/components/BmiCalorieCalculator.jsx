import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Flame, Scale } from 'lucide-react';

const ACTIVITY_MULTIPLIERS = [
  { id: 'sedentary', label: 'Desk Job (No Exercise)', mult: 1.2 },
  { id: 'light', label: 'Light (1–2 Days/Wk)', mult: 1.375 },
  { id: 'moderate', label: 'Moderate (3–4 Days/Wk)', mult: 1.55 },
  { id: 'heavy', label: 'Active (5–6 Days/Wk)', mult: 1.725 },
];

const TARGET_MODES = [
  { id: 'cut', label: 'Fat Loss', offset: -400, ratios: { p: 0.35, c: 0.35, f: 0.3 } },
  { id: 'maintain', label: 'Maintain', offset: 0, ratios: { p: 0.3, c: 0.42, f: 0.28 } },
  { id: 'bulk', label: 'Muscle Gain', offset: 300, ratios: { p: 0.3, c: 0.48, f: 0.22 } },
];

export default function BmiCalorieCalculator() {
  const [height, setHeight] = useState(173);
  const [weight, setWeight] = useState(74);
  const [age, setAge] = useState(26);
  const [gender, setGender] = useState('male');
  const [activityId, setActivityId] = useState('moderate');
  const [targetMode, setTargetMode] = useState('cut');

  const stats = useMemo(() => {
    const heightM = height / 100;
    const bmi = weight / (heightM * heightM);

    let bmiCategory = 'Healthy Weight';
    let bmiTone = 'text-emerald-400';
    if (bmi < 18.5) {
      bmiCategory = 'Underweight';
      bmiTone = 'text-sky-400';
    } else if (bmi >= 25 && bmi < 30) {
      bmiCategory = 'Overweight';
      bmiTone = 'text-amber-400';
    } else if (bmi >= 30) {
      bmiCategory = 'High Range';
      bmiTone = 'text-rose-400';
    }

    // Clamp gauge angle between -90 and +90 for BMI 14 to 38
    const clampedBmi = Math.min(38, Math.max(14, bmi));
    const gaugeRatio = (clampedBmi - 14) / (38 - 14);
    const needleAngle = -90 + gaugeRatio * 180;

    // Mifflin-St Jeor BMR
    const bmr =
      gender === 'male'
        ? 10 * weight + 6.25 * height - 5 * age + 5
        : 10 * weight + 6.25 * height - 5 * age - 161;

    const actObj = ACTIVITY_MULTIPLIERS.find((a) => a.id === activityId) || ACTIVITY_MULTIPLIERS[2];
    const modeObj = TARGET_MODES.find((m) => m.id === targetMode) || TARGET_MODES[0];

    const maintenance = Math.round(bmr * actObj.mult);
    const dailyCalories = Math.max(1200, maintenance + modeObj.offset);

    const proteinGrams = Math.round((dailyCalories * modeObj.ratios.p) / 4);
    const carbsGrams = Math.round((dailyCalories * modeObj.ratios.c) / 4);
    const fatsGrams = Math.round((dailyCalories * modeObj.ratios.f) / 9);

    return {
      bmi: bmi.toFixed(1),
      bmiCategory,
      bmiTone,
      needleAngle,
      maintenance,
      dailyCalories,
      proteinGrams,
      carbsGrams,
      fatsGrams,
      ratios: modeObj.ratios,
    };
  }, [height, weight, age, gender, activityId, targetMode]);

  // SVG Donut math (radius 56, circumference ~ 351.86)
  const radius = 56;
  const circ = 2 * Math.PI * radius;
  const pLen = circ * stats.ratios.p;
  const cLen = circ * stats.ratios.c;
  const fLen = circ * stats.ratios.f;

  return (
    <section id="calculator" className="py-20 sm:py-24 px-4 sm:px-6 bg-[#0C0C10]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-400">
              Precision Nutrition Lab
            </p>
            <h2 className="font-display text-4xl sm:text-6xl text-white mt-2 tracking-wide">
              BMI & CALORIE <span className="text-orange-500">CALCULATOR</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-zinc-400 max-w-md">
            Dial in your daily calorie target and macro split before stepping onto our KPHB training floor.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Live Sliders & Controls */}
          <div className="lg:col-span-6 rounded-3xl border border-white/10 bg-white/[0.025] p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <span className="block text-xs font-medium text-zinc-400 mb-2">Gender</span>
                <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-zinc-900 border border-white/10">
                  {['male', 'female'].map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGender(g)}
                      className={`py-2 rounded-lg text-sm font-medium capitalize transition-colors ${
                        gender === g
                          ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-zinc-950 font-semibold'
                          : 'text-zinc-300 hover:text-white'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block text-xs font-medium text-zinc-400 mb-2">Goal Focus</span>
                <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-zinc-900 border border-white/10">
                  {TARGET_MODES.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setTargetMode(m.id)}
                      className={`py-2 px-1 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                        targetMode === m.id
                          ? 'bg-orange-500 text-zinc-950 font-semibold'
                          : 'text-zinc-300 hover:text-white'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Sliders */}
            <div className="space-y-5">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <label htmlFor="calc-height" className="text-zinc-300 font-medium">
                    Height
                  </label>
                  <span className="font-mono tabular-nums text-orange-400 font-semibold">{height} cm</span>
                </div>
                <input
                  id="calc-height"
                  type="range"
                  min={140}
                  max={210}
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                  className="w-full gym-slider"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <label htmlFor="calc-weight" className="text-zinc-300 font-medium">
                    Weight
                  </label>
                  <span className="font-mono tabular-nums text-orange-400 font-semibold">{weight} kg</span>
                </div>
                <input
                  id="calc-weight"
                  type="range"
                  min={40}
                  max={135}
                  value={weight}
                  onChange={(e) => setWeight(Number(e.target.value))}
                  className="w-full gym-slider"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <label htmlFor="calc-age" className="text-zinc-300 font-medium">
                    Age
                  </label>
                  <span className="font-mono tabular-nums text-orange-400 font-semibold">{age} yrs</span>
                </div>
                <input
                  id="calc-age"
                  type="range"
                  min={16}
                  max={65}
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="w-full gym-slider"
                />
              </div>
            </div>

            {/* Activity Selector */}
            <div>
              <span className="block text-xs font-medium text-zinc-400 mb-2">Weekly Activity Level</span>
              <div className="grid grid-cols-2 gap-2">
                {ACTIVITY_MULTIPLIERS.map((act) => (
                  <button
                    key={act.id}
                    type="button"
                    onClick={() => setActivityId(act.id)}
                    className={`px-3 py-2.5 rounded-xl border text-left text-xs font-medium transition-colors ${
                      activityId === act.id
                        ? 'border-orange-500 bg-orange-500/15 text-white'
                        : 'border-white/10 bg-zinc-900/60 text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    {act.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Animated BMI Gauge + Calorie & Macro Ring */}
          <div className="lg:col-span-6 grid sm:grid-cols-2 gap-6">
            {/* BMI Gauge Card */}
            <div className="rounded-3xl border border-white/10 bg-white/[0.025] p-6 flex flex-col items-center justify-between text-center">
              <div className="w-full flex items-center justify-between text-xs text-zinc-400">
                <span className="inline-flex items-center gap-1.5 font-medium text-zinc-200">
                  <Scale className="w-4 h-4 text-orange-400" aria-hidden="true" />
                  Body Mass Index
                </span>
                <span className="font-mono">18.5 – 24.9 Ideal</span>
              </div>

              <div className="relative w-56 h-32 my-4">
                <svg viewBox="0 0 220 120" className="w-full h-full overflow-visible" aria-hidden="true">
                  <defs>
                    <linearGradient id="bmiArcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#38BDF8" />
                      <stop offset="35%" stopColor="#34D399" />
                      <stop offset="68%" stopColor="#F59E0B" />
                      <stop offset="100%" stopColor="#F43F5E" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 20 105 A 90 90 0 0 1 200 105"
                    fill="none"
                    stroke="rgba(255,255,255,0.08)"
                    strokeWidth="16"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 20 105 A 90 90 0 0 1 200 105"
                    fill="none"
                    stroke="url(#bmiArcGrad)"
                    strokeWidth="16"
                    strokeLinecap="round"
                  />
                  {/* Animated Needle */}
                  <motion.g
                    animate={{ rotate: stats.needleAngle }}
                    transition={{ type: 'spring', stiffness: 160, damping: 20 }}
                    style={{ transformOrigin: '110px 105px' }}
                  >
                    <line x1="110" y1="105" x2="110" y2="26" stroke="#FAFAFA" strokeWidth="3" strokeLinecap="round" />
                    <circle cx="110" cy="105" r="7" fill="#F97316" stroke="#08080A" strokeWidth="2" />
                  </motion.g>
                </svg>
              </div>

              <div>
                <div className="font-display text-5xl text-white tabular-nums">{stats.bmi}</div>
                <p className={`text-sm font-semibold mt-1 ${stats.bmiTone}`}>{stats.bmiCategory}</p>
                <p className="text-xs text-zinc-400 mt-1">
                  Maintenance: <span className="font-mono text-zinc-200 tabular-nums">{stats.maintenance} kcal</span>
                </p>
              </div>
            </div>

            {/* Calorie & Macro Ring Card */}
            <div className="rounded-3xl border border-orange-500/25 bg-gradient-to-b from-orange-500/[0.07] to-white/[0.02] p-6 flex flex-col items-center justify-between">
              <div className="w-full flex items-center justify-between text-xs text-zinc-400">
                <span className="inline-flex items-center gap-1.5 font-medium text-zinc-200">
                  <Flame className="w-4 h-4 text-orange-400" aria-hidden="true" />
                  Daily Target
                </span>
                <span className="font-mono text-amber-300 uppercase">
                  {TARGET_MODES.find((m) => m.id === targetMode)?.label}
                </span>
              </div>

              <div className="relative w-40 h-40 my-3 flex items-center justify-center">
                <svg viewBox="0 0 140 140" className="w-full h-full -rotate-90" aria-hidden="true">
                  <circle cx="70" cy="70" r={radius} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="14" />
                  {/* Protein */}
                  <motion.circle
                    cx="70"
                    cy="70"
                    r={radius}
                    fill="none"
                    stroke="#F97316"
                    strokeWidth="14"
                    strokeDasharray={`${pLen} ${circ}`}
                    strokeDashoffset={0}
                    transition={{ duration: 0.4 }}
                  />
                  {/* Carbs */}
                  <motion.circle
                    cx="70"
                    cy="70"
                    r={radius}
                    fill="none"
                    stroke="#F59E0B"
                    strokeWidth="14"
                    strokeDasharray={`${cLen} ${circ}`}
                    strokeDashoffset={-pLen}
                    transition={{ duration: 0.4 }}
                  />
                  {/* Fats */}
                  <motion.circle
                    cx="70"
                    cy="70"
                    r={radius}
                    fill="none"
                    stroke="#A1A1AA"
                    strokeWidth="14"
                    strokeDasharray={`${fLen} ${circ}`}
                    strokeDashoffset={-(pLen + cLen)}
                    transition={{ duration: 0.4 }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="font-display text-4xl text-white tabular-nums leading-none">
                    {stats.dailyCalories}
                  </span>
                  <span className="text-[11px] uppercase tracking-widest text-zinc-400 mt-1">kcal / day</span>
                </div>
              </div>

              <div className="w-full grid grid-cols-3 gap-2 pt-3 border-t border-white/10 text-center">
                <div>
                  <span className="block text-[11px] text-orange-400 font-semibold">Protein</span>
                  <span className="font-mono text-sm font-bold text-white tabular-nums">{stats.proteinGrams}g</span>
                </div>
                <div>
                  <span className="block text-[11px] text-amber-400 font-semibold">Carbs</span>
                  <span className="font-mono text-sm font-bold text-white tabular-nums">{stats.carbsGrams}g</span>
                </div>
                <div>
                  <span className="block text-[11px] text-zinc-300 font-semibold">Fats</span>
                  <span className="font-mono text-sm font-bold text-white tabular-nums">{stats.fatsGrams}g</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
