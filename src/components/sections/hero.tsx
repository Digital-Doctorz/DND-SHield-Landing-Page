"use client";

import Image from "next/image";
import { CheckCircle2, Shield, Lock, Star, Download, Smartphone } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="top" className="relative pt-28 sm:pt-32 lg:pt-36 pb-20 lg:pb-28 overflow-hidden">
      {/* Background orbs */}
      <div className="orbit-blob top-[-10%] left-[-10%] w-[420px] h-[420px] sm:w-[600px] sm:h-[600px] bg-brand-500" />
      <div className="orbit-blob bottom-[-10%] right-[-10%] w-[420px] h-[420px] sm:w-[700px] sm:h-[700px] bg-teal-500" />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-12 xl:gap-20 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="space-y-7 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 border border-brand-100 text-brand-700 text-xs font-semibold tracking-wide glow-brand">
              <Star className="w-3.5 h-3.5 fill-current" />
              Now available on Android — Direct APK download
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-6xl font-extrabold tracking-tight leading-[1.08] text-slate-900">
              Your phone stays quiet.{" "}
              <span className="text-gradient">We speak up when it matters.</span>
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              India&apos;s privacy-first guardian against spam calls and telemarketing fraud.
              Activate TRAI DND via 1909 in one tap, report spam on Sanchar Saathi, and keep
              all analysis on your phone — working quietly alongside Truecaller &amp; Google Phone.
            </p>

            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-3.5 sm:gap-4 pt-1">
              <a
                href="/downloads/dnd-shield-india.apk"
                download="DND-Shield-India.apk"
                className="w-full sm:w-auto bg-brand-600 hover:bg-brand-700 text-white px-8 py-4 rounded-2xl font-bold text-base sm:text-lg shadow-xl shadow-brand-600/25 transition-all hover:shadow-brand-600/40 hover:-translate-y-0.5 flex items-center justify-center gap-2.5"
              >
                <Download className="w-5 h-5" /> Download APK
              </a>
              <a
                href="#screenshots"
                className="w-full sm:w-auto bg-white hover:bg-slate-50 text-slate-800 px-8 py-4 rounded-2xl font-bold text-base sm:text-lg border border-slate-200 transition-all hover:-translate-y-0.5 shadow-sm hover:shadow-md flex items-center justify-center gap-2.5"
              >
                <Smartphone className="w-5 h-5 text-brand-600" /> See the app
              </a>
            </div>

            <div className="pt-2 flex flex-wrap justify-center lg:justify-start gap-2.5 sm:gap-3">
              <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-600 px-3 py-2 rounded-full bg-white border border-slate-200/80 shadow-sm">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                100% on-device analysis
              </span>
              <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-600 px-3 py-2 rounded-full bg-white border border-slate-200/80 shadow-sm">
                <Shield className="w-4 h-4 text-brand-500 shrink-0" />
                Works with Truecaller &amp; Google Phone
              </span>
              <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-600 px-3 py-2 rounded-full bg-white border border-slate-200/80 shadow-sm">
                <Lock className="w-4 h-4 text-teal-500 shrink-0" />
                Nothing sent to a server
              </span>
            </div>
          </motion.div>

          {/* Right: Real app dashboard in an undistorted phone frame */}
          <div className="relative flex justify-center lg:justify-end lg:pr-8">
            <div className="absolute inset-x-8 top-10 bottom-10 bg-brand-500/15 blur-[100px] rounded-full -z-10" />
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
              className="relative"
            >
              <div className="rounded-[2.6rem] bg-slate-950 p-2.5 shadow-[0_32px_80px_-20px_rgba(15,23,42,0.45)] ring-1 ring-slate-900/20">
                <div className="rounded-[2.1rem] overflow-hidden bg-slate-900">
                  <Image
                    src="/images/screens/app-dashboard.webp"
                    alt="DND Shield India real app dashboard showing 'Welcome back, Rahul' and protected status"
                    width={904}
                    height={2316}
                    priority
                    sizes="(max-width: 1023px) 280px, 310px"
                    className="block w-[236px] sm:w-[276px] lg:w-[308px] h-auto"
                  />
                </div>
              </div>

              {/* Floating trust callouts — placed outside the screen so no pixels are covered */}
              <div className="hidden xl:flex items-center gap-2.5 absolute -left-24 top-24 px-4 py-3 rounded-2xl bg-white/95 backdrop-blur border border-slate-100 shadow-xl shadow-slate-900/10">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <Lock className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-slate-900 leading-tight">On-device only</p>
                  <p className="text-[11px] text-slate-500">Zero cloud uploads</p>
                </div>
              </div>

              <div className="hidden xl:flex items-center gap-2.5 absolute -right-12 bottom-28 px-4 py-3 rounded-2xl bg-white/95 backdrop-blur border border-slate-100 shadow-xl shadow-slate-900/10">
                <div className="w-9 h-9 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
                  <Shield className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-slate-900 leading-tight">TRAI DND · 1909</p>
                  <p className="text-[11px] text-slate-500">Built into setup</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
