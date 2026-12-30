"use client";

import { ShieldCheck, PhoneCall, Hand, Smartphone, Rocket, Download } from "lucide-react";
import { motion } from "framer-motion";

const steps = [
  {
    num: "01",
    title: "Install & choose your language",
    desc: "Download the APK, pick from 9 supported Indian languages, and enter your name and mobile number on the welcome screen.",
    icon: Smartphone,
    color: "text-brand-600",
    bg: "bg-brand-50",
  },
  {
    num: "02",
    title: "Finish the short setup",
    desc: "Walk through Privacy by design and reporting in a couple of taps, then tap Get Started to land on your protection dashboard.",
    icon: ShieldCheck,
    color: "text-teal-600",
    bg: "bg-teal-50",
  },
  {
    num: "03",
    title: "Activate TRAI DND (1909)",
    desc: "Keep 'Activate DND' ticked — the app opens SMS to 1909 with 'BLOCK PROMO' pre-filled. Review and tap Send yourself.",
    icon: PhoneCall,
    color: "text-green-600",
    bg: "bg-green-50",
  },
  {
    num: "04",
    title: "Report spam & fraud",
    desc: "Spot a spam or scam call? File guided complaints to TRAI or Sanchar Saathi — prepared by the app, submitted by you.",
    icon: Hand,
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 sm:py-24 lg:py-28 bg-white border-y border-slate-100 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[300px] bg-brand-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 relative z-10">
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 text-brand-700 text-xs font-semibold mb-5 border border-brand-100">
            <Rocket className="w-3.5 h-3.5" /> Simple, 4 steps
          </div>
          <h2 className="section-title">Protected in minutes</h2>
          <p className="section-subtitle">
            From install to active protection — no jargon, no cloud account, no complexity.
          </p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-14 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-brand-200 via-teal-200 to-green-200 pointer-events-none" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 relative z-10">
            {steps.map((s, i) => (
              <motion.div
                key={s.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className="premium-card group relative bg-white flex flex-col"
              >
                <div className="flex items-center justify-between mb-6">
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center ${s.bg} ${s.color} group-hover:scale-105 transition-transform duration-300`}
                  >
                    <s.icon className="w-7 h-7" />
                  </div>
                  <span className="text-4xl font-black text-slate-100 group-hover:text-brand-100 transition-colors select-none">
                    {s.num}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3 group-hover:text-brand-600 transition-colors">
                  {s.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-14 text-center">
          <a
            href="/downloads/dnd-shield-india.apk"
            download="DND-Shield-India.apk"
            className="inline-flex items-center gap-2 bg-brand-50 hover:bg-brand-100 text-brand-700 font-semibold px-6 py-3 rounded-full border border-brand-100 transition-colors"
          >
            <Download className="w-4 h-4" /> Download DND Shield APK — Free for Android 10+
          </a>
        </div>
      </div>
    </section>
  );
}
