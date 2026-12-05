import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CheckCircle2,
  ChevronDown,
  Clock,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
} from 'lucide-react';
import { FAQS, GYM_INFO } from '../constants/gymData';
import { MagneticButton } from './MotionPrimitives';

const CONFETTI_PIECES = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  x: (i % 2 === 0 ? 1 : -1) * (24 + ((i * 19) % 140)),
  y: -(50 + ((i * 23) % 120)),
  rotate: (i * 47) % 360,
  color: i % 3 === 0 ? '#F97316' : i % 3 === 1 ? '#F59E0B' : '#FAFAFA',
}));

export default function FaqAndContact({ prefillInquiry }) {
  const [openFaq, setOpenFaq] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    goal: 'Free Trial Session',
    slot: 'Morning (6:00 AM – 10:00 AM)',
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!prefillInquiry) return;
    setSubmitted(false);
    setFormData((prev) => ({
      ...prev,
      goal: prefillInquiry.goal || prev.goal,
      notes: prefillInquiry.notes || prev.notes,
    }));
  }, [prefillInquiry]);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const digits = formData.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      nextErrors.phone = 'Enter a valid 10-digit mobile number.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const whatsappHref = `https://wa.me/${GYM_INFO.whatsappNumber}?text=${encodeURIComponent(
    `${GYM_INFO.whatsappText} Name: ${formData.name || 'Visitor'}, Goal: ${formData.goal}`
  )}`;

  return (
    <>
      {/* SECTION 13: FAQ ACCORDION */}
      <section id="faq" className="py-20 sm:py-24 px-4 sm:px-6 bg-[#08080A]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-400">
              Everything You Need to Know
            </p>
            <h2 className="font-display text-4xl sm:text-6xl text-white mt-2 tracking-wide">
              FREQUENTLY ASKED <span className="text-orange-500">QUESTIONS</span>
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className={`rounded-2xl border transition-colors ${
                    isOpen ? 'border-orange-500/45 bg-white/[0.04]' : 'border-white/10 bg-white/[0.02]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 rounded-2xl"
                  >
                    <span className="font-semibold text-base sm:text-lg text-white">{item.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-orange-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 text-sm sm:text-base text-zinc-300 leading-relaxed">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 14: LOCATION & CONTACT */}
      <section id="contact" className="py-20 sm:py-24 px-4 sm:px-6 bg-[#0C0C10]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-400">
                Visit Power House KPHB
              </p>
              <h2 className="font-display text-4xl sm:text-6xl text-white mt-2 tracking-wide">
                LOCATION & <span className="text-orange-500">FREE TRIAL</span>
              </h2>
            </div>
            <p className="text-sm sm:text-base text-zinc-400 max-w-md">
              Walk in for a floor tour or lock in your 1-on-1 trial session in 30 seconds.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-stretch">
            {/* Left: Map Placeholder Card + Address & Actions */}
            <div className="lg:col-span-5 rounded-3xl border border-white/10 bg-[#121217] p-6 sm:p-8 flex flex-col justify-between gap-6">
              {/* Stylized Architectural KPHB Map Card */}
              <div className="relative h-56 rounded-2xl overflow-hidden border border-white/10 bg-[#0B0B0F] p-5 flex flex-col justify-between">
                <svg
                  className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
                  viewBox="0 0 400 220"
                  aria-hidden="true"
                >
                  <path d="M0 130 L400 95" stroke="#52525B" strokeWidth="6" fill="none" />
                  <path d="M120 0 L175 220" stroke="#52525B" strokeWidth="4" fill="none" />
                  <path d="M290 0 L260 220" stroke="#3F3F46" strokeWidth="3" fill="none" />
                  <circle cx="152" cy="117" r="46" stroke="#F97316" strokeWidth="1.5" strokeDasharray="4 4" fill="none" />
                </svg>

                <div className="relative z-10 flex items-center justify-between">
                  <span className="text-xs font-mono text-amber-300 bg-black/70 border border-white/10 px-2.5 py-1 rounded-md">
                    NH-65 · KPHB Bus Stop
                  </span>
                  <span className="text-xs text-zinc-400">2 min from KPHB Metro</span>
                </div>

                <div className="relative z-10 flex items-center gap-3 self-center my-auto">
                  <div className="w-11 h-11 rounded-full bg-orange-500 text-zinc-950 flex items-center justify-center shadow-[0_0_25px_rgba(249,115,22,0.75)]">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="bg-zinc-950/90 border border-orange-500/40 rounded-xl px-3.5 py-2">
                    <p className="text-xs font-bold text-white">POWER HOUSE GYM</p>
                    <p className="text-[11px] text-orange-400">2nd Floor · Plaza Sapthagiri</p>
                  </div>
                </div>

                <div className="relative z-10 flex justify-between text-[11px] text-zinc-400">
                  <span>Sri Sai Sapthagiri Residency</span>
                  <span className="font-mono">PIN 500072</span>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-orange-400">
                    Address
                  </h3>
                  <p className="text-zinc-200 mt-1 leading-relaxed">{GYM_INFO.address}</p>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 pt-2 border-t border-white/10">
                  <div>
                    <span className="text-xs text-zinc-400 block">Phone</span>
                    <a
                      href={GYM_INFO.phoneHref}
                      className="text-base font-mono font-bold text-white hover:text-orange-400 transition-colors"
                    >
                      {GYM_INFO.phoneDisplay}
                    </a>
                  </div>
                  <div>
                    <span className="text-xs text-zinc-400 block">Hours</span>
                    <span className="inline-flex items-center gap-1.5 text-sm text-zinc-200">
                      <Clock className="w-3.5 h-3.5 text-orange-400" aria-hidden="true" />
                      {GYM_INFO.hoursDetail}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-3 gap-2.5">
                <a
                  href={GYM_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl border border-white/15 bg-white/5 text-xs sm:text-sm font-semibold text-white hover:border-orange-500/60 transition-colors whitespace-nowrap"
                >
                  <Navigation className="w-4 h-4 text-orange-400" aria-hidden="true" />
                  Directions
                </a>
                <a
                  href={GYM_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl border border-white/15 bg-white/5 text-xs sm:text-sm font-semibold text-white hover:border-orange-500/60 transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-orange-400" aria-hidden="true" />
                  Call
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-xs sm:text-sm font-semibold text-emerald-300 hover:bg-emerald-500/25 transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
            </div>

            {/* Right: Validated Trial Form with Confetti Success State */}
            <div className="lg:col-span-7 rounded-3xl border border-white/10 bg-[#121217] p-6 sm:p-10 relative overflow-hidden">
              {submitted ? (
                <div className="h-full min-h-[360px] flex flex-col items-center justify-center text-center relative">
                  {/* Animated Confetti Particles */}
                  <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden" aria-hidden="true">
                    {CONFETTI_PIECES.map((p) => (
                      <motion.span
                        key={p.id}
                        initial={{ x: 0, y: 0, opacity: 1, scale: 0.6 }}
                        animate={{
                          x: p.x,
                          y: p.y,
                          rotate: p.rotate,
                          opacity: [1, 1, 0],
                          scale: [0.8, 1.15, 0.7],
                        }}
                        transition={{ duration: 1.25, ease: 'easeOut' }}
                        style={{ backgroundColor: p.color }}
                        className="absolute w-2.5 h-2.5 rounded-sm"
                      />
                    ))}
                  </div>

                  <motion.div
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                    className="relative z-10 max-w-md space-y-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-orange-500/20 border border-orange-500/50 text-orange-400 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-4xl sm:text-5xl text-white tracking-wide">
                      TRIAL SLOT RESERVED!
                    </h3>
                    <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                      Thanks, <strong className="text-white">{formData.name}</strong>! Our KPHB front desk will confirm
                      your <strong className="text-orange-400">{formData.goal}</strong> slot ({formData.slot}) on{' '}
                      <span className="font-mono text-white">{formData.phone}</span> shortly.
                    </p>
                    <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-zinc-950 font-bold text-sm"
                      >
                        Message Us on WhatsApp Now
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="px-5 py-3 rounded-xl border border-white/15 text-sm text-zinc-300 hover:bg-white/5"
                      >
                        Book Another Slot
                      </button>
                    </div>
                  </motion.div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-display text-3xl text-white tracking-wide">
                      CLAIM YOUR FREE TRIAL SESSION
                    </h3>
                    <p className="text-sm text-zinc-400 mt-1">
                      Includes movement assessment, full floor access, and personalized goal roadmap.
                    </p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="trial-name" className="block text-xs font-medium text-zinc-300 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="trial-name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData((f) => ({ ...f, name: e.target.value }));
                          if (errors.name) setErrors((er) => ({ ...er, name: undefined }));
                        }}
                        placeholder="e.g., Arjun Reddy"
                        className="w-full rounded-xl border border-white/15 bg-zinc-950/80 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-orange-500"
                      />
                      {errors.name && <p className="text-xs text-rose-400 mt-1.5">{errors.name}</p>}
                    </div>

                    <div>
                      <label htmlFor="trial-phone" className="block text-xs font-medium text-zinc-300 mb-1.5">
                        Mobile / WhatsApp Number *
                      </label>
                      <input
                        id="trial-phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => {
                          setFormData((f) => ({ ...f, phone: e.target.value }));
                          if (errors.phone) setErrors((er) => ({ ...er, phone: undefined }));
                        }}
                        placeholder="e.g., 99484 73355"
                        className="w-full rounded-xl border border-white/15 bg-zinc-950/80 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-orange-500"
                      />
                      {errors.phone && <p className="text-xs text-rose-400 mt-1.5">{errors.phone}</p>}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="trial-goal" className="block text-xs font-medium text-zinc-300 mb-1.5">
                        Selected Goal / Plan
                      </label>
                      <input
                        id="trial-goal"
                        type="text"
                        value={formData.goal}
                        onChange={(e) => setFormData((f) => ({ ...f, goal: e.target.value }))}
                        className="w-full rounded-xl border border-white/15 bg-zinc-950/80 px-4 py-3 text-sm text-orange-300 font-medium focus:outline-none focus:border-orange-500"
                      />
                    </div>

                    <div>
                      <label htmlFor="trial-slot" className="block text-xs font-medium text-zinc-300 mb-1.5">
                        Preferred Visit Timing
                      </label>
                      <select
                        id="trial-slot"
                        value={formData.slot}
                        onChange={(e) => setFormData((f) => ({ ...f, slot: e.target.value }))}
                        className="w-full rounded-xl border border-white/15 bg-zinc-950/80 px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-500"
                      >
                        <option>Morning (6:00 AM – 10:00 AM)</option>
                        <option>Midday (10:30 AM – 4:00 PM)</option>
                        <option>Evening (4:30 PM – 9:00 PM)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="trial-notes" className="block text-xs font-medium text-zinc-300 mb-1.5">
                      Notes or Coach Preference (Optional)
                    </label>
                    <textarea
                      id="trial-notes"
                      rows={3}
                      value={formData.notes}
                      onChange={(e) => setFormData((f) => ({ ...f, notes: e.target.value }))}
                      placeholder="First-time lifter, knee/back history, or preferred coach like Vasu..."
                      className="w-full rounded-xl border border-white/15 bg-zinc-950/80 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-orange-500 resize-none"
                    />
                  </div>

                  <MagneticButton
                    type="submit"
                    className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-zinc-950 font-bold text-base shadow-[0_0_28px_rgba(249,115,22,0.45)]"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    Confirm My Free Trial
                  </MagneticButton>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
