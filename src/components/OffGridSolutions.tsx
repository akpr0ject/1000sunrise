import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Zap, Battery, Sparkles, Fan, Eye, Sun, Flame, Clock, Radio, Activity, CheckCircle, ArrowRight } from 'lucide-react';

interface OffGridSolutionsProps {
  onInquire: (itemName: string) => void;
}

const OFFGRID_OFFERS = [
  {
    id: 'smart-energy-pack',
    title: '1000SUN Smart Energy Pack',
    subtitle: 'All-in-One Autonomous Solar Street Lighting',
    highlight: 'Built-in PIR Motion Sensor with Adaptive Lumens',
    description: 'An integrated, ultra-rugged municipal and garden path lighting system featuring pre-mounted photovoltaic modules, ultra-bright LEDs, a built-in heavy-duty Li-ion battery, and a precision microwave sensor.',
    backup: 'Up to 14 Hours dynamic operation on standard day cycle charging',
    specs: [
      { label: 'Built-in Battery', value: 'Li-ion Lithium Ternary' },
      { label: 'Motion Detection', value: 'PIR Sensor—Dim at idle, 100% on motion' },
      { label: 'Enclosure Rating', value: 'IP66 Weatherproof Aluminum Alloy' },
      { label: 'Installation Suitability', value: 'Pole Mounted, Garden paths, Farm gates' }
    ],
    features: ['Auto dusk-to-dawn sensor', 'ZERO wiring or external power dependency', '100% Eco-friendly night navigation']
  },
  {
    id: 'solar-flood-light',
    title: 'Precision Solar Flood Light Pack',
    subtitle: 'High-Output Security & Work Site Luminaire',
    highlight: 'Heavy Duty 50W Light + 100W External Panel',
    description: 'Developed to cast a wide, brilliant field of illumination. Perfect for agricultural stables, perimeter security, factory yards, and off-grid remote project encampments.',
    backup: 'Up to 12 Hours sustained full-discharge brightness with 50Ah battery',
    specs: [
      { label: 'DC Lamp Output', value: '50 Watts High-Flux Luminaires' },
      { label: 'Power Module', value: '100W Crystalline External Panel' },
      { label: 'Battery Capacity', value: '50Ah Lithium Iron Phosphate (LiFePO4)' },
      { label: 'Projection Area', value: 'Illuminates fields up to 1500 sq ft' }
    ],
    features: ['Supports remote controls', 'Includes 5-meter heavy duty interconnecting wire', 'Hardened anti-glare optical lenses']
  },
  {
    id: 'home-combo-pack',
    title: '1000SUN Home Combo Pack',
    subtitle: 'Complete Solar Inverter & Living Space Utility Kit',
    highlight: 'Supports Fan + Lights for up to 20 Hours Offline',
    description: 'Our signature resilience backup kit designed specifically for rural homes experiencing heavy power outages or fully off-grid cottages looking for immediate energy independence.',
    backup: '18-20 Hours Backup (Sustained load of 1 Fan + 2 LED bulbs simultaneously)',
    specs: [
      { label: 'Solar Output Module', value: '100W High-Efficiency Rigid Panel' },
      { label: 'Power Control Unit', value: '200VA Intelligent PCU' },
      { label: 'Accumulator Unit', value: '65Ah Lead-Acid Solar Cyclic Battery' },
      { label: 'Bundled Appliances', value: '1 premium BLDC Energy Saver Ceiling Fan & 2 LEDs' }
    ],
    features: ['Overload & short-circuit protection', 'Charges via solar panels or grid power hybridly', 'Direct USB fast chargers integrated on PCU']
  }
];

export default function OffGridSolutions({ onInquire }: OffGridSolutionsProps) {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  return (
    <section id="offgrid" className="py-20 bg-white relative overflow-hidden">
      {/* Decorative SVG background shapes */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-72 h-72 bg-emerald-50 rounded-full blur-3xl opacity-60" />
      <div className="absolute bottom-10 right-0 w-72 h-72 bg-amber-50 rounded-full blur-3xl opacity-60" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold text-emerald-700 bg-emerald-100/60 px-3.5 py-1.5 rounded-full uppercase tracking-wider inline-flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            Compact Resilience solutions
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold font-display text-slate-900 mt-4 tracking-tight">
            Off-Grid & <span className="text-emerald-600">Smart Lighting</span> Systems
          </h2>
          <p className="text-slate-500 mt-2 text-sm md:text-base">
            No Grid? No problem. Harness robust energy with standalone utility arrays and high-capacity lighting backups.
          </p>
        </div>

        {/* Dynamic Display Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {OFFGRID_OFFERS.map((item) => {
            const isHomeCombo = item.id === 'home-combo-pack';
            return (
              <div
                key={item.id}
                onMouseEnter={() => setHoveredCard(item.id)}
                onMouseLeave={() => setHoveredCard(null)}
                className={`flex flex-col justify-between rounded-3xl p-6 md:p-8 border transition-all duration-300 relative ${
                  isHomeCombo 
                    ? 'border-emerald-500 bg-emerald-50/5/40 shadow-xl scale-[1.01] hover:scale-[1.02]' 
                    : 'border-slate-100 bg-white hover:border-slate-300 shadow-md hover:shadow-lg'
                }`}
              >
                {/* Special Tag */}
                <div className="flex items-center justify-between mb-5">
                  <span className={`text-[10px] uppercase font-black px-2.5 py-1 rounded-md tracking-wider ${
                    isHomeCombo 
                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' 
                      : 'bg-amber-100 text-amber-800 border border-amber-300'
                  }`}>
                    {item.highlight}
                  </span>
                  
                  {isHomeCombo && (
                    <span className="text-[9px] text-emerald-700 font-bold uppercase tracking-wider flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-emerald-500 animate-pulse" />
                      Best seller
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-xl font-bold font-display text-slate-900">{item.title}</h3>
                  <p className="text-xs text-slate-500 mt-1 font-sans">{item.subtitle}</p>
                  
                  <p className="text-xs text-slate-600 mt-4 leading-relaxed font-sans">
                    {item.description}
                  </p>

                  {/* Backup index block */}
                  <div className="mt-5 p-3 rounded-2xl bg-slate-55 bg-slate-50 border border-slate-100 flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500 text-white flex items-center justify-center shrink-0">
                      <Battery className="w-4.5 h-4.5" />
                    </div>
                    <div className="space-y-0.5">
                      <span className="text-[9px] uppercase font-bold text-slate-400 block tracking-wide">Backup Rating</span>
                      <span className="text-xs font-bold text-slate-800 leading-tight block">{item.backup}</span>
                    </div>
                  </div>

                  {/* Technical Specs bullet blocks */}
                  <div className="mt-6 space-y-2 pb-6 border-b border-slate-100">
                    {item.specs.map((spec, i) => (
                      <div key={i} className="flex justify-between items-baseline text-[11px] py-1 border-b border-dashed border-slate-150 last:border-none pb-1.5 font-sans">
                        <span className="text-slate-500">{spec.label}</span>
                        <span className="font-semibold text-slate-800 text-right">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  {/* Features mini checkmark list */}
                  <div className="space-y-1.5">
                    {item.features.map((feat, i) => (
                      <div key={i} className="flex gap-2 items-center text-[11px] text-slate-600 font-sans">
                        <span className="text-emerald-600 font-extrabold font-mono text-xs">✓</span>
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Book button */}
                  <button
                    id={`offgrid-btn-${item.id}`}
                    onClick={() => onInquire(item.title)}
                    className={`w-full py-3 rounded-xl text-xs uppercase font-extrabold tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                      isHomeCombo 
                        ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm' 
                        : 'bg-slate-900 hover:bg-slate-800 text-white'
                    }`}
                  >
                    <span>Check Pack Feasibility</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dynamic callout of grid/offgrid support */}
        <div className="mt-14 max-w-2xl mx-auto text-center space-y-4">
          <p className="text-xs text-slate-400 font-sans italic">
            *All standalone floodlights & Home Combo array components can be fully customized with premium BLDC fans or custom panel tilt brackets on physical deployment demand.
          </p>
        </div>

      </div>
    </section>
  );
}
export { OFFGRID_OFFERS };
