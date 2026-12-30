"use client";

import { AlertTriangle, ShieldCheck, Users, Hand, Rocket, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

const statItems = [
  {
    number: "4,168 crore",
    label: "spam calls identified in India in 2025",
    icon: AlertTriangle,
    color: "text-red-600",
    bg: "bg-red-50",
    source: "Truecaller India Insights 2025",
  },
  {
    number: "770 crore",
    label: "fraudulent calls detected in India in 2025",
    icon: ShieldCheck,
    color: "text-brand-600",
    bg: "bg-brand-50",
    source: "Truecaller India Insights 2025",
  },
  {
    number: "12,903 crore",
    label: "spam messages identified in India in 2025",
    icon: Users,
    color: "text-indigo-600",
    bg: "bg-indigo-50",
    source: "Truecaller India Insights 2025",
  },
  {
    number: "16.64%",
    label: "of Indian subscribers registered on DND",
    icon: Hand,
    color: "text-teal-600",
    bg: "bg-teal-50",
    source: "TRAI Quarterly Report Q2 FY27",
  },
  {
    number: "50 lakh+",
    label: "mobile connections disconnected via Sanchar Saathi",
    icon: Rocket,
    color: "text-green-600",
    bg: "bg-green-50",
    source: "PIB / DoT (Oct 2026)",
  },
  {
    number: "₹5,000 crore+",
    label: "suspected cyber-fraud losses prevented",
    icon: TrendingUp,
    color: "text-amber-600",
    bg: "bg-amber-50",
    source: "Sanchar Saathi / PIB (Oct 2026)",
  },
];

export default function Stats() {
  return (
    <section id="stats" className="py-20 sm:py-24 lg:py-28 bg-white border-y border-slate-100 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-brand-50/50 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 relative z-10">
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-50 text-amber-700 text-xs font-semibold mb-5 border border-amber-200/70">
            <AlertTriangle className="w-3.5 h-3.5" /> The numbers are alarming
          </div>
          <h2 className="section-title">India faces a spam and fraud epidemic</h2>
          <p className="section-subtitle">
            Verified figures from TRAI, PIB, Truecaller, and official government sources.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {statItems.map((stat) => (
            <motion.div
              key={stat.number}
              whileHover={{ y: -6 }}
              className="rounded-3xl p-6 sm:p-8 bg-slate-50 border border-slate-200/70 hover:border-brand-200 hover:shadow-lg transition-all group relative overflow-hidden flex flex-col"
            >
              <div className={`flex items-center justify-center mb-5 w-12 h-12 rounded-2xl shrink-0 ${stat.bg} ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div className="text-3xl xl:text-4xl font-extrabold text-slate-900 tracking-tight mb-2">{stat.number}</div>
              <div className="text-sm text-slate-600 leading-relaxed mb-5">{stat.label}</div>
              <div className="mt-auto self-start text-[10px] uppercase tracking-wider text-brand-700 font-semibold bg-brand-50 border border-brand-100/70 px-2.5 py-1 rounded-full">
                Source: {stat.source}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-slate-100 text-center">
          <p className="text-sm text-slate-400 leading-relaxed">
            Every unverified call and message can be a fraud attempt. DND Shield helps you
            act before it’s too late.
          </p>
        </div>
      </div>
    </section>
  );
}