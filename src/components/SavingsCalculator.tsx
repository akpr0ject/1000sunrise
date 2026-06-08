import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sun, ShieldCheck, Leaf, ArrowRight, IndianRupee, Sparkles, Sliders, MapPin } from 'lucide-react';
import { INDIAN_STATES } from './QuoteModal';

interface SavingsCalculatorProps {
  onOpenQuote: (bill: number, state: string) => void;
}

export default function SavingsCalculator({ onOpenQuote }: SavingsCalculatorProps) {
  const [bill, setBill] = useState(4500);
  const [stateStr, setStateStr] = useState('Maharashtra');

  const selectedState = INDIAN_STATES.find(s => s.state === stateStr) || INDIAN_STATES[0];
  const rate = selectedState.ratePerUnit;
  const unitsConsumed = Math.round(bill / rate);
  
  // High-level standards:
  // - 1 kW of solar produces approx 120 units per month.
  // - 1 kW requires approx 80-100 sq ft of shadow-free rooftop space.
  const suggestedKw = parseFloat(((unitsConsumed / 120)).toFixed(1));
  const roofSpace = Math.round(suggestedKw * 90);
  
  // Cost breakdown
  const costPerKw = 65000;
  const rawCost = Math.round(suggestedKw * costPerKw);
  const subsidy = Math.round(rawCost * (selectedState.subsidyPercentage / 100));
  const netInvestment = rawCost - subsidy;

  // Savings (25-year lifetime)
  // Assuming a historical 4% electricity price tariff hike annually, but let's calculate standard linear savings first
  const annualSavings = Math.round(bill * 12);
  const lifetimeSavings = Math.round(annualSavings * 25);
  
  // Payback period (years)
  const paybackYears = parseFloat((netInvestment / annualSavings).toFixed(1));

  return (
    <section id="savings-calculator" className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Decorative ambient dots */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-emerald-100/30 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-amber-100/30 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold text-emerald-700 bg-emerald-100/60 px-3.5 py-1.5 rounded-full uppercase tracking-wider inline-flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            ROI & Savings Calculator
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold font-display text-slate-900 mt-4 tracking-tight">
            See How Much You Can <span className="text-emerald-600">Save with Solar</span>
          </h2>
          <p className="text-slate-500 mt-2 text-sm md:text-base">
            Instantly compute your estimated government subsidy, payback period, and 25-year solar energy savings.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Inputs Section */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 md:p-8 border border-slate-100 shadow-xl flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center gap-2 pb-4 border-b border-slate-100 mb-2">
                <Sliders className="w-5 h-5 text-emerald-600" />
                <h3 className="font-bold text-lg text-slate-800 font-display">Configure Profile</h3>
              </div>

              {/* State Dropdown */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-500 uppercase tracking-wide">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                    Select Location State
                  </span>
                  <span className="text-emerald-700">Subsidy Available</span>
                </div>
                <select
                  id="calc-state-select"
                  value={stateStr}
                  onChange={(e) => setStateStr(e.target.value)}
                  className="w-full bg-slate-50/50 hover:bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-2xl px-4 py-3.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
                >
                  {INDIAN_STATES.map((stateObj) => (
                    <option key={stateObj.state} value={stateObj.state}>
                      {stateObj.state} (~Rs. {stateObj.ratePerUnit}/unit)
                    </option>
                  ))}
                </select>
              </div>

              {/* Bill Range Slider */}
              <div className="space-y-4">
                <div className="flex justify-between items-baseline">
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Avg. Monthly Electricity Bill</span>
                  <div className="text-right">
                    <span className="text-3xl font-black font-display text-amber-500 select-none">
                      Rs. {bill.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
                
                <input
                  id="calc-bill-slider"
                  type="range"
                  min="1000"
                  max="30000"
                  step="500"
                  value={bill}
                  onChange={(e) => setBill(parseInt(e.target.value))}
                  className="w-full h-2.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />

                <div className="grid grid-cols-4 text-[10px] text-slate-400 font-semibold px-1">
                  <span>Rs. 1,000</span>
                  <span className="text-center">Rs. 10,000</span>
                  <span className="text-center">Rs. 20,000</span>
                  <span className="text-right">Rs. 30,000+</span>
                </div>
              </div>

              {/* Average Monthly Units Info */}
              <div className="bg-slate-50 rounded-2xl p-4 flex items-center justify-between border border-slate-100">
                <span className="text-xs font-medium text-slate-500">Estimated Monthly Power Consumed</span>
                <span className="text-sm font-bold text-slate-800">{unitsConsumed} Units/Month</span>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-100">
              <button
                id="calc-submit-btn"
                onClick={() => onOpenQuote(bill, stateStr)}
                className="w-full py-4 px-6 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-bold rounded-2xl text-sm transition-all duration-300 shadow-md hover:shadow-xl flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Get Customized Quote For Me</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Results Display Section */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Suggestion Card */}
            <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-md flex flex-col justify-between hover:scale-[1.01] transition-transform duration-300">
              <div className="space-y-4">
                <div className="w-11 h-11 bg-amber-50 text-amber-500 rounded-2xl flex items-center justify-center">
                  <Sun className="w-6 h-6 fill-amber-300/40" />
                </div>
                <div>
                  <h4 className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Recommended Capacity</h4>
                  <p className="text-3xl font-black text-slate-900 mt-1 font-display">{suggestedKw} kWp</p>
                </div>
                <p className="text-xs text-slate-400">
                  Calculated precisely to offset up to 100% of your average energy billing cycles.
                </p>
              </div>
              <div className="mt-4 pt-4 border-t border-slate-50 flex justify-between text-xs text-slate-500">
                <span>Estimated Panels:</span>
                <span className="font-semibold text-slate-800">~{Math.ceil((suggestedKw * 1000) / 540)} Modules</span>
              </div>
            </div>

            {/* Savings Card */}
            <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-md flex flex-col justify-between hover:scale-[1.01] transition-transform duration-300">
              <div className="space-y-4">
                <div className="w-11 h-11 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center">
                  <IndianRupee className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Est. 25-Year Savings</h4>
                  <p className="text-3xl font-black text-emerald-600 mt-1 font-display">Rs. {lifetimeSavings.toLocaleString('en-IN')}</p>
                </div>
                <p className="text-xs text-slate-400">
                  Equivalent to Rs. {annualSavings.toLocaleString('en-IN')} kept back in your wallet every single year.
                </p>
              </div>
              <div className="mt-4 pt-4 border-t border-slate-50 flex justify-between text-xs text-slate-500">
                <span>Monthly savings:</span>
                <span className="font-semibold text-emerald-700">~Rs. {bill.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* Roof Area Card */}
            <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-md flex flex-col justify-between hover:scale-[1.01] transition-transform duration-300 font-sans">
              <div className="space-y-4">
                <div className="w-11 h-11 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
                  <ShieldCheck className="w-5.5 h-5.5" />
                </div>
                <div>
                  <h4 className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Roof Space Required</h4>
                  <p className="text-3xl font-black text-slate-900 mt-1 font-display">~{roofSpace} Sq Ft</p>
                </div>
                <p className="text-xs text-slate-400">
                  Clean shadow-free area required on standard concrete slabs or customized corrugated sheets.
                </p>
              </div>
              <div className="mt-4 pt-4 border-t border-slate-50 flex justify-between text-xs text-slate-500">
                <span>Mounting Type:</span>
                <span className="font-semibold text-slate-800">Elevated Roof / Standard</span>
              </div>
            </div>

            {/* Carbon Offset Card */}
            <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-md flex flex-col justify-between hover:scale-[1.01] transition-transform duration-300">
              <div className="space-y-4">
                <div className="w-11 h-11 bg-lime-50 text-lime-600 rounded-2xl flex items-center justify-center">
                  <Leaf className="w-5.5 h-5.5" />
                </div>
                <div>
                  <h4 className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Eco CO₂ Savings</h4>
                  <p className="text-3xl font-black text-lime-800 mt-1 font-display">~{(suggestedKw * 1.2).toFixed(1)} Tons/Yr</p>
                </div>
                <p className="text-xs text-slate-400">
                  Direct environmental offset comparable to active reforestation projects.
                </p>
              </div>
              <div className="mt-4 pt-4 border-t border-slate-50 flex justify-between text-xs text-slate-500">
                <span>Trees Planted Equiv:</span>
                <span className="font-semibold text-lime-800">~{Math.round(suggestedKw * 40)} Active Trees</span>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Financial payback summary line */}
        <div className="mt-10 bg-gradient-to-r from-emerald-900 via-slate-900 to-green-950 text-white rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg border border-slate-800">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-[10px] uppercase font-bold text-amber-400 tracking-widest bg-amber-500/10 px-2.5 py-1 rounded-md border border-amber-500/20">Payback Index</span>
            <h4 className="text-lg md:text-xl font-bold font-display mt-1">Break-Even in ~<span className="text-emerald-400">{paybackYears} Years</span>, Free Electricity Next 20+ Years!</h4>
            <p className="text-[12px] text-slate-300">Net Estimated Investment: <strong className="text-emerald-300">Rs. {netInvestment.toLocaleString('en-IN')}</strong> (Post-subsidy equivalent).</p>
          </div>
          <button 
            id="calc-cta border-btn"
            onClick={() => onOpenQuote(bill, stateStr)}
            className="w-full md:w-auto px-7 py-3.5 bg-amber-500 hover:bg-amber-600 hover:scale-[1.02] active:scale-[0.98] text-slate-950 font-extrabold rounded-xl text-xs sm:text-sm shadow-md transition-all cursor-pointer flex items-center justify-center gap-1.5 shrink-0 uppercase tracking-wider"
          >
            <span>Book Solar Feasibility</span>
            <Sun className="w-4.5 h-4.5 fill-amber-950/20 text-slate-950" />
          </button>
        </div>
      </div>
    </section>
  );
}
export { INDIAN_STATES };
