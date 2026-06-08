import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ChevronUp, Sparkles, HelpCircle } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    question: "What is the timeline for a standard Rooftop installation?",
    answer: "Our standard turnaround time is less than 21 business days. This includes a comprehensive site engineering audit (2-3 days), core materials transport & fabrication (5-7 days), on-site structural and panel assembly (3-4 days), followed by liaisoning and approvals with your local utility for net-meter synchronizations."
  },
  {
    question: "What is the PM Surya Ghar Muft Bijli Yojana subsidy framework?",
    answer: "The government currently provides attractive direct benefit transfer (DBT) subsidies for residential rooftop installations. For a 1 kW to 2 kW system, the subsidy is approx Rs. 30,000 to Rs. 60,000. For a 3 kW system or higher, a maximum of up to Rs. 78,000 in subsidies is credited directly to your bank account after net-meter confirmation. Our liaisoning team handles 100% of the claim documentation."
  },
  {
    question: "Does 1000SUN handle the local Net-Metering liaisoning?",
    answer: "Yes, absolutely! When you purchase our Turnkey EPC package, we secure 100% of local municipal and state DISCOM approvals (e.g. MSEDCL, PGVCL, BESCOM, TNEB, etc.). We supervise the submission, feasibility testing, safety certification, digital meter procurement, and physical commissioning."
  },
  {
    question: "What maintenance protocol is required for premium PERC panels?",
    answer: "Very minimal! Our panels are manufactured with special tempered self-cleaning glass. To keep energy conversions close to 100%, we recommend wiping down the panels with clean water once every fortnight to clear accumulated dust, salts, or agricultural residue. There are no moving mechanical sections, ensuring near-zero ongoing wear."
  },
  {
    question: "What is the actual difference between EPC Turnkey and DIY Goldstar packages?",
    answer: "The turnkey EPC package includes everything: engineering layout, approvals, mounting structures, civil foundation construction, wiring, and labor. The DIY Goldstar package only includes the pre-packaged hardware (panels, basic inverter, and auxiliary cables) shipped directly to your door. You are responsible for hiring local construction personnel and negotiating net-metering approvals."
  }
];

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faqs" className="py-20 bg-slate-50 relative">
      <div className="max-w-4xl mx-auto px-4 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold text-emerald-700 bg-emerald-100/60 px-3.5 py-1.5 rounded-full uppercase tracking-wider inline-flex items-center gap-1">
            <HelpCircle className="w-3.5 h-3.5" />
            Support Knowledge base
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold font-display text-slate-900 mt-4 tracking-tight">
            Frequently Asked <span className="text-emerald-600">Questions</span>
          </h2>
          <p className="text-slate-500 mt-2 text-sm md:text-base">
            Everything you need to know about setting up clean solar generators, claims, and panels.
          </p>
        </div>

        {/* Accordion Layout */}
        <div className="space-y-4">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl border border-slate-100 hover:border-slate-200 shadow-sm transition-all duration-300 overflow-hidden"
              >
                <button
                  id={`faq-btn-${index}`}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full p-5 md:p-6 text-left flex justify-between items-center gap-4 cursor-pointer"
                >
                  <span className="font-bold text-sm md:text-base text-slate-800 font-display leading-snug">
                    {faq.question}
                  </span>
                  <div className={`p-1.5 rounded-lg shrink-0 ${isOpen ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-50 text-slate-400'}`}>
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="px-5 pb-5 md:px-6 md:pb-6 text-xs md:text-sm text-slate-500 leading-relaxed font-sans border-t border-slate-50 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
export { FAQS };
