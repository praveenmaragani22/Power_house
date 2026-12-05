import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Star, Clock, MapPin, Flame, Dumbbell, ShieldCheck } from 'lucide-react';
import { GYM_INFO, IMAGES, STATS } from '../constants/gymData';
import { AnimatedCounter, MagneticButton, ResilientImage } from './MotionPrimitives';

const HEADLINE_LINE_1 = ['BUILD', 'POWER.'];
const HEADLINE_LINE_2 = ['BUILD', 'DISCIPLINE.'];

export default function HeroSection({ onBookTrial }) {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.14]);

  return (
    <section id="top" ref={heroRef} className="relative overflow-hidden bg-[#08080A]">
      {/* Parallax Gym Floor Backdrop */}
      <div className="relative min-h-[88vh] flex items-center">
        <motion.div
          style={{ y: bgY, scale: bgScale }}
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
        >
          <ResilientImage
            src={IMAGES.heroFloor}
            alt="Power House Gym KPHB strength floor with calibrated squat racks and warm orange lighting"
            className="w-full h-full object-cover object-center opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08080A] via-[#08080A]/65 to-[#08080A]/45" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#08080A]/95 via-[#08080A]/60 to-transparent" />
        </motion.div>

        {/* Animated Gradient Blobs */}
        <motion.div
          aria-hidden="true"
          animate={{ x: [0, 30, 0], y: [0, -24, 0], opacity: [0.22, 0.36, 0.22] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-orange-600/25 blur-[110px]"
        />
        <motion.div
          aria-hidden="true"
          animate={{ x: [0, -28, 0], y: [0, 20, 0], opacity: [0.16, 0.28, 0.16] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute bottom-10 right-0 w-[460px] h-[460px] rounded-full bg-amber-500/20 blur-[120px]"
        />

        {/* Hero Foreground Container */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 py-16 lg:py-24 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-7">
            {/* Unboxed Metadata Trust Strip */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-zinc-200">
              <span className="inline-flex items-center gap-1.5 font-semibold text-amber-400">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                {GYM_INFO.rating} · {GYM_INFO.reviewCount} Google Reviews
              </span>
              <span className="text-zinc-600" aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5 text-zinc-300">
                <Clock className="w-4 h-4 text-orange-400" aria-hidden="true" />
                {GYM_INFO.hoursLabel}
              </span>
              <span className="text-zinc-600 hidden sm:inline" aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5 text-zinc-300">
                <MapPin className="w-4 h-4 text-orange-400" aria-hidden="true" />
                {GYM_INFO.area}
              </span>
            </div>

            {/* Word-Reveal Giant Display Headline */}
            <h1 className="font-display text-6xl sm:text-7xl lg:text-[5.5rem] leading-[0.94] tracking-wide text-balance">
              <span className="block">
                {HEADLINE_LINE_1.map((word, idx) => (
                  <motion.span
                    key={word}
                    initial={{ opacity: 0, y: 26 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.1 + idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
                    className="inline-block mr-4 text-white"
                  >
                    {word}
                  </motion.span>
                ))}
              </span>
              <span className="block mt-1">
                {HEADLINE_LINE_2.map((word, idx) => (
                  <motion.span
                    key={word}
                    initial={{ opacity: 0, y: 26 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.34 + idx * 0.14, ease: [0.16, 1, 0.3, 1] }}
                    className={`inline-block mr-4 ${
                      idx === 1
                        ? 'text-outline-amber drop-shadow-[0_0_24px_rgba(249,115,22,0.28)]'
                        : 'bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent'
                    }`}
                  >
                    {word}
                  </motion.span>
                ))}
              </span>
            </h1>

            <p className="max-w-xl text-base sm:text-lg text-zinc-300 leading-relaxed">
              Kukatpally’s iron-first training floor at Plaza Sapthagiri, KPHB Bus Stop. Calibrated Olympic racks,
              active coach form correction, and custom Indian nutrition under one roof.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <MagneticButton
                onClick={() => onBookTrial({ source: 'Hero Primary CTA', goal: 'Free Trial Session' })}
                className="px-7 py-4 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-zinc-950 font-bold text-base shadow-[0_0_32px_rgba(249,115,22,0.45)] hover:shadow-[0_0_44px_rgba(249,115,22,0.65)]"
              >
                Claim Free Trial
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </MagneticButton>

              <a
                href="#quiz"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl border border-white/15 bg-white/[0.04] backdrop-blur-md text-white font-semibold text-base hover:bg-white/[0.09] hover:border-orange-500/40 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
              >
                Take the Goal Quiz
              </a>
            </div>
          </div>

          {/* Floating Glass Stat Chips (Right Column on Desktop) */}
          <div className="lg:col-span-5 relative min-h-[240px] lg:min-h-[360px] flex flex-col justify-center gap-4">
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="self-start lg:ml-6 max-w-xs rounded-2xl border border-white/15 bg-zinc-950/65 backdrop-blur-xl p-4 shadow-2xl"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-500/15 border border-orange-500/30 flex items-center justify-center text-orange-400 shrink-0">
                  <Dumbbell className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-zinc-400">Training Space</p>
                  <p className="text-base font-semibold text-white tabular-nums">12,400 Sq. Ft Floor</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 9, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
              className="self-end max-w-xs rounded-2xl border border-orange-500/30 bg-zinc-950/70 backdrop-blur-xl p-4 shadow-[0_0_30px_rgba(249,115,22,0.16)]"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                  <Flame className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-zinc-400">Floor Coaching</p>
                  <p className="text-base font-semibold text-white">Active Form & Spot Support</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.9, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
              className="self-start lg:ml-14 max-w-xs rounded-2xl border border-white/15 bg-zinc-950/65 backdrop-blur-xl p-4 shadow-2xl"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-500/15 border border-orange-500/30 flex items-center justify-center text-orange-400 shrink-0">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-zinc-400">Beginner Promise</p>
                  <p className="text-base font-semibold text-white">3-Day Guided Onboarding</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Section 2: Animated Stats Counters Band */}
      <div className="relative z-10 border-t border-white/10 bg-[#0B0B0E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {STATS.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6 hover:border-orange-500/35 transition-colors"
            >
              <div className="font-display text-4xl sm:text-5xl text-white tracking-wide">
                <span className="bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">
                  <AnimatedCounter value={item.value} decimals={item.decimals} suffix={item.suffix} />
                </span>
              </div>
              <p className="text-sm sm:text-base font-semibold text-zinc-100 mt-1">{item.label}</p>
              <p className="text-xs text-zinc-400 mt-0.5">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
