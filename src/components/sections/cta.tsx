"use client";

import { ShieldCheck, Download, Star, Check } from "lucide-react";
import { motion } from "framer-motion";

const checks = [
  "Android 10 and above (minSdk 29)",
  "100% on-device analysis — nothing sent to a server",
  "Works alongside Truecaller, Google Phone & Samsung Phone",
  "9 Indian languages — English, हिंदी, বাংলা & 6 more",
];

const installSteps = [
  "Download the APK on your Android phone.",
  "Open the downloaded file from notifications or your Files app.",
  "If prompted, allow 'Install unknown apps' for your browser/Files app.",
  "Tap Install, open DND Shield, and choose your language.",
];

export default function Cta() {
  return (
    <section id="download" className="py-20 sm:py-24 lg:py-28 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-brand-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 xl:gap-20 items-center">
          {/* Left: Content */}
          <div className="space-y-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 text-brand-700 text-xs font-semibold border border-brand-100">
              <Star className="w-3.5 h-3.5" /> Available now on Android
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.12]">
              Ready to take back control of your phone?
            </h2>
            <p className="text-base sm:text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Download DND Shield India directly and install in under a minute — no Play Store
              sign-in required, and your data stays on your phone from day one.
            </p>

            <ul className="space-y-3 max-w-lg mx-auto lg:mx-0 text-left">
              {checks.map((text) => (
                <li
                  key={text}
                  className="flex items-start gap-3 px-4 py-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-sm"
                >
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </span>
                  <span className="text-sm font-medium text-slate-700 leading-snug">{text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Download card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55 }}
            className="rounded-[2rem] bg-gradient-to-br from-brand-600 via-brand-700 to-teal-800 p-6 sm:p-8 md:p-10 text-white shadow-2xl shadow-brand-600/25 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-[80px] -mr-24 -mt-24 pointer-events-none" />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-5">
                <ShieldCheck className="w-5 h-5 text-brand-200" />
                <span className="text-xs font-semibold text-brand-100 uppercase tracking-wider">
                  Direct APK · v1.0
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold mb-3">Download DND Shield</h3>
              <p className="text-brand-100 text-sm sm:text-base leading-relaxed mb-7">
                DND-Shield-India.apk · ~71.3 MB · Android 10+
              </p>

              <a
                href="/downloads/dnd-shield-india.apk"
                download="DND-Shield-India.apk"
                className="w-full bg-white text-brand-700 hover:bg-brand-50 px-8 py-4 sm:py-5 rounded-2xl font-extrabold text-base sm:text-lg shadow-xl transition-all hover:-translate-y-0.5 flex items-center justify-center gap-2.5"
              >
                <Download className="w-5 h-5" /> Download APK Now
              </a>

              <div className="mt-8 pt-6 border-t border-white/15">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-100 mb-4">
                  4 quick install steps
                </p>
                <ol className="space-y-3">
                  {installSteps.map((step, i) => (
                    <li key={step} className="flex items-start gap-3 text-xs sm:text-sm text-brand-50 leading-snug">
                      <span className="w-5 h-5 rounded-full bg-white/15 text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
