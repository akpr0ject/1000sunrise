import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sun, Radio, Wind, Sparkles, ChevronRight, HelpCircle, Snowflake, Table, Database, Droplets, Laptop, Settings, ArrowUpRight, Zap } from 'lucide-react';
import { Product } from '../types';

interface ProductGridProps {
  onSelectProduct: (productName: string) => void;
}

const PREMIUM_PRODUCTS: Product[] = [
  {
    id: 'solar-panels-crystalline',
    name: '1000SUN Monocrystalline Photovoltaic Panels',
    category: 'panels',
    description: 'High-performance solar modules engineered with premium PERC cells to optimize ambient solar absorption even during diffused light days.',
    specs: [
      { label: 'Cell Efficiency', value: 'Up to 18.8%' },
      { label: 'Power Tolerance', value: '+3% Positive Tolerance' },
      { label: 'Wind Resistance', value: 'Withstands extreme wind up to 2400 Pa' },
      { label: 'Snow Loading', value: 'Withstands heavy snow loads up to 5400 Pa' },
      { label: 'Chemical Hardened', value: 'Salt mist & ammonia corrosion resistant' },
      { label: 'Temperature Coefficient', value: '-0.36% / °C optimal thermal index' }
    ],
    features: [
      'Engineered with high tensile anodized aluminum frames',
      'Anti-reflective, low iron tempered glass with self-cleaning top layers',
      'IP68 junction boxes with bypass diodes for localized shading bypass',
      'Tested for extreme hail impacts & severe weather cycles'
    ],
    warranty: '25-Year Linear Power Performance & 10-Year Materials Warranty',
    badge: 'Premium Grade Approved'
  },
  {
    id: 'grid-tie-inverters',
    name: 'Advanced Grid-Tie Intelligent String Inverters',
    category: 'inverters',
    description: 'Ultra-smart transformerless inverters serving as the heart of your solar system. Designed to sync with the commercial grid with zero latency.',
    specs: [
      { label: 'System Capacities', value: 'From 5kW up to 20kW' },
      { label: 'Maximum Efficiency', value: '98.7% Peak Conversion Standard' },
      { label: 'MPPT Tracking', value: 'Dual Ultra-Wide Range MPPT trackers' },
      { label: 'Protection Rating', value: 'IP65 Dust & Outdoor Waterproof Rated' },
      { label: 'Cooling Efficiency', value: 'Natural smart convection, fanless thermal setup' },
      { label: 'Grid Sync Rate', value: '<50ms Phase-locked response margin' }
    ],
    features: [
      'In-built RS485 & WiFi module for live digital dashboard synchronization',
      'Real-time automated voltage, frequency, and ground fault safety checks',
      'Interactive LCD screen for quick locally queried variables tracking',
      'Integrated DC switch disconnects system during emergency maintenance'
    ],
    warranty: '5-Year Standard Replacement Warranty (Extendable up to 10y)',
    badge: '98.7% Efficiency'
  },
  {
    id: 'solar-pumping-systems',
    name: 'De-centralized High-Discharge Solar Pumping Systems',
    category: 'pumps',
    description: 'Autonomous agricultural watering systems optimized to deliver robust constant flow volumes solely from daylight, eliminating fuel or utility bills.',
    specs: [
      { label: 'Pump Technologies', value: 'Submersible & Monoblock dynamic series' },
      { label: 'Max Discharge Rate', value: 'Up to 1,20,000 Litres/Day under optimal sun' },
      { label: 'Controller Rating', value: 'IP65 with built-in maximum power point tracking' },
      { label: 'Applicable Range', value: 'Borewell heads from 30 meters up to 150 meters' },
      { label: 'Dry Run Protection', value: 'Automated water level physical sensor sync' },
      { label: 'Structural Layout', value: 'Pre-piping & custom structural steel frame available' }
    ],
    features: [
      'No battery dependencies—direct energy usage for maximum economic output',
      'Dual-mode operation connects external auxiliary diesel inputs if needed',
      'Stainless steel pump impellers avoid localized mineral or hard water calcifications'
    ],
    warranty: '25-Year Linear Panel Performance, 1-Year Pump & Controller Warranty',
    badge: 'Farm Friendly APN Certified',
    imageAlt: 'Note: APN provides structure, piping, and professional installation accessories at extra customized estimates.'
  }
];

export default function ProductGrid({ onSelectProduct }: ProductGridProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'panels' | 'inverters' | 'pumps'>('all');

  const filteredProducts = activeTab === 'all' 
    ? PREMIUM_PRODUCTS 
    : PREMIUM_PRODUCTS.filter(p => p.category === activeTab);

  return (
    <section id="products" className="py-20 bg-slate-50 relative">
      <div className="max-w-6xl mx-auto px-4 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold text-emerald-700 bg-emerald-100/60 px-3.5 py-1.5 rounded-full uppercase tracking-wider inline-flex items-center gap-1">
            <Radio className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
            Core Engineered Product Catalog
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold font-display text-slate-900 mt-4 tracking-tight">
            High Efficiency <span className="text-emerald-600">Solar hardware</span>
          </h2>
          <p className="text-slate-500 mt-2 text-sm md:text-base">
            Engineered, certified, and tested to maintain peak generating margins under extreme conditions for over 25 years.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-12 bg-white p-2 rounded-2xl shadow-sm border border-slate-100 max-w-lg mx-auto">
          {[
            { id: 'all', label: 'All Products' },
            { id: 'panels', label: 'Solar Panels' },
            { id: 'inverters', label: 'Grid-Tie Inverters' },
            { id: 'pumps', label: 'Pumping Systems' }
          ].map(tab => (
            <button
              key={tab.id}
              id={`prod-tab-${tab.id}`}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-950 hover:bg-slate-50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Product Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="wait">
            {filteredProducts.map((prod) => (
              <motion.div
                key={prod.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-3xl border border-slate-100 hover:border-emerald-500/20 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between"
              >
                {/* Product Header */}
                <div className="p-6 md:p-8 pb-4">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] uppercase font-extrabold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-md border border-amber-200">
                      {prod.badge || 'Certified hardware'}
                    </span>
                    <span className="text-xs text-slate-400 font-semibold font-mono">
                      {prod.category === 'panels' ? 'MODULE-PV' : prod.category === 'inverters' ? 'INV-STRING' : 'PMP-SOLAR'}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold font-display text-slate-900 leading-tight">
                    {prod.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-2.5 leading-relaxed font-sans">
                    {prod.description}
                  </p>
                </div>

                {/* Specs breakdown */}
                <div className="px-6 md:px-8 py-4 bg-slate-50 border-y border-slate-100 space-y-2.5 flex-grow">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">Technical specifications:</span>
                  <div className="grid grid-cols-1 gap-2">
                    {prod.specs.map((spec, i) => (
                      <div key={i} className="flex justify-between items-start text-xs border-b border-dashed border-slate-200 pb-2 last:border-none">
                        <span className="text-slate-500 font-sans">{spec.label}</span>
                        <span className="font-semibold text-slate-800 text-right font-mono text-[11px] max-w-[60%]">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Features & Warranty footer */}
                <div className="p-6 md:p-8 space-y-5">
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Pro features:</span>
                    <ul className="space-y-1.5">
                      {prod.features.slice(0, 3).map((feat, i) => (
                        <li key={i} className="flex gap-2 text-xs text-slate-600 font-sans leading-relaxed">
                          <span className="text-emerald-600 font-extrabold shrink-0">✓</span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {prod.imageAlt && (
                    <p className="text-[10px] text-amber-700 bg-amber-50 p-2.5 rounded-lg font-medium leading-relaxed">
                      {prod.imageAlt}
                    </p>
                  )}

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                    <div className="space-y-0.5">
                      <span className="text-[9px] uppercase font-bold text-slate-400 block tracking-wider">Warranty scope</span>
                      <span className="font-semibold text-slate-700 font-sans">{prod.warranty.split('&')[0]}</span>
                    </div>
                  </div>

                  <button
                    id={`product-inquire-${prod.id}`}
                    onClick={() => onSelectProduct(prod.name)}
                    className="w-full py-3 bg-slate-905 bg-slate-100 hover:bg-emerald-600 text-slate-700 hover:text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <span>Request Spec sheet</span>
                    <ArrowUpRight className="w-4.5 h-4.5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Technical standards tag block inspired by SolarSquare */}
        <div className="mt-12 bg-white border border-slate-200/60 rounded-3xl p-6 md:p-8 grid grid-cols-2 lg:grid-cols-4 gap-6 items-center text-center">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-extrabold text-emerald-600 block">IEC Standard 61215</span>
            <p className="text-xs text-slate-500 font-medium">Design Qualification</p>
          </div>
          <div className="space-y-1 border-l border-slate-100">
            <span className="text-[10px] uppercase font-extrabold text-emerald-600 block">IEC Standard 61730-1</span>
            <p className="text-xs text-slate-500 font-medium">Safety Certification I</p>
          </div>
          <div className="space-y-1 border-l border-slate-100">
            <span className="text-[10px] uppercase font-extrabold text-emerald-600 block">IEC Standard 61730-2</span>
            <p className="text-xs text-slate-500 font-medium">Safety Certification II</p>
          </div>
          <div className="space-y-1 border-l border-slate-100 text-center">
            <span className="text-[10px] uppercase font-extrabold text-amber-500 block">ISO 9001 Approved</span>
            <p className="text-xs text-slate-500 font-medium">Quality Management System</p>
          </div>
        </div>

      </div>
    </section>
  );
}
export { PREMIUM_PRODUCTS };
