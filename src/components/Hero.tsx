import React from 'react';
import { motion } from 'motion/react';
import { Sun, ShieldCheck, Flame, Compass, Zap, Droplets, ArrowRight, ShieldAlert, Award, Star } from 'lucide-react';

interface HeroProps {
  onCtaClick: () => void;
  onScrollToSection: (sectionId: string) => void;
}

export default function Hero({ onCtaClick, onScrollToSection }: HeroProps) {
  return (
    <section id="hero" className="relative pt-32 pb-20 bg-gradient-to-br from-[#fcfffb] via-[#f7fdf5] to-[#fefdf0] overflow-hidden font-sans">
      
      {/* Decorative large radiant sun absolute aura */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-gradient-to-br from-amber-200/15 to-orange-400/5 blur-[120px]" />
      <div className="absolute bottom-[-5%] left-[-5%] w-[350px] h-[350px] rounded-full bg-gradient-to-tr from-emerald-100/20 to-[#fcfffb] blur-[100px]" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text / Actions Column */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Tagline */}
            <span className="text-[10px] sm:text-xs font-bold text-emerald-800 bg-emerald-100/60 px-3.5 py-1.5 rounded-full uppercase tracking-wider inline-flex items-center gap-1">
              <Sun className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              Empowering Sunrise Energy
            </span>

            {/* Powerful Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-display text-slate-900 tracking-tight leading-[1.08]">
              Empowering a Sustainable Future with <span className="text-emerald-600 bg-gradient-to-r from-emerald-600 via-green-600 to-amber-500 bg-clip-text text-transparent">Smart Solar</span> Innovation
            </h1>

            {/* Subheadline detailing multi-sector applications */}
            <p className="text-slate-600 text-sm sm:text-base lg:text-md leading-relaxed font-normal max-w-xl">
              1000SUN (1000SUNRISE) delivers advanced high-efficiency rooftop photovoltaic designs and localized pumping panels engineered specifically for <strong className="text-slate-800">residential homes</strong>, <strong className="text-slate-800">commercial offices</strong>, <strong className="text-slate-800">rural agriculture</strong>, and <strong className="text-slate-850 text-slate-900">heavy industrial sheds</strong>.
            </p>

            {/* Core Action CTAs matching SolarSquare Conversion guidelines */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                id="hero-cta-book-btn"
                onClick={onCtaClick}
                className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider rounded-2xl shadow-lg hover:shadow-emerald-500/25 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer scale-100 hover:scale-[1.02]"
              >
                <span>Book Free Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                id="hero-scroll-btn"
                onClick={() => onScrollToSection('savings-calculator')}
                className="px-6 py-4 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-extrabold text-xs sm:text-sm uppercase tracking-wider rounded-2xl transition cursor-pointer flex items-center justify-center gap-1.5"
              >
                <span>Calculate Your Subsidy</span>
                <span className="text-amber-500">➔</span>
              </button>
            </div>

            {/* Micro Rating Indicator */}
            <div className="flex items-center gap-3 pt-3 text-xs text-slate-500">
              <div className="flex text-amber-400">
                {[1, 2, 3, 4, 5].map(star => (
                  <Star key={star} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span>Trust Index: <strong>4.9/5</strong> (Post-Commissioning reports)</span>
            </div>

          </div>

          {/* Right Visual Dashboard Graphic Column mimicking solarsquare.in layout */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            
            {/* Main Interactive simulated Solar Panel UI card */}
            <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-100 shadow-2xl relative z-10 space-y-6">
              
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="w-3.5 h-3.5 rounded-full bg-emerald-505 bg-emerald-500 animate-ping" />
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Plant Simulation</span>
                </div>
                <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded">Daily Generation peak</span>
              </div>

              {/* Graphic Solar Array visualizer */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">ROOFTOP DEPLOYMENT SIMULATION</h3>
                <div className="grid grid-cols-4 gap-2">
                  {[...Array(8)].map((_, idx) => (
                    <div 
                      key={idx} 
                      className="aspect-video bg-slate-900 border border-slate-700 rounded-lg p-1.5 flex flex-col justify-between relative overflow-hidden"
                    >
                      <Sun className="absolute right-1 top-1 w-3 h-3 text-yellow-400/10 fill-yellow-400/5" />
                      <div className="flex flex-wrap gap-0.5 max-w-full">
                        <div className="w-1 h-1 rounded-full bg-emerald-400" />
                        <div className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
                      </div>
                      <span className="text-[7px] text-emerald-400 font-mono self-end">540Wp</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Real-time stats line */}
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                  <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Average ROI payback</span>
                  <span className="text-xl font-bold font-display text-slate-800 tracking-tight">3.8 Years</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                  <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Module Lifespan</span>
                  <span className="text-xl font-bold font-display text-emerald-600 tracking-tight">25 Years</span>
                </div>
              </div>

              {/* Highlight callout line */}
              <div className="text-center text-xs text-slate-500 bg-slate-50 p-3 rounded-2xl border border-slate-100 italic">
                "Zero capital required with quick easy-emi financing programs available"
              </div>
            </div>

            {/* Glowing circle decorators behind the card */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-amber-500/5 rounded-full blur-3xl -z-1" />
          </div>

        </div>

        {/* Brand Trust Badges section right below hero */}
        <div className="mt-20 pt-8 border-t border-slate-150/80 border-slate-200">
          <p className="text-center text-[10px] tracking-widest font-extrabold text-slate-400 uppercase mb-6">STANDARDS & QUALITY ASSURANCE</p>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            
            {/* Badge 1 */}
            <div className="bg-slate-50/50 hover:bg-slate-50 transition border border-slate-150 rounded-2xl p-4 flex items-center gap-3 justify-center">
              <div className="w-10 h-10 rounded-xl bg-emerald-100/50 text-emerald-700 flex items-center justify-center shrink-0">
                <Award className="w-5.5 h-5.5" />
              </div>
              <div className="text-left space-y-0.5">
                <span className="font-extrabold text-[13px] text-slate-800 font-display block leading-tight">ISO 9001 & IEC Certified</span>
                <span className="text-[11px] text-slate-400 block font-normal">Approved technical materials</span>
              </div>
            </div>

            {/* Badge 2 */}
            <div className="bg-slate-50/50 hover:bg-slate-50 transition border border-slate-150 rounded-2xl p-4 flex items-center gap-3 justify-center">
              <div className="w-10 h-10 rounded-xl bg-amber-100/50 text-amber-700 flex items-center justify-center shrink-0">
                <Compass className="w-5.5 h-5.5" />
              </div>
              <div className="text-left space-y-0.5">
                <span className="font-extrabold text-[13px] text-slate-800 font-display block leading-tight">Extreme Weather Proof</span>
                <span className="text-[11px] text-slate-400 block font-normal">Sustains winds up to 2400 Pa</span>
              </div>
            </div>

            {/* Badge 3 */}
            <div className="bg-slate-50/50 hover:bg-slate-50 transition border border-slate-150 rounded-2xl p-4 flex items-center gap-3 justify-center">
              <div className="w-10 h-10 rounded-xl bg-indigo-100/50 text-indigo-700 flex items-center justify-center shrink-0">
                <Sun className="w-5.5 h-5.5" style={{ animation: 'pulse 3s infinite' }} />
              </div>
              <div className="text-left space-y-0.5">
                <span className="font-extrabold text-[13px] text-slate-800 font-display block leading-tight">Up to 25 Years Warranty</span>
                <span className="text-[11px] text-slate-400 block font-normal">Performance output guarantee</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
