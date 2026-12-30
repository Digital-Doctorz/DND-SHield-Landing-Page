"use client";

import Image from "next/image";
import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Smartphone,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Check,
  Globe2,
  Lock,
  ShieldCheck,
} from "lucide-react";

const screenshots = [
  {
    src: "/images/screens/onboarding.webp",
    title: "Onboarding",
    tag: "Welcome & Setup",
    icon: Globe2,
    accent: "bg-brand-50 text-brand-700 border-brand-100",
    alt: "Real DND Shield India onboarding screen showing language selector, name and mobile number fields, Activate DND option and Verify number button",
    description:
      "Pick your language and enter your name and mobile number in one calm welcome screen — with TRAI DND activation built right in.",
    highlights: [
      "9 supported Indian languages to choose from",
      "Personalised greeting as you type your name",
      "Optional 'Activate DND' toggle right on setup",
    ],
  },
  {
    src: "/images/screens/privacy-center.webp",
    title: "Privacy Center",
    tag: "Detection & Privacy",
    icon: Lock,
    accent: "bg-emerald-50 text-emerald-700 border-emerald-100",
    alt: "Real DND Shield India Detection & Privacy screen stating Privacy: Local only - calls and messages are analysed on your phone. Nothing is sent to a server.",
    description:
      "The app's Detection & Privacy panel shows exactly how protection runs — in plain language, with nothing hidden.",
    highlights: [
      "Local only — calls and messages analysed on your phone",
      "Explicitly confirms nothing is sent to a server",
      "Works alongside Truecaller, Google Phone & Samsung Phone",
    ],
  },
  {
    src: "/images/screens/dnd-activation.webp",
    title: "DND Screen",
    tag: "TRAI DND · 1909",
    icon: ShieldCheck,
    accent: "bg-teal-50 text-teal-700 border-teal-100",
    alt: "Real DND Shield India DND screen with 'Activate DND on this number' enabled to register the number with TRAI DND to stop spam calls",
    description:
      "Switch on 'Activate DND on this number' during setup to register with TRAI DND (1909) and stop promotional calls at the source.",
    highlights: [
      "Registers your number with TRAI DND (1909)",
      "Opens SMS to 1909 with 'BLOCK PROMO' pre-filled",
      "You review and tap Send — never auto-sent",
    ],
  },
] as const;

export default function Screenshots() {
  const [active, setActive] = useState<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setActive(null), []);
  const next = useCallback(
    () => setActive((a) => (a === null ? null : (a + 1) % screenshots.length)),
    []
  );
  const prev = useCallback(
    () =>
      setActive((a) =>
        a === null ? null : (a - 1 + screenshots.length) % screenshots.length
      ),
    []
  );

  const isOpen = active !== null;

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, close, next, prev]);

  return (
    <section
      id="screenshots"
      className="py-20 sm:py-24 lg:py-28 bg-white border-y border-slate-100 relative overflow-hidden"
    >
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[720px] h-[480px] bg-brand-50/70 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 relative z-10">
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 text-brand-700 text-xs font-semibold mb-5 border border-brand-100">
            <Smartphone className="w-3.5 h-3.5" /> Real screens · Captured from the app
          </div>
          <h2 className="section-title">See the app in action</h2>
          <p className="section-subtitle">
            Three screens that matter most: quick onboarding, verifiable on-device privacy,
            and TRAI DND activation. Tap any screen to inspect it full size.
          </p>
        </div>

        {/* Equal-width cards: 1 col mobile, 2+1 centered on tablet, 3 in a row on desktop */}
        <div className="flex flex-wrap items-stretch justify-center gap-8 lg:gap-10">
          {screenshots.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.article
                key={s.src}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="w-full max-w-[340px] sm:w-[calc(50%_-_1.25rem)] sm:max-w-[320px] lg:w-[calc(33.333%_-_1.75rem)] lg:max-w-[380px] flex"
              >
                <div className="w-full flex flex-col rounded-[2rem] bg-white border border-slate-200/80 shadow-sm hover:shadow-2xl hover:shadow-brand-600/10 hover:border-brand-200 transition-all duration-300 overflow-hidden">
                  {/* Card top bar */}
                  <div className="flex items-center justify-between gap-2 px-5 pt-5 pb-4">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border ${s.accent}`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {s.tag}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      aria-label={`Open ${s.title} screenshot full size`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-brand-600 px-2.5 py-1.5 rounded-lg hover:bg-brand-50 transition-colors cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Expand</span>
                    </button>
                  </div>

                  {/* Phone screen — exact native ratio 904x2316, zero cropping */}
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={`View ${s.title} full screen`}
                    className="mx-5 rounded-[2rem] bg-gradient-to-b from-slate-100 to-slate-200/80 p-3 flex justify-center cursor-zoom-in group focus-visible:outline-brand-600"
                  >
                    <div className="relative w-full max-w-[268px] rounded-[1.85rem] bg-slate-950 p-1.5 shadow-xl shadow-slate-900/15 ring-1 ring-slate-900/10 transition-transform duration-300 group-hover:-translate-y-1 group-hover:shadow-2xl">
                      <div className="aspect-[904/2316] w-full overflow-hidden rounded-[1.5rem] bg-slate-900 relative">
                        <Image
                          src={s.src}
                          alt={s.alt}
                          width={904}
                          height={2316}
                          sizes="(max-width: 640px) 268px, (max-width: 1024px) 268px, 280px"
                          className="block h-full w-full object-contain"
                        />
                      </div>
                    </div>
                  </button>

                  {/* Details */}
                  <div className="p-6 flex flex-col flex-1 text-left">
                    <div className="flex items-center justify-between gap-3 mb-2.5">
                      <h3 className="text-xl font-bold text-slate-900">{s.title}</h3>
                      <span className="text-xs font-semibold text-slate-400">
                        0{i + 1} / 03
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed mb-5">
                      {s.description}
                    </p>

                    <ul className="space-y-2.5 mb-6">
                      {s.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5 text-xs text-slate-700 leading-snug">
                          <span className="mt-0.5 w-4 h-4 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3 stroke-[2.5]" />
                          </span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      className="mt-auto w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-50 hover:bg-brand-50 text-slate-700 hover:text-brand-700 text-sm font-semibold border border-slate-200/80 hover:border-brand-200 transition-colors cursor-pointer"
                    >
                      <Maximize2 className="w-4 h-4" /> View full size
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Lightbox — controls sit outside the image so no UI covers the screenshot */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${screenshots[active].title} full-size screenshot`}
            onClick={close}
            className="fixed inset-0 z-[100] bg-slate-950/95 backdrop-blur-md flex flex-col p-4 sm:p-6"
          >
            {/* Top bar */}
            <div
              className="flex items-center justify-between gap-4 max-w-4xl w-full mx-auto shrink-0"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-white font-semibold text-sm sm:text-base truncate">
                  {screenshots[active].title}
                </span>
                <span className="text-xs font-medium text-slate-300 bg-white/10 px-2.5 py-1 rounded-full shrink-0">
                  {active + 1} / {screenshots.length}
                </span>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={close}
                aria-label="Close preview"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Image area */}
            <div
              className="flex-1 min-h-0 flex items-center justify-center py-4"
              onClick={close}
            >
              <motion.div
                key={active}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.2 }}
                onClick={(e) => e.stopPropagation()}
                className="h-full flex items-center justify-center"
              >
                <Image
                  src={screenshots[active].src}
                  alt={screenshots[active].alt}
                  width={904}
                  height={2316}
                  sizes="(max-width: 640px) 56vw, 280px"
                  className="max-h-[64dvh] sm:max-h-[70dvh] max-w-[88vw] sm:max-w-[70vw] w-auto h-auto object-contain rounded-2xl shadow-2xl ring-1 ring-white/10"
                />
              </motion.div>
            </div>

            {/* Bottom controls */}
            <div
              className="max-w-lg w-full mx-auto shrink-0 flex flex-col items-center gap-3"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="text-xs sm:text-sm text-slate-300 text-center leading-relaxed px-2">
                {screenshots[active].description}
              </p>
              <div className="flex items-center justify-center gap-4 w-full">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous screenshot"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" /> Prev
                </button>
                <div className="flex items-center gap-2">
                  {screenshots.map((item, idx) => (
                    <button
                      key={item.src}
                      type="button"
                      onClick={() => setActive(idx)}
                      aria-label={`Show ${item.title}`}
                      aria-current={idx === active ? "true" : undefined}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === active ? "w-6 bg-brand-400" : "w-2 bg-white/30 hover:bg-white/50"
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next screenshot"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  Next <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
