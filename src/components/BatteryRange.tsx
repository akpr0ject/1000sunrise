import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, HardDrive, Compass, Sparkles, BatteryCharging, Zap, Layers, RefreshCw, CalendarCheck, HelpCircle } from 'lucide-react';

interface BatteryRangeProps {
  onInquire: (batterySeriesName: string) => void;
}

const BATTERY_PRODUCTS = [
  {
    id: 'automotive-din',
    title: 'Goldstar Automotive & DIN Series',
    subtitle: 'High Cranking Starter Batteries',
    description: 'Specially engineered for standard light vehicles, generators, and backup starting units requiring instant, aggressive high-amperage cranking outputs.',
    warranty: '18-Month Comprehensive Warranty',
    specs: [
      { label: 'Technology', value: 'Flooded Lead-Antimony (Low Maintenance)' },
      { label: 'Grid Strength', value: 'High Cranking Current density alloy' },
      { label: 'Water Loss Index', value: 'Ultra-low—Minimal topping required' },
      { label: 'Vibration Class', value: 'Extreme ruggedness rated' }
    ],
    features: ['Optimized for internal combustion engine starts', 'Heavy duty envelope separators prevent plate shorting', 'Instant ignition index under severe cold starts']
  },
  {
    id: 'vrla-agm',
    title: 'Goldstar VRLA Maintenance-Free Batteries',
    subtitle: 'AGM Non-Spillable Sealed Storage',
    description: 'Perfect for closed home backup stacks, telecommunications, medical equipment, and precise server rooms needing clean gas-free operations.',
    warranty: '6-Month Reliable Warranty',
    specs: [
      { label: 'Technology', value: 'Absorbed Glass Mat (AGM)' },
      { label: 'Maintenance Type', value: '100% Hermetically Sealed Maintenance-Free' },
      { label: 'Spill Protection', value: 'Non-spillable—mount in any orientation' },
      { label: 'Self Discharge Rate', value: '<2% per month at room temp' }
    ],
    features: ['No acid topping required ever', 'Completely localized environmental emission safety', 'Low internal resistance for high rate discharges']
  },
  {
    id: 'tubular-solar',
    title: 'Goldstar Tall Tubular Solar Batteries',
    subtitle: 'Deep Discharge Cyclic Solar Storage Grid',
    description: 'Our flagship heavy-duty battery engineered specifically for cyclic deep discharges in solar solar photovoltaic arrays, home PCUs, and utility backbones.',
    warranty: '36-Month Extense Warranty',
    highlighted: true,
    specs: [
      { label: 'Technology', value: 'Reinforced Tubular Spine grid' },
      { label: 'Cycle Life', value: '1500+ Deep discharge cycles at 80% DOD' },
      { label: 'Alloy Composition', value: 'Selene-lead low-antimony formula' },
      { label: 'Recovery Profile', value: 'Instant deep-discharge recuperation standard' }
    ],
    features: ['Designed specifically for persistent deep cycling', 'Extremely high heat tolerability for Indian summers', 'Integrated water-level indicators on screw-caps']
  }
];

export default function BatteryRange({ onInquire }: BatteryRangeProps) {
  const [activeItem, setActiveItem] = useState('tubular-solar');

  return (
    <section id="batteries" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Visual background details */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-950/40 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-950/20 rounded-full blur-3xl animate-pulse" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-3.5 py-1.5 rounded-full uppercase tracking-wider inline-flex items-center gap-1">
            <BatteryCharging className="w-3.5 h-3.5 animate-pulse text-amber-400" />
            Goldstar Energy Storage Grid
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold font-display text-white mt-4 tracking-tight">
            Premium <span className="text-emerald-400">Battery Range</span>
          </h2>
          <p className="text-slate-400 mt-2 text-sm md:text-base">
            Power shouldn't stop when the sun sets. Explore Goldstar's optimized storage cells designed for high cycle-life and safety.
          </p>
        </div>

        {/* Custom Layout: Tabs + Selected Focus Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Navigation rail */}
          <div className="lg:col-span-4 flex flex-col justify-center space-y-4">
            {BATTERY_PRODUCTS.map((bat) => (
              <button
                key={bat.id}
                id={`battery-selector-${bat.id}`}
                onClick={() => setActiveItem(bat.id)}
                className={`w-full p-5 rounded-2xl text-left border transition-all cursor-pointer flex items-center justify-between ${
                  activeItem === bat.id 
                    ? 'border-emerald-500 bg-emerald-950/30 text-white shadow-md shadow-emerald-500/5' 
                    : 'border-slate-800 bg-slate-800/40 hover:bg-slate-800 text-slate-300'
                }`}
              >
                <div className="space-y-1">
                  <h3 className="font-bold text-sm tracking-tight">{bat.title.split('Goldstar ')[1]}</h3>
                  <p className="text-[11px] text-slate-400">{bat.subtitle}</p>
                </div>
                <div className={`p-2 rounded-xl ${activeItem === bat.id ? 'bg-emerald-500 text-slate-900 font-extrabold' : 'bg-slate-700 text-slate-400'}`}>
                  {activeItem === bat.id ? (
                    <Zap className="w-4 h-4 fill-slate-900" />
                  ) : (
                    <Layers className="w-4 h-4" />
                  )}
                </div>
              </button>
            ))}
          </div>

          {/* Selected Battery Preview detail card */}
          <div className="lg:col-span-8">
            {BATTERY_PRODUCTS.map((bat) => {
              if (bat.id !== activeItem) return null;
              return (
                <div
                  key={bat.id}
                  className="bg-slate-800/40 border border-slate-700 rounded-3xl p-6 md:p-8 flex flex-col justify-between h-full hover:border-emerald-500/20 transition-all duration-300 shadow-xl"
                >
                  <div className="space-y-6">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-slate-700 pb-5">
                      <div className="space-y-1">
                        <span className="text-[10px] font-bold uppercase text-amber-400 tracking-wider flex items-center gap-1">
                          <CalendarCheck className="w-4 h-4 text-emerald-400" />
                          {bat.warranty}
                        </span>
                        <h3 className="text-2xl font-black font-display text-white">{bat.title}</h3>
                        <p className="text-xs text-emerald-400 font-sans tracking-wide font-medium">{bat.subtitle}</p>
                      </div>

                      {bat.highlighted && (
                        <span className="px-3.5 py-1.5 bg-emerald-500 text-slate-950 rounded-full font-bold uppercase tracking-wider text-[10px] shadow-lg self-start">
                          Best for Solar
                        </span>
                      )}
                    </div>

                    {/* Description */}
                    <p className="text-sm text-slate-300 leading-relaxed font-sans">{bat.description}</p>

                    {/* Dual panel Grid: Specs index & Features list */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                      {/* Specs */}
                      <div className="space-y-3 p-4 bg-slate-900/60 rounded-2xl border border-slate-700">
                        <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Specifications index:</span>
                        <div className="space-y-2">
                          {bat.specs.map((spec, i) => (
                            <div key={i} className="flex justify-between items-start text-xs border-b border-slate-800 pb-2 last:border-none last:pb-0">
                              <span className="text-slate-400">{spec.label}</span>
                              <span className="font-bold text-slate-200 text-right max-w-[60%]">{spec.value}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Benefits Features */}
                      <div className="space-y-3 flex flex-col justify-center">
                        <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Core capabilities:</span>
                        <ul className="space-y-2.5">
                          {bat.features.map((feat, i) => (
                            <li key={i} className="flex gap-2.5 text-xs text-slate-300 leading-relaxed font-sans">
                              <span className="text-emerald-400 font-extrabold select-none">✓</span>
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Operational Footer action */}
                  <div className="mt-8 pt-6 border-t border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-900/20 -mx-6 -mb-6 p-6 md:-mx-8 md:-mb-8 md:p-8 rounded-b-3xl">
                    <div className="text-xs text-slate-400 font-sans text-center sm:text-left leading-relaxed">
                      Need customized AH ratings or custom terminal adapters for heavy solar inverters?
                    </div>
                    <button
                      id={`battery-inquire-btn-${bat.id}`}
                      onClick={() => onInquire(bat.title)}
                      className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-slate-950 font-extrabold rounded-xl text-xs uppercase tracking-wider transition-all cursor-pointer shadow-md shrink-0 flex items-center justify-center gap-1.5"
                    >
                      <span>Inquire pricing</span>
                      <Zap className="w-3.5 h-3.5 fill-slate-950" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* Battery Advisory block */}
        <div className="mt-14 max-w-3xl mx-auto border border-dashed border-slate-800 rounded-2xl p-4 flex items-center gap-3 justify-center text-center text-xs text-slate-400 font-sans">
          <HelpCircle className="w-5 h-5 text-amber-500 shrink-0" />
          <span>Our tall tubular ranges correspond precisely with advanced MPPT grid algorithms to secure up to 15% better cycle conversions than standard generic batteries.</span>
        </div>

      </div>
    </section>
  );
}
export { BATTERY_PRODUCTS };
