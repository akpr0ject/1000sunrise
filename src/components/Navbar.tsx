import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Sparkles, Compass, ShieldCheck } from 'lucide-react';

interface NavbarProps {
  onNavClick: (sectionId: string) => void;
  onOpenQuote: () => void;
}

export default function Navbar({ onNavClick, onOpenQuote }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (sectionId: string) => {
    setIsMobileMenuOpen(false);
    onNavClick(sectionId);
  };

  return (
    <>
      <header
        id="main-nav-bar"
        className={`fixed top-0 left-0 w-full z-45 transition-all duration-300 font-sans ${
          isScrolled 
            ? 'bg-[#0b120e] shadow-lg border-b border-emerald-500/10 py-2' 
            : 'bg-[#0b120e] py-3.5 border-b border-emerald-500/5'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
          
          {/* Original Logo graphic upload placeholder */}
          <button
            id="brand-logo-btn"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center group cursor-pointer transition-transform duration-250 hover:scale-[1.02]"
            aria-label="1000SUN RISE Home"
          >
            <img 
              src="/src/assets/images/logo_1780914291400.png" 
              alt="1000SUN RISE - All About Sun" 
              referrerPolicy="no-referrer" 
              className="h-10 sm:h-12 md:h-14 w-auto object-contain"
            />
          </button>

          {/* Desktop Navigation Links - High contrast white/amber on dark theme */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold">
            {[
              { id: 'products', label: 'Products' },
              { id: 'packages', label: 'Packages' },
              { id: 'savings-calculator', label: 'Calculate ROI' },
              { id: 'why-us', label: 'Why Us' },
              { id: 'faqs', label: 'FAQ' }
            ].map(link => (
              <button
                key={link.id}
                id={`nav-link-${link.id}`}
                onClick={() => handleLinkClick(link.id)}
                className="text-slate-200 hover:text-amber-400 relative transition-all duration-200 cursor-pointer text-xs font-semibold uppercase tracking-wider hover:scale-105"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Right Action CTA */}
          <div className="hidden md:flex items-center gap-4">
            <button
              id="desktop-quote-nav-btn"
              onClick={onOpenQuote}
              className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 hover:scale-[1.03] active:scale-[0.98] text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-md transition-all cursor-pointer flex items-center gap-1.5"
            >
              <Sun className="w-4 h-4 fill-white/10" />
              <span>Get Free Quote</span>
            </button>
          </div>

          {/* Mobile Hamburguer button with dark theme details */}
          <button
            id="mobile-hamburguer-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 -mr-2 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-200 md:hidden transition cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

        </div>
      </header>

      {/* Side drawer / mobile fallback navigation */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden font-sans pt-[72px]">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          />

          {/* Side Drawer Content - Premium Dark */}
          <div className="fixed top-20 left-4 right-4 bg-[#0d1511] rounded-3xl p-6 shadow-2xl border border-slate-800 space-y-6 flex flex-col justify-between z-50">
            <nav className="flex flex-col gap-4 text-sm font-bold text-slate-300">
              {[
                { id: 'products', label: 'Core Products' },
                { id: 'packages', label: 'Solar Packages' },
                { id: 'savings-calculator', label: 'ROI Calculator' },
                { id: 'why-us', label: 'Why 1000SUN' },
                { id: 'faqs', label: 'Frequently Asked FAQs' }
              ].map(link => (
                <button
                  key={link.id}
                  id={`mobile-nav-link-${link.id}`}
                  onClick={() => handleLinkClick(link.id)}
                  className="w-full text-left py-3 px-4 rounded-xl hover:bg-slate-900 transition border-l-4 border-transparent hover:border-amber-400 text-xs uppercase tracking-wider font-semibold text-slate-300 cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
            </nav>

            <div className="pt-4 border-t border-slate-800 space-y-3">
              <button
                id="mobile-quote-drawer-btn"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenQuote();
                }}
                className="w-full text-center py-4 bg-emerald-600 text-white font-extrabold rounded-2xl text-xs uppercase tracking-wider shadow-md hover:bg-emerald-500 transition cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Sun className="w-4 h-4" />
                <span>Get Free Consultation</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
export { Navbar };
