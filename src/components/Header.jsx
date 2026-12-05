import { useEffect, useState } from 'react';
import { Menu, X, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GYM_INFO, NAV_LINKS } from '../constants/gymData';
import { MagneticButton } from './MotionPrimitives';

export default function Header({ onBookTrial }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(2 * 86400 + 14 * 3600 + 38 * 60 + 24);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 2 * 86400 + 14 * 3600));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const days = Math.floor(secondsLeft / 86400);
  const hours = Math.floor((secondsLeft % 86400) / 3600);
  const mins = Math.floor((secondsLeft % 3600) / 60);
  const secs = secondsLeft % 60;
  const pad = (n) => String(n).padStart(2, '0');

  return (
    <>
      {/* Limited Slots Promo Banner (non-sticky so mobile sticky viewport stays compact) */}
      <div className="bg-gradient-to-r from-orange-600/20 via-amber-500/15 to-orange-600/20 border-b border-orange-500/25 px-4 py-2 text-xs text-zinc-200">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-center">
          <span className="inline-flex items-center gap-1.5 font-medium text-orange-300">
            <Clock className="w-3.5 h-3.5 text-orange-400" aria-hidden="true" />
            {GYM_INFO.promoLabel}
          </span>
          <span className="text-zinc-500" aria-hidden="true">·</span>
          <span>
            Only <strong className="text-white tabular-nums">{GYM_INFO.slotsRemaining}</strong> Free Trial Passes Left
          </span>
          <span className="text-zinc-500 hidden sm:inline" aria-hidden="true">·</span>
          <span className="font-mono tabular-nums text-amber-300">
            Closes in {pad(days)}d : {pad(hours)}h : {pad(mins)}m : {pad(secs)}s
          </span>
        </div>
      </div>

      {/* 3-Zone Sticky Top Navigation */}
      <header
        className={`sticky top-0 z-50 transition-colors duration-200 ${
          scrolled
            ? 'bg-[#08080A]/85 backdrop-blur-xl border-b border-white/10'
            : 'bg-[#08080A]/60 backdrop-blur-md border-b border-white/5'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-8 px-4 sm:px-6 h-16">
          {/* Zone 1: Single-line Wordmark */}
          <a
            href="#top"
            className="font-display text-2xl sm:text-3xl tracking-wider text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 rounded"
          >
            POWER <span className="text-orange-500">HOUSE</span>
          </a>

          {/* Zone 2: 5 concise single-line links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-300" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-orange-400 transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-orange-500/70"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 Primary CTA + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <MagneticButton
              onClick={() => onBookTrial({ source: 'Header CTA', goal: 'Free Trial Session' })}
              className="hidden sm:inline-flex px-5 py-2.5 rounded-lg bg-gradient-to-r from-orange-500 to-amber-500 text-zinc-950 font-semibold text-sm hover:shadow-[0_0_24px_rgba(249,115,22,0.5)]"
            >
              Claim Free Trial
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/10 bg-white/5 text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="md:hidden border-t border-white/10 bg-[#0B0B0F]/95 backdrop-blur-xl px-4 py-4 space-y-2"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-3 rounded-lg text-base font-medium text-zinc-200 hover:bg-white/5 hover:text-orange-400"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onBookTrial({ source: 'Mobile Nav', goal: 'Free Trial Session' });
                }}
                className="w-full mt-2 py-3 px-4 rounded-lg bg-gradient-to-r from-orange-500 to-amber-500 text-zinc-950 font-semibold text-sm"
              >
                Claim Free Trial
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
