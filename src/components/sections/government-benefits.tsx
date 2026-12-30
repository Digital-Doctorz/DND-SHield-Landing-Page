"use client";

import { Building2, Users, TrendingUp, Shield, Hand, Lock } from "lucide-react";
import { motion } from "framer-motion";

const govBenefits = [
  {
    title: "Stronger enforcement against spammers",
    desc: "Citizen reports feed into TRAI and DoT systems, helping authorities identify, blacklist, and disconnect spam numbers.",
    icon: Building2,
    color: "text-indigo-600",
    bg: "bg-indigo-50",
  },
  {
    title: "Crowdsourced fraud intelligence",
    desc: "Every Chakshu report becomes actionable intelligence — enabling re-verification and disconnection of mobile connections used for fraud.",
    icon: Users,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    title: "Prevents financial fraud losses",
    desc: "Reports strengthen ecosystem signals like the Financial Fraud Risk Indicator shared with banks and law enforcement — helping stop fraud earlier.",
    icon: TrendingUp,
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    title: "Scales DND registration",
    desc: "Guides unprotected citizens to activate TRAI DND (1909) — expanding coverage beyond today's 16.64% toward India's full subscriber base.",
    icon: Shield,
    color: "text-teal-600",
    bg: "bg-teal-50",
  },
  {
    title: "Reduces burden on cyber-crime helplines",
    desc: "Early, well-categorised reporting of suspected fraud complements the 1930 helpline and official cyber-crime portals.",
    icon: Hand,
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
  {
    title: "Supports Digital India & DPDP principles",
    desc: "Privacy-by-design architecture — on-device analysis with user-controlled data and no cloud profiling of citizens.",
    icon: Lock,
    color: "text-green-600",
    bg: "bg-green-50",
  },
];

export default function GovernmentBenefits() {
  return (
    <section id="government" className="py-20 sm:py-24 lg:py-28 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 relative z-10">
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold mb-5 border border-indigo-200/70">
            <Building2 className="w-3.5 h-3.5" /> For government &amp; regulators
          </div>
          <h2 className="section-title">How India&apos;s institutions benefit</h2>
          <p className="section-subtitle">
            DND Shield complements existing government initiatives — TRAI DND, Sanchar Saathi,
            and Chakshu — by making citizen participation effortless.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7">
          {govBenefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              className="premium-card group hover:border-indigo-200"
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300 ${b.bg}`}>
                <b.icon className={`w-7 h-7 ${b.color}`} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-brand-600 transition-colors">
                {b.title}
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed">{b.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}