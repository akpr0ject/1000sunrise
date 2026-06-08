import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Compass, Users, Sparkles, Building2, Flame, RefreshCw, Layers, Sliders, CheckSquare, CloudLightning, ArrowRight } from 'lucide-react';

interface TrustSectionProps {
  onCtaClick: () => void;
}

export default function TrustSection({ onCtaClick }: TrustSectionProps) {
  return (
    <section id="why-us" className="py-20 bg-white relative overflow-hidden">
      {/* Visual background details */}
      <div className="absolute top-10 right-0 w-80 h-80 bg-emerald-50 rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-10 left-0 w-80 h-80 bg-amber-50/70 rounded-full blur-3xl opacity-50" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold text-amber-600 bg-amber-100/60 px-3.5 py-1.5 rounded-full uppercase tracking-wider inline-flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-500 fill-amber-500/20" />
            The SolarSquare Standard
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold font-display text-slate-900 mt-4 tracking-tight">
            Why Homeowners & Businesses <span className="text-emerald-600">Trust 1000SUN</span>
          </h2>
          <p className="text-slate-500 mt-2 text-sm md:text-base">
            We are dedicated to taking the stress out of solar. From blueprint approvals to net-meters, we represent uncompromising engineering.
          </p>
        </div>

        {/* Three core pillars layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          
          {/* Pillar 1: Zero Middlemen */}
          <div className="bg-slate-50 rounded-3xl p-6 md:p-8 border border-slate-100 flex flex-col justify-between hover:scale-[1.01] hover:shadow-md transition-all duration-300">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100/70 text-emerald-700 flex items-center justify-center">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-display text-slate-800">100% Zero Middlemen</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-sans">
                You deal directly with 1000SUN engineers. We manufacture and warehouse our key components under strict oversight, passing the massive saved margins directly back to your project estimates.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-200/50 flex items-center gap-2 text-xs text-emerald-700 font-semibold font-sans">
              <span>Direct factory delivery</span>
              <span className="text-lg">➔</span>
            </div>
          </div>

          {/* Pillar 2: Premium Build Quality */}
          <div className="bg-slate-50 rounded-3xl p-6 md:p-8 border border-slate-100 flex flex-col justify-between hover:scale-[1.01] hover:shadow-md transition-all duration-300">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-100/70 text-amber-700 flex items-center justify-center">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-display text-slate-800">Premium Build Quality</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-sans">
                No cheap aluminum rails or fragile fittings. We utilize high-tensile, hot-dip galvanized structural profiles designed to survive heavy coastal rusts, violent winds, and extreme cyclones.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-200/50 flex items-center gap-2 text-xs text-amber-700 font-semibold font-sans">
              <span>HDG Structural profiles</span>
              <span className="text-lg">➔</span>
            </div>
          </div>

          {/* Pillar 3: Hassle-Free Journey */}
          <div className="bg-slate-50 rounded-3xl p-6 md:p-8 border border-slate-100 flex flex-col justify-between hover:scale-[1.01] hover:shadow-md transition-all duration-300">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-100/70 text-indigo-700 flex items-center justify-center">
                <Sliders className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-display text-slate-800">The 3-Step Clean Journey</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-sans">
                We handle the heavy lifting. Our specialized liaisoning team secures grid integration approvals, solar subsidies, and dynamic DISCOM Net-Metering setups with absolute documentation accuracy.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-200/50 flex items-center gap-2 text-xs text-indigo-700 font-semibold font-sans">
              <span>End-to-end liaisoning</span>
              <span className="text-lg">➔</span>
            </div>
          </div>

        </div>

        {/* Process journey blueprint visualization */}
        <div className="bg-slate-900 text-white rounded-3xl p-6 md:p-10 border border-slate-800 shadow-xl mb-16">
          <div className="max-w-2xl mb-8 space-y-2">
            <span className="text-[10px] uppercase font-bold text-emerald-400 tracking-wider">Engineering flowchart</span>
            <h3 className="text-2xl font-bold font-display">The Hassle-Free Solar Roadmap</h3>
            <p className="text-xs text-slate-400">How 1000SUN commissions your plant flawlessly in less than 21 business days.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-stretch">
            {[
              { num: '01', title: 'Rooftop Audit', desc: 'Complimentary physical space measurement, shadow profiling, and structure load testing.' },
              { num: '02', title: 'DISCOM Liaisoning', desc: 'Securing net-monitoring approvals and filling optimal government subsidy benefit claims.' },
              { num: '03', title: 'Heavy Installation', desc: 'Commissioning of HDG structures, fire-proof cabling, modules, and intelligent string inverters.' },
              { num: '04', title: 'Commissioning', desc: 'Syncing system to localized grid and activation of the 24/7 dedicated remote tracker application.' }
            ].map((step, i) => (
              <div key={i} className="bg-slate-800/40 border border-slate-800 p-5 rounded-2xl relative">
                <span className="absolute top-4 right-4 text-xs font-mono font-bold text-slate-500/80 bg-slate-800 px-2 py-0.5 rounded-md">{step.num}</span>
                <h4 className="font-bold text-sm text-slate-100 font-display mt-4">{step.title}</h4>
                <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Extreme weather-proof focus bar */}
        <div className="bg-gradient-to-r from-emerald-50 to-amber-50 rounded-3xl p-6 md:p-8 border border-emerald-500/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-[10px] uppercase font-extrabold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded">Weather-Hardened</span>
            <h4 className="text-lg md:text-xl font-bold text-slate-900 font-display mt-2">Tested for Extreme Indian Weather & Ambient Corrosion</h4>
            <p className="text-xs text-slate-650 leading-relaxed font-sans">
              Our panels withstand harsh regional parameters: <strong className="text-emerald-700">salt-mists in coastal sites</strong>, high <strong className="text-emerald-700">ammonia levels in dairy farmlands</strong>, and torrential <strong className="text-emerald-700">typhoons</strong> with zero structural degradation.
            </p>
          </div>
          <button
            id="trust-cta-btn"
            onClick={onCtaClick}
            className="w-full md:w-auto px-6 py-3.5 bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-extrabold rounded-xl shadow-md transition-all cursor-pointer flex items-center justify-center gap-1.5 shrink-0 uppercase tracking-wider"
          >
            <span>Book Standard Assessment</span>
            <ArrowRight className="w-4 h-4 animate-bounce-horizontal" />
          </button>
        </div>

      </div>
    </section>
  );
}
