import { ArrowRight, MessageCircle, Phone, CalendarCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { GYM_INFO, NAV_LINKS } from '../constants/gymData';
import { MagneticButton } from './MotionPrimitives';

export default function Overlays({ onBookTrial }) {
  const whatsappUrl = `https://wa.me/${GYM_INFO.whatsappNumber}?text=${encodeURIComponent(
    GYM_INFO.whatsappText
  )}`;

  return (
    <>
      {/* SECTION 15: FINAL CTA & FOOTER */}
      <section className="relative py-24 sm:py-32 px-4 sm:px-6 bg-[#08080A] overflow-hidden border-t border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[300px] rounded-full bg-orange-600/15 blur-[130px]"
        />
        <div className="max-w-5xl mx-auto text-center relative z-10 space-y-8">
          <h2 className="font-display text-6xl sm:text-8xl lg:text-[7rem] leading-[0.9] tracking-wide text-balance">
            <span className="text-white block">STOP PLANNING.</span>
            <span className="text-outline-amber block mt-1">START LIFTING.</span>
          </h2>
          <p className="text-zinc-300 max-w-xl mx-auto text-base sm:text-lg">
            Walk into Plaza Sapthagiri at KPHB Bus Stop today and experience your first coached session on us.
          </p>
          <div>
            <MagneticButton
              onClick={() => onBookTrial({ source: 'Final CTA', goal: 'Free Trial Session' })}
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-zinc-950 font-bold text-base shadow-[0_0_36px_rgba(249,115,22,0.5)]"
            >
              Claim Your Free Trial
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </MagneticButton>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#060608] px-4 sm:px-6 pt-12 pb-24 md:pb-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <p className="font-display text-3xl tracking-wider text-white">
              POWER <span className="text-orange-500">HOUSE</span> GYM
            </p>
            <p className="text-xs text-zinc-400 mt-1 max-w-md">{GYM_INFO.address}</p>
            <p className="text-xs text-zinc-500 mt-1">{GYM_INFO.hoursDetail} · {GYM_INFO.phoneDisplay}</p>
          </div>

          <nav className="flex flex-wrap items-center gap-6 text-sm text-zinc-400" aria-label="Footer">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-orange-400 transition-colors">
                {l.label}
              </a>
            ))}
          </nav>

          <p className="text-xs text-zinc-500">
            © {new Date().getFullYear()} {GYM_INFO.name}. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Floating WhatsApp Button (Desktop & Tablet) */}
      <div className="hidden md:flex fixed bottom-6 right-6 z-40 items-center justify-center">
        <motion.span
          aria-hidden="true"
          animate={{ scale: [1, 1.38, 1], opacity: [0.55, 0, 0.55] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0 rounded-full bg-emerald-500/40"
        />
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Power House Gym on WhatsApp"
          className="relative w-14 h-14 rounded-full bg-emerald-500 text-zinc-950 flex items-center justify-center shadow-[0_8px_28px_rgba(16,185,129,0.45)] hover:scale-105 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
        >
          <MessageCircle className="w-6 h-6" />
        </a>
      </div>

      {/* Mobile Sticky Bottom Action Bar (Call, WhatsApp, Free Trial) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 border-t border-white/15 bg-[#0A0A0E]/95 backdrop-blur-xl px-3 py-2">
        <div className="grid grid-cols-3 gap-2">
          <a
            href={GYM_INFO.phoneHref}
            className="flex items-center justify-center gap-1.5 h-10 rounded-lg border border-white/15 bg-white/5 text-xs font-semibold text-white"
          >
            <Phone className="w-3.5 h-3.5 text-orange-400" aria-hidden="true" />
            Call
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 h-10 rounded-lg border border-emerald-500/40 bg-emerald-500/15 text-xs font-semibold text-emerald-300"
          >
            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
            WhatsApp
          </a>
          <button
            type="button"
            onClick={() => onBookTrial({ source: 'Mobile Bottom Bar', goal: 'Free Trial Session' })}
            className="flex items-center justify-center gap-1.5 h-10 rounded-lg bg-gradient-to-r from-orange-500 to-amber-500 text-xs font-bold text-zinc-950"
          >
            <CalendarCheck className="w-3.5 h-3.5" aria-hidden="true" />
            Free Trial
          </button>
        </div>
      </div>
    </>
  );
}
