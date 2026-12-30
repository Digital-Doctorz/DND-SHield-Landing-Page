"use client";

import { ShieldCheck, ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 py-16 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-brand-500/10 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-brand-600 to-teal-600 flex items-center justify-center shadow-xl shadow-brand-600/25">
                <ShieldCheck className="w-5 h-5 text-white" />
              </div>
              <span className="font-extrabold text-lg tracking-tight text-white">
                DND<span className="text-brand-400">Shield</span>
                <span className="text-[10px] font-medium text-slate-500 uppercase tracking-wider ml-1">
                  INDIA
                </span>
              </span>
            </div>
            <p className="text-sm text-slate-400 max-w-xs leading-relaxed">
              India’s privacy-first guardian against spam calls, telemarketing harassment, and SMS fraud.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6 tracking-tight">Product</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#screenshots" className="hover:text-white transition-colors">Screenshots</a></li>
              <li><a href="#how-it-works" className="hover:text-white transition-colors">How it works</a></li>
              <li><a href="#download" className="hover:text-white transition-colors">Download APK</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6 tracking-tight">Resources</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><a href="#why-india" className="hover:text-white transition-colors">Why India needs this</a></li>
              <li><a href="#benefits" className="hover:text-white transition-colors">Citizen benefits</a></li>
              <li><a href="#government" className="hover:text-white transition-colors">Government benefits</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6 tracking-tight">Official portals</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li>
                <a href="https://www.sancharsaathi.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors inline-flex items-center gap-1.5">
                  Sanchar Saathi <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href="https://www.trai.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors inline-flex items-center gap-1.5">
                  TRAI <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href="https://cybercrime.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors inline-flex items-center gap-1.5">
                  Cybercrime.gov.in (1930) <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href="https://www.dot.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors inline-flex items-center gap-1.5">
                  DoT <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col gap-3 text-xs text-slate-500 text-center md:text-left">
          <div className="flex flex-col md:flex-row justify-between items-center gap-3">
            <p>© 2026 DND Shield India. Independent app — not affiliated with TRAI, DoT, Sanchar Saathi, or the Government of India.</p>
            <p>Reports are filed by users on official portals (sancharsaathi.gov.in, tccms.trai.gov.in).</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
