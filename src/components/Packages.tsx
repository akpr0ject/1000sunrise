import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Truck, ShieldAlert, BadgeInfo, Check, HelpCircle, HardDrive, Cpu, ArrowUpRight, Zap } from 'lucide-react';
import { Package } from '../types';

interface PackagesProps {
  onSelectPackage: (packageName: string) => void;
}

const SOLAR_PACKAGES: Package[] = [
  {
    id: 'epc-turnkey',
    name: '1000SUN EPC Turnkey System',
    subtitle: 'Designed, Procured & Installed by 1000SUN (APN Solar Partnership)',
    description: 'Our most popular comprehensive choice. We handle everything from site engineering, Government net-metering approvals, core premium procurement, structural assembly, to direct commissioning.',
    features: [
      'Complete end-to-end site viability & CAD engineering layout',
      'Liaisoning and approvals for local DISCOM Net-Metering subsidy setup',
      'Advanced hot-dip galvanized elevated structure & specialized civil foundations',
      'Premium fire-resistant DC/AC double insulated cablings & professional earthing',
      '24/7 dedicated app access for remote power monitoring'
    ],
    warranties: [
      { label: 'Solar Panel Output', value: '25-Year Linear Performance Guarantee' },
      { label: 'String Inverter', value: '5-Year Manufacturer Warranty (+5y extended)' },
      { label: 'Balance of System (BOS)', value: '2-Year Full Performance Workmanship' }
    ],
    suitability: 'Perfect for busy homeowners, commercial organizations, and agricultural setups seeking hassle-free execution and maximum government subsidy benefits.',
    priceNote: 'Eligible for Direct Benefit Transfer (DBT) Central Govt Subsidies.'
  },
  {
    id: 'diy-goldstar',
    name: 'DIY System (Goldstar Series)',
    subtitle: 'Ready-to-use self-install package with all core materials',
    description: 'A pre-designed, premium bulk materials pack shipped directly to your threshold. Complete with modules, basic inverters, and connecting components (Installation services & approvals excluded).',
    features: [
      'Goldstar premium series crystalline photovoltaic panels',
      'Compact, pre-configured inverter structure for plug-play alignment',
      'Complete auxiliary kit including MC4 connectors, basic junction boxes, & accessories',
      'Detailed DIY step-by-step structural instruction blueprint & guide',
      'Pre-shipped in heavy duty protective travel-ready modules'
    ],
    warranties: [
      { label: 'Solar Panel Output', value: '25-Year Panel Efficiency Guarantee' },
      { label: 'Inverter Warranty', value: '2-Year Standard Manufacturer Protection' },
      { label: 'Battery Units', value: '2-Year Comprehensive Cycle Warranty' }
    ],
    suitability: 'Ideal for remote sites, technical contractors, distributed farms, or budget-conscious clients with local electrical crews ready to deploy immediately.',
    priceNote: 'Highly cost-effective on capital cost. Installation excluded.'
  }
];

export default function Packages({ onSelectPackage }: PackagesProps) {
  return (
    <section id="packages" className="py-20 bg-white relative">
      <div className="max-w-6xl mx-auto px-4 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold text-amber-600 bg-amber-100/60 px-3.5 py-1.5 rounded-full uppercase tracking-wider inline-flex items-center gap-1">
            <Zap className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
            Buying Framework Options
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold font-display text-slate-900 mt-4 tracking-tight">
            Simplified <span className="text-emerald-600">Solar Packages</span>
          </h2>
          <p className="text-slate-500 mt-2 text-sm md:text-base">
            Choose between full-service luxury execution or budget-friendly, pre-engineered modules shipped straight to your site.
          </p>
        </div>

        {/* Comparison Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {SOLAR_PACKAGES.map((pkg, index) => {
            const isEpc = pkg.id === 'epc-turnkey';
            return (
              <div
                key={pkg.id}
                className={`relative rounded-3xl p-6 md:p-8 flex flex-col justify-between border transition-all duration-300 ${
                  isEpc 
                    ? 'border-emerald-500/30 bg-gradient-to-br from-emerald-50/20 via-white to-emerald-50/10 shadow-xl' 
                    : 'border-slate-200 bg-white hover:border-slate-300 shadow-lg'
                }`}
              >
                {/* Popular Badge for Turnkey */}
                {isEpc && (
                  <span className="absolute -top-3.5 right-6 px-3.5 py-1 bg-emerald-600 text-white text-[10px] uppercase font-bold tracking-widest rounded-full shadow-md">
                    Recommended option
                  </span>
                )}

                <div>
                  {/* Header */}
                  <div className="space-y-2">
                    <span className={`inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider ${isEpc ? 'text-emerald-700' : 'text-amber-700'}`}>
                      {isEpc ? <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> : <Truck className="w-3.5 h-3.5 text-amber-500" />}
                      {isEpc ? 'Turnkey EPC Solar' : 'Direct DIY Shipping'}
                    </span>
                    <h3 className="text-2xl font-black font-display text-slate-900">{pkg.name}</h3>
                    <p className="text-slate-500 text-xs font-semibold leading-relaxed shrink-0 italic">{pkg.subtitle}</p>
                  </div>

                  {/* Body description */}
                  <p className="text-slate-600 text-sm mt-4 leading-relaxed font-sans">{pkg.description}</p>

                  {/* Pricing / Subsidy note */}
                  <div className={`mt-5 p-3.5 rounded-2xl flex items-center gap-3 text-xs font-medium ${isEpc ? 'bg-emerald-50/70 text-emerald-950 border border-emerald-100' : 'bg-amber-50/50 text-amber-900 border border-amber-100'}`}>
                    <BadgeInfo className={`w-4 h-4 mt-0.5 shrink-0 ${isEpc ? 'text-emerald-600' : 'text-amber-600'}`} />
                    <span>{pkg.priceNote}</span>
                  </div>

                  {/* Core Features list */}
                  <div className="mt-6 space-y-3.5">
                    <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">What is included in package:</h4>
                    <ul className="space-y-2">
                      {pkg.features.map((feat, i) => (
                        <li key={i} className="flex gap-2.5 text-xs text-slate-600 leading-relaxed font-sans">
                          <Check className={`w-4 h-4 shrink-0 font-extrabold ${isEpc ? 'text-emerald-600' : 'text-amber-500'}`} />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Standard strict warranties check */}
                  <div className="mt-8 pt-6 border-t border-slate-100 space-y-4">
                    <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Guarantees & Warranties:</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {pkg.warranties.map((war, i) => (
                        <div key={i} className="p-3 bg-slate-50 rounded-xl space-y-1">
                          <span className="text-[9px] uppercase font-bold text-slate-400 block tracking-wide">{war.label}</span>
                          <span className="text-xs font-medium text-slate-800 leading-snug block">{war.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Suitability and CTA Button */}
                <div className="mt-8 pt-6 border-t border-slate-100 space-y-5">
                  <div className="text-xs text-slate-500 leading-relaxed font-sans italic bg-slate-50/50 p-3 rounded-xl border border-slate-100">
                    <strong>Best suite:</strong> {pkg.suitability}
                  </div>
                  
                  <button
                    id={`package-select-${pkg.id}`}
                    onClick={() => onSelectPackage(pkg.name)}
                    className={`w-full py-3.5 rounded-2xl text-xs uppercase font-extrabold tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                      isEpc 
                        ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md hover:shadow-lg' 
                        : 'bg-slate-900 hover:bg-slate-800 text-white shadow-sm'
                    }`}
                  >
                    <span>{isEpc ? 'Enquire Turnkey EPC' : 'Inquire DIY Package'}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive support footer */}
        <div className="mt-12 bg-slate-50 border border-slate-100 rounded-3xl p-5 text-center flex flex-col sm:flex-row items-center justify-center gap-3">
          <HelpCircle className="w-5 h-5 text-emerald-600 shrink-0" />
          <span className="text-xs font-medium text-slate-700 leading-relaxed font-sans">
            Unsure which package matches your site logistics? Our engineering team provides complimentary shadow profiling & structural assessments.
          </span>
          <button 
            id="assess-btn-pkg"
            onClick={() => onSelectPackage('Free Feasibility Assessment')}
            className="text-xs font-extrabold text-emerald-600 hover:text-emerald-700 underline underline-offset-4 shrink-0 transition cursor-pointer"
          >
            Speak with an Engineer
          </button>
        </div>

      </div>
    </section>
  );
}
export { SOLAR_PACKAGES };
