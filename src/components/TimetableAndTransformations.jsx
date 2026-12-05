import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, ChevronLeft, ChevronRight, Clock, MoveHorizontal, User } from 'lucide-react';
import { TIMETABLE, TRANSFORMATIONS } from '../constants/gymData';
import { ResilientImage } from './MotionPrimitives';

const DAYS = Object.keys(TIMETABLE);

export default function TimetableAndTransformations({ onBookTrial }) {
  const [activeDay, setActiveDay] = useState('Mon');
  const [storyIndex, setStoryIndex] = useState(0);
  const [sliderPos, setSliderPos] = useState(52);
  const sliderRef = useRef(null);

  const currentStory = TRANSFORMATIONS[storyIndex];

  const updateSliderFromClientX = (clientX) => {
    if (!sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.min(95, Math.max(5, Math.round(pct))));
  };

  const handlePointerMove = (e) => {
    if (e.buttons !== 1 && e.pointerType === 'mouse') return;
    updateSliderFromClientX(e.clientX);
  };

  const nextStory = () => {
    setStoryIndex((i) => (i + 1) % TRANSFORMATIONS.length);
    setSliderPos(52);
  };

  const prevStory = () => {
    setStoryIndex((i) => (i - 1 + TRANSFORMATIONS.length) % TRANSFORMATIONS.length);
    setSliderPos(52);
  };

  return (
    <>
      {/* SECTION 7: WEEKLY TIMETABLE */}
      <section id="timetable" className="py-20 sm:py-24 px-4 sm:px-6 bg-[#08080A]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-400">
                Daily Coached Blocks
              </p>
              <h2 className="font-display text-4xl sm:text-6xl text-white mt-2 tracking-wide">
                WEEKLY <span className="text-orange-500">TIMETABLE</span>
              </h2>
            </div>

            {/* Day Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1" role="tablist" aria-label="Gym schedule days">
              {DAYS.map((day) => (
                <button
                  key={day}
                  type="button"
                  role="tab"
                  aria-selected={activeDay === day}
                  onClick={() => setActiveDay(day)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    activeDay === day
                      ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-zinc-950'
                      : 'bg-zinc-900 border border-white/10 text-zinc-300 hover:text-white'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeDay}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="grid md:grid-cols-2 gap-5"
            >
              {TIMETABLE[activeDay].map((slot) => (
                <div
                  key={slot.id}
                  className="rounded-2xl border border-white/10 bg-white/[0.025] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5 hover:border-orange-500/40 transition-colors"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-semibold text-orange-400">{slot.period} Session</span>
                      <span className="text-zinc-600" aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 font-mono text-zinc-300 tabular-nums">
                        <Clock className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
                        {slot.time}
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-white">{slot.title}</h3>
                    <div className="flex items-center gap-3 text-xs text-zinc-400">
                      <span className="inline-flex items-center gap-1">
                        <User className="w-3.5 h-3.5 text-orange-400" aria-hidden="true" />
                        Coach {slot.coach}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="text-amber-300 font-medium">{slot.spots}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onBookTrial({
                        source: 'Weekly Timetable',
                        goal: slot.title,
                        notes: `Preferred slot: ${activeDay} ${slot.time} with Coach ${slot.coach}`,
                      })
                    }
                    className="px-4 py-2.5 rounded-xl border border-orange-500/40 bg-orange-500/10 text-orange-300 font-semibold text-xs hover:bg-orange-500 hover:text-zinc-950 transition-colors whitespace-nowrap shrink-0"
                  >
                    Reserve a slot
                  </button>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* SECTION 8: BEFORE / AFTER TRANSFORMATION SLIDER */}
      <section id="transformations" className="py-20 sm:py-24 px-4 sm:px-6 bg-[#0C0C10]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-400">
                Real KPHB Member Stories
              </p>
              <h2 className="font-display text-4xl sm:text-6xl text-white mt-2 tracking-wide">
                MEMBER <span className="text-orange-500">TRANSFORMATIONS</span>
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={prevStory}
                aria-label="Previous transformation story"
                className="w-11 h-11 rounded-xl border border-white/15 bg-white/5 text-white flex items-center justify-center hover:border-orange-500 hover:text-orange-400 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="font-mono text-sm text-zinc-300 tabular-nums px-2">
                0{storyIndex + 1} / 0{TRANSFORMATIONS.length}
              </span>
              <button
                type="button"
                onClick={nextStory}
                aria-label="Next transformation story"
                className="w-11 h-11 rounded-xl border border-white/15 bg-white/5 text-white flex items-center justify-center hover:border-orange-500 hover:text-orange-400 transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-center rounded-3xl border border-white/10 bg-[#121217] p-5 sm:p-8">
            {/* Drag-to-Compare Split Frame */}
            <div className="lg:col-span-7">
              <div
                ref={sliderRef}
                onPointerDown={(e) => updateSliderFromClientX(e.clientX)}
                onPointerMove={handlePointerMove}
                className="relative h-[320px] sm:h-[420px] rounded-2xl overflow-hidden select-none touch-none cursor-ew-resize border border-white/10"
              >
                {/* AFTER Layer (Full width underneath) */}
                <div className="absolute inset-0">
                  <ResilientImage
                    src={currentStory.afterImage}
                    alt={`${currentStory.name} after ${currentStory.duration} transformation`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/35" />
                  <div className="absolute top-4 right-4 text-right">
                    <span className="text-xs font-bold uppercase tracking-widest text-orange-400 block">
                      After · {currentStory.duration}
                    </span>
                    <span className="text-xs font-mono text-white">{currentStory.afterStat}</span>
                  </div>
                </div>

                {/* BEFORE Layer (Clipped by sliderPos) */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                >
                  <ResilientImage
                    src={currentStory.beforeImage}
                    alt={`${currentStory.name} day 1 baseline`}
                    className="w-full h-full object-cover grayscale contrast-125 brightness-75"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/40" />
                  <div className="absolute top-4 left-4">
                    <span className="text-xs font-bold uppercase tracking-widest text-zinc-300 block">
                      Day 1 Baseline
                    </span>
                    <span className="text-xs font-mono text-zinc-200">{currentStory.beforeStat}</span>
                  </div>
                </div>

                {/* Vertical Divider & Drag Handle */}
                <div
                  className="absolute top-0 bottom-0 w-[2px] bg-orange-400 shadow-[0_0_16px_rgba(249,115,22,0.9)] pointer-events-none"
                  style={{ left: `${sliderPos}%` }}
                >
                  <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-zinc-950 flex items-center justify-center shadow-lg border-2 border-white">
                    <MoveHorizontal className="w-5 h-5" aria-hidden="true" />
                  </div>
                </div>
              </div>

              {/* Accessible Range Input Mirror */}
              <div className="mt-4 flex items-center gap-3">
                <span className="text-xs text-zinc-400 shrink-0">Drag to compare</span>
                <input
                  type="range"
                  min={5}
                  max={95}
                  value={sliderPos}
                  aria-label="Compare before and after transformation"
                  onChange={(e) => setSliderPos(Number(e.target.value))}
                  className="w-full gym-slider"
                />
              </div>
            </div>

            {/* Member Story Panel */}
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-2 text-xs text-orange-400 font-semibold">
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{currentStory.duration} Program</span>
                <span className="text-zinc-600" aria-hidden="true">·</span>
                <span className="text-zinc-400">{currentStory.role}</span>
              </div>

              <h3 className="font-display text-3xl sm:text-5xl text-white tracking-wide">
                {currentStory.headline}
              </h3>

              <p className="text-zinc-300 leading-relaxed text-sm sm:text-base">
                “{currentStory.story}”
              </p>

              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/10">
                <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3.5">
                  <span className="block text-[11px] text-zinc-400">Starting Point</span>
                  <span className="text-sm font-mono font-semibold text-zinc-200 mt-0.5 block">
                    {currentStory.beforeStat}
                  </span>
                </div>
                <div className="rounded-xl bg-orange-500/10 border border-orange-500/30 p-3.5">
                  <span className="block text-[11px] text-orange-300">Outcome</span>
                  <span className="text-sm font-mono font-semibold text-white mt-0.5 block">
                    {currentStory.afterStat}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <div>
                  <p className="font-semibold text-white">{currentStory.name}</p>
                  <p className="text-xs text-zinc-400">Age {currentStory.age} · Verified Member</p>
                </div>
                <div className="flex items-center gap-1.5">
                  {TRANSFORMATIONS.map((t, idx) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => {
                        setStoryIndex(idx);
                        setSliderPos(52);
                      }}
                      aria-label={`View transformation by ${t.name}`}
                      className={`h-2 rounded-full transition-all ${
                        idx === storyIndex ? 'w-6 bg-orange-500' : 'w-2 bg-zinc-700 hover:bg-zinc-500'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
