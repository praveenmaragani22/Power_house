import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Dumbbell,
  ClipboardCheck,
  Apple,
  Sparkles,
  ShieldCheck,
  BadgePercent,
  ArrowUpRight,
  X,
  Check,
  Clock,
  Zap,
} from 'lucide-react';
import { PROGRAMS, WHY_PILLARS } from '../constants/gymData';
import { MagneticButton, ResilientImage, TiltCard } from './MotionPrimitives';

const ICON_MAP = {
  Dumbbell,
  ClipboardCheck,
  Apple,
  Sparkles,
  ShieldCheck,
  BadgePercent,
};

export default function WhyAndPrograms({ onBookTrial }) {
  const [selectedProgram, setSelectedProgram] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredPrograms =
    activeFilter === 'all' ? PROGRAMS : PROGRAMS.filter((p) => p.id === activeFilter);

  return (
    <>
      {/* SECTION 5: WHY POWER HOUSE (Bento Grid) */}
      <section id="why" className="py-20 sm:py-24 px-4 sm:px-6 bg-[#08080A]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-400">
                The KPHB Standard
              </p>
              <h2 className="font-display text-4xl sm:text-6xl text-white mt-2 tracking-wide">
                WHY <span className="text-orange-500">POWER HOUSE</span>
              </h2>
            </div>
            <p className="text-sm sm:text-base text-zinc-400 max-w-md">
              Built for real results—zero ego, zero hidden charges, and active coaches who actually care about your lifts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_PILLARS.map((pillar, idx) => {
              const Icon = ICON_MAP[pillar.iconName] || Dumbbell;
              return (
                <TiltCard
                  key={pillar.id}
                  className={`${pillar.span} group relative rounded-3xl border border-white/10 bg-white/[0.025] p-6 sm:p-8 hover:border-orange-500/45 hover:bg-white/[0.04] transition-colors overflow-hidden`}
                >
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <span className="text-xs font-medium text-zinc-400">{pillar.kicker}</span>
                    <motion.div
                      whileHover={{ rotate: 10, scale: 1.12 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                      className="w-11 h-11 rounded-2xl bg-gradient-to-br from-orange-500/20 to-amber-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400 shrink-0"
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </motion.div>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-orange-300 transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-400 mt-2.5 leading-relaxed max-w-xl">
                    {pillar.description}
                  </p>

                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                    <span className="font-mono text-amber-300 font-semibold">{pillar.metric}</span>
                    <span className="text-zinc-500">Included for members #{idx + 1}</span>
                  </div>
                </TiltCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6: TRAINING PROGRAMS */}
      <section id="programs" className="py-20 sm:py-24 px-4 sm:px-6 bg-[#0C0C10]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-400">
                Structured Coaching Tracks
              </p>
              <h2 className="font-display text-4xl sm:text-6xl text-white mt-2 tracking-wide">
                TRAINING <span className="text-orange-500">PROGRAMS</span>
              </h2>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => setActiveFilter('all')}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  activeFilter === 'all'
                    ? 'bg-orange-500 text-zinc-950'
                    : 'bg-zinc-900 text-zinc-300 border border-white/10 hover:text-white'
                }`}
              >
                All Programs
              </button>
              {PROGRAMS.map((prog) => (
                <button
                  key={prog.id}
                  type="button"
                  onClick={() => setActiveFilter(prog.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    activeFilter === prog.id
                      ? 'bg-orange-500 text-zinc-950'
                      : 'bg-zinc-900 text-zinc-300 border border-white/10 hover:text-white'
                  }`}
                >
                  {prog.title}
                </button>
              ))}
            </div>
          </div>

          {/* Horizontal Scroll / Grid Cards */}
          <div className="flex lg:grid lg:grid-cols-3 gap-6 overflow-x-auto lg:overflow-visible pb-4 snap-x snap-mandatory">
            {filteredPrograms.map((program) => (
              <TiltCard
                key={program.id}
                onClick={() => setSelectedProgram(program)}
                className="min-w-[290px] sm:min-w-[330px] lg:min-w-0 snap-start group cursor-pointer rounded-3xl border border-white/10 bg-[#111116] overflow-hidden hover:border-orange-500/50 transition-colors flex flex-col"
              >
                <div className="relative h-52 overflow-hidden">
                  <ResilientImage
                    src={program.image}
                    alt={`${program.title} training at Power House Gym KPHB`}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111116] via-[#111116]/30 to-transparent" />
                  <div className="absolute bottom-3 left-5 right-5 flex items-center justify-between text-xs text-zinc-200">
                    <span className="font-semibold text-orange-400">{program.tag}</span>
                    <span className="text-zinc-300 font-mono">{program.duration}</span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-orange-300 transition-colors">
                      {program.title}
                    </h3>
                    <p className="text-sm text-zinc-400 mt-2 leading-relaxed">{program.shortDesc}</p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-sm font-semibold text-orange-400">
                    <span>View Program Details</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* Program Details Modal */}
      <AnimatePresence>
        {selectedProgram && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProgram(null)}
            className="fixed inset-0 z-[80] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="program-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-3xl border border-white/15 bg-[#121217] overflow-hidden shadow-2xl"
            >
              <div className="relative h-56">
                <ResilientImage
                  src={selectedProgram.image}
                  alt={selectedProgram.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121217] via-[#121217]/40 to-transparent" />
                <button
                  type="button"
                  onClick={() => setSelectedProgram(null)}
                  aria-label="Close program modal"
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 border border-white/15 text-white flex items-center justify-center hover:bg-orange-500 hover:text-zinc-950 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-400 mb-2">
                  <span className="text-orange-400 font-semibold">{selectedProgram.tag}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    {selectedProgram.duration}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5" aria-hidden="true" />
                    {selectedProgram.intensity}
                  </span>
                </div>

                <h3 id="program-modal-title" className="font-display text-4xl text-white tracking-wide">
                  {selectedProgram.title}
                </h3>
                <p className="text-zinc-300 mt-3 leading-relaxed">{selectedProgram.shortDesc}</p>

                <ul className="mt-5 space-y-2.5">
                  {selectedProgram.outcomes.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                      <Check className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <MagneticButton
                    onClick={() => {
                      const progTitle = selectedProgram.title;
                      setSelectedProgram(null);
                      onBookTrial({
                        source: 'Program Modal',
                        goal: progTitle,
                        notes: `Interested in ${progTitle} (${selectedProgram.duration})`,
                      });
                    }}
                    className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-zinc-950 font-bold text-sm"
                  >
                    Claim Free Trial for This Program
                  </MagneticButton>
                  <button
                    type="button"
                    onClick={() => setSelectedProgram(null)}
                    className="px-5 py-3.5 rounded-xl border border-white/15 text-sm text-zinc-300 hover:bg-white/5"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
