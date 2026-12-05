import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, Check, ChevronDown, RotateCw, Shield } from 'lucide-react';
import { COACHES, COMPARE_ROWS, MEMBERSHIP_PLANS } from '../constants/gymData';
import { MagneticButton, ResilientImage } from './MotionPrimitives';

const BILLING_CYCLES = [
  { id: 'monthly', label: 'Monthly' },
  { id: 'quarterly', label: 'Quarterly · Save 17%' },
  { id: 'annual', label: 'Annual · Save 35%' },
];

export default function CoachesAndPricing({ onBookTrial }) {
  const [flippedMap, setFlippedMap] = useState({});
  const [billing, setBilling] = useState('quarterly');
  const [compareOpen, setCompareOpen] = useState(false);

  const toggleFlip = (id) => {
    setFlippedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      {/* SECTION 9: MEET THE COACHES (3D Flip Cards) */}
      <section id="coaches" className="py-20 sm:py-24 px-4 sm:px-6 bg-[#08080A]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-400">
                Certified Coaching Team
              </p>
              <h2 className="font-display text-4xl sm:text-6xl text-white mt-2 tracking-wide">
                MEET THE <span className="text-orange-500">COACHES</span>
              </h2>
            </div>
            <p className="text-sm sm:text-base text-zinc-400 max-w-md">
              Click or tap any coach card to inspect certifications, floor experience, and book a session directly.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-7">
            {COACHES.map((coach) => {
              const isFlipped = Boolean(flippedMap[coach.id]);
              return (
                <div
                  key={coach.id}
                  className="perspective-1200 h-[440px]"
                >
                  <div
                    onClick={() => toggleFlip(coach.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleFlip(coach.id);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isFlipped}
                    aria-label={`${coach.name}, ${coach.role}. Press to flip card for certification and booking`}
                    className={`relative w-full h-full cursor-pointer preserve-3d transition-transform duration-500 ease-out rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 ${
                      isFlipped ? 'rotate-y-180' : ''
                    }`}
                  >
                    {/* FRONT FACE */}
                    <div className="absolute inset-0 backface-hidden rounded-3xl overflow-hidden border border-white/10 bg-[#121217]">
                      <ResilientImage
                        src={coach.image}
                        alt={`Coach ${coach.name} — ${coach.role} at Power House Gym`}
                        className="w-full h-full object-cover object-top"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#08080A] via-[#08080A]/30 to-transparent" />
                      <div className="absolute bottom-0 inset-x-0 p-6 flex items-end justify-between gap-3">
                        <div>
                          <p className="text-xs font-semibold text-orange-400">{coach.specialty}</p>
                          <h3 className="font-display text-4xl text-white tracking-wide mt-0.5">{coach.name}</h3>
                          <p className="text-xs text-zinc-300">{coach.role}</p>
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-zinc-200 bg-black/55 backdrop-blur-md border border-white/15 px-3 py-1.5 rounded-lg shrink-0">
                          <RotateCw className="w-3.5 h-3.5 text-orange-400" aria-hidden="true" />
                          Details
                        </span>
                      </div>
                    </div>

                    {/* BACK FACE */}
                    <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl border border-orange-500/40 bg-gradient-to-br from-[#16161C] via-[#101014] to-orange-950/20 p-7 flex flex-col justify-between">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <h3 className="font-display text-4xl text-white tracking-wide">{coach.name}</h3>
                          <span className="text-xs text-zinc-400 inline-flex items-center gap-1">
                            <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
                            Flip
                          </span>
                        </div>
                        <p className="text-sm font-medium text-orange-400">{coach.role}</p>

                        <div className="space-y-2.5 pt-3 border-t border-white/10 text-sm">
                          <div className="flex items-start gap-2.5 text-zinc-200">
                            <Award className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" aria-hidden="true" />
                            <span>{coach.certification}</span>
                          </div>
                          <div className="flex items-start gap-2.5 text-zinc-300">
                            <Shield className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" aria-hidden="true" />
                            <span>{coach.experience}</span>
                          </div>
                        </div>

                        <blockquote className="text-sm italic text-zinc-300 leading-relaxed pt-2">
                          “{coach.quote}”
                        </blockquote>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onBookTrial({
                            source: `Coach ${coach.name}`,
                            goal: `Coaching with ${coach.name} (${coach.specialty})`,
                            notes: `Requested trial / coaching with ${coach.name}`,
                          });
                        }}
                        className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-zinc-950 font-bold text-sm hover:shadow-[0_0_24px_rgba(249,115,22,0.5)] transition-shadow"
                      >
                        Train with me
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 10: MEMBERSHIP PRICING */}
      <section id="pricing" className="py-20 sm:py-24 px-4 sm:px-6 bg-[#0C0C10]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-400">
                Simple, Transparent Rates
              </p>
              <h2 className="font-display text-4xl sm:text-6xl text-white mt-2 tracking-wide">
                MEMBERSHIP <span className="text-orange-500">PLANS</span>
              </h2>
            </div>

            {/* Billing Cycle Toggle */}
            <div className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-2xl bg-zinc-900 border border-white/10">
              {BILLING_CYCLES.map((cycle) => (
                <button
                  key={cycle.id}
                  type="button"
                  onClick={() => setBilling(cycle.id)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                    billing === cycle.id
                      ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-zinc-950'
                      : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  {cycle.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6 items-stretch">
            {MEMBERSHIP_PLANS.map((plan) => {
              const total = plan.prices[billing];
              const monthlyEq = plan.perMonth[billing];
              return (
                <div
                  key={plan.id}
                  className={`relative rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-all ${
                    plan.bestValue
                      ? 'border-2 border-orange-500 bg-gradient-to-b from-orange-500/[0.11] via-[#131318] to-[#101014] shadow-[0_0_40px_rgba(249,115,22,0.18)]'
                      : 'border border-white/10 bg-white/[0.025]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <h3 className="font-display text-3xl text-white tracking-wide">{plan.name}</h3>
                      {plan.bestValue && (
                        <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                          Best Value
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-zinc-400">{plan.subtitle}</p>

                    <div className="my-6 pb-6 border-b border-white/10">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={`${plan.id}-${billing}`}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.18 }}
                        >
                          <div className="flex items-baseline gap-2">
                            <span className="font-display text-5xl text-white tabular-nums">
                              ₹{total.toLocaleString('en-IN')}
                            </span>
                            <span className="text-xs text-zinc-400">
                              / {billing === 'monthly' ? 'month' : billing === 'quarterly' ? '3 months' : '12 months'}
                            </span>
                          </div>
                          <p className="text-xs font-mono text-orange-400 mt-1 tabular-nums">
                            Effective ₹{monthlyEq.toLocaleString('en-IN')} / month
                          </p>
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-sm text-zinc-200">
                          <Check className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" aria-hidden="true" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <MagneticButton
                    onClick={() =>
                      onBookTrial({
                        source: 'Pricing Plan',
                        goal: `${plan.name} (${billing})`,
                        notes: `Selected ${plan.name} · ${billing} at ₹${total.toLocaleString('en-IN')}`,
                      })
                    }
                    className={`w-full py-3.5 px-5 rounded-xl font-bold text-sm ${
                      plan.bestValue
                        ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-zinc-950 shadow-[0_0_24px_rgba(249,115,22,0.45)]'
                        : 'border border-white/15 bg-white/5 text-white hover:border-orange-500/60 hover:bg-white/10'
                    }`}
                  >
                    Start Free Trial First
                  </MagneticButton>
                </div>
              );
            })}
          </div>

          {/* Expandable Compare Plans Table */}
          <div className="mt-10">
            <button
              type="button"
              onClick={() => setCompareOpen((o) => !o)}
              aria-expanded={compareOpen}
              className="mx-auto flex items-center gap-2 px-5 py-3 rounded-xl border border-white/15 bg-white/[0.03] text-sm font-semibold text-zinc-200 hover:border-orange-500/50 transition-colors"
            >
              <span>{compareOpen ? 'Hide Plan Comparison' : 'Compare Plans Side-by-Side'}</span>
              <ChevronDown
                className={`w-4 h-4 text-orange-400 transition-transform duration-200 ${
                  compareOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {compareOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="mt-6 overflow-x-auto rounded-2xl border border-white/10 bg-[#111116]"
                >
                  <table className="w-full text-left text-sm min-w-[600px]">
                    <thead>
                      <tr className="border-b border-white/10 text-zinc-400 text-xs uppercase tracking-wider">
                        <th className="py-4 px-5">Feature</th>
                        <th className="py-4 px-5">Starter</th>
                        <th className="py-4 px-5 text-orange-400">Pro Transformation</th>
                        <th className="py-4 px-5">Elite 1-on-1</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {COMPARE_ROWS.map((row) => (
                        <tr key={row.feature} className="hover:bg-white/[0.02]">
                          <td className="py-3.5 px-5 text-zinc-200 font-medium">{row.feature}</td>
                          <td className="py-3.5 px-5 text-zinc-400 tabular-nums">{row.starter}</td>
                          <td className="py-3.5 px-5 text-white font-semibold tabular-nums">{row.pro}</td>
                          <td className="py-3.5 px-5 text-amber-300 tabular-nums">{row.elite}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </>
  );
}
