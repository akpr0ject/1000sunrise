import React from 'react';
import { Mail, Phone, MapPin, Compass, ArrowUp, Sun, ExternalLink, Leaf } from 'lucide-react';

interface FooterProps {
  onQuickLinkClick: (sectionId: string) => void;
}

export default function Footer({ onQuickLinkClick }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 pt-16 pb-8 relative overflow-hidden font-sans">
      {/* Visual background details */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-emerald-950/20 rounded-full blur-3xl opacity-60" />
      
      <div className="max-w-6xl mx-auto px-4 relative z-10">
        
        {/* Top footer section: details, columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-slate-850 border-slate-800">
          
          {/* Brand & tag line */}
          <div className="space-y-4 md:col-span-1.5Col max-w-sm">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center text-slate-950 font-black font-display text-lg shadow-md shadow-amber-500/10">
                1K
              </div>
              <div>
                <span className="font-black text-lg text-white font-display tracking-tight block leading-none">1000SUN</span>
                <span className="text-[9px] uppercase font-bold text-emerald-400 tracking-widest block mt-1">Renewables</span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              1000SUN Renewable & Green Energy Solutions (also known as 1000SUNRISE) delivers high-efficiency monocrystalline solar modules, grid-tie smart string inverters, and offline pumping panels.
            </p>

            <div className="flex items-center gap-1 text-[10px] text-amber-400 font-bold uppercase tracking-wider bg-slate-800/40 w-max px-3 py-1.5 rounded-lg border border-slate-800">
              <Leaf className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400/10" />
              <span>PM Surya Ghar Approved integrator</span>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-display">System Offerings</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button 
                  id="foot-link-prod"
                  onClick={() => onQuickLinkClick('products')} 
                  className="hover:text-amber-400 hover:underline transition cursor-pointer"
                >
                  Core Product Catalog
                </button>
              </li>
              <li>
                <button 
                  id="foot-link-pkg"
                  onClick={() => onQuickLinkClick('packages')} 
                  className="hover:text-amber-400 hover:underline transition cursor-pointer"
                >
                  Simplified Solar Packages
                </button>
              </li>
              <li>
                <button 
                  id="foot-link-offgrid"
                  onClick={() => onQuickLinkClick('offgrid')} 
                  className="hover:text-amber-400 hover:underline transition cursor-pointer"
                >
                  Off-Grid & Smart Lighting
                </button>
              </li>
              <li>
                <button 
                  id="foot-link-bat"
                  onClick={() => onQuickLinkClick('batteries')} 
                  className="hover:text-amber-400 hover:underline transition cursor-pointer"
                >
                  Goldstar Storage Batteries
                </button>
              </li>
              <li>
                <button 
                  id="foot-link-calc"
                  onClick={() => onQuickLinkClick('savings-calculator')} 
                  className="hover:text-amber-400 hover:underline transition cursor-pointer"
                >
                  ROI Solar Calculator
                </button>
              </li>
            </ul>
          </div>

          {/* Legal / Company Links Column */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-display">Company</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button 
                  id="foot-link-why"
                  onClick={() => onQuickLinkClick('why-us')} 
                  className="hover:text-amber-400 hover:underline transition cursor-pointer"
                >
                  Why Trust 1000SUN
                </button>
              </li>
              <li>
                <button 
                  id="foot-link-faq"
                  onClick={() => onQuickLinkClick('faqs')} 
                  className="hover:text-amber-400 hover:underline transition cursor-pointer"
                >
                  FAQ & Support Knowledge
                </button>
              </li>
              <li>
                <a href="#privacy" className="hover:text-amber-400 hover:underline transition">Privacy Policy</a>
              </li>
              <li>
                <a href="#terms" className="hover:text-amber-400 hover:underline transition">Terms & Conditions</a>
              </li>
              <li>
                <a href="#about" className="hover:text-amber-400 hover:underline transition flex items-center gap-1">
                  <span>About Us</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Support Coordinates Column */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-display">Support Contact Placeholders</h4>
            <ul className="space-y-3.5 text-xs">
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <span className="text-slate-500 block text-[9px] uppercase font-bold">Helpline (Toll-Free)</span>
                  <a href="tel:1800100010" className="text-white hover:text-amber-400 transition font-mono font-semibold">1800 102 1000 (Placeholder)</a>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <span className="text-slate-500 block text-[9px] uppercase font-bold">Email support</span>
                  <a href="mailto:support@1000sunrise.com" className="text-white hover:text-amber-400 transition font-semibold">support@1000sunrise.com</a>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <span className="text-slate-500 block text-[9px] uppercase font-bold">HQ Office</span>
                  <p className="text-white font-medium leading-relaxed">
                    1000SUN Energy Complex, Block A-4, Sector 62, Noida, Uttar Pradesh - 201301 (Placeholder)
                  </p>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright section */}
        <div className="mt-8 pt-6 text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans text-center">
          <div>
            <p>© {new Date().getFullYear()} 1000SUN Renewable & Green Energy Solutions. All Rights Reserved.</p>
            <p className="text-[10px] text-slate-600 mt-1">Brand names "1000SUN" and "1000SUNRISE" are fully registered clean utility integration marks.</p>
          </div>

          {/* Scroll to top button */}
          <button
            id="scroll-top-btn"
            onClick={scrollToTop}
            className="p-3 bg-slate-800 hover:bg-slate-700 hover:text-white rounded-xl transition text-slate-400 font-bold flex items-center justify-center gap-1.5 cursor-pointer"
            aria-label="Scroll to top"
          >
            <span className="text-[10px] uppercase tracking-wider">Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
export { Footer };
