"use client";

import {
  Bell,
  PhoneCall,
  Lock,
  Rocket,
  Check,
  Users,
  Hand,
  Ban,
} from "lucide-react";
import { motion } from "framer-motion";

const featureItems = [
  {
    title: "Quiet Background Protection",
    desc: "Quiet default monitoring of incoming-call notifications on your device — flags suspicious activity without nagging you on normal calls.",
    icon: Bell,
    color: "bg-brand-500",
  },
  {
    title: "Works Alongside Your Dialer",
    desc: "Never forces you to switch your default phone app. Coexists with Truecaller, Google Phone, and Samsung Phone.",
    icon: Users,
    color: "bg-indigo-500",
  },
  {
    title: "Report to Sanchar Saathi & TRAI",
    desc: "Guided reporting to official Sanchar Saathi, TRAI TCCMS, and cybercrime portals. The app prepares the details — you submit them yourself.",
    icon: Hand,
    color: "bg-teal-600",
  },
  {
    title: "Activate TRAI DND (1909)",
    desc: "Tick 'Activate DND' in setup and the app opens SMS to 1909 with 'BLOCK PROMO' pre-filled. Review and send in seconds — never auto-sent.",
    icon: PhoneCall,
    color: "bg-green-600",
  },
  {
    title: "Local Blocklist & Alert History",
    desc: "Save repeat spam numbers to an on-device blocklist and review flagged calls and messages in one clean alerts timeline.",
    icon: Ban,
    color: "bg-amber-600",
  },
  {
    title: "Privacy-First, On-Device",
    desc: "Calls and messages are analysed on your phone. As the app states plainly: nothing is sent to a server.",
    icon: Lock,
    color: "bg-purple-500",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 sm:py-24 lg:py-28 bg-slate-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-brand-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 relative z-10">
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 text-brand-700 text-xs font-semibold mb-5 border border-brand-100">
            <Rocket className="w-3.5 h-3.5" /> Built for real Indian spam
          </div>
          <h2 className="section-title">Everything you need to stay protected</h2>
          <p className="section-subtitle">
            Multiple layers of defence in one lightweight app — designed around how telemarketing and fraud calls actually reach India.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7">
          {featureItems.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              className="premium-card group flex flex-col"
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300 ${f.color} shadow-md`}>
                <f.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-3 group-hover:text-brand-600 transition-colors">
                {f.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-6">{f.desc}</p>
              <div className="mt-auto inline-flex items-center gap-1.5 self-start text-xs font-semibold text-brand-700 bg-brand-50 px-3 py-1.5 rounded-full">
                <Check className="w-3.5 h-3.5" /> Built into v1.0
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
