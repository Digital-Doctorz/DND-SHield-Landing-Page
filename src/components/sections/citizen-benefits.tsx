"use client";

import { Shield, Hand, Lock, Phone, Ban, Smartphone, Download } from "lucide-react";
import { motion } from "framer-motion";

const benefits = [
  {
    title: "Stop promo calls at the source",
    desc: "Activate TRAI DND (1909) straight from setup — the SMS to 1909 is prepared for you, so you never have to remember codes or keywords.",
    icon: Phone,
    color: "text-green-600",
    bg: "bg-green-50",
  },
  {
    title: "Know before you trust a caller",
    desc: "Get alerts on suspicious activity so you can pause before sharing OTPs, KYC details, or money with fake bank and loan callers.",
    icon: Shield,
    color: "text-brand-600",
    bg: "bg-brand-50",
  },
  {
    title: "Report without the paperwork",
    desc: "Guided steps prepare your complaint for Sanchar Saathi (Chakshu) and TRAI — you review everything and submit on the official portal.",
    icon: Hand,
    color: "text-teal-600",
    bg: "bg-teal-50",
  },
  {
    title: "Block repeat offenders locally",
    desc: "Save persistent spam numbers to your own on-device blocklist and keep a clear history of alerts right inside the app.",
    icon: Ban,
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    title: "Your data never leaves your phone",
    desc: "All analysis happens on-device. No caller numbers or message content uploaded to third-party servers.",
    icon: Lock,
    color: "text-indigo-600",
    bg: "bg-indigo-50",
  },
  {
    title: "Works in 9 Indian languages",
    desc: "English, हिंदी, বাংলা, தமிழ், తెలుగు, मराठी, ગુજરાતી, ಕನ್ನಡ and മലയാളം — designed for every citizen, not just English speakers.",
    icon: Smartphone,
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
];

export default function CitizenBenefits() {
  return (
    <section id="benefits" className="py-20 sm:py-24 lg:py-28 bg-white border-y border-slate-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 relative z-10">
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-green-50 text-green-700 text-xs font-semibold mb-5 border border-green-200/70">
            <Shield className="w-3.5 h-3.5" /> For every citizen
          </div>
          <h2 className="section-title">How Indian citizens benefit</h2>
          <p className="section-subtitle">
            From seniors to students, from parents to professionals — protection that respects your privacy and your language.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              className="premium-card group hover:border-green-200"
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300 ${b.bg}`}>
                <b.icon className={`w-7 h-7 ${b.color}`} />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-3 group-hover:text-brand-600 transition-colors">
                {b.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">{b.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-14 sm:mt-16 rounded-[2rem] bg-gradient-to-r from-brand-600 to-teal-600 p-7 sm:p-10 md:p-12 text-white overflow-hidden relative shadow-2xl shadow-brand-600/25">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-[80px] -mr-24 -mt-24 pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-6 md:gap-8 text-center md:text-left">
            <div className="w-16 h-16 mx-auto md:mx-0 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold mb-2">Ready to protect your phone?</h3>
              <p className="text-brand-50 text-base sm:text-lg leading-relaxed">
                Download the APK, finish setup in a minute, and turn on TRAI DND from the welcome screen.
              </p>
            </div>
            <a
              href="/downloads/dnd-shield-india.apk"
              download="DND-Shield-India.apk"
              className="w-full md:w-auto inline-flex items-center justify-center gap-2 bg-white text-brand-700 px-8 py-4 rounded-2xl font-bold hover:bg-brand-50 transition-all shadow-xl shrink-0"
            >
              <Download className="w-5 h-5" /> Download APK Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
