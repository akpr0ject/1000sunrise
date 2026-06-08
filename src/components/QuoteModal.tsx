import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle, Flame, Leaf, Compass, Sun, ShieldCheck, ArrowRight, CornerDownRight } from 'lucide-react';
import { StateTariff } from '../types';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialBill?: number;
  initialState?: string;
}

const INDIAN_STATES: StateTariff[] = [
  { state: 'Maharashtra', ratePerUnit: 8.5, subsidyPercentage: 40 },
  { state: 'Gujarat', ratePerUnit: 7.2, subsidyPercentage: 40 },
  { state: 'Karnataka', ratePerUnit: 8.0, subsidyPercentage: 35 },
  { state: 'Tamil Nadu', ratePerUnit: 7.5, subsidyPercentage: 35 },
  { state: 'Delhi', ratePerUnit: 7.0, subsidyPercentage: 40 },
  { state: 'Uttar Pradesh', ratePerUnit: 7.8, subsidyPercentage: 40 },
  { state: 'Rajasthan', ratePerUnit: 7.1, subsidyPercentage: 40 },
  { state: 'Haryana', ratePerUnit: 7.6, subsidyPercentage: 35 },
  { state: 'Kerala', ratePerUnit: 8.2, subsidyPercentage: 35 },
  { state: 'Telangana', ratePerUnit: 7.9, subsidyPercentage: 35 },
];

export default function QuoteModal({ isOpen, onClose, initialBill = 4500, initialState = 'Maharashtra' }: QuoteModalProps) {
  const [step, setStep] = useState(1);
  const [propertyType, setPropertyType] = useState('Residential');
  const [monthlyBill, setMonthlyBill] = useState(initialBill);
  const [userState, setUserState] = useState(initialState);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [roofArea, setRoofArea] = useState('300 - 500 sq ft');
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Calculations
  const selectedStateData = INDIAN_STATES.find(s => s.state === userState) || INDIAN_STATES[0];
  const rate = selectedStateData.ratePerUnit;
  const unitsConsumed = Math.round(monthlyBill / rate);
  const recommendedSizeKw = parseFloat(((unitsConsumed / 120)).toFixed(1)); // Approx 1kW produces 120 units/month
  const estimatedSystemCost = Math.round(recommendedSizeKw * 65000); // Avg 65k Rs per kW
  const subsidyAmount = Math.round(estimatedSystemCost * (selectedStateData.subsidyPercentage / 100));
  const finalPrice = estimatedSystemCost - subsidyAmount;
  const directAnnualSavings = Math.round(monthlyBill * 12);
  const co2SavedKg = Math.round(recommendedSizeKw * 1200); // 1.2 tons of Co2 saved per kW high-level yearly

  const validateStep3 = () => {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = 'Full name is required';
    if (!phone.trim()) {
      errs.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(phone.replace(/[\s-+]/g, ''))) {
      errs.phone = 'Please enter a valid 10-digit phone number';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      setStep(3);
    } else if (step === 3) {
      if (validateStep3()) {
        setStep(4);
      }
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(prev => prev - 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep3()) {
      setStep(4);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/65 backdrop-blur-md"
      />

      {/* Modal Container */}
      <motion.div 
        id="quote-modal-container"
        initial={{ scale: 0.95, opacity: 0, y: 15 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 15 }}
        transition={{ type: 'spring', duration: 0.5 }}
        className="relative bg-white rounded-3xl overflow-hidden shadow-2xl max-w-2xl w-full border border-emerald-500/10 z-10"
      >
        {/* Banner header decoration */}
        <div className="h-2 bg-gradient-to-r from-amber-400 via-emerald-500 to-green-600 w-full" />
        
        {/* Close button */}
        <button 
          id="close-modal-btn"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition cursor-pointer"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 md:p-8">
          {/* Progress Indicators */}
          {step < 4 && (
            <div className="mb-6">
              <div className="flex items-center justify-between text-xs text-slate-400 font-medium tracking-wide mb-2 uppercase">
                <span>Step {step} of 3: {step === 1 ? 'Property Type' : step === 2 ? 'Solar Requirements' : 'Contact Information'}</span>
                <span className="text-emerald-600 font-bold">{Math.round((step / 3) * 100)}% Complete</span>
              </div>
              <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-amber-400 to-emerald-500 transition-all duration-300"
                  style={{ width: `${(step / 3) * 100}%` }}
                />
              </div>
            </div>
          )}

          <AnimatePresence mode="wait">
            {/* Step 1: Property Type */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-2xl font-bold font-display text-slate-800 leading-tight">
                    Where would you like to install <span className="text-emerald-600">1000SUN</span> solar?
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">
                    This helps us recommend the correct structural mounting styles and design guidelines.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {[
                    { id: 'Residential', label: 'Home / Rooftop', desc: 'Slabs, terraces, bungalows', icon: Sun },
                    { id: 'Commercial', label: 'Commercial Building', desc: 'Offices, showrooms, hospitals', icon: Compass },
                    { id: 'Industrial', label: 'Industrial Shed', desc: 'Factories, warehouses, cold storage', icon: ShieldCheck },
                    { id: 'Agricultural', label: 'Farm / Agriculture', desc: 'Irrigation, solar pumping, fields', icon: Leaf },
                  ].map((opt) => {
                    const Icon = opt.icon;
                    return (
                      <button
                        key={opt.id}
                        id={`property-type-${opt.id}`}
                        onClick={() => setPropertyType(opt.id)}
                        className={`p-4 rounded-2xl text-left border-2 transition-all cursor-pointer ${
                          propertyType === opt.id 
                            ? 'border-emerald-500 bg-emerald-50/40 text-emerald-950 shadow-sm' 
                            : 'border-slate-100 hover:border-slate-300 bg-slate-50/50 hover:bg-slate-50'
                        }`}
                      >
                        <div className={`p-2 w-max rounded-xl mb-3 ${propertyType === opt.id ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-600'}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <h4 className="font-semibold text-sm">{opt.label}</h4>
                        <p className="text-xs text-slate-400 mt-1 line-clamp-1">{opt.desc}</p>
                      </button>
                    )
                  })}
                </div>

                <div className="flex justify-end pt-4">
                  <button
                    id="step1-next-btn"
                    onClick={handleNext}
                    className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-semibold rounded-xl text-sm transition shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Continue</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 2: Monthly Bill / Location */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-2xl font-bold font-display text-slate-800 leading-tight">
                    What is your electricity profile?
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">
                    Our slider calculates your required power load (kW) based on state-specific tariffs.
                  </p>
                </div>

                <div className="space-y-5">
                  {/* State selection */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Select State</label>
                    <select
                      id="state-selector"
                      value={userState}
                      onChange={(e) => setUserState(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
                    >
                      {INDIAN_STATES.map(s => (
                        <option key={s.state} value={s.state}>{s.state} (~Rs. {s.ratePerUnit}/unit)</option>
                      ))}
                    </select>
                  </div>

                  {/* Monthly Bill slider */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Average Monthly Bill</label>
                      <span className="text-lg font-bold text-amber-500">Rs. {monthlyBill.toLocaleString('en-IN')}</span>
                    </div>
                    <input
                      id="bill-slider"
                      type="range"
                      min="1000"
                      max="30000"
                      step="500"
                      value={monthlyBill}
                      onChange={(e) => setMonthlyBill(parseInt(e.target.value))}
                      className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                    />
                    <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                      <span>Rs. 1,000</span>
                      <span>Rs. 10,000</span>
                      <span>Rs. 20,000</span>
                      <span>Rs. 30,000+</span>
                    </div>
                  </div>

                  {/* Projected metrics box */}
                  <div className="bg-gradient-to-br from-indigo-50/50 to-emerald-50/40 border border-emerald-500/10 rounded-2xl p-4 grid grid-cols-2 gap-4">
                    <div className="space-y-0.5">
                      <span className="text-[11px] text-slate-400 font-medium">Recommended capacity</span>
                      <p className="text-base font-bold text-slate-800 font-display flex items-center gap-1">
                        <span>{recommendedSizeKw} kW</span>
                        <span className="text-xs px-1.5 py-0.5 bg-emerald-100 text-emerald-800 rounded font-normal">Saves ~{unitsConsumed} Units</span>
                      </p>
                    </div>
                    <div className="space-y-0.5">
                      <span className="text-[11px] text-slate-400 font-medium">Estimated 25y savings</span>
                      <p className="text-base font-bold text-emerald-600 font-display">Rs. {(directAnnualSavings * 25).toLocaleString('en-IN')}</p>
                    </div>
                    <div className="space-y-0.5">
                      <span className="text-[11px] text-slate-400 font-medium">Estimated Govt. Subsidy</span>
                      <p className="text-sm font-semibold text-amber-600">~Rs. {subsidyAmount.toLocaleString('en-IN')}</p>
                    </div>
                    <div className="space-y-0.5">
                      <span className="text-[11px] text-slate-400 font-medium">Estimated net investment</span>
                      <p className="text-sm font-semibold text-slate-700">~Rs. {finalPrice.toLocaleString('en-IN')}</p>
                    </div>
                  </div>

                  {/* Roof Area Estimation Dropdown */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Available Roof Space</label>
                    <select
                      id="roof-space-selector"
                      value={roofArea}
                      onChange={(e) => setRoofArea(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
                    >
                      <option value="Under 100 sq ft">Under 100 sq ft (Fits up to 1 kW)</option>
                      <option value="100 - 300 sq ft">100 - 300 sq ft (Fits up to 3 kW)</option>
                      <option value="300 - 500 sq ft">300 - 500 sq ft (Fits up to 5 kW)</option>
                      <option value="500 - 1000 sq ft">500 - 1000 sq ft (Fits up to 10 kW)</option>
                      <option value="Above 1000 sq ft">Above 1000 sq ft (Commercial scale)</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 pt-4 border-t border-slate-100">
                  <button
                    id="step2-back-btn"
                    onClick={handleBack}
                    className="px-5 py-3 border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold rounded-xl text-sm transition cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    id="step2-next-btn"
                    onClick={handleNext}
                    className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-semibold rounded-xl text-sm transition shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Next Step</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Contact details */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-2xl font-bold font-display text-slate-800 leading-tight">
                    Submit your details for local feasibility
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">
                    Get an precise engineered CAD layout & detailed cost feasibility report. Zero obligation.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">Full Name</label>
                    <input
                      id="name-input"
                      type="text"
                      placeholder="e.g. Rajesh Kumar"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors(prev => ({ ...prev, name: '' }));
                      }}
                      className={`w-full bg-slate-50 border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition ${
                        errors.name ? 'border-red-400' : 'border-slate-200'
                      }`}
                    />
                    {errors.name && <p className="text-xs text-red-500 mt-1 font-medium">{errors.name}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">Mobile Number</label>
                      <div className="relative">
                        <span className="absolute left-3.5 top-3.5 text-sm text-slate-400 font-medium">+91</span>
                        <input
                          id="phone-input"
                          type="tel"
                          placeholder="98765 43210"
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value);
                            if (errors.phone) setErrors(prev => ({ ...prev, phone: '' }));
                          }}
                          className={`w-full bg-slate-50 border rounded-xl pl-12 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition ${
                            errors.phone ? 'border-red-400' : 'border-slate-200'
                          }`}
                        />
                      </div>
                      {errors.phone && <p className="text-xs text-red-500 mt-1 font-medium">{errors.phone}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">Email Address (Optional)</label>
                      <input
                        id="email-input"
                        type="email"
                        placeholder="rajesh@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
                      />
                    </div>
                  </div>

                  <div className="bg-slate-50 border border-slate-100 rounded-2xl p-3 flex items-start gap-2.5">
                    <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <p className="text-xs text-slate-500 leading-relaxed">
                      By submitting, you agree to receive a callback & free engineered solar layout simulation from 1000SUN specialists. No cold calls, purely professional assistance.
                    </p>
                  </div>
                </form>

                <div className="flex items-center justify-between gap-4 pt-4 border-t border-slate-100">
                  <button
                    id="step3-back-btn"
                    onClick={handleBack}
                    className="px-5 py-3 border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold rounded-xl text-sm transition cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    id="step3-submit-btn"
                    onClick={handleNext}
                    className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-semibold rounded-xl text-sm transition shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Submit Request</span>
                    <CheckCircle className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 4: Success, Confirmation with detailed custom summary */}
            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-6 space-y-6"
              >
                <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                  <CheckCircle className="w-12 h-12" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-3xl font-extrabold font-display text-slate-800">Feasibility Request Logged!</h3>
                  <p className="text-sm text-slate-500 max-w-md mx-auto">
                    Thank you <span className="font-semibold text-slate-800">{name}</span>. We've sent a customized analysis framework to our engineers for state-specific validation in <span className="font-semibold text-emerald-600">{userState}</span>.
                  </p>
                </div>

                <div className="bg-slate-50 rounded-2xl border border-slate-100 p-5 max-w-md mx-auto text-left space-y-3">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Your Solar Custom Estimate</h4>
                  
                  <div className="flex justify-between items-center text-sm pb-2 border-b border-slate-100">
                    <span className="text-slate-500">System Capacity Recommendation</span>
                    <span className="font-bold text-slate-800">{recommendedSizeKw} kWp</span>
                  </div>

                  <div className="flex justify-between items-center text-sm pb-2 border-b border-slate-100">
                    <span className="text-slate-500">Estimated Total Cost</span>
                    <span className="font-semibold text-slate-800">Rs. {estimatedSystemCost.toLocaleString('en-IN')}</span>
                  </div>

                  <div className="flex justify-between items-center text-sm pb-2 border-b border-slate-100">
                    <span className="text-slate-500">Estimated Govt. Subsidy ({selectedStateData.subsidyPercentage}%)</span>
                    <span className="font-semibold text-emerald-600">- Rs. {subsidyAmount.toLocaleString('en-IN')}</span>
                  </div>

                  <div className="flex justify-between items-center text-sm pb-2 border-b border-slate-100 font-semibold bg-emerald-50 p-2.5 rounded-xl">
                    <span className="text-emerald-900">Your Net Investment</span>
                    <span className="text-emerald-700 font-extrabold">Rs. {finalPrice.toLocaleString('en-IN')}*</span>
                  </div>

                  <div className="space-y-1 pt-1">
                    <div className="flex gap-2 text-xs text-slate-500">
                      <Leaf className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>Saves roughly <strong>{co2SavedKg} kg</strong> of CO₂ emissions annually.</span>
                    </div>
                    <div className="flex gap-2 text-xs text-slate-500">
                      <Flame className="w-4 h-4 text-amber-500 shrink-0" />
                      <span>Equivalent to planting ~{Math.round(recommendedSizeKw * 40)} commercial-grade trees.</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <button
                    id="finish-btn"
                    onClick={onClose}
                    className="px-8 py-3 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl text-sm transition shadow-md hover:shadow-lg cursor-pointer"
                  >
                    Got It, Thank You
                  </button>
                  <p className="text-[10px] text-slate-400 block">*Subject to final rooftop shadow profiling & local auxiliary grid components.</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
export { INDIAN_STATES };
