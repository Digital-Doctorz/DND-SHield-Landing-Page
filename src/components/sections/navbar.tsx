"use client";

import { ShieldCheck, Menu, X, Download } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const links = [
    { href: "#features", label: "Features" },
    { href: "#screenshots", label: "Screenshots" },
    { href: "#why-india", label: "Why India" },
    { href: "#benefits", label: "Citizens" },
    { href: "#government", label: "Government" },
    { href: "#how-it-works", label: "How It Works" },
  ];

  return (
    <>
      <nav
        aria-label="Main navigation"
        className={`fixed top-0 inset-x-0 w-full z-50 transition-all duration-300 ${
          scrolled || open
            ? "bg-white/90 backdrop-blur-lg border-b border-slate-200/80 shadow-sm"
            : "bg-white/60 backdrop-blur-sm border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-[4.5rem] flex items-center justify-between">
          <Link
            href="#top"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2.5 group shrink-0"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-600 to-teal-600 flex items-center justify-center shadow-lg shadow-brand-600/20 group-hover:shadow-brand-600/35 transition-all">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <span className="font-extrabold text-lg sm:text-xl tracking-tight text-slate-900">
              DND<span className="text-brand-600">Shield</span>
              <span className="block sm:inline text-[9px] sm:text-[10px] font-semibold text-slate-500 uppercase tracking-widest sm:ml-1.5 leading-none">
                INDIA
              </span>
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-5 xl:gap-7 text-sm font-medium text-slate-600">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="hover:text-brand-600 transition-colors whitespace-nowrap"
              >
                {l.label}
              </a>
            ))}
            <a
              href="/downloads/dnd-shield-india.apk"
              download="DND-Shield-India.apk"
              className="inline-flex items-center gap-2 bg-brand-600 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-brand-700 transition-all shadow-lg shadow-brand-600/20 hover:shadow-brand-600/35 hover:-translate-y-0.5 whitespace-nowrap"
            >
              <Download className="w-4 h-4" /> Download APK
            </a>
          </div>

          <button
            type="button"
            className="lg:hidden w-11 h-11 rounded-xl flex items-center justify-center text-slate-700 hover:bg-slate-100 transition-colors"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-16 sm:top-[4.5rem] z-40 lg:hidden bg-slate-950/97 backdrop-blur-md overflow-y-auto"
          >
            <div className="flex flex-col items-center gap-2 px-6 pt-8 pb-12">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="w-full max-w-sm text-center py-3.5 text-base font-medium text-slate-200 hover:text-white hover:bg-white/5 rounded-xl transition-colors"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="/downloads/dnd-shield-india.apk"
                download="DND-Shield-India.apk"
                onClick={() => setOpen(false)}
                className="mt-4 w-full max-w-sm inline-flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-500 text-white px-8 py-4 rounded-2xl font-bold text-base shadow-xl transition-colors"
              >
                <Download className="w-5 h-5" /> Download APK
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
