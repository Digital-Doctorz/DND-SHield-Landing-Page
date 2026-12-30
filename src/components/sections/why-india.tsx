"use client";

import { AlertTriangle, Phone, MessageCircle, Shield, Clock, MapPin } from "lucide-react";
import { motion } from "framer-motion";

const statBlocks = [
  {
    title: "4,168 crore spam calls in 2025",
    desc: "India identified over 4,168 crore spam calls in 2025 — one of the highest spam-call volumes in the world.",
    icon: Phone,
    color: "text-red-600",
    bg: "bg-red-50",
    source: "Truecaller India Insights 2025",
  },
  {
    title: "770 crore fraudulent calls",
    desc: "Over 770 crore fraudulent calls were detected in India in 2025, targeting citizens with fake KYC and loan scams.",
    icon: AlertTriangle,
    color: "text-amber-600",
    bg: "bg-amber-50",
    source: "Truecaller India Insights 2025",
  },
  {
    title: "95% get spam calls daily",
    desc: "95% of Indian mobile subscribers surveyed receive pesky/spam calls every day; 77% get 3 or more daily.",
    icon: MessageCircle,
    color: "text-indigo-600",
    bg: "bg-indigo-50",
    source: "LocalCircles Survey 2024",
  },
  {
    title: "Only 16.64% on DND",
    desc: "Just 16.64% of India's 1.349 billion telecom subscribers have registered DND preferences. Over 1.12 billion users remain unprotected.",
    icon: Shield,
    color: "text-teal-600",
    bg: "bg-teal-50",
    source: "TRAI Q2 FY27 Report",
  },
  {
    title: "Cyber fraud losses surged",
    desc: "Banking cyber fraud losses rose from ₹421.4 crore (FY23) to ₹2,054.6 crore (FY24) — nearly 5x in one year.",
    icon: Clock,
    color: "text-purple-600",
    bg: "bg-purple-50",
    source: "RBI / The Hindu",
  },
  {
    title: "₹5,000 crore+ prevented",
    desc: "Sanchar Saathi's Financial Fraud Risk Indicator has helped prevent over ₹5,000 crore in suspected cyber-fraud losses.",
    icon: MapPin,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    source: "PIB / DoT (Oct 2026)",
  },
];

export default function WhyIndia() {
  return (
    <section id="why-india" className="py-20 sm:py-24 lg:py-28 bg-slate-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-amber-50 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 relative z-10">
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 text-amber-700 text-xs font-semibold mb-5 border border-amber-200/70">
            <AlertTriangle className="w-3.5 h-3.5" /> Why India needs this now
          </div>
          <h2 className="section-title">India is under a spam and scam siege</h2>
          <p className="section-subtitle">
            Most subscribers still aren&apos;t on DND — and fraud calls keep getting smarter. Here&apos;s why acting now matters.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {statBlocks.map((s) => (
            <motion.div
              key={s.title}
              whileHover={{ y: -6 }}
              className="rounded-3xl p-6 sm:p-8 bg-white border border-slate-200/70 hover:border-amber-200 hover:shadow-lg transition-all group flex flex-col"
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${s.bg} ${s.color}`}>
                <s.icon className="w-7 h-7" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-3">{s.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-5">{s.desc}</p>
              <div className="mt-auto self-start text-[10px] uppercase tracking-wider text-slate-700 font-semibold bg-slate-100 border border-slate-200/70 px-2.5 py-1 rounded-full">
                Source: {s.source}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}